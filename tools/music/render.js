// Records the loops in compose.html to raw audio. Usage: node render.js OUTDIR  (needs playwright and Chrome)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{const out=process.argv[2];
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']}),p=await b.newPage();await p.goto('file://'+path.join(__dirname,'compose.html'));
for(const k of['plains','town','cave','battle','boss']){const r=await p.evaluate(k=>record(k),k);fs.writeFileSync(path.join(out,k+'.f32'),Buffer.from(r.data,'base64'));fs.writeFileSync(path.join(out,k+'.txt'),String(r.loop));console.log(k,r.loop.toFixed(2)+'s')}await b.close()})();
