// ShiftSprites · a local display adapter. This module never starts or finishes jobs.
;(()=>{
'use strict'
const TTL = 120_000
const unavailable = Object.freeze({available:false, running:Object.freeze([])})

function createFeed(names, onChange, clock = globalThis) {
  const allowed = new Set(names)
  let newest = 0
  let timer = null
  let closed = false
  let current = unavailable

  function publish(next) {
    clock.clearTimeout(timer)
    timer = null
    current = next
    if (next.available) {
      timer = clock.setTimeout(() => publish(unavailable), next.checkedAt + TTL - clock.Date.now())
    }
    onChange(current)
    return current
  }

  function update(snapshot) {
    if (closed) return current
    if (!snapshot) return publish(unavailable)
    const {checkedAt, running} = snapshot
    const now = clock.Date.now()
    if (!Number.isSafeInteger(checkedAt) || checkedAt <= 0 || checkedAt > now) {
      return publish(unavailable)
    }
    if (checkedAt < newest) return current
    if (now - checkedAt >= TTL || !Array.isArray(running) ||
        Array.from(running).some(name => !allowed.has(name))) {
      return publish(unavailable)
    }
    newest = checkedAt
    return publish(Object.freeze({
      available:true, checkedAt, running:Object.freeze([...new Set(running)])
    }))
  }

  function refresh() {
    if (!closed && current.available && clock.Date.now() - current.checkedAt >= TTL) {
      publish(unavailable)
    }
    return current
  }

  function destroy() {
    closed = true
    clock.clearTimeout(timer)
  }
  return Object.freeze({update, refresh, destroy})
}

const api = Object.freeze({createFeed, TTL})
if (typeof module !== 'undefined' && module.exports) module.exports = api
else window.ShiftSprites = api
})()
