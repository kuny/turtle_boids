import type {Boid} from './core';
export const frameIndex=(phase:number)=>Math.floor(((phase%8)+8)%8);
export const direction=(b:Boid)=>b.v.x<0?'left':'right';
export async function loadSprites(){const load=async(name:string)=>{const img=new Image();img.src=`${import.meta.env.BASE_URL}sprites/${name}.png`;await img.decode();return img;};return {left:await Promise.all(Array.from({length:8},(_,i)=>load(`left-${i}`))),right:await Promise.all(Array.from({length:8},(_,i)=>load(`right-${i}`)))};}
export type Sprites=Awaited<ReturnType<typeof loadSprites>>;
