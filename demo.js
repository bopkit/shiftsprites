// All controls edit local, invented display state. No polling or persistence.
;(()=>{
'use strict'
const byId = id => document.getElementById(id)
const canvas = byId('scene')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let selected = GameStudio.roster[0]
let state, paused = false
const buttons = new Map()
const studio = GameStudio.create({
  canvas,
  onSelect(nick) {
    if (nick) selected = GameStudio.roster.find(p => p.nick === nick)
    render()
  },
  onError() {
    canvas.hidden = true
    byId('message').hidden = false
  }
})

for (const p of GameStudio.roster) {
  const button = document.createElement('button')
  const light = document.createElement('i')
  light.setAttribute('aria-hidden','true')
  button.append(light,p.nick)
  button.onclick = () => studio.select(p.nick)
  byId('crew').append(button)
  buttons.set(p.nick,button)
}

function render() {
  if (!state) return
  const {available,running} = state
  const text = p => !available ? 'Unavailable' : running.includes(p.nick) ? 'On shift' : 'Off shift'
  for (const p of GameStudio.roster) {
    const b = buttons.get(p.nick)
    b.classList.toggle('on',running.includes(p.nick))
    b.setAttribute('aria-pressed',String(p === selected))
    b.setAttribute('aria-label',p.nick+' · '+p.role+' · '+text(p))
  }
  byId('name').textContent = selected.nick
  byId('role').textContent = selected.role+' · '+text(selected)
  byId('toggle').textContent = running.includes(selected.nick) ? 'End shift' : 'Start shift'
  byId('toggle').disabled = !available
  byId('connect').textContent = available ? 'Disconnect' : 'Reconnect'
  const status = available ? running.length+' of '+buttons.size+' on shift' : 'Activity unavailable'
  if (byId('status').textContent !== status) byId('status').textContent = status
}

const feed = ShiftSprites.createFeed([...buttons.keys()], next => {
  state = next
  studio.update(next)
  render()
})
function sample(running) {
  feed.update({checkedAt:Date.now(),running})
}
byId('toggle').onclick = () => {
  if (!feed.refresh().available) return
  const names = new Set(state.running)
  if (!names.delete(selected.nick)) names.add(selected.nick)
  sample([...names])
}
byId('connect').onclick = () => state.available ? feed.update(null) : sample([])

function syncMotion() {
  feed.refresh()
  studio.setOptions({visible:!document.hidden, paused, reduced:motion.matches})
  byId('pause').disabled = motion.matches
  byId('pause').textContent = motion.matches ? 'Motion off' : paused ? 'Resume' : 'Pause'
}
byId('pause').onclick = () => { paused = !paused; syncMotion() }
motion.addEventListener('change',syncMotion)
document.addEventListener('visibilitychange',syncMotion)
const observer = new ResizeObserver(studio.resize)
observer.observe(canvas)
window.addEventListener('pagehide',e=>{
  if (e.persisted) return
  observer.disconnect()
  feed.destroy()
  studio.destroy()
})
window.addEventListener('pageshow',syncMotion)

window.ShiftSpritesDemo = Object.freeze({update:feed.update, roster:GameStudio.roster})
sample(['Mizzle','Taffy','Glimmer'])
syncMotion()
})()
