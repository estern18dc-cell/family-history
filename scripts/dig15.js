const fs=require('fs');
const D=require('./data.js');
const {PEOPLE,EV,PL,NOTES,PROOF}=D;
NOTES['431']='“Marriage Licenses,” Evening Star (Washington, D.C.), 12 June 1951, p. 33: “Lawrence Stern, 22. 1323 E st. s.e., and Joan Davis. 23. St. Louis.” Free page image and text from the Library of Congress. https://www.loc.gov/resource/sn83045462/1951-06-12/ed-1/?sp=33';
NOTES['432']='“Lakewood Club Area Annexed. By Joan Stern, Staff Correspondent,” Montgomery County Sentinel (Rockville, Maryland), 31 March 1960, p. 1; one of some nineteen bylines under that name in the paper across 1959 and 1960. Text verified against the Library of Congress page scan. https://www.loc.gov/resource/sn83016209/1960-03-31/ed-1/?sp=1';
if(!PL.rockvilleMD)PL.rockvilleMD=['Rockville, Montgomery County, Maryland',39.084,-77.152];
if(!PL.washDC2)PL.washDC2=['Washington, District of Columbia',38.895,-77.037];

PEOPLE.joan.bio=String(PEOPLE.joan.bio||'')+' Two further things are now known about her life, and the second is the kind of detail that turns a name into a person. The marriage was in Washington, not Missouri: the licence was issued there about 9 to 11 June 1951 and the Evening Star printed it among the day’s list — “Lawrence Stern, 22. 1323 E st. s.e., and Joan Davis. 23. St. Louis” — the address being his parents’ house. And in 1959 and 1960 a reporter signing herself Joan Stern was writing front-page news for the Montgomery County Sentinel, the weekly in Rockville, Maryland: nineteen bylines, on city council annexations, zoning fights and school budgets. “Rockville City Council Tuesday annexed a 246 acre area west of the city,” one of them begins. Nothing in the paper identifies her further, so this is a strong circumstantial fit rather than a proved one — but a Washington newspaperman’s wife working the suburban beat under her married name is exactly what it looks like, and it means she was not only married to the trade but in it.';
PEOPLE.joan.bc=[...new Set([...(PEOPLE.joan.bc||[]),'431','432'])];
PEOPLE.laurence.bio=String(PEOPLE.laurence.bio||'')+' He and Joan were divorced, and well before his death rather than after it: his 1979 obituary and the three tributes entered in the Congressional Record name no wife or widow at all, only his four children, and Harwood wrote plainly that “there was a certain disorganization about his life” and that “he loved many women.” So the marriage to Mr Sommers could date from anywhere after the middle 1950s, and a Washington divorce file of those years would give her name at the time.';
PEOPLE.laurence.bc=[...new Set([...(PEOPLE.laurence.bc||[]),'431'])];

const E=(s,d,t,x,who,pl,c)=>EV.push([s,d,t,x,who,pl,c,null]);
E(1951.44,'12 Jun 1951','The licence is printed in the Evening Star','“Lawrence Stern, 22. 1323 E st. s.e., and Joan Davis. 23. St. Louis.” The address is his parents’ house. The licence was issued in Washington, which is where they married.',['laurence','joan'],'washDC2',['431']);
E(1960.25,'31 Mar 1960','“By Joan Stern, Staff Correspondent”','Front page of the Montgomery County Sentinel, on a Rockville annexation — one of nineteen bylines in 1959 and 1960. If this is her, she was a working reporter, not only a reporter’s wife.',['joan'],'rockvilleMD',['432']);
EV.sort((a,b)=>a[0]-b[0]);
PROOF.push(['joan','joan','likely','Joan Stern, newspaper reporter','A reporter signing herself Joan Stern wrote some nineteen front-page stories for the Montgomery County Sentinel of Rockville, Maryland, in 1959 and 1960 — annexations, zoning, school budgets. The paper never identifies her beyond the byline, so this cannot be proved from the newspaper alone. What recommends it: the place and date fit exactly, the beat is a Washington suburb, and she was married to a Washington Post reporter, which is both how a person learns the trade and how they get hired into it. Treat it as probable, not certain.',['432']]);

const bad=[];const has=k=>Object.prototype.hasOwnProperty.call(PEOPLE,k);
for(const [k,p] of Object.entries(PEOPLE))(p.par||[]).concat(p.sp||[]).forEach(q=>{if(!has(q))bad.push('person '+k+' -> '+q)});
EV.forEach(e=>{e[4].forEach(q=>{if(!has(q))bad.push('EV '+e[2]+' -> '+q)});(e[6]||[]).forEach(c=>{if(!NOTES[c])bad.push('EV cite '+e[2]+' -> '+c)});if(e[5]&&!PL[e[5]])bad.push('EV place '+e[2]+' -> '+e[5])});
PROOF.forEach(x=>{[x[0],x[1]].forEach(q=>{if(!has(q)&&x[2]!=='no')bad.push('PROOF -> '+q)});x[5].forEach(c=>{if(!NOTES[c])bad.push('PROOF cite -> '+c)})});
const m=new Set();Object.values(PEOPLE).forEach(p=>{String(p.bio||'').replace(/\{([^}]+)\}/g,(_,c)=>c.split(',').forEach(x=>m.add(x.trim())));(p.bc||[]).forEach(x=>m.add(x))});
m.forEach(x=>{if(!NOTES[x])bad.push('bio cite -> '+x)});
Object.entries(PEOPLE).forEach(([k,p])=>{if(!p.line)bad.push('no line '+k)});
console.log('people',Object.keys(PEOPLE).length,'events',EV.length,'notes',Object.keys(NOTES).length,'BAD',bad.length);
bad.slice(0,10).forEach(b=>console.log('  !',b));
if(bad.length)process.exit(1);
let js='const NOTES='+JSON.stringify(NOTES)+';\nconst OTHER={};\nconst PEOPLE='+JSON.stringify(PEOPLE)+';\n'
+'const PL='+JSON.stringify(PL)+';\nconst EV='+JSON.stringify(EV)+';\nconst VOY='+JSON.stringify(D.VOY)+';\nconst REC='+JSON.stringify(D.REC)+';\nconst PROOF='+JSON.stringify(PROOF)+';\nconst CONF='+JSON.stringify(D.CONF)+';\nconst NEXT='+JSON.stringify(D.NEXT)+';\nconst STORY='+JSON.stringify(D.STORY)+';\nconst ORIG='+JSON.stringify(D.ORIG)+';\n'
+'const DEPTH=(()=>{const D={},w=(id,d)=>{if(D[id]===undefined||d<D[id]){D[id]=d;(PEOPLE[id].par||[]).forEach(q=>w(q,d+1))}};w("emmett",0);return D})();\n'
+'if(typeof module!=="undefined")module.exports={OTHER,NOTES,ORIG,PEOPLE,PL,EV,VOY,REC,PROOF,CONF,NEXT,STORY,DEPTH};\n';
fs.writeFileSync('data.js',js);console.log('wrote data.js',(js.length/1024).toFixed(0)+'KB');
