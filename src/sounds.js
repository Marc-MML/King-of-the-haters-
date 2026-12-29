// Les sons : tout est synthetise ici, aucun fichier. Chaque recette recoit (o,t,v) : la table, l'instant, une valeur.
function table(c){
 const n=c.sampleRate,bruit=c.createBuffer(1,n*2,n),d=bruit.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const salle=c.createBuffer(2,n*1.4|0,n);for(let k=0;k<2;k++){const e=salle.getChannelData(k);for(let i=0;i<e.length;i++)e[i]=(Math.random()*2-1)*Math.pow(1-i/e.length,3.2)}
 const sortie=c.createDynamicsCompressor();sortie.threshold.value=-14;sortie.ratio.value=5;sortie.attack.value=.002;sortie.release.value=.16;const vol=c.createGain();vol.gain.value=.8;const doux=c.createWaveShaper();doux.curve=Float32Array.from({length:1025},(_,i)=>{const x=(i/512-1)*2;return Math.tanh(x*1.1)*.92});const moitie=c.createGain();moitie.gain.value=.5;sortie.connect(vol).connect(moitie).connect(doux).connect(c.destination);let k=1; // plafond doux : rien ne sature
 const echo=c.createConvolver();echo.buffer=salle;const re=c.createGain();re.gain.value=.5;echo.connect(re).connect(sortie);
 const env=(t,a,g,l)=>{g*=k;const e=c.createGain();e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+a+l);return e};
 const sort=(e,mouille)=>{e.connect(sortie);if(mouille){const m=c.createGain();m.gain.value=mouille;e.connect(m).connect(echo)}};
 const ech=(t,nom,g=1,h=1,m=0)=>{const n=TAMPONS[nom]?.length;if(!n)return;let i=Math.random()*n|0;if(n>1&&i===varDer[nom])i=(i+1)%n;varDer[nom]=i;
  const s=c.createBufferSource(),e=c.createGain();s.buffer=TAMPONS[nom][i];s.playbackRate.value=h*(.95+Math.random()*.1);e.gain.value=g*k;s.connect(e);sort(e,m);s.start(t)};
 return{c,ech,niveau(x){k=x||1},
  // note : frequence f qui glisse vers f2, filtre passe-bas p
  ton(t,f,f2,l,g,{type='sine',a=.004,p=0,m=0,vib=0}={}){const o=c.createOscillator(),e=env(t,a,g,l);o.type=type;o.frequency.setValueAtTime(f,t);if(f2!==f)o.frequency.exponentialRampToValueAtTime(f2,t+a+l*.8);
   if(vib){const w=c.createOscillator(),wg=c.createGain();w.frequency.value=6.5;wg.gain.value=vib;w.connect(wg).connect(o.frequency);w.start(t);w.stop(t+a+l)}
   if(p){const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=p;o.connect(b).connect(e)}else o.connect(e);sort(e,m);o.start(t);o.stop(t+a+l+.05)},
  // souffle filtre : bande qui glisse de f a f2
  souffle(t,f,f2,l,g,{type='bandpass',q=1,a=.002,m=0}={}){const s=c.createBufferSource(),b=c.createBiquadFilter(),e=env(t,a,g,l);s.buffer=bruit;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+a+l*.9);s.connect(b).connect(e);sort(e,m);s.start(t,Math.random());s.stop(t+a+l+.05)},
 }}
const ECH=/*ECH*/{},TAMPONS={},varDer={};
const charger=c=>Promise.all(Object.entries(ECH).map(async([n,b])=>{const d=await c.decodeAudioData(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer);(TAMPONS[n.replace(/\d+$/,'')]??=[]).push(d)}));
const SONS={
 clic:(o,t)=>o.ech(t,'clic',.3,1.1),
 // chaque pouce bas : un coup de poing sur la table, plus grave quand on gagne
 pouce:(o,t,v=0)=>{o.ech(t,'pouce',.6+v*.35,1.25-v*.5);o.ton(t,130-v*50,42,.16,.35+v*.35)},
 pop:(o,t)=>o.ech(t,'pop',.35,1.3),
 pique:(o,t)=>{o.ton(t,760,980,.045,.13);o.ton(t+.08,820,1100,.045,.13)},
 touche:(o,t)=>{o.souffle(t,500,2600,.08,.2,{a:.04});o.ech(t+.09,'touche',1,1,.15);o.ton(t+.09,120,34,.45,.7)},
 rate:(o,t)=>{o.ech(t,'modo',.4,1.7);o.ech(t+.13,'modo',.3,1.5)},
 gentil:(o,t)=>{[523,659,784,1047].forEach((f,i)=>o.ton(t+i*.07,f,f,.5,.16,{m:.4}))},
 modo:(o,t)=>{o.ech(t,'modo',.7,.9,.3);o.ech(t+.22,'modo',.8,.85,.4)},
 ban:(o,t)=>{o.ech(t,'touche',.8,.8,.2);o.ech(t+.3,'touche',.9,.7,.3)},
 fleur:(o,t)=>o.ech(t,'fleur',.5,1,.2),
 coupe:(o,t)=>{o.souffle(t,900,5200,.06,.3);o.ech(t+.04,'coupe',.8,1.1)},
 manque:(o,t)=>o.ech(t,'chute',.6,1.1),
 panne:(o,t)=>o.ech(t,'coupe',.6,.75),
 plonge:(o,t)=>{o.ton(t,520,70,.4,.18,{type:'triangle'});o.ech(t+.36,'plonge',1,.95,.2)},
 ko:(o,t)=>{o.souffle(t,300,3500,.16,.3,{a:.12});o.ech(t+.18,'touche',.8,.8);o.ech(t+.18,'ko',1,.9,.25);o.ton(t+.18,110,26,1.1,.9)},
 perdu:(o,t)=>{o.ech(t,'plonge',.8,.85,.2);o.ech(t+.3,'chute',.6,.8)},
 // le post part a la poubelle : papier froisse puis chute
 supprime:(o,t)=>{for(let i=0;i<9;i++)o.souffle(t+i*.045+Math.random()*.02,1800+Math.random()*3500,900+Math.random()*1500,.04,.2+Math.random()*.2,{q:1.5});o.souffle(t+.42,2400,280,.32,.3,{a:.05});o.ech(t+.72,'chute',.9,.9,.15)},
 raison:(o,t)=>{o.ech(t,'touche',.6,1.3);o.ech(t+.16,'touche',.6,1.2);o.ech(t+.34,'touche',1,.85,.3);o.ech(t+.34,'raison',.5,.8,.4)},
 trophee:(o,t)=>o.ech(t,'trophee',.75,1,.2),
 honte:(o,t)=>{o.ech(t,'chute',.7,.8);o.ech(t+.25,'raison',.45,.9,.2)},
 ami:(o,t)=>{[[392,0],[494,.12],[587,.24],[784,.36]].forEach(([f,x])=>{o.ton(t+x,f,f,.9,.18,{type:'triangle',p:2500,m:.45})})},
 ouin:(o,t)=>{o.ton(t,1175,1109,.16,.2,{m:.3});o.ton(t+.2,932,830,.3,.2,{m:.4})},
 coeur:(o,t)=>{o.ton(t,75,40,.13,.8);o.ton(t+.17,66,36,.16,.6)},
 fin:(o,t)=>o.ech(t,'fin',.9),
 // la salle applaudit, sans conviction puis pour de bon
 bravo:(o,t)=>{for(let i=0;i<150;i++){const x=Math.pow(i/150,.75)*3.6+Math.random()*.06;o.souffle(t+x,900+Math.random()*1700,700+Math.random()*900,.022+Math.random()*.02,.1+Math.random()*.2*(1-x/4.6),{q:1.200,m:.12})}o.ech(t,'bravo',.8)}};
const NIVEAUX={pouce:1.6,pop:1.2,pique:3,gentil:2.5,ami:2.3,ouin:2,coeur:1.2};
let OREILLE=null,pret=null;const oreille=()=>{if(!OREILLE){OREILLE=table(new AudioContext());pret=charger(OREILLE.c)}};
const der={};
function son(q,v){if(E.muet||typeof AudioContext==='undefined')return;try{oreille();const c=OREILLE.c;if(c.state==='suspended'){if(!navigator.userActivation?.hasBeenActive)return;c.resume()}
 const t=performance.now();if(t-(der[q]||0)<35)return;der[q]=t;OREILLE.niveau(NIVEAUX[q]);SONS[q](OREILLE,c.currentTime+.005,v)}catch{}}
