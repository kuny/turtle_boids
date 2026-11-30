import './style.css';
import {defaults,type Config} from './config';
import {Simulation} from './simulation';
import {loadSprites} from './animation';
import {render} from './renderer';
const params=new URLSearchParams(location.search),exporting=params.has('export'),canvas=document.querySelector('canvas')!;
if(exporting)document.body.classList.add('export');
let sim=new Simulation({...defaults,seed:params.get('seed')??defaults.seed});
declare global {interface Window {turtle:{ready:boolean,frame:(n:number)=>void,snapshot:()=>unknown}}}
async function start(){
 const sprites=await loadSprites(),draw=()=>render(canvas,sprites,sim);
 window.turtle={ready:true,frame:n=>{sim.frame(n);draw();},snapshot:()=>JSON.parse(JSON.stringify({tick:sim.tick,boids:sim.boids}))};draw();
 let previous=performance.now(),accumulator=0;
 if(!exporting){const loop=(now:number)=>{accumulator+=Math.min((now-previous)/1000,0.25);previous=now;while(accumulator>=sim.c.dt){sim.advance();accumulator-=sim.c.dt;}draw();requestAnimationFrame(loop);};requestAnimationFrame(loop);}
 if(params.has('dev')&&!exporting){const form=document.createElement('form');form.innerHTML='<h1>BOIDS / Studio</h1><p>Change parameters and restart a seeded experiment. Mean speed is measured in world units per second.</p>';
 for(const [key,value] of Object.entries(sim.c)){const label=document.createElement('label');label.textContent=key;const input=document.createElement('input');input.name=key;input.value=String(value);input.type=key==='seed'?'text':'number';input.step='any';input.required=true;label.append(input);form.append(label);}
 const button=document.createElement('button');button.textContent='Apply & restart';form.append(button);const message=document.createElement('p');message.setAttribute('role','status');form.append(message);
 form.onsubmit=e=>{e.preventDefault();try{const c=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,k==='seed'?String(v):Number(v)])) as Config;sim=new Simulation(c);accumulator=0;draw();message.textContent='Experiment restarted.';}catch(e){message.textContent=String(e);}};document.body.append(form);}
}
start().catch(e=>{const error=document.querySelector<HTMLParagraphElement>('#error')!;error.hidden=false;error.textContent=`Unable to load TURTLE BOIDS: ${e}`;});
