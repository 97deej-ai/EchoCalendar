export type SchoolActivity='kindergarten'|'daycare'|'home'|'none';
export type SchoolBreak={id:string,start:string,end:string,activity:'daycare'|'home'|'none',scope:'school'|'all',note:string};
export const breakPrefix='olivia_school_break_';
export function readSchoolBreaks(settings:Record<string,string>):SchoolBreak[]{
 const out:SchoolBreak[]=[];
 for(const [key,value] of Object.entries(settings)){
  if(!key.startsWith(breakPrefix)||!value)continue;
  try{const b=JSON.parse(value);if(/^\d{4}-\d{2}-\d{2}$/.test(b.start)&&/^\d{4}-\d{2}-\d{2}$/.test(b.end)&&b.start<=b.end&&['daycare','home','none'].includes(b.activity)&&['school','all'].includes(b.scope))out.push({...b,id:key.slice(breakPrefix.length),note:typeof b.note==='string'?b.note:''});}catch{}
 }
 return out.sort((a,b)=>a.start.localeCompare(b.start)||a.id.localeCompare(b.id));
}
export function resolveSchoolActivity(date:string,normal:SchoolActivity,override:SchoolActivity|undefined,breaks:SchoolBreak[]):SchoolActivity{
 if(override)return override;
 if(normal==='none'||normal==='home')return normal;
 const matches=breaks.filter(b=>b.start<=date&&date<=b.end&&(b.scope==='all'||normal==='kindergarten'));
 return matches.length?matches[matches.length-1].activity:normal;
}
