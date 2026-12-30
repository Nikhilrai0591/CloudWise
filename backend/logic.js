const SHAPES={portal:[5,4,3,3,3,5,10,20,45,70,85,90,75,80,100,95,80,60,50,55,45,30,15,8],
result:[4,3,3,3,4,6,10,15,25,40,100,95,80,60,45,35,30,28,25,22,18,12,8,5],
flat:[60,60,60,60,60,65,70,75,80,85,90,90,90,90,90,85,85,80,80,75,70,65,60,60]};
const FACTOR={Public:1,Community:1.15,Hybrid:1.25,Private:1.6};

function analyze(q){
 const num=k=>{const n=Number(q[k]);return Number.isFinite(n)&&n>0?n:0;};
 const model=['IaaS','PaaS','SaaS'].includes(q.ctl)?q.ctl:'PaaS';
 const shape=Object.hasOwn(SHAPES,q.shape)?q.shape:'portal';
 const dep=q.share==='1'?'Community':q.sens==='1'?(shape==='flat'?'Private':'Hybrid'):'Public';
 const cap=Math.max(1,num('cap')), per=cap*Math.max(1,num('tgt'))/100;
 const lo=Math.max(1,Math.round(num('min'))), hi=Math.max(lo,Math.round(num('max')));
 const demand=SHAPES[shape].map(p=>p/100*num('peak'));
 const need=v=>Math.min(hi,Math.max(lo,Math.ceil(v/per)));
 const instances=demand.map((v,h)=>need(q.lag==='1'?demand[(h+23)%24]:v));
 const hours=instances.reduce((a,b)=>a+b,0), fixed=need(Math.max(...demand))*24;
 const overloaded=demand.filter((v,h)=>v>instances[h]*cap).length;
 const f=FACTOR[dep];
 const costs=['IaaS','PaaS','SaaS'].map(m=>{
  const use=(m==='SaaS'?num('users')*120:hours*30*(m==='IaaS'?4:6))*f;
  const data=(m==='SaaS'?0:num('gb')*2+num('out')*6)*f;
  const staff={IaaS:20,PaaS:6,SaaS:1}[m]*400;
  return {model:m,use,data,staff,total:use+data+staff};
 });
 return {model,deployment:dep,cap,demand,instances,hours,fixed,overloaded,costs};
}
module.exports={analyze};
