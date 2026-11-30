import type {Simulation} from './simulation';
import {observe} from './simulation';
import {direction,frameIndex,type Sprites} from './animation';
export function render(canvas:HTMLCanvasElement,sprites:Sprites,sim:Simulation){
 const ctx=canvas.getContext('2d')!;ctx.save();ctx.scale(canvas.width/1080,canvas.height/1920);ctx.fillStyle='#fff';ctx.fillRect(0,0,1080,1920);ctx.fillStyle='#141414';ctx.textAlign='left';
 ctx.font='500 23px Arial';ctx.fillText('A STUDY OF COLLECTIVE LIFE',76,92);ctx.font='bold 94px Arial';ctx.fillText('TURTLE BOIDS',71,204);
 const c=sim.c,scale=Math.min(928/c.width,1320/c.height),left=(1080-c.width*scale)/2,top=303+(1320-c.height*scale)/2;
 ctx.save();ctx.beginPath();ctx.rect(left,top,c.width*scale,c.height*scale);ctx.clip();
 for(const b of sim.boids){const img=sprites[direction(b)][frameIndex(b.phase)],h=c.spriteSize,w=h*img.width/img.height;
 for(const dx of [-c.width,0,c.width])for(const dy of [-c.height,0,c.height]){const x=b.p.x+dx,y=b.p.y+dy;if(x+w/2<0||x-w/2>c.width||y+h/2<0||y-h/2>c.height)continue;ctx.drawImage(img,left+(x-w/2)*scale,top+(y-h/2)*scale,w*scale,h*scale);}}
 ctx.restore();ctx.strokeStyle='#222';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(76,1713);ctx.lineTo(1004,1713);ctx.stroke();
 const stats=observe(sim.boids);[['POPULATION',String(stats.population).padStart(3,'0')],['MEAN SPEED',stats.meanSpeed.toFixed(1)],['ALIGNMENT',stats.alignment.toFixed(3)]].forEach(([label,value],i)=>{const x=76+i*928/3;ctx.font='20px Arial';ctx.fillText(label,x,1760);ctx.font='38px monospace';ctx.fillText(value,x,1813);});
 ctx.font='23px Arial';ctx.fillText('Atelier Kame',76,1877);ctx.textAlign='right';ctx.font='18px Arial';ctx.fillText("CRAIG REYNOLDS’ BOIDS",1004,1877);ctx.restore();
}
