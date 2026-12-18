const {hostname,pathname,search,hash}=location
const root=pathname==='/'||pathname==='/index.html'
if(root && hostname==='lab.zrayswrld8.cn'){
  location.replace('https://zray-states-of-me.palehedgehog2.chatgpt.site/lab/index.html'+search+hash)
}else if(root && /^(music|portfolio)\.zrayswrld8\.cn$/.test(hostname)){
  location.replace((hostname.startsWith('music.')?'/music':'/design')+search+hash)
}else if(root&&!new URLSearchParams(search).has('scroll')&&!new URLSearchParams(search).has('classic')){
  const style=document.createElement('style')
  style.textContent="\n*{box-sizing:border-box}body{background:#f5f3ed;margin:0;font:13px Arial,sans-serif;color:#111;overflow:hidden;user-select:none}canvas{position:absolute;inset:0;touch-action:none;cursor:grab;margin:auto}canvas:active{cursor:grabbing}#intro{width:51.77vmin;height:auto;pointer-events:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:10px}header,footer{display:flex;align-items:center;justify-content:space-between;position:fixed;left:4vw;right:4vw;transition:opacity .5s;pointer-events:none}header{top:4vh}footer{bottom:4vh}button,nav{pointer-events:auto}button{transition:.25s}button:hover{opacity:.55}header img{width:39px}#brand{display:flex;align-items:center;gap:12px;font-weight:700;letter-spacing:-.5px;font-size:16px}nav{display:flex;gap:2vw}nav button{font-size:14px;position:relative}nav button:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--c);margin-right:7px;opacity:0}nav button[aria-current=true]:before,nav button:hover:before{opacity:1}footer{font:12px monospace}#num{letter-spacing:1px}#hint{color:#65645e;font:12px system-ui;letter-spacing:1px}#ctrl{display:flex;gap:10px}#ctrl button{width:41px;height:41px;border:1px solid #19191966;border-radius:50%;font:17px Arial;padding:0}#ctrl button:hover{background:black;color:white;opacity:1}body.quiet header,body.quiet footer{opacity:0}body.quiet button,body.quiet nav{pointer-events:none}#audio[hidden]{display:none}\n@media(max-width:660px){header{flex-direction:column;gap:8px;top:2vh}nav{gap:0}nav button{font-size:12px;padding:9px}#brand{font-size:14px}#hint{position:absolute;bottom:65px;width:100%;text-align:center;font-size:10px}footer{bottom:3vh}#intro{width:51.77vmin}}\n#lab{pointer-events:auto;display:inline-block;font:500 14px Arial;color:#384516;text-decoration:none;border-bottom:1px solid #94a550;padding:6px 0}body.quiet #lab{visibility:hidden}#lab:hover{color:#799418}@media(max-width:660px){#lab{font-size:12px;padding:3px 0}}\n"+'#go{position:fixed;bottom:14vh;left:50%;transform:translateX(-50%)}#go a{font:13px Arial;color:#333;text-decoration:none;border-bottom:1px solid;padding:5px}body.quiet #go{display:none}'
  document.head.append(style)
  document.body.removeAttribute('style')
  document.body.className='quiet'
  document.body.innerHTML="<canvas id=air style=\"pointer-events:none\"></canvas><canvas id=scene></canvas><canvas id=intro width=640 height=640></canvas>\n<header><button id=brand title=\"重播开场\"><img src=/wrld/logo.png>ZRay’s Wrld</button><nav></nav><a id=\"lab\" href=\"https://zray-states-of-me.palehedgehog2.chatgpt.site/lab/index.html\">Eco Lab ↗</a></header><div id=\"go\"></div>\n<footer><div id=num></div><div id=hint>拖动旋转　·　滚动切换</div><div id=ctrl><button id=audio hidden title=\"节拍试听\">♫</button><button id=pause title=\"暂停动画\">Ⅱ</button><button id=next title=\"下一形态\">→</button></div></footer>\n\n"
  const links=[['/?scroll=career','关于我'],['/music','进入音乐'],['/design','查看作品'],['https://zray-states-of-me.palehedgehog2.chatgpt.site/lab/index.html','进入 Eco Lab']]
  const nav=document.querySelector('nav'),go=document.querySelector('#go')
  function syncLink(){
    const i=[...nav.children].findIndex(b=>b.getAttribute('aria-current')==='true')
    if(i<0)return
    const a=document.createElement('a')
    a.href=links[i][0]
    a.textContent=links[i][1]+' ↗'
    go.replaceChildren(a)
  }
  new MutationObserver(syncLink).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current']})
  const script=document.createElement('script')
  script.type='module'
  script.src='/wrld/orbit.js'
  document.body.append(script)
}else{
  document.body.removeAttribute('style')
  const style=document.createElement('link')
  style.rel='stylesheet'
  style.href='https://cdn.jsdelivr.net/npm/jquery.timelinr@1.0.0/css/style.css'
  document.head.append(style)
  const load=src=>new Promise(resolve=>{
    const script=document.createElement('script')
    script.onload=script.onerror=resolve
    script.src=src
    document.head.append(script)
  })
  load('https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js')
    .then(()=>load('https://cdn.jsdelivr.net/npm/jquery.timelinr@1.0.0/js/jquery.timelinr.min.js'))
    .then(()=>import('./main.js'))
}
