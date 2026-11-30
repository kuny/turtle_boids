import {defaults,validate,type Config} from './config';
import {step,length,unit,add,type Boid} from './core';
export function random(seed:string){let s=2166136261;for(const ch of seed)s=Math.imul(s^ch.charCodeAt(0),16777619);return ()=>{s+=0x6D2B79F5;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
export function initial(c:Config):Boid[]{const r=random(c.seed);return Array.from({length:c.population},(_,id)=>{const p={x:r()*c.width,y:r()*c.height},angle=r()*Math.PI*2,speed=c.maxSpeed*(0.45+r()*0.45);return {id,p,v:{x:Math.cos(angle)*speed,y:Math.sin(angle)*speed},a:{x:0,y:0},phase:r()*8};});}
export function observe(bs:readonly Boid[]){const direction=bs.reduce((sum,b)=>add(sum,unit(b.v)),{x:0,y:0});return {population:bs.length,meanSpeed:bs.reduce((s,b)=>s+length(b.v),0)/bs.length,alignment:Math.min(1,length(direction)/bs.length)};}
export class Simulation {
 c:Config; boids:Boid[]; tick=0;
 constructor(c:Config=defaults){this.c=validate(c);this.boids=initial(this.c);}
 advance(){this.boids=step(this.boids,this.c);this.tick++;}
 frame(frame:number,fps=30){if(!Number.isInteger(frame)||frame<0||!Number.isFinite(fps)||fps<=0)throw new Error('Invalid frame/fps');const target=Math.floor(frame/fps/this.c.dt+1e-9);if(target<this.tick){this.boids=initial(this.c);this.tick=0;}while(this.tick<target)this.advance();}
}
