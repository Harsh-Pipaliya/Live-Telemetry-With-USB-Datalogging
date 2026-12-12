import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Activity,Axis3D,Rotate3d,Disc3,Radio,Maximize,Minimize,Pause,Play,SlidersHorizontal,
  Gauge,Signal,ChevronDown,ChartNoAxesCombined,X,RotateCcw,TriangleAlert,Box,MonitorPlay} from 'lucide-react'
import {makeCar} from './car.js'
import './theme.css'

const mint='#5ce5c3', amber='#f7b568', blue='#79adff', lilac='#b29cf9'
const angles=['Wheel Angle-L','Steering Angle','Wheel Angle-R','Roll','Pitch']
const names={'Wheel Angle-L':'Left wheel','Wheel Angle-R':'Right wheel','Steering Angle':'Steering',
  'Front BPT':'Front BPT','Rear BPT':'Rear BPT','Coolant Inlet':'Coolant inlet','Coolant Outlet':'Coolant outlet','Coolant Flow':'Coolant flow'}
const leftGroups=[
  {name:'Acceleration',icon:Axis3D,fields:['Accel X','Accel Y','Accel Z'],color:mint},
  {name:'Angular velocity',icon:Rotate3d,fields:['Gyro X','Gyro Y','Gyro Z'],color:blue}
]
const rightGroups=[
  {name:'Brake pressure',icon:Disc3,fields:['Front BPT','Rear BPT'],color:amber},
  {name:'Powertrain',icon:Gauge,fields:['Battery','Coolant Flow','Coolant Inlet','Coolant Outlet'],color:lilac}
]
const featured=['Speed','Gear',...angles,...[...leftGroups,...rightGroups].flatMap(g=>g.fields)]
const unitMap={'deg(s)':'°','deg/s':'°/s','Bar':'bar'}
const unit=c=>unitMap[c?.unit]??c?.unit??''
const last=c=>c?.samples.at(-1)?.[1]
const title=c=>names[c?.name]||c?.name||'Channel'
const keyOf=c=>JSON.stringify([c.frame,c.start,c.name])
function fmt(value,places=1){
  if(value==null)return '—'
  return typeof value==='number'?value.toFixed(places):String(value)
}
const precision=c=>['Speed','Gear'].includes(c?.name)?0:c?.unit==='g'?3:2
const number=c=>fmt(last(c),precision(c))
const freshTitle=c=>c?.age==null?'Waiting for data':'Last sample '+fmt(c.age)+' s ago'
function useFeed(){
  const [data,setData]=useState(null)
  const [connected,setConnected]=useState(true)
  useEffect(()=>{
    let running=true,timer
    async function poll(){
      try{
        const reply=await fetch('/api/telemetry',{signal:AbortSignal.timeout(2500)})
        if(!reply.ok)throw Error('KYC unavailable')
        const next=await reply.json()
        if(running){setData(next);setConnected(true)}
      }catch{if(running)setConnected(false)}
      if(running)timer=setTimeout(poll,document.hidden?1200:250)
    }
    poll()
    return ()=>{running=false;clearTimeout(timer)}
  },[])
  return [data,connected]
}

// Optional browser-only preview. It cannot reach the serial links or KYC logs.
function preview(data){
  const now=Math.floor(performance.now()/250)/4+100
  const settings={
    'Speed':[83,41],'Gear':[3,2],'Battery':[12.5,.35],'Roll':[0,5.5],'Pitch':[0,3.3],
    'Steering Angle':[0,56],'Wheel Angle-R':[0,14],'Wheel Angle-L':[0,13],
    'Coolant Inlet':[62,4],'Coolant Outlet':[72,5],'Coolant Flow':[8,2],
    'Front BPT':[15,14],'Rear BPT':[11,10],'Accel Z':[1,.13]
  }
  const channels=data.channels.map((c,i)=>{
    const [base,scale]=settings[c.name]||[0,c.name.startsWith('Gyro')?26:.75]
    const steering=['Wheel Angle-L','Wheel Angle-R','Steering Angle'].includes(c.name)
    const samples=Array.from({length:180},(_,j)=>{
      const t=now-(179-j)*.25
      const wave=steering?Math.sin(t*1.3):.72*Math.sin(.51*t+i)+.22*Math.sin(1.17*t+i)+.06*Math.sin(3.29*t)
      const n=base+scale*wave
      return [t,c.name==='Gear'?Math.round(n):n]
    })
    return {...c,samples,fresh:true,age:0}
  })
  return {...data,channels,source:'Preview',pit:'Preview',port:'',car:null,usb:false,demo:false,
    rssi:-68+Math.round(Math.sin(now)*2),snr:8.75,pps:.8,bps:176,rawBps:473.6,noise:-104,
    packets:Math.floor(now*.8),loss:0,lost:0,crc:0,rejected:0,age:now%1.25,latency:null,records:null}
}

function Trend({points,color,large=false,mode='Lines',onHover,hover}){
  const valid=points.filter(p=>typeof p[1]==='number')
  if(!valid.length)return <div className="empty-line"/>
  const ys=valid.map(p=>p[1])
  let low=Math.min(...ys),high=Math.max(...ys)
  const span=high-low||Math.max(1,Math.abs(high)*.1)
  if(mode==='Bars'){
    const limit=Math.max(1,Math.abs(low),Math.abs(high))
    const end=ys.at(-1)
    const pct=100*end/limit
    return <div className={'bar '+(low<0?'split':'')}><i style={{background:color,
      left:low<0?Math.min(50,50+pct/2)+'%':0,width:(low<0?Math.abs(pct/2):pct)+'%'}}/></div>
  }
  if(mode==='Numbers')return <div/>
  const w=large?1000:132,h=large?140:36, pad=large?12:4
  const start=valid[0][0],duration=valid.at(-1)[0]-start
  const coords=valid.map(([t,y],i)=>[
    duration?w*(t-start)/duration:w,high===low?h/2:pad+(h-pad*2)*(high-y)/span
  ])
  const line=coords.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')
  const idx=hover==null?valid.length-1:coords.reduce((best,p,i)=>
    Math.abs(p[0]-hover*w)<Math.abs(coords[best][0]-hover*w)?i:best,0)
  const [x,y]=coords[idx]
  function move(e){
    const rect=e.currentTarget.getBoundingClientRect()
    onHover((e.clientX-rect.left)/rect.width)
  }
  const grad='shade'+color.slice(1)+(large?'main':'spark')
  return <div className={'trend '+(large?'big':'')} onPointerMove={large?move:null} onPointerLeave={large?()=>onHover(null):null}>
    <svg viewBox={'0 0 '+w+' '+h} preserveAspectRatio="none" aria-hidden="true">
      {large&&<defs><linearGradient id={grad} x2="0" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity=".26"/><stop offset="100%" stopColor={color} stopOpacity=".015"/>
      </linearGradient></defs>}
      {coords.length>1&&<>
        <polygon points={coords[0][0]+','+h+' '+line+' '+w+','+h} fill={large?'url(#'+grad+')':color} opacity={large?1:.09}/>
        <polyline points={line} fill="none" stroke={color} strokeWidth={large?2:1.6}
          vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"/>
      </>}
    </svg>
    <span className="point" style={{left:x/w*100+'%',top:y/h*100+'%',background:color}}/>
    {large&&hover!=null&&<div className="cursor" style={{left:x/w*100+'%'}}>
      <b style={{right:hover>.7?6:'auto'}}>{fmt(valid[idx][1],3)} · {fmt(valid[idx][0],2)}s</b>
    </div>}
  </div>
}

function Group({group,lookup,choose,mode,selected}){
  const available=group.fields.map(f=>lookup[f]).filter(Boolean)
  if(!available.length)return null
  const Icon=group.icon
  return <section className="panel group" style={{'--tone':group.color,flexGrow:available.length+.8}}>
    <h2><Icon size={17}/>{group.name}</h2>
    {available.map(c=><button key={c.id} className={'sensor '+(c.fresh?'':'stale ')+(c.id===selected?'selected':'')}
      onClick={()=>choose(c)} title={c.name+' · '+freshTitle(c)}>
      <span>{title(c)}</span><Trend mode={mode} points={c.samples.slice(-36)} color={group.color}/>
      <strong>{number(c)} <small>{unit(c)}</small></strong>
    </button>)}
  </section>
}

function Vehicle({lookup,choose,frozen}){
  const ref=useRef(), car=useRef()
  const [fallback,setFallback]=useState(false)
  const [view,setView]=useState('orbit')
  useEffect(()=>{
    try{car.current=makeCar(ref.current)}
    catch{setFallback(true)}
    return ()=>car.current?.dispose()
  },[])
  useEffect(()=>{car.current?.view(view)},[view])
  const values={}
  for(const name of ['Speed',...angles]){
    const sensor=lookup[name]
    if(sensor?.fresh && typeof last(sensor)==='number')values[name]=last(sensor)
  }
  if(frozen)values.Speed=0
  useEffect(()=>car.current?.update(values),[lookup,frozen])
  function primary(name){
    const c=lookup[name]
    return <button className={'primary '+(c?.fresh?'':'stale')} disabled={!c} title={freshTitle(c)} onClick={()=>choose(c)}>
      <span>{name}</span><b>{number(c)}</b> <small>{unit(c)}</small>
    </button>
  }
  return <section className="panel vehicle">
    <div className={'stage '+view}>
      <div className="floor"/>
      {fallback?<img alt="Formula car" src="/car.png" style={{transform:'rotate('+((values.Roll||0)*.45)+'deg)'}}/>:
        <canvas ref={ref} aria-label="Formula car, drag to orbit" title="Drag to orbit · Wheels show speed and steering · Body shows roll and pitch"/>}
      <div className="readouts">{primary('Speed')}{primary('Gear')}</div>
      {!fallback&&<div className="views">
        {['orbit','side','top'].map(v=><button key={v} onClick={()=>{setView(v);car.current?.view(v)}} className={view===v?'active':''}>
          {v==='orbit'&&<Box size={13}/>}{v==='orbit'?'3D':v}</button>)}
      </div>}
    </div>
    <div className="attitude">{angles.map(n=>{
      const c=lookup[n]
      return <button key={n} className={c?.fresh?'':'stale'} disabled={!c} onClick={()=>choose(c)} title={freshTitle(c)}>
        <span>{names[n]||n}</span><b>{number(c)}<small>{unit(c)}</small></b></button>
    })}</div>
  </section>
}

function History({channels,c,choose,count,setCount}){
  const [hover,setHover]=useState(null)
  const points=c?.samples.slice(-count)??[]
  const nums=points.map(p=>p[1]).filter(v=>typeof v==='number')
  const duration=points.length?points.at(-1)[0]-points[0][0]:0
  return <section className="panel history">
    <div className="history-head">
      <h2><ChartNoAxesCombined size={17}/>History</h2>
      <label className="selector"><select aria-label="History sensor" value={c?.id||''}
        onChange={e=>choose(channels.find(v=>v.id===e.target.value))}>
        {channels.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={13}/></label>
      <span className="summary">{nums.length>0&&<>Min <b>{fmt(Math.min(...nums),precision(c))}</b> Max <b>{fmt(Math.max(...nums),precision(c))}</b> {unit(c)}</>}</span>
      <div className="ranges">{[30,60,180].map(n=><button className={n===count?'active':''} key={n} onClick={()=>setCount(n)} title={'Last '+n+' samples'}>{n}</button>)} <small>pts</small></div>
    </div>
    <div className={'plot '+(nums.length?'measured':'')}>
      {nums.length>0&&<div className="y-axis">{[0,1,2].map(i=>{
        const max=Math.max(...nums),min=Math.min(...nums)
        return <span key={i}>{min===max&&i!==1?'':fmt(max-i*(max-min)/2,precision(c))}</span>
      })}</div>}
      {nums.length?<Trend large color={mint} points={points} hover={hover} onHover={setHover}/>:
       <span className="plot-empty">{points.length?String(last(c)??'No numeric values'):'Waiting for '+(c?.name||'sensor')+' data'}</span>}
    </div>
    <div className={'time '+(nums.length?'measured':'')}>{[0,1,2,3,4,5].map(n=><span key={n}>{n===5?'Latest':duration?fmt((n-5)*duration/5,1)+' s':''}</span>)}</div>
  </section>
}

function RadioStats({data}){
  const items=[
    ['RSSI',fmt(data.rssi,0),'dBm','Last valid packet signal strength'],
    ['SNR',fmt(data.snr),'dB','Last valid packet signal to noise ratio'],
    ['Noise floor',fmt(data.noise),'dBm','Receiver channel noise'],
    ['CAN data rate',fmt(data.bps),'bit/s','Decoded CAN data bytes, including test probes, over the last 10 s'],
    ['LoRa payload',fmt(data.rawBps),'bit/s','Valid LoRa payload bytes including telemetry headers over 10 s, excluding RF overhead'],
    ['Packet rate',fmt(data.pps),'pkt/s','Distinct received packets over the last 10 s'],
    ['Packets',data.packets??'—','','Received this KYC session'],
    ['Loss',fmt(data.loss==null?null:100*data.loss,1),'%',(data.lost??0)+' missed by sequence number'],
    ['CRC rejects',data.crc??'—','','Cumulative count since ESP32 boot']
  ]
  return <section className="panel receiver"><h2><Radio size={17}/>Receiver
    <span className={'status '+(data.pit==='Receiving'?'online':'')}>{data.port} {data.pit}</span></h2>
    <div className="signal-grid">{items.map(([key,value,u,tip])=>
      <div key={key} title={tip}><span>{key}</span><b>{value} <small>{u}</small></b></div>)}</div>
  </section>
}

function preferred(key,initial){
  try{return JSON.parse(localStorage.getItem('kyc.'+key))??initial}catch{return initial}
}
function usePref(key,initial){
  const [value,set]=useState(()=>preferred(key,initial))
  useEffect(()=>{try{localStorage.setItem('kyc.'+key,JSON.stringify(value))}catch{}},[value])
  return [value,set]
}
function App(){
  const [feed,connected]=useFeed()
  const [previewOn,setPreview]=useState(false)
  const [hold,setHold]=useState(null)
  const [focus,setFocus]=usePref('focus','')
  const [mode,setMode]=usePref('mode','Lines')
  const [count,setCount]=usePref('count',60)
  const [options,setOptions]=useState(false)
  const [full,setFull]=useState(false)
  useEffect(()=>{
    function sync(){setFull(!!document.fullscreenElement)}
    function escape(e){if(e.key==='Escape')setOptions(false)}
    document.addEventListener('fullscreenchange',sync)
    document.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('fullscreenchange',sync);document.removeEventListener('keydown',escape)}
  },[])
  const canPreview=feed && !feed.usb && feed.pit==='Disconnected' && feed.source!=='BIN File'
  useEffect(()=>{if(!canPreview){setPreview(false);setHold(h=>h?.source==='Preview'?null:h)}},[canPreview])
  if(!feed)return <main className="loading">{connected?'Connecting to KYC…':'KYC is offline. Open the dashboard from Bullz KYC.'}</main>
  const isPreview=previewOn&&canPreview&&connected
  const data=hold??(isPreview?preview(feed):feed)
  const channels=data.channels
  const lookup=Object.create(null)
  for(const c of channels)lookup[c.name]??=c
  const extras=channels.filter(c=>!featured.includes(c.name)||lookup[c.name]!==c)
  const selected=channels.find(c=>keyOf(c)===focus)??lookup.Speed??channels[0]
  const choose=c=>setFocus(keyOf(c))
  const active=channels.some(c=>c.fresh)
  const status=!connected?'KYC offline':hold?'Frozen':isPreview?'Preview':data.source==='BIN File'?
    (data.paused?'Replay paused':'BIN replay'):data.demo?'Radio demo':active?'Live':channels.some(c=>c.samples.length)?'Stale':'Waiting for data'
  const groups=groups=>groups.map(g=><Group key={g.name} group={g} lookup={lookup} mode={mode} choose={choose} selected={selected?.id}/>)
  return <main className={(!connected?'offline ':'')+(isPreview?'preview':'')}>
    <header>
      <div className="brand"><div className="mark"><i/><i/><i/></div>BULLZ <em>KYC</em></div>
      <div className="divider"/><span className="page-name">Pit dashboard</span>
      <div className={'source '+(connected&&active&&!isPreview&&!hold?'online':'')}><i/>{status}</div>
      <div className="actions">
        {canPreview&&connected&&<button className="preview-btn" onClick={()=>{setHold(null);setPreview(!isPreview)}}><MonitorPlay/>{isPreview?'Exit preview':'Preview'}</button>}
        <button disabled={!connected&&!hold} onClick={()=>setHold(hold?null:data)}>{hold?<Play/>:<Pause/>}{hold?'Resume':'Freeze'}</button>
        <button onClick={()=>setOptions(!options)} aria-expanded={options}><SlidersHorizontal/><span>Display</span></button>
        <button title="Full screen" aria-label="Full screen" onClick={()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}>{full?<Minimize/>:<Maximize/>}</button>
      </div>
      {options&&<><div className="dismiss" onClick={()=>setOptions(false)}/><section className="panel settings">
        <h2>Display settings <button onClick={()=>setOptions(false)} aria-label="Close"><X size={16}/></button></h2>
        <p>Channel display</p>
        <div className="ranges">{['Lines','Bars','Numbers'].map(m=><button className={m===mode?'active':''} key={m} onClick={()=>setMode(m)}>{m}</button>)}</div>
        <p>Click a channel to inspect its history. Bars scale to the largest magnitude in the last 36 samples.</p>
        <p>Rates use the last 10 seconds. CAN counts decoded data bytes. LoRa includes telemetry headers. Signal values refer to the last valid packet.</p>
        <button className="reset" onClick={()=>{setFocus('');setMode('Lines');setCount(60);setOptions(false)}}><RotateCcw size={14}/>Restore defaults</button>
      </section></>}
    </header>
    {!connected&&<div className="alert"><TriangleAlert size={15}/>KYC disconnected. Showing the last snapshot. Reopen the dashboard in KYC to reconnect.</div>}
    <div className="upper">
      <div className="stack">{groups(leftGroups)}</div>
      <Vehicle lookup={lookup} choose={choose} frozen={!!hold||!connected}/>
      <div className="stack">{groups(rightGroups)}</div>
    </div>
    {extras.length>0&&<section className="panel extras">{extras.map(c=><button key={c.id} className={c.fresh?'':'stale'} onClick={()=>choose(c)}>
      {c.name} <b>{number(c)} {unit(c)}</b></button>)}</section>}
    <div className="lower">
      <History channels={channels} c={selected} choose={choose} count={count} setCount={setCount}/>
      <RadioStats data={data}/>
    </div>
    <footer>
      <div><Activity size={14}/>{isPreview?'Simulated values':data.source==='BIN File'?'BIN playback':data.source==='Radio'?'Pit radio':data.usb?'STM32 USB':'No source'}</div>
      <div>{channels.filter(c=>c.fresh).length} / {channels.length} channels fresh</div>
      {data.car&&<><div>Accepted <b>{data.car.tests}</b></div><div>TxDone <b>{data.car.done}</b></div><div>Faults <b>{data.car.faults}</b></div></>}
      {data.latency!=null&&<div>Probe avg <b>{fmt(data.latency*1000,0)} ms</b></div>}
      <div className="age"><Signal size={14}/>Last packet {data.age!=null?fmt(data.age)+' s ago':'—'}</div>
      <div>Rates · 10 s</div>
    </footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>)

