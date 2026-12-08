package com.stopitscomplete.game;

/* 🎤 الكتابة بالصوت: مكتوبة بواجهات أندرويد نفسها (SpeechRecognizer) من غير مكتبة خارجية.
   listen  = يسمع جوه اللعبة ويبعت أحداث "voice": {t:'start'|'partial'|'final'|'error'|'end', text, code}
   popup   = شاشة جوجل للكلام (أضمن طريقة على أي موبايل)، بترجع {text}
   status  = {available, popup}  ·  stop = وقف السمع */

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.ArrayList;

@CapacitorPlugin(name = "StopVoice", permissions = { @Permission(alias = "mic", strings = { Manifest.permission.RECORD_AUDIO }) })
public class StopVoicePlugin extends Plugin {
    private SpeechRecognizer sr;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private String lastText = "";
    private int session = 0;

    private Intent intent(String lang) {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getContext().getPackageName());
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1500);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1200);
        i.putExtra(RecognizerIntent.EXTRA_PROMPT, "اتكلم…");
        return i;
    }

    private void emit(String t, String text, int code) {
        JSObject o = new JSObject();
        o.put("t", t);
        if (text != null) o.put("text", text);
        o.put("code", code);
        notifyListeners("voice", o);
    }

    private boolean hasPopup() {
        try {
            return !getContext().getPackageManager().queryIntentActivities(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH), 0).isEmpty();
        } catch (Exception e) {
            return false;
        }
    }

    @PluginMethod
    public void status(PluginCall call) {
        JSObject o = new JSObject();
        o.put("available", SpeechRecognizer.isRecognitionAvailable(getContext()));
        o.put("popup", hasPopup());
        o.put("perm", getPermissionState("mic") == PermissionState.GRANTED);
        call.resolve(o);
    }

    @PluginMethod
    public void listen(PluginCall call) {
        if (getPermissionState("mic") != PermissionState.GRANTED) {
            requestPermissionForAlias("mic", call, "permCb");
            return;
        }
        doListen(call);
    }

    @PermissionCallback
    private void permCb(PluginCall call) {
        if (getPermissionState("mic") != PermissionState.GRANTED) {
            call.reject("perm");
            return;
        }
        doListen(call);
    }

    private void kill() {
        if (sr != null) {
            try { sr.cancel(); } catch (Exception e) {}
            try { sr.destroy(); } catch (Exception e) {}
            sr = null;
        }
    }

    private void doListen(PluginCall call) {
        final String lang = call.getString("lang", "ar-EG");
        ui.post(() -> {
            kill();
            if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
                call.reject("unavailable");
                return;
            }
            final int my = ++session;
            lastText = "";
            try {
                sr = SpeechRecognizer.createSpeechRecognizer(getActivity());
                sr.setRecognitionListener(new RecognitionListener() {
                    public void onReadyForSpeech(Bundle b) { if (my == session) emit("start", null, 0); }
                    public void onBeginningOfSpeech() {}
                    public void onRmsChanged(float v) {}
                    public void onBufferReceived(byte[] b) {}
                    public void onEndOfSpeech() {}
                    public void onEvent(int t, Bundle b) {}
                    public void onPartialResults(Bundle b) {
                        if (my != session) return;
                        ArrayList<String> m = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        if (m != null && !m.isEmpty() && m.get(0) != null && m.get(0).trim().length() > 0) {
                            lastText = m.get(0);
                            emit("partial", lastText, 0);
                        }
                    }
                    public void onResults(Bundle b) {
                        if (my != session) return;
                        ArrayList<String> m = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                        String t = (m != null && !m.isEmpty() && m.get(0) != null) ? m.get(0) : lastText;
                        emit("final", t, 0);
                        emit("end", null, 0);
                        kill();
                    }
                    public void onError(int code) {
                        if (my != session) return;
                        if (lastText.length() > 0) emit("final", lastText, 0);
                        else emit("error", null, code);
                        emit("end", null, code);
                        kill();
                    }
                });
                sr.startListening(intent(lang));
                call.resolve();
            } catch (Exception e) {
                kill();
                call.reject("start:" + e.getMessage());
            }
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        ui.post(() -> {
            if (sr != null) {
                try { sr.stopListening(); } catch (Exception e) {}
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        ui.post(() -> {
            session++;
            kill();
            call.resolve();
        });
    }

    @PluginMethod
    public void popup(PluginCall call) {
        if (!hasPopup()) {
            call.reject("nopopup");
            return;
        }
        ui.post(() -> {
            session++;
            kill();
            try {
                startActivityForResult(call, intent(call.getString("lang", "ar-EG")), "popupCb");
            } catch (Exception e) {
                call.reject("popup:" + e.getMessage());
            }
        });
    }

    @ActivityCallback
    private void popupCb(PluginCall call, ActivityResult r) {
        if (call == null) return;
        JSObject o = new JSObject();
        String t = "";
        if (r.getResultCode() == Activity.RESULT_OK && r.getData() != null) {
            ArrayList<String> m = r.getData().getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
            if (m != null && !m.isEmpty() && m.get(0) != null) t = m.get(0);
        }
        o.put("text", t);
        call.resolve(o);
    }

    @Override
    protected void handleOnDestroy() {
        kill();
    }
}
