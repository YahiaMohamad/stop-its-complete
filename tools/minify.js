// يصغّر ويلخبط كود اللعبة قبل بناء الـAPK (صعب يتقري أو يتعدّل)
const fs=require('fs');const esbuild=require(process.argv[3]||'esbuild');
const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
const i=s.lastIndexOf('<script>'),j=s.lastIndexOf('</script>');
const code=s.slice(i+8,j);
const out=esbuild.transformSync(code,{minify:true,target:'es2020',legalComments:'none',charset:'utf8'}).code;
s=s.slice(0,i+8)+out+s.slice(j);
s=s.replace(/<style>([\s\S]*?)<\/style>/,(m,c)=>'<style>'+esbuild.transformSync(c,{loader:'css',minify:true,charset:'utf8'}).code+'</style>');
fs.writeFileSync(f,s);console.log('minified',code.length,'->',out.length);
