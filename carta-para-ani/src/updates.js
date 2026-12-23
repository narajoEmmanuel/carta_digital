// A release is identified by the production build, not by the phone's clock.
export function monitorReleases({doc=document, win=window, request=fetch, refresh=()=>location.reload()}={}){
  const current = doc.querySelector('meta[name="ani-build"]')?.content
  if(!current || win.self !== win.top) return () => {}
  let running = false, stopped = false, reloading = false
  const safe = () => !stopped && !reloading && !doc.hidden && !doc.querySelector('dialog[open]')
  async function check(){
    if(running || !safe()) return
    running = true
    const controller = new AbortController()
    const timeout = win.setTimeout(()=>controller.abort(), 8000)
    try {
      const response = await request('./index.html', {cache:'no-store',signal:controller.signal})
      if(!response.ok) return
      const html = await response.text()
      const latest = html.match(/<meta name="ani-build" content="([a-zA-Z0-9_-]+)"/)?.[1]
      if(latest && latest !== current && safe()){
        reloading = true
        refresh()
      }
    } catch { /* Keep the open letter usable during a network interruption. */ }
    finally {win.clearTimeout(timeout);running=false}
  }
  const interval=win.setInterval(check,60000)
  const events=[[doc,'visibilitychange'],[doc,'close'],[win,'pageshow'],[win,'online']]
  for(const [target,event] of events)target.addEventListener(event,check,true)
  return ()=>{
    stopped=true
    win.clearInterval(interval)
    for(const [target,event] of events)target.removeEventListener(event,check,true)
  }
}
