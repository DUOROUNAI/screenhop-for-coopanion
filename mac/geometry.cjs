const assert=require('node:assert/strict')
const s=require('fs').readFileSync(process.argv[2]||'mac.cjs','utf8')
const stage=new Function(s.slice(s.indexOf('function macStage('),s.indexOf('// Per pet process.'))+'return macStage')()
for(const [x,y,w,h] of [[0,0,1440,900],[-1920,-180,1920,1080],[100,50,800,1200],[-800,0,800,600],[37,-73,1337,911]]){
 for(const backing of [1,1.5,2,2.5]){
  const a=stage({x,y,width:w,height:h,below:0,scaleFactor:backing})
  assert.deepEqual(a,{left:x,right:x+w,top:y,floor:y+h-2,scale:1})
  assert.equal(a.right,stage({x:x+w,y,width:400,height:500,scaleFactor:1}).left)
 }
}
const methods=new Function(s.slice(s.indexOf('function sightPlan('),s.indexOf('// macOS arranges'))+'return {sightPlan,screenSeam}')()
const a={x:0,y:0,w:1920,h:1080,scale:1,width:1920,height:996,diagonal:688,primary:true}
const b={...a,x:600,y:-480,w:720,h:480,width:720,height:460,diagonal:305,primary:false}
const seam=methods.screenSeam(a,b,{left:30,right:72})
assert.ok(seam.manual&&seam.left===30&&seam.right===72)
const [p,q]=methods.sightPlan([a,b],'carry')
assert.ok(p.ratio===1 && q.ratio>0 && q.cap===452)
console.log('PASS logical seams, DPR, vertical alignment, size cap')
