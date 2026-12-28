const fs = require('node:fs')
const {chromium} = require(process.env.PW || 'playwright')
;(async()=>{
 const browser = await chromium.launch({channel:'chrome',args:['--disable-gpu']})
 try {
 const page = await browser.newPage()
 const image = await page.evaluate(()=>{
 const canvas = document.createElement('canvas')
 const ctx = canvas.getContext('2d')
 const {sin,cos,PI} = Math
 const w=canvas.width=1800
 const h=canvas.height=1800
 const x=900,y=900,radius=580
  ctx.translate(x,y)
  ctx.globalCompositeOperation = 'lighter'
  const innerRadius = .11
  function point(u,v) {
    // Fade the outer waves to zero at the inner circumference (v = pi).
    const t = (1 + cos(v)) / 2
    const wave = .085*sin(2*u+v) + .045*cos(u-v)
    const r = radius * (innerRadius + t * (1.2 - innerRadius + t * wave))
    const angle = u + .72*sin(v) + .12*t*cos(2*u+v)
    return [r*cos(angle), r*sin(angle)]
  }
  function grid(count,steps,cross,color,width) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    for(let i=0;i<count;i++){
      ctx.beginPath()
      const a = 2*PI*i/count
      for(let j=0;j<=steps;j++){
        const b = 2*PI*j/steps
        const [px,py] = cross ? point(b,a) : point(a,b)
        ctx.lineTo(px,py)
      }
      ctx.stroke()
    }
  }
  grid(164,220,false,'rgba(0,181,186,.019)',5)
  grid(240,220,false,'rgba(0,225,221,.21)',.52)
  grid(145,320,true,'rgba(56,182,197,.18)',.48)
  let seed = 27
  const random = () => (seed=seed*16807%2147483647)/2147483647
  ctx.shadowColor = '#02ffef'
  ctx.shadowBlur = 7
  for(let i=0;i<320;i++){
    ctx.fillStyle = 'rgba(0,255,236,' + random()*.86 + ')'
    ctx.beginPath()
    const sx = (random()-.5)*radius*3.4
    const sy = (random()-.5)*radius*2.5
    const size = .25+2.2*random()**8
    if (Math.hypot(sx,sy) < radius*(innerRadius+.03)) continue
    ctx.arc(sx,sy,size,0,PI*2)
    ctx.fill()
  }
  ctx.shadowBlur=0
  ctx.globalCompositeOperation='destination-in'
  const fade=ctx.createRadialGradient(0,0,radius*.25,0,0,radius*1.53)
  fade.addColorStop(0,'black')
  fade.addColorStop(.5,'#0009')
  fade.addColorStop(1,'transparent')
  ctx.fillStyle=fade
  ctx.fillRect(-x,-y,w,h)

 ctx.globalCompositeOperation='destination-over'
 ctx.fillStyle='#040910'
 ctx.fillRect(-x,-y,w,h)
 return canvas.toDataURL('image/webp',.92).split(',')[1]
 })
 fs.writeFileSync('public/mesh.webp',Buffer.from(image,'base64'))
 }finally{await browser.close()}
})()



