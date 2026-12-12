import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const clamp = (x,n) => Math.max(-n,Math.min(n,x))
const rad = Math.PI/180

// X points to the rear axle, Y is up. Wheels pivot at their hubs separately
// from the sprung body. The model is an illustration, not vehicle CAD.
export function makeCar(canvas) {
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-3,3,2,-2,.1,50)
  const materials = new Set()
  const textures = new Set()
  function paint(color, metalness=.12, roughness=.48) {
    const mat = new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
    materials.add(mat)
    return mat
  }
  const teal=paint(0x08c9ae,.33,.28), mint=paint(0x75ffe0), white=paint(0xf3f8f8)
  const carbon=paint(0x202832,.39), black=paint(0x080d12), tyre=paint(0x16191e,.02,.85)
  const silver=paint(0x9aa9b5,.65), alloy=paint(0x535a60,.6), gold=paint(0xffae39,.45)
  function mesh(parent, geo, mat, x=0,y=0,z=0) {
    const part=new T.Mesh(geo,mat)
    part.position.set(x,y,z)
    parent.add(part)
    return part
  }
  function box(parent,mat,x,y,z,l,h,w,r=0) {
    return mesh(parent,r?new RoundedBoxGeometry(l,h,w,2,r):new T.BoxGeometry(l,h,w),mat,x,y,z)
  }
  function pipe(parent,mat,a,b,r) {
    const start=new T.Vector3(...a), end=new T.Vector3(...b)
    const obj=mesh(parent,new T.CylinderGeometry(r,r,start.distanceTo(end),10),mat)
    obj.position.lerpVectors(start,end,.5)
    obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), end.sub(start).normalize())
    return obj
  }
  function ring(parent,mat,x,y,z,r,width) {
    return mesh(parent,new T.TorusGeometry(r,width,8,48),mat,x,y,z)
  }
  function decal(parent,text,colour,x,y,z,w,h,top=false) {
    const c=document.createElement('canvas')
    c.width=512; c.height=128
    const ctx=c.getContext('2d')
    ctx.font='italic 900 128px Arial'
    if (text.length===2) ctx.setTransform(2.7,0,0,1,-435,0)
    ctx.fillStyle=colour
    ctx.textAlign='center'
    ctx.fillText(text,252,110,475)
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace
    textures.add(map)
    const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
    materials.add(material)
    const plane=mesh(parent,new T.PlaneGeometry(w,h),material,x,y,z)
    if (top) plane.rotation.set(-Math.PI/2,0,-Math.PI/2)
    else if(z<0) plane.rotation.y=Math.PI
    return plane
  }
  // Cross-sections form a tapered, chamfered tub and two outboard sidepods.
  function shell(parent,mat,sections,z=0) {
    const vertices=[], indices=[]
    for(const [x,lo,hi,w] of sections) {
      for(const [yy,zz] of [[lo,-w*.83],[lo,w*.83],[lo+.04,w],[hi-.07,w],
          [hi,w*.72],[hi,-w*.72],[hi-.07,-w],[lo+.04,-w]]) vertices.push(x,yy,zz)
    }
    const end=vertices.length/3-8
    for(let i=0;i<end;i++) {
      const j=i%8===7?i-7:i+1
      indices.push(i,j,i+8,i+8,j,j+8)
    }
    for(let i=1;i<7;i++)indices.push(0,i+1,i,end,end+i,end+i+1)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    g.setIndex(indices)
    const flat=g.toNonIndexed()
    g.dispose()
    flat.computeVertexNormals()
    return mesh(parent,flat,mat,0,0,z)
  }
  const chassis=new T.Group()
  scene.add(chassis)
  const wheels=[]
  for(const sign of [-1,1]) {
    for(const x of [-1.23,1.22]) {
      const hub=new T.Group()
      hub.position.set(x,.362,sign*.91)
      scene.add(hub)
      const rotor=new T.Group()
      hub.add(rotor)
      wheels.push({hub,rotor,x,sign})
      const width=x<0?.32:.37
      const profile=[[.205,-.44],[.24,-.50],[.318,-.5],[.353,-.42],[.362,-.29],
        [.362,.29],[.353,.42],[.318,.50],[.24,.5],[.205,.44],[.205,-.44]]
      mesh(rotor,new T.LatheGeometry(profile.map(([r,d])=>new T.Vector2(r,d*width)),56),tyre).rotation.x=Math.PI/2
      const edge=sign*width*.49
      ring(rotor,alloy,0,0,edge,.21,.014)
      ring(rotor,gold,0,0,edge*1.035,.296,.005)
      ring(rotor,carbon,0,0,edge*1.03,.265,.005)
      pipe(rotor,black,[0,0,-.105],[0,0,.105],.209)
      pipe(rotor,alloy,[0,0,sign*.105],[0,0,sign*.12],.147)
      for(let k=0;k<8;k++){
        const a=k*Math.PI/4
        pipe(rotor,carbon,[0,0,edge*1.15],[Math.cos(a)*.205,Math.sin(a)*.205,edge],.021)
      }
      pipe(rotor,silver,[0,0,edge],[0,0,edge*1.18],.066)
      pipe(rotor,gold,[0,0,edge*1.18],[0,0,edge*1.24],.037)
      box(rotor,white,0,.283,edge*1.05,.082,.015,.005)
      for(const dx of [-.32,.32]) {
        for(const y of [.2,.48])pipe(chassis,carbon,[x+dx,y,.23*sign],[x,y*.7+.1,.89*sign],.022)
      }
      pipe(chassis,silver,[x,.56,.20*sign],[x,.25,.80*sign],.016)
      pipe(chassis,gold,[x,.56,.2*sign],[x,.465,.38*sign],.035)
    }
  }
  box(chassis,black,.19,.109,0,2.06,.08,1.44,.025)
  shell(chassis,teal,[[-2.06,.205,.34,.115],[-1.71,.23,.45,.165],[-.78,.195,.65,.265],[-.43,.15,.70,.345],[-.19,.15,.61,.35]])
  const stripe=box(chassis,black,-1.28,.535,0,1.52,.014,.097)
  stripe.rotation.z=.213
  box(chassis,carbon,.17,.32,0,1.25,.4,.71,.12)
  box(chassis,black,.04,.543,0,.66,.09,.51,.04)
  box(chassis,black,.34,.655,0,.12,.54,.4,.05).rotation.z=-.22
  ring(chassis,alloy,-.178,.69,0,.123,.019).rotation.y=Math.PI/2
  pipe(chassis,carbon,[-.35,.56,0],[-.18,.69,0],.021)
  shell(chassis,teal,[[.49,.22,.81,.33],[.87,.18,.79,.34],[1.54,.2,.45,.18]])
  box(chassis,carbon,1.25,.22,0,.64,.22,.42,.035)
  for(const s of [-1,1]){
    shell(chassis,teal,[[-.63,.16,.49,.154],[-.5,.16,.57,.191],[.50,.16,.57,.191],[.83,.16,.36,.12]],.514*s)
    box(chassis,black,-.637,.325,.51*s,.012,.18,.237,.005)
    box(chassis,carbon,.0,.175,.703*s,1.15,.075,.03)
    box(chassis,mint,-.04,.485,.707*s,.93,.016,.009)
    decal(chassis,'BULLZ','#081820',-.036,.355,.71*s,.8,.186)
    box(chassis,teal,.006,.605,.313*s,.63,.08,.089,.035)
    pipe(chassis,carbon,[.48,.45,.304*s],[.46,1.092,.182*s],.035)
    pipe(chassis,carbon,[.45,1.035,.17*s],[1.3,.39,.24*s],.024)
    pipe(chassis,silver,[.44,.76,.30*s],[-.18,.53,.33*s],.017)
    box(chassis,black,1.505,.675,s*.187,.055,.85,.04).rotation.z=-.25
    box(chassis,teal,1.682,.959,s*.82,.588,.43,.036,.018)
    box(chassis,carbon,1.682,1.13,s*.839,.585,.09,.012)
    decal(chassis,'24','#081820',1.68,.907,s*.843,.37,.236)
    box(chassis,teal,-1.927,.184,s*1.002,.486,.245,.032,.012)
    box(chassis,carbon,-1.899,.087,s*1.021,.57,.056,.01)
    box(chassis,black,-1.813,.215,s*.648,.218,.046,.684).rotation.z=.43
    box(chassis,teal,-1.721,.282,s*.652,.074,.018,.68).rotation.z=.43
    pipe(chassis,black,[-1.75,.35,s*.126],[-1.93,.11,s*.287],.022)
    pipe(chassis,black,[-.32,.62,s*.25],[-.37,.73,s*.486],.012)
    box(chassis,teal,-.37,.734,s*.5,.115,.068,.14,.03)
  }
  pipe(chassis,carbon,[.46,1.092,-.182],[.46,1.092,.182],.035)
  box(chassis,black,1.612,.907,0,.406,.075,1.636,.022).rotation.z=.21
  box(chassis,carbon,1.878,1.067,0,.176,.062,1.635).rotation.z=.48
  box(chassis,mint,1.96,1.113,0,.032,.021,1.63)
  box(chassis,black,-1.97,.104,0,.434,.06,2.026,.025).rotation.z=.14
  box(chassis,teal,-2.179,.086,0,.031,.029,1.99)
  box(chassis,white,-1.29,.551,0,.356,.018,.265).rotation.z=.213
  const number=decal(chassis,'24','#071717',-1.29,.565,0,.224,.273,true)
  number.rotateOnWorldAxis(new T.Vector3(0,0,1),.213)
  const light=new T.HemisphereLight(0xdbeafa,0x718099,1.6)
  scene.add(light)
  for(const [x,y,z,power,color] of [[-4,7,4,2.65,0xffffff],[1,3,-5,3,0xc1e2ff],[3,2,3,.8,0xabffeb]]){
    const sun=new T.DirectionalLight(color,power)
    sun.position.set(x,y,z)
    scene.add(sun)
  }
  // Soft contact shadows are baked gradients; no per-frame shadow pass.
  const shadowCanvas=document.createElement('canvas')
  shadowCanvas.width=shadowCanvas.height=128
  const ctx=shadowCanvas.getContext('2d')
  const gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  gradient.addColorStop(0,'rgba(0,0,0,.95)')
  gradient.addColorStop(.6,'rgba(0,0,0,.65)')
  gradient.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
  const map=new T.CanvasTexture(shadowCanvas)
  textures.add(map)
  const shade=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
  materials.add(shade)
  function shadow(x,z,l,w) {
    mesh(scene,new T.PlaneGeometry(l,w),shade,x,.003,z).rotation.x=-Math.PI/2
  }
  shadow(0,0,5.45,2.94)
  for(const w of wheels) shadow(w.x,w.hub.position.z,1.12,.68)

  let yaw=-.71, elevation=.434, aspect=1, dirty=true
  let dragging, signals={}, frame, last=0, angle=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  function resize(){
    const {clientWidth:w,clientHeight:h}=canvas
    if(!w||!h)return
    aspect=w/h
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8))
    renderer.setSize(w,h,false)
    dirty=true
  }
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  function aim(){
    camera.position.set(Math.sin(yaw)*Math.cos(elevation)*8,Math.sin(elevation)*8+.5,Math.cos(yaw)*Math.cos(elevation)*8)
    camera.lookAt(0,.5,0)
    const width=4.65*Math.abs(Math.cos(yaw))+2.35*Math.abs(Math.sin(yaw))
    const depth=4.65*Math.abs(Math.sin(yaw))+2.35*Math.abs(Math.cos(yaw))
    const span=Math.max(width/aspect,depth*Math.sin(elevation)+1.25*Math.cos(elevation))
    camera.top=span*.5; camera.bottom=-camera.top
    camera.right=camera.top*aspect; camera.left=-camera.right
    camera.updateProjectionMatrix()
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    dragging=[e.clientX,e.clientY]
  }
  canvas.onpointermove=e=>{
    if(!dragging)return
    yaw-=(e.clientX-dragging[0])*.009
    elevation=Math.min(1.56,Math.max(.09,elevation+(e.clientY-dragging[1])*.007))
    dragging=[e.clientX,e.clientY]
    dirty=true
  }
  canvas.onlostpointercapture=()=>{dragging=null}
  function draw(now){
    frame=requestAnimationFrame(draw)
    const dt=Math.min(.12,(now-last)/1000)
    if(dt<1/32)return
    last=now
    let changed=dirty
    if(dirty)aim()
    dirty=false
    function ease(obj,key,target){
      if(Math.abs(obj[key]-target)<.0001)return
      obj[key]+=(target-obj[key])*(reduced.matches?1:1-Math.exp(-dt*10))
      changed=true
    }
    // Constrain the illustration to the available ground clearance. The
    // numerical readouts still show the full measured angles.
    ease(chassis.rotation,'x',clamp((signals.Roll||0)*.65,6)*rad)
    ease(chassis.rotation,'z',-clamp((signals.Pitch||0)*.45,3)*rad)
    // Reduce wheel animation speed to keep the spokes readable at 30 fps.
    if(!reduced.matches && signals.Speed) {
      angle=(angle+clamp(signals.Speed,250)*dt*.11)%(Math.PI*2)
      changed=true
    }
    for(const wheel of wheels){
      if(wheel.x<0){
        const steer=signals[wheel.sign>0?'Wheel Angle-R':'Wheel Angle-L'] ?? (signals['Steering Angle']||0)/4
        ease(wheel.hub.rotation,'y',clamp(steer,38)*rad)
      }
      wheel.rotor.rotation.z=angle
    }
    if(changed)renderer.render(scene,camera)
  }
  frame=requestAnimationFrame(draw)
  return {
    update(values){ signals=values },
    view(name){
      ;[yaw,elevation]={orbit:[-.71,.434],side:[0,.14],top:[0,1.56]}[name]
      dirty=true
    },
    dispose(){
      cancelAnimationFrame(frame)
      observer.disconnect()
      scene.traverse(node=>node.geometry?.dispose())
      for(const item of [...materials,...textures])item.dispose()
      renderer.dispose()
    }
  }
}
