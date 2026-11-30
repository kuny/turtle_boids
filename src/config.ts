export const defaults = {population:120,width:928,height:1320,spriteSize:38,radius:105,separationDistance:36,separation:1.6,alignment:0.85,cohesion:0.65,maxSpeed:72,maxAcceleration:65,dt:1/60,animationSpeed:11,seed:'turtle-boids'};
export type Config = typeof defaults;
export function validate(c:Config):Config {
  for(const [key,value] of Object.entries(c)) if(key!=='seed' && (typeof value!=='number'||!Number.isFinite(value)||value<0)) throw new Error(`${key}: finite nonnegative number required`);
  for(const key of ['width','height','spriteSize','radius','maxSpeed','maxAcceleration','dt'] as const) if(c[key]<=0) throw new Error(`${key}: positive number required`);
  if(!Number.isInteger(c.population)||c.population<1||c.population>1000) throw new Error('population: integer 1–1000 required');
  if(c.dt>1) throw new Error('dt must be ≤ 1');
  return {...c};
}
