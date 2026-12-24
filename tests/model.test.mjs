import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {filter,bins,subset} from '../web/model.mjs'
const rows=JSON.parse(readFileSync('web/data/services.json'))
test('first-party and historical evidence for each event',()=>{
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
 for(const r of rows){
   assert.ok(r.sources.length && r.sources.every(url=>new URL(url).protocol==='https:'))
   assert.match(r.date,/^\d{4}(-\d\d(-\d\d)?)?$/)
   assert.ok(r.scope&&r.change&&r.after)
 }
})
test('do not conflate redirection with closure',()=>{
 assert.equal(filter(rows,'mixer','Closed').length,0)
 assert.equal(filter(rows,'MIXER','Redirected')[0].id,'mixer')
 assert.equal(filter(rows,'FONTS Creative','Renamed','Creative')[0].id,'typekit')
})
test('new year, repeated years and zero years',()=>{
 const d=[...rows,{date:'2030',name:'New'}]
 const groups=bins(d,d)
 assert.deepEqual(groups.at(-2),['2029',0])
 assert.equal(subset(d,'2030')[0].name,'New')
 assert.equal(groups.reduce((s,g)=>s+g[1],0),d.length)
})
