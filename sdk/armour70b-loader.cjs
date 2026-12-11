'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const Engine=require('./optimizer.cjs');
function loadData(file=path.join(__dirname,'..','armour-optimiser.html')){
 const html=fs.readFileSync(file,'utf8');
 const sha=crypto.createHash('sha256').update(html).digest('hex');
 if(sha!=='4a4812379a6a7f9762f695b3a7ce5b2b48d461de952d344018b91c1eeb034da0')throw Error('70B preview hash mismatch');
 const marker='const ARMOUR_DATA=',start=html.indexOf(marker),end=html.indexOf(';</script>',start);
 if(start<0||end<0)throw Error('70B data marker absent');
 const data=JSON.parse(html.slice(start+marker.length,end));
 if(data.profiles.length!==17328||Object.keys(data.owners).length!==333)throw Error('70B source counts mismatch');
 return data;
}
module.exports={Engine,loadData,version:'70B-preview-v0.1.0'};
