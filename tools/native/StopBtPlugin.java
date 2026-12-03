package com.stopitscomplete.game;

/* 📶 بلوتوث للعب من غير نت: غرفة (سيرفر RFCOMM) بيدخلها لحد 4 موبايلات، والرسايل JSON في سطور.
   مكتوب بواجهات أندرويد نفسها من غير أي مكتبة خارجية. */

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothServerSocket;
import android.bluetooth.BluetoothSocket;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.os.Parcelable;
import androidx.activity.result.ActivityResult;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@SuppressLint("MissingPermission")
@CapacitorPlugin(
    name = "StopBT",
    permissions = {
        @Permission(alias = "bt", strings = { Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.BLUETOOTH_ADVERTISE }),
        @Permission(alias = "loc", strings = { Manifest.permission.ACCESS_FINE_LOCATION })
    }
)
public class StopBtPlugin extends Plugin {
    static final UUID UID = UUID.fromString("7a1c3f52-5d1e-4b8a-9c3e-2f61b0d4e9a7");
    static String REV = "";

    static class Link {
        String id;
        BluetoothSocket s;
        OutputStream out;
    }

    private final Map<String, Link> links = new ConcurrentHashMap<>();
    private final Map<String, BluetoothDevice> found = new ConcurrentHashMap<>();
    private final ExecutorService tx = Executors.newSingleThreadExecutor();
    private BluetoothServerSocket server;
    private BroadcastReceiver rcv;
    private int seq = 0;

    @Override
    public void load() {
        try {
            ByteBuffer a = ByteBuffer.allocate(16);
            a.putLong(UID.getMostSignificantBits());
            a.putLong(UID.getLeastSignificantBits());
            byte[] b = a.array(), r = new byte[16];
            for (int i = 0; i < 16; i++) r[i] = b[15 - i];
            ByteBuffer w = ByteBuffer.wrap(r);
            REV = new UUID(w.getLong(), w.getLong()).toString();
        } catch (Exception e) {}
    }

    private BluetoothAdapter adapter() {
        try {
            BluetoothManager bm = (BluetoothManager) getContext().getSystemService(Context.BLUETOOTH_SERVICE);
            return bm == null ? null : bm.getAdapter();
        } catch (Exception e) {
            return null;
        }
    }

    private String alias() {
        return Build.VERSION.SDK_INT >= 31 ? "bt" : "loc";
    }

    private String safeName(BluetoothDevice d) {
        String n = null;
        try { n = d.getName(); } catch (Exception e) {}
        return n == null || n.isEmpty() ? d.getAddress() : n;
    }

    private JSObject dev(BluetoothDevice d) {
        JSObject o = new JSObject();
        o.put("name", safeName(d));
        o.put("addr", d.getAddress());
        boolean paired = false;
        try { paired = d.getBondState() == BluetoothDevice.BOND_BONDED; } catch (Exception e) {}
        o.put("paired", paired);
        return o;
    }

    @PluginMethod
    public void state(PluginCall call) {
        BluetoothAdapter ad = adapter();
        JSObject r = new JSObject();
        r.put("supported", ad != null);
        boolean on = false;
        String name = "";
        try { on = ad != null && ad.isEnabled(); } catch (Exception e) {}
        try { if (ad != null) name = ad.getName(); } catch (Exception e) {}
        r.put("enabled", on);
        r.put("name", name == null ? "" : name);
        r.put("perm", getPermissionState(alias()) == PermissionState.GRANTED);
        call.resolve(r);
    }

    @PluginMethod
    public void perms(PluginCall call) {
        if (getPermissionState(alias()) == PermissionState.GRANTED) {
            JSObject r = new JSObject();
            r.put("ok", true);
            call.resolve(r);
            return;
        }
        requestPermissionForAlias(alias(), call, "permCb");
    }

    @PermissionCallback
    private void permCb(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ok", getPermissionState(alias()) == PermissionState.GRANTED);
        call.resolve(r);
    }

    @PluginMethod
    public void enable(PluginCall call) {
        BluetoothAdapter ad = adapter();
        if (ad == null) { call.reject("nobt"); return; }
        boolean on = false;
        try { on = ad.isEnabled(); } catch (Exception e) {}
        if (on) {
            JSObject r = new JSObject();
            r.put("ok", true);
            call.resolve(r);
            return;
        }
        try {
            startActivityForResult(call, new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE), "enableCb");
        } catch (Exception e) {
            call.reject("enable: " + e.getMessage());
        }
    }

    @ActivityCallback
    private void enableCb(PluginCall call, ActivityResult res) {
        JSObject r = new JSObject();
        boolean on = false;
        try { on = adapter() != null && adapter().isEnabled(); } catch (Exception e) {}
        r.put("ok", on);
        call.resolve(r);
    }

    @PluginMethod
    public void discoverable(PluginCall call) {
        try {
            Integer sx = call.getInt("sec", 300);
            int sec = sx == null ? 300 : sx.intValue();
            Intent i = new Intent(BluetoothAdapter.ACTION_REQUEST_DISCOVERABLE);
            i.putExtra(BluetoothAdapter.EXTRA_DISCOVERABLE_DURATION, sec);
            startActivityForResult(call, i, "discCb");
        } catch (Exception e) {
            JSObject r = new JSObject();
            r.put("ok", false);
            call.resolve(r);
        }
    }

    @ActivityCallback
    private void discCb(PluginCall call, ActivityResult res) {
        JSObject r = new JSObject();
        r.put("ok", res.getResultCode() != Activity.RESULT_CANCELED);
        call.resolve(r);
    }

    private Link add(BluetoothSocket s) throws Exception {
        final Link l = new Link();
        synchronized (this) { l.id = "b" + (++seq); }
        l.s = s;
        l.out = s.getOutputStream();
        links.put(l.id, l);
        final InputStream in = s.getInputStream();
        new Thread(() -> {
            try {
                BufferedReader br = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8));
                String line;
                while ((line = br.readLine()) != null) {
                    if (line.isEmpty()) continue;
                    JSObject o = new JSObject();
                    o.put("id", l.id);
                    o.put("data", line);
                    notifyListeners("btData", o);
                }
            } catch (Exception e) {}
            drop(l.id);
        }).start();
        return l;
    }

    private void drop(String id) {
        Link l = links.remove(id);
        if (l == null) return;
        try { l.s.close(); } catch (Exception e) {}
        JSObject o = new JSObject();
        o.put("id", id);
        notifyListeners("btClose", o);
    }

    @PluginMethod
    public void host(PluginCall call) {
        BluetoothAdapter ad = adapter();
        if (ad == null) { call.reject("nobt"); return; }
        stopServer();
        try {
            server = ad.listenUsingInsecureRfcommWithServiceRecord("StopItsComplete", UID);
        } catch (Exception e) {
            call.reject("listen: " + e.getMessage());
            return;
        }
        final BluetoothServerSocket ss = server;
        new Thread(() -> {
            while (true) {
                try {
                    BluetoothSocket s = ss.accept();
                    if (s == null) continue;
                    Link l = add(s);
                    JSObject o = new JSObject();
                    o.put("id", l.id);
                    o.put("name", safeName(s.getRemoteDevice()));
                    notifyListeners("btConn", o);
                } catch (Exception e) {
                    break;
                }
            }
        }).start();
        JSObject r = new JSObject();
        String n = "";
        try { n = ad.getName(); } catch (Exception e) {}
        r.put("name", n == null ? "" : n);
        call.resolve(r);
    }

    private void stopServer() {
        try { if (server != null) server.close(); } catch (Exception e) {}
        server = null;
    }

    @PluginMethod
    public void stopHost(PluginCall call) {
        stopServer();
        call.resolve();
    }

    @PluginMethod
    public void scan(PluginCall call) {
        BluetoothAdapter ad = adapter();
        if (ad == null) { call.reject("nobt"); return; }
        JSArray paired = new JSArray();
        try {
            Set<BluetoothDevice> bs = ad.getBondedDevices();
            if (bs != null) for (BluetoothDevice d : bs) paired.put(dev(d));
        } catch (Exception e) {}
        if (rcv == null) {
            rcv = new BroadcastReceiver() {
                @Override
                public void onReceive(Context c, Intent i) {
                    String a = i.getAction();
                    try {
                        if (BluetoothDevice.ACTION_FOUND.equals(a)) {
                            BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
                            if (d != null) {
                                found.put(d.getAddress(), d);
                                notifyListeners("btFound", dev(d));
                            }
                        } else if (BluetoothAdapter.ACTION_DISCOVERY_FINISHED.equals(a)) {
                            notifyListeners("btScanEnd", new JSObject());
                            for (BluetoothDevice d : new ArrayList<>(found.values())) {
                                try { d.fetchUuidsWithSdp(); } catch (Exception e) {}
                            }
                        } else if (BluetoothDevice.ACTION_UUID.equals(a)) {
                            BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
                            Parcelable[] u = i.getParcelableArrayExtra(BluetoothDevice.EXTRA_UUID);
                            boolean h = false;
                            if (u != null) for (Parcelable p : u) {
                                String s = String.valueOf(p);
                                if (s.equalsIgnoreCase(UID.toString()) || s.equalsIgnoreCase(REV)) h = true;
                            }
                            if (d != null && h) {
                                JSObject o = dev(d);
                                o.put("host", true);
                                notifyListeners("btFound", o);
                            }
                        }
                    } catch (Exception e) {}
                }
            };
            IntentFilter f = new IntentFilter();
            f.addAction(BluetoothDevice.ACTION_FOUND);
            f.addAction(BluetoothAdapter.ACTION_DISCOVERY_FINISHED);
            f.addAction(BluetoothDevice.ACTION_UUID);
            ContextCompat.registerReceiver(getContext(), rcv, f, ContextCompat.RECEIVER_EXPORTED);
        }
        found.clear();
        boolean ok = false;
        try {
            if (ad.isDiscovering()) ad.cancelDiscovery();
            ok = ad.startDiscovery();
        } catch (Exception e) {}
        try {
            Set<BluetoothDevice> bs = ad.getBondedDevices();
            if (bs != null) for (BluetoothDevice d : bs) { try { d.fetchUuidsWithSdp(); } catch (Exception e) {} }
        } catch (Exception e) {}
        JSObject r = new JSObject();
        r.put("paired", paired);
        r.put("ok", ok);
        call.resolve(r);
    }

    @PluginMethod
    public void stopScan(PluginCall call) {
        try { BluetoothAdapter ad = adapter(); if (ad != null && ad.isDiscovering()) ad.cancelDiscovery(); } catch (Exception e) {}
        call.resolve();
    }

    @PluginMethod
    public void connect(PluginCall call) {
        final String addr = call.getString("addr", "");
        new Thread(() -> {
            BluetoothAdapter ad = adapter();
            if (ad == null) { call.reject("nobt"); return; }
            try { ad.cancelDiscovery(); } catch (Exception e) {}
            BluetoothDevice dv;
            try { dv = ad.getRemoteDevice(addr); } catch (Exception e) { call.reject("addr"); return; }
            String err = "";
            for (int k = 0; k < 2; k++) {
                BluetoothSocket s = null;
                try {
                    s = k == 0 ? dv.createInsecureRfcommSocketToServiceRecord(UID) : dv.createRfcommSocketToServiceRecord(UID);
                    s.connect();
                    Link l = add(s);
                    JSObject r = new JSObject();
                    r.put("id", l.id);
                    r.put("name", safeName(dv));
                    call.resolve(r);
                    return;
                } catch (Exception e) {
                    err = String.valueOf(e.getMessage());
                    try { if (s != null) s.close(); } catch (Exception x) {}
                }
            }
            call.reject("connect: " + err);
        }).start();
    }

    @PluginMethod
    public void send(PluginCall call) {
        final String id = call.getString("id", "");
        String d = call.getString("data", "");
        final Link l = links.get(id);
        if (l == null) { call.reject("gone"); return; }
        final byte[] b = (d.replace("\n", " ") + "\n").getBytes(StandardCharsets.UTF_8);
        tx.execute(() -> {
            try {
                synchronized (l) { l.out.write(b); l.out.flush(); }
            } catch (Exception e) {
                drop(id);
            }
        });
        call.resolve();
    }

    @PluginMethod
    public void close(PluginCall call) {
        drop(call.getString("id", ""));
        call.resolve();
    }

    @PluginMethod
    public void closeAll(PluginCall call) {
        stopServer();
        for (String id : new ArrayList<>(links.keySet())) drop(id);
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        stopServer();
        for (String id : new ArrayList<>(links.keySet())) drop(id);
        try { if (rcv != null) getContext().unregisterReceiver(rcv); } catch (Exception e) {}
    }
}
