export function filter(rows,q='',kind='',category=''){
 const words=q.trim().toLowerCase().split(/\s+/)
 return rows.filter(r=>(!kind||kind===r.outcome)&&(!category||category===r.section)&&
 words.every(w=>[r.name,r.section,r.change,r.after,r.scope,r.date].join(' ').toLowerCase().includes(w)))
}
export function bins(all,filtered){
 const years=all.map(r=>Number(r.date.slice(0,4)))
 const start=Math.min(...years)
 return Array.from({length:Math.max(...years)-start+1},(_,i)=>{
   const year=String(i+start)
   return [year,filtered.filter(r=>r.date.startsWith(year)).length]
 })
}
export const subset=(rows,year)=>rows.filter(r=>r.date.startsWith(year)).sort((a,b)=>a.name.localeCompare(b.name))

// Curated paths are subsets. Always use the dates in the underlying records.
export function itinerary(rows,trail){
 if(!trail)return rows
 const included=new Set(trail.services)
 return rows.filter(r=>included.has(r.id)).sort((a,b)=>a.date.localeCompare(b.date))
}
