global.window={}; require(require('path').join(__dirname,'../data/albums.js'));
const sl=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
const have=new Set(), titles=new Set(); for(const a of window.DJ_ALBUMS){have.add(sl(a.artist)+'|'+sl(a.title)); titles.add(sl(a.title));}
const lines=require('fs').readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean);
for(const l of lines){const [ar,t]=l.split('|'); const k=sl(ar)+'|'+sl(t); if(have.has(k)) console.log('DUP  '+l); else if(titles.has(sl(t))) console.log('TITLE? '+l);}
console.log('checked',lines.length);
