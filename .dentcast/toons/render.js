// Render a clip page to MP4 (no audio): PAGE=clip.html OUT=clip.mp4 node render.js
// Stills instead: PAGE=clip.html node render.js --still 0 4.5 9   (writes still_<t>.png)
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const page=path.resolve(process.env.PAGE||'template.html');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+page);await p.evaluate(()=>document.fonts.ready);
// Only the archived concert may use its example-local legacy card. New clips have no outro.
const archivedConcert=page===path.resolve(__dirname,'examples/concert/clip.html');
if(!archivedConcert && await p.evaluate(()=>typeof dentwoodCard==='function'||typeof dentwoodAt==='function')){
 await b.close();throw new Error('Standalone Dentiwood outro is retired for new clips.');
}
const a=process.argv.slice(2);
if(a[0]==='--still'){for(const t of a.slice(1)){await p.evaluate(t=>render(+t),t);await p.screenshot({path:`still_${t}.png`});}await b.close();return;}
const END=await p.evaluate(()=>END),FPS=30,S0=Math.round((+process.env.START||0)*FPS),N=Math.round((process.env.STOP?+process.env.STOP:END)*FPS); // START/STOP (s): render only one segment, README «رندر تکه‌ای»
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium','-movflags','+faststart',process.env.OUT||'clip.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=S0;i<N;i++){await p.evaluate(t=>render(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('frames',N);})();
