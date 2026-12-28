const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:844},deviceScaleFactor:width===390?1:.55,reducedMotion:'reduce'})
 await p.goto(process.env.TEST_URL)
 await p.waitForSelector('#home')
 for (const id of ['home','about']){
 await p.locator('#'+id).evaluate(el=>el.scrollIntoView())
 await p.waitForTimeout(200)
 await p.screenshot({path:'recordings/new-'+width+id+'.png'})
 }
 }}finally{await b.close()}
})()
