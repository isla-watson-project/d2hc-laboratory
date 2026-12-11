'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const Engine=require('./optimizer.cjs');
function loadData(file=path.join(__dirname,'..','..','armour-optimiser-v02.html')){
 const html=fs.readFileSync(file,'utf8');
 const sha=crypto.createHash('sha256').update(html).digest('hex');
 if(sha!=='373e2ca04515447467e991bf84937951f09f55fc518003973ec0c607e39dc167')throw Error('70B preview hash mismatch');
 const marker='const ARMOUR_DATA=',start=html.indexOf(marker),end=html.indexOf(';</script>',start);
 if(start<0||end<0)throw Error('70B data marker absent');
 const data=JSON.parse(html.slice(start+marker.length,end));
 if(data.profiles.length!==17328||Object.keys(data.owners).length!==333||Object.keys(data.joint68j.weapons).length!==2208)throw Error('70B source counts mismatch');
 return data;
}
module.exports={Engine,loadData,version:'70B-preview-v0.2.0'};
