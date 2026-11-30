import type {Config} from './config';
export type Vec={x:number,y:number};
export type Boid={id:number,p:Vec,v:Vec,a:Vec,phase:number};
export const add=(a:Vec,b:Vec):Vec=>({x:a.x+b.x,y:a.y+b.y});
export const mul=(a:Vec,s:number):Vec=>({x:a.x*s,y:a.y*s});
export const length=(a:Vec)=>Math.hypot(a.x,a.y);
export const unit=(a:Vec):Vec=>length(a)>0?mul(a,1/length(a)):{x:0,y:0};
export const limit=(a:Vec,max:number):Vec=>length(a)>max?mul(unit(a),max):{...a};
export const wrap=(n:number,size:number)=>((n%size)+size)%size;
export const delta=(a:Vec,b:Vec,c:Pick<Config,'width'|'height'>):Vec=>({x:(b.x-a.x)-Math.round((b.x-a.x)/c.width)*c.width,y:(b.y-a.y)-Math.round((b.y-a.y)/c.height)*c.height});
export function neighbors(b:Boid,all:readonly Boid[],c:Config){return all.filter(n=>n.id!==b.id&&length(delta(b.p,n.p,c))<c.radius).sort((a,b)=>a.id-b.id);}
const steer=(target:Vec,v:Vec,c:Config)=>length(target)===0?{x:0,y:0}:limit(add(mul(unit(target),c.maxSpeed),mul(v,-1)),c.maxAcceleration);
export function forces(b:Boid,all:readonly Boid[],c:Config){
  let separation:Vec={x:0,y:0},alignment:Vec={x:0,y:0},cohesion:Vec={x:0,y:0};
  const near=neighbors(b,all,c);
  for(const n of near){const d=delta(b.p,n.p,c), dist=length(d);
    alignment=add(alignment,n.v);cohesion=add(cohesion,d);
    if(dist<c.separationDistance){
      if(dist>1e-9) separation=add(separation,mul(d,-1/(dist*dist)));
      else {const angle=((Math.min(b.id,n.id)*73856093+Math.max(b.id,n.id)*19349663)%6283)/1000; separation=add(separation,mul({x:Math.cos(angle),y:Math.sin(angle)},b.id<n.id?1:-1));}
    }
  }
  return {separation:steer(separation,b.v,c),alignment:near.length?steer(alignment,b.v,c):{x:0,y:0},cohesion:steer(cohesion,b.v,c)};
}
export function step(all:readonly Boid[],c:Config):Boid[]{return all.map(b=>{
  const f=forces(b,all,c),a=limit(add(add(mul(f.separation,c.separation),mul(f.alignment,c.alignment)),mul(f.cohesion,c.cohesion)),c.maxAcceleration);
  const v=limit(add(b.v,mul(a,c.dt)),c.maxSpeed),p=add(b.p,mul(v,c.dt));
  return {id:b.id,p:{x:wrap(p.x,c.width),y:wrap(p.y,c.height)},v,a,phase:(b.phase+c.dt*c.animationSpeed*length(v)/c.maxSpeed)%8};
});}
