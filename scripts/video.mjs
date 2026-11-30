import { spawn, spawnSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { once } from 'node:events';
import { browserSession } from './browser.mjs';
const args = process.argv.slice(2);
const options = {};
for(let i=0;i<args.length;i+=2) {
  if(!['--duration','--seed','--output'].includes(args[i]) || args[i+1] === undefined) throw new Error('Usage: npm run video -- --duration 60 --seed turtle-boids --output output/turtle-boids.mp4');
  options[args[i].slice(2)] = args[i+1];
}
const duration=Number(options.duration ?? 60), fps=30;
if(!Number.isFinite(duration)||duration<=0||duration>3600) throw new Error('duration must be > 0 and <= 3600 seconds');
if(spawnSync('ffmpeg',['-version'],{stdio:'ignore'}).status!==0) throw new Error('FFmpeg is required');
const output=resolve(options.output ?? 'output/turtle-boids.mp4');
await mkdir(dirname(output),{recursive:true});
const session=await browserSession({export:'1',seed:options.seed ?? 'turtle-boids'});
let encoder;
try {
  encoder=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-vcodec','png','-framerate',String(fps),'-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',output],{stdio:['pipe','ignore','inherit']});
  let pipeError;
  encoder.stdin.on('error',e=>{pipeError=e;});
  const done = new Promise((resolve,reject)=>{encoder.on('error',reject);encoder.on('close',code=>code===0?resolve():reject(new Error(`FFmpeg exit ${code}`)));});
  // Observe early rejection while frames are being generated.
  done.catch(()=>{});
  const count=Math.round(duration*fps);
  if(count<1) throw new Error('duration must contain at least one frame');
  for(let frame=0;frame<count;frame++) {
    const url=await session.page.evaluate(n=>{window.turtle.frame(n);return document.querySelector('canvas').toDataURL('image/png');},frame);
    if(pipeError) throw pipeError;
    if(!encoder.stdin.write(Buffer.from(url.split(',')[1],'base64'))) await once(encoder.stdin,'drain');
    if(frame%300===0) console.log(`Frame ${frame}/${count}`);
  }
  encoder.stdin.end(); await done;
  if(session.errors.length) throw new Error(session.errors.join('\n'));
  console.log(`Created ${output} (${count} frames, ${fps}fps)`);
} finally { if(encoder && encoder.exitCode===null) encoder.kill(); await session.close(); }
