import test from 'node:test'
import assert from 'node:assert/strict'
import {monitorReleases} from '../src/updates.js'
function harness(){
 let updated=0, modal=false, latest='one', check
 const doc=new EventTarget(), win=new EventTarget()
 doc.querySelector=q=>q.startsWith('meta')?{content:'one'}:modal
 win.setInterval=fn=>{check=fn;return 1}
 Object.assign(win,{setTimeout,clearTimeout,clearInterval})
 const stop=monitorReleases({doc,win,request:async()=>{
   if(!latest)throw Error('offline')
   return {ok:true,text:async()=>'<meta name="ani-build" content="'+latest+'">'}
 },refresh:()=>updated++})
 return {check,doc,stop,modal:v=>modal=v,version:v=>latest=v,count:()=>updated}
}
test('Only reload a new release once, when visible and back at home',async()=>{
 const h=harness()
 await h.check();assert.equal(h.count(),0)
 h.version('two');h.modal(true);await h.check();assert.equal(h.count(),0)
 h.modal(false);h.doc.hidden=true;await h.check();assert.equal(h.count(),0)
 h.doc.hidden=false;await h.check();await h.check();assert.equal(h.count(),1)
 h.stop()
})
test('Offline errors and an open dialog during the request do not interrupt reading',async()=>{
 const h=harness()
 h.version(null);await h.check()
 h.version('two');const promise=h.check();h.modal(true);await promise
 assert.equal(h.count(),0)
 h.modal(false);await h.check();assert.equal(h.count(),1)
 h.stop()
})
