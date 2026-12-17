import { env } from "cloudflare:workers";
import { skills, teaching, activities, notes, improvementPriorities, INSTRUMENT_VERSION, LEGACY_VERSION } from "../../../lib/survey";
export const dynamic = "force-dynamic";
const json = (status:number, data:unknown) => Response.json(data, {status,headers:{"Cache-Control":"no-store"}});
const object = (v:unknown):v is Record<string,unknown> => typeof v==="object" && v!==null && !Array.isArray(v);
function ratingMap(value:unknown, keys: readonly string[]) {
  if (!object(value) || Object.keys(value).some(k=>!keys.includes(k))) return null;
  for (const v of Object.values(value)) if (v!==null && !(typeof v==="number" && Number.isInteger(v) && v>=1 && v<=5)) return null;
  return value;
}
async function equalSecret(a:string,b:string) {
  const digest=async(s:string)=>new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
  const x=await digest(a),y=await digest(b); let diff=0;
  for(let i=0;i<x.length;i++)diff|=x[i]^y[i];
  return diff===0;
}
export async function POST(req:Request) {
  if (!env.DB || !env.CLASS_CODE || env.CLASS_CODE.length<12) return json(503,{error:"Survey is not configured."});
  if (!(req.headers.get("content-type")||"").startsWith("application/json")) return json(415,{error:"Unsupported request."});
  if (Number(req.headers.get("content-length")||0)>20000) return json(413,{error:"Submission too long."});
  let data:unknown;
  try {
    const text=await req.text(); if(text.length>20000) return json(413,{error:"Submission too long."});
    data=JSON.parse(text);
  } catch {return json(400,{error:"Invalid submission."});}
  if(!object(data)) return json(400,{error:"Invalid submission."});
  if(typeof data.code!=="string" || data.code.length>128 || !(await equalSecret(data.code.trim(),env.CLASS_CODE)))return json(403,{error:"Incorrect class code / 課堂代碼不正確。"});
  const keys=skills.map(([k])=>k), before=ratingMap(data.before,keys), now=ratingMap(data.now,keys), ratings=ratingMap(data.ratings,teaching.map(([k])=>k));
  if(!before||!now||!ratings) return json(422,{error:"Invalid ratings."});
  if(!Array.isArray(data.activities)||data.activities.length>activities.length||data.activities.some(v=>!activities.some(([k])=>k===v))) return json(422,{error:"Invalid activities."});
  if(!object(data.comments)||Object.keys(data.comments).some(k=>!notes.some(([n])=>n===k))||Object.values(data.comments).some(v=>typeof v!=="string"||v.length>1500)) return json(422,{error:"Invalid comments."});
  const version=data.instrumentVersion===undefined?LEGACY_VERSION:data.instrumentVersion;
  if(version!==LEGACY_VERSION&&version!==INSTRUMENT_VERSION) return json(422,{error:"Invalid survey version."});
  const priorities=data.improvements===undefined&&version===LEGACY_VERSION?[]:data.improvements;
  if(!Array.isArray(priorities)||priorities.length>3||priorities.some(v=>!improvementPriorities.some(([k])=>k===v))||(priorities.includes("none")&&priorities.length>1))return json(422,{error:"Select up to three improvement priorities, or no changes."});
  const comments=Object.fromEntries(Object.entries(data.comments).map(([k,v])=>[k,(v as string).trim()]));
  const day=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  try{
    await env.DB.prepare("INSERT INTO feedback (id,submitted_date,before_ratings,now_ratings,teaching_ratings,activities,comments,instrument_version,improvement_priorities) VALUES (?,?,?,?,?,?,?,?,?)").bind(crypto.randomUUID(),day,JSON.stringify(before),JSON.stringify(now),JSON.stringify(ratings),JSON.stringify([...new Set(data.activities)]),JSON.stringify(comments),version,JSON.stringify([...new Set(priorities)])).run();
    return json(201,{received:true});
  }catch{return json(503,{error:"Unable to save response. Please try again."});}
}
