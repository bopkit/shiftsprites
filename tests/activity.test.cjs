const test = require('node:test')
const assert = require('node:assert/strict')
const {createFeed, TTL} = require('../activity.js')

function setup() {
  let timer = null, now = 800000
  const changes = []
  const clock = {
    Date:{now:()=>now},
    setTimeout(fn,ms){timer={fn,due:now+ms}},
    clearTimeout(){timer=null}
  }
  const feed = createFeed(['Skiff','Cinder'],s=>changes.push(s),clock)
  function advance(ms) {
    now+=ms
    if (timer && timer.due<=now) timer.fn()
  }
  return {feed,changes,advance,now}
}

test('full snapshots replace prior work and strip unneeded fields',()=>{
  const {feed,now} = setup()
  const input = {checkedAt:now-1,running:['Skiff','Skiff'],detail:'excluded'}
  const state = feed.update(input)
  input.running.length=0
  assert.deepEqual(state,{available:true,checkedAt:now-1,running:['Skiff']})
  assert.ok(Object.isFrozen(state.running))
  const idle = feed.update({checkedAt:now,running:[]})
  assert.equal(feed.update({checkedAt:now-1,running:['Cinder']}),idle)
  assert.equal(idle.available,true)
  assert.deepEqual(idle.running,[])
})
test('missing, stale, future and malformed examples cannot imply idle or work',()=>{
  const {feed,now}=setup()
  for (const s of [null,{}, {checkedAt:now-TTL,running:[]},{checkedAt:now+1,running:[]},
    {checkedAt:now,running:['unknown']},{checkedAt:now,running:'Skiff'}]) {
    assert.deepEqual(feed.update(s),{available:false,running:[]})
  }
})
test('expires independently of animation and replaces the prior deadline',()=>{
  const {feed,advance,now,changes}=setup()
  feed.update({checkedAt:now,running:['Skiff']})
  advance(TTL/2)
  feed.update({checkedAt:now+TTL/2,running:['Cinder']})
  advance(TTL/2)
  assert.deepEqual(changes.at(-1).running,['Cinder'])
  advance(TTL/2)
  assert.equal(changes.at(-1).available,false)
  feed.update({checkedAt:now+TTL*1.5,running:[]})
  feed.destroy()
  advance(TTL)
  assert.equal(changes.length,4)
})
