const http=require('http');
const {analyze}=require('./logic');
const ORIGIN=process.env.ALLOWED_ORIGIN||'*';
const PORT=process.env.PORT||3000;

http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const send=(code,body)=>{
  res.writeHead(code,{'Content-Type':'application/json','Access-Control-Allow-Origin':ORIGIN});
  res.end(JSON.stringify(body));
 };
 if(req.method!=='GET') return send(405,{error:'Use GET'});
 if(url.pathname==='/health') return send(200,{status:'ok'});
 if(url.pathname==='/api/analyze') return send(200,analyze(Object.fromEntries(url.searchParams)));
 send(404,{error:'Not found'});
}).listen(PORT,()=>console.log('CloudWise API on port '+PORT));
