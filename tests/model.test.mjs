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
import {itinerary} from '../web/model.mjs'
const settings=JSON.parse(readFileSync('web/data/settings.json'))
test('story IDs and services are unique, linked and sorted by change date',()=>{
 assert.equal(settings.trails.length,new Set(settings.trails.map(t=>t.id)).size)
 for(const trail of settings.trails){
   const ids=itinerary(rows,trail)
   assert.ok(ids.length>1)
   assert.equal(ids.length,trail.services.length)
   assert.deepEqual(ids.map(r=>r.date),ids.map(r=>r.date).sort())
 }
 const chat=settings.trails.find(t=>t.id==='buddies')
 assert.equal(itinerary(rows,chat)[0].id,'msn-messenger')
 assert.deepEqual(itinerary([...rows,{id:'earlier',date:'2006'}],{services:['aim','earlier']}).map(r=>r.id),['earlier','aim'])
})
test('separate Yahoo Groups milestones survive filtering',()=>{
 const groups=filter(rows,'Yahoo Groups').filter(r=>r.name.startsWith('Yahoo Groups'))
 assert.deepEqual(groups.map(r=>[r.outcome,r.date]),[['Limited','2019-12-14'],['Closed','2020-12-15']])
})
