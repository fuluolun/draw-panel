const RE=/https:\/\/[a-z0-9-]+\.free\.pinggy\.net\b/;
function pick(text){let best=null;for(const line of text.split('\n')){if(!line.trim())continue;let m;try{m=JSON.parse(line)}catch(e){continue}if(m.event!=='message')continue;const u=(RE.exec(m.click||'')||RE.exec(m.message||'')||[])[0];if(u&&(!best||m.time>=best.time))best={url:u,time:m.time};}return best;}
let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{console.log(JSON.stringify(pick(s)));});
