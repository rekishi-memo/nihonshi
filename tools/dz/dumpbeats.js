// node dumpbeats.js <name> → beats_<name>.json（声づくり用）
const fs=require('fs');const name=process.argv[2];const s=fs.readFileSync(`scene_${name}.js`,'utf8');
const B=eval(s.match(/const BEATS=(\[[\s\S]*?\n\]);/)[1]);const cast=eval('('+s.match(/const VOICE_CAST=(\{[^;]*\});/)[1]+')');
const C={};for(const [k,v] of Object.entries(cast))C[k]=Array.isArray(v)?v:[v.id,v.spd||1.2];
fs.writeFileSync(`beats_${name}.json`,JSON.stringify({beats:B.map(b=>({id:b.id,kind:b.kind,who:b.who,parts:b.parts,min:b.min,d:b.d})),cast:C}));console.log(name,B.length);
