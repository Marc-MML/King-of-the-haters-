const $=s=>document.querySelector(s),CLE='king-of-haters';
const NEUF=()=>({lang:navigator.language.startsWith('fr')?1:0,done:{},k:0,tro:{},vu:{},hero:null,vague:30,bans:0,susp:0,jusqua:0,perdu:null,serie:0,coules:0,sac:{},partie:0,why:{},muet:0});
let E=NEUF();try{E=Object.assign(E,JSON.parse(localStorage.getItem(CLE)))}catch{}
const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify(E))}catch{}};
let D=null,ecran='intro';
// pioche sans remise : rien ne revient tant que tout n'est pas passe
function pioche(cle,l){let q=E.sac[cle];if(!q||!q.length){const der=E.sac['_'+cle];q=mel(l.map((_,i)=>i));if(q.length>1&&q.at(-1)===der)q.reverse();const w=q.filter(i=>/toilet/.test(l[i]?.[1]));if(w.length>1)q=[w[0],...q.filter(i=>!w.includes(i)),w[1]]}const i=q.pop();E.sac[cle]=q;E.sac['_'+cle]=i;return l[i]??l[0]}
const L=p=>p[E.lang],T=(k,v={})=>L(UI[k]).replace(/\{(\w+)\}/g,(_,x)=>v[x]);
const H=s=>String(s).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mel=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},un=a=>a[Math.random()*a.length|0],ent=(a,b)=>a+(Math.random()*(b-a+1)|0);
const nb=n=>n.toLocaleString(E.lang?'fr-FR':'en-US'),rang=()=>E.done.boss==='broken'?L(TROPHEES.king[0]):L([...RANGS].reverse().find(r=>E.k>=r[0])[1]);
const nbde=x=>Object.values(E.done).filter(v=>v===x).length,demolis=()=>nbde('broken')+nbde('junior'),clos=x=>['broken','friend','junior'].includes(x),finis=()=>POSTS.filter(p=>!p.boss&&clos(E.done[p.id])).length,gagne=()=>clos(E.done.boss);
const hero=()=>HEROS.find(h=>h.id===E.hero)||HEROS[0],moi=()=>hero().id;
const vig=p=>`<div class="vig" aria-hidden="true">${p.boss||IMAGES[p.id]?`<img alt="" src="${p.boss?IMAGE:IMAGES[p.id]}">`:`<svg viewBox="0 0 80 60" preserveAspectRatio="xMidYMid slice">${DESSINS[p.id]}</svg>`}</div>`;
// --- trophees : une coupe dessinee par trophee
const SIGNES={insult:P('M22 15h20v13H31l-5 5v-5h-4z','#fff')+P('M32 17.500v5M32 25.500h.1','',N,2.500),blind:P('M22 21q10 9 20 0M25 26l-2 3M32 27.500v3.500M39 26l2 3','',N,2.500),dash:R(22,20,20,5,N,2),
 sheep:[[26,20],[32,17],[38,20],[28,25],[36,25]].map(a=>O(...a,5,'#fff')).join('')+O(41,23,3.500,N),ban:O(32,22,8.500,'#fff',N,2)+P('M32 17v5l4 2','',N,2),ratio:P('M22 15l7 8 4-4 9 11M42 24v6h-6','',N,2.800),
 grail:P('M32 12l2.500 6 6.500.500-5 4 1.600 6.500-5.600-3.500-5.600 3.500 1.600-6.500-5-4 6.500-.500z','#fff',N,1.500),spam:P('M27 14h11v9l-5 9q-4 0-3-4l1-4h-7q-3-1-2-4l2-5q1-1 3-1z','#fff',N,1.800),down:P('M22 24q5-11 10-5t10-3v12H22z','#fff',N,1.500)+P('M24 13l16 17','','#c21d4e',3),
 kind:P('M32 31q-11-7-10-13 2-5 7-3l3 3 3-3q5-2 7 3 1 6-10 13z','#fff',N,1.500),king:P('M21 29l-2-14 7 6 6-9 6 9 7-6-2 14z','#fff',N,1.800)};
const METAUX={king:'#ffc928',grail:'#ffc928',insult:'#c3e300',blind:'#8fc7f0',dash:'#ff9ec4',sheep:'#8fe0b0',ban:'#ffb070',ratio:'#c9c5d6',spam:'#ff7098',down:'#b79bf0',kind:'#ff9ec4'};
const coupe=(id,cl='',force=0)=>{const ok=force||E.tro[id],c=ok?METAUX[id]:'#8885';return `<svg class="coupe ${cl} ${ok?'':'vide'}" viewBox="0 0 64 72" role="img" aria-label="${ok?H(L(TROPHEES[id][0])):'?'}">${P('M14 12q-9-1-8 7t13 11M50 12q9-1 8 7t-13 11','',c,4)}${P('M13 7h38q1 31-15 36v9h7v5H21v-5h7v-9Q12 38 13 7z',c)}${R(17,57,30,10,ok?N:'#8887',2)}${ok?P('M18 11q0 15 5 22','','#fff9',2.500)+SIGNES[id]:`<text x="32" y="30" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="18" fill="#8889">?</text>`}</svg>`};
const nbtro=()=>Object.keys(TROPHEES).filter(i=>E.tro[i]).length;
let file=[],montre=0;
function trophee(id){if(E.tro[id])return;E.tro[id]=1;garder();file.push(id);if(!montre)montrer()}
function montrer(){const id=file.shift(),z=$('#toast');if(!id){montre=0;z.innerHTML='';return}montre=1;son('trophee');z.innerHTML=`<div class="gain">${coupe(id)}<div><b>${H(L(TROPHEES[id][0]))}</b><span>${H(L(TROPHEES[id][1]))}</span></div></div>`;setTimeout(montrer,2600)}
function gagner(n){E.k=Math.max(0,E.k+n);$('#k').textContent=nb(E.k)}
function pousser(n){E.vague=Math.max(0,Math.min(100,E.vague+n));voirVague()}
function voirVague(){$('#vague').hidden=ecran!=='fil'&&ecran!=='duel';if(voirVague.e!==ecran){voirVague.e=ecran;mesurer()}$('#vague').className='vague'+(E.vague>70?' haut':'');$('#vt').textContent=T('wave');$('#vj').style.width=E.vague+'%';$('#vn').textContent=Math.floor(E.vague)+' %'}
const pourquoi=p=>L(p.boss?RAISON_BOSS:E.done[p.id]==='junior'?UI.rj:RAISONS[E.why[p.id]]||RAISONS[1]);
const reste=()=>Math.max(0,Math.ceil((E.jusqua-Date.now())/1000));
function perdre(q){son('fin');E.perdu=q;if(q==='vague'&&nbde('friend')>=2)E.perdu='amis';D=null;aller('perdu')}
// --- le fil : les creations arrivent, on peut les couler d'un clic
let flux=[],fid=0,enligne=1284;const scores={};
const coul=u=>{let h=7;for(const c of u)h=(h*33+c.charCodeAt(0))%997;return h*137%360};
const vote=(n,cle,bas,id='')=>`<span class="vote ${bas||n<0?'bas':''}"><span class="h" aria-hidden="true">▲</span><span ${id?`id="${id}"`:''}>${nb(n)}</span>${cle?`<button data-v="${cle}" aria-label="${T('down')}">▼</button>`:'<span class="h" style="padding:5px 10px 5px 0" aria-hidden="true">▼</span>'}</span>`;
function arrivee(v){flux=[{id:++fid,u:v[0],g:v[1],n:ent(1,6)},...flux].slice(0,2);if(ecran==='fil')voirFlux()}
function voirFlux(){const z=$('#flux');if(z)z.innerHTML=flux.map(f=>`<div class="direct ${f.bas?'coule':''}">${visage(f.u,f.bas?2:1)}<b>${H(L(f.g))}</b>${vote(f.n,f.bas?0:'f'+f.id,f.bas,'n'+f.id)}</div>`).join('')}
function coulerPost(id){const f=flux.find(x=>x.id===id);if(!f||f.bas)return;f.bas=1;f.n=-ent(8,60);son('pouce',.5);gagner(25);pousser(-1.5);if(++E.coules===10)trophee('down');voirFlux()}
function vivre(){enligne+=ent(-4,5);const o=$('#online');if(o)o.textContent=T('online',{n:nb(enligne)});if(ecran!=='fil')return;
 for(const p of POSTS){if(clos(E.done[p.id]))continue;scores[p.id]=(scores[p.id]??ent(20,400))+ent(0,3);const e=$('#s_'+p.id);if(e)e.textContent=nb(scores[p.id])}
 for(const f of flux)if(!f.bas){f.n+=ent(0,5);const e=$('#n'+f.id);if(e)e.textContent=nb(f.n)}}
setInterval(()=>{if(!document.hidden)vivre()},450);
const RYTHME=.6;let dernier=0; // % par seconde : la vague
function battre(dt){if(E.perdu||!E.hero||!(ecran==='fil'||ecran==='duel')||D&&D.fini||gagne())return;
 pousser(dt*RYTHME*(ecran==='fil'?.4:1)*(reste()?.15:1)*Math.pow(.85,nbde('junior')));dernier+=dt;if(dernier>4){dernier=0;arrivee(un(VAGUE.filter(w=>!flux.some(f=>f.u===w[0]))))}
 if(E.vague>=100)return perdre('vague');if(E.vague>75&&(battre.n=!battre.n))son('coeur');
 if(D&&D.e==='bloque'){const n=reste();if(n){const z=$('#compte');if(z)z.textContent=n}else{trophee('ban');manche()}}}
setInterval(()=>{if(!document.hidden)battre(.5)},500);
let forum='all';
const nav=()=>`<nav><p id="online">${T('online',{n:nb(enligne)})}</p><ul>${FORUMS.map(([s,n])=>`<li><button data-s="${s}" ${s===(ecran==='duel'?D.p.s:forum)?'aria-current="true"':''}><i class="rond" style="background:hsl(${coul(s)} 45% 58%)"></i><span>h/${s==='all'?T('all'):s}</span><small>${n}</small></button></li>`).join('')}</ul></nav>`;
const points=(n,t)=>`<span class="points" aria-label="${n}/${t}">${[...Array(t)].map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const etagere=()=>`<div class="etagere">${Object.keys(TROPHEES).map(i=>`<span title="${E.tro[i]?H(L(TROPHEES[i][0])+' : '+L(TROPHEES[i][1])):'?'}">${coupe(i)}</span>`).join('')}</div>`;
const cote=()=>`<aside><div class="carte profil">${visage(moi(),undefined,'gros')}<h3>~${H(moi()).replace(/_/g,'_<wbr>')}</h3><p class="titre-rang">${H(rang())}</p><div class="chiffres"><span>${T('changed')}</span><b>${demolis()}</b><span>${T('made')}</span><b>0</b><span>${T('bans')}</span>${points(E.bans,3)}<span>${T('susps')}</span>${points(E.susp,3)}</div></div><div class="carte"><h3>${T('trophies')} ${nbtro()}/${Object.keys(TROPHEES).length}</h3>${etagere()}</div></aside>`;
const ouvert=p=>{const i=POSTS.indexOf(p),f=finis();return clos(E.done[p.id])?0:(p.boss?5-f:i-1-f)<=0?2:1};
function aller(e){ecran=e;if(e!=='duel')D=null;garder();dessiner();scrollTo(0,0)}
function choisir(h){E={...NEUF(),lang:E.lang,tro:E.tro,sac:E.sac,vu:E.vu,muet:E.muet,film:1,partie:E.partie+1,hero:h};aller('fil')}
// --- la remise des prix : tous les trophees tombent, les createurs sont venus applaudir
function ceremonie(){const ids=Object.keys(TROPHEES).sort((a,b)=>(E.tro[b]||0)-(E.tro[a]||0)),venus=POSTS.filter(p=>clos(E.done[p.id]));
 return `<section class="gala"><div class="confettis" aria-hidden="true">${[...Array(46)].map((_,i)=>`<i style="left:${i*37%100}%;background:${['#c3e300','#ff9ec4','#ffc928','#8fc7f0','#fff'][i%5]};animation-delay:${(i*13%40)/10}s;animation-duration:${3+i%4}s"></i>`).join('')}</div>
 <h1>${H(rang())}</h1><div class="podium">${visage(moi(),1,'champion')}${E.done.boss==='broken'?`<svg class="couronne" viewBox="0 0 64 40" aria-hidden="true">${P('M8 36L3 8l15 12L32 3l14 17L61 8l-5 28z','#ffc928',N,2.500)}${O(32,25,4,'#c21d4e')}</svg>`:''}<div class="marche">1</div></div>
 <div class="prix">${ids.map((i,n)=>`<figure class="${E.tro[i]?'':'manque'}" style="animation-delay:${.5+n*.22}s">${coupe(i)}<figcaption>${E.tro[i]?H(L(TROPHEES[i][0])):'???'}</figcaption></figure>`).join('')}</div>
 <div class="public">${venus.map((p,n)=>`<figure style="animation-delay:${n*.13}s">${visage(p.u,E.done[p.id]==='junior'?0:1)}<figcaption>${H(E.done[p.id]==='friend'?T('s_friend'):pourquoi(p))}</figcaption></figure>`).join('')}</div><p class="venus">${T('came')}</p>
 <p class="zero">${T('made')}${E.lang?' ':''}: 0</p><div class="rang centre"><a class="btn" href="https://wreckonaut.com/${E.lang?'':'en/'}">${T('play')}</a><button class="btn pale" data-a="copier">${T('share')}</button><button class="btn pale" data-a="heros">${T('reset')}</button></div><p class="petit">${T('parody')}</p></section>`}
// --- l'accueil : un aigri en vedette, des gentils autour qu'on peut deja faire pleurer
let star=0,cible=0;
const PLACES=[['left',3,9],['right',2,3],['left',0,40],['right',0,35],['left',3,72],['right',1,66]];
const accueil=()=>`<section class="affiche"><div class="texte"><h1>King of<br><span>Haters</span> <em class="un">1</em></h1><p class="sous">Forget You're a Loser</p><p class="accroche">${T('pitch')}</p><p class="appat">${T('appat')}</p><button class="btn geant" data-a="${E.hero&&!E.perdu?'fil':'heros'}">${T(E.hero&&!E.perdu?'cont':'start')}</button><button class="revoir" data-a="film">▶ ${T('film')}</button><ol class="temps">${L(UI.temps).map((x,i)=>`<li><b>${['▼','“','✕'][i]}</b>${x}</li>`).join('')}</ol></div>
 <div class="plateau"><div class="soleil" aria-hidden="true"></div><div id="vedette"></div>${PLACES.map(([c,x,y],i)=>`<button class="gentil" data-i="${i}" style="${c}:${x}%;top:${y}%;animation-delay:-${i*.7}s" aria-label="${T('down')}">${visage(POSTS[i].u,1)}<span>${H(L(UI.joies)[i])}</span></button>`).join('')}</div></section>`;
function vedette(){const z=$('#vedette'),h=HEROS[star%HEROS.length];if(z)z.innerHTML=`${visage(h.id,undefined,'buste')}<svg class="couronne" viewBox="0 0 64 40" aria-hidden="true">${P('M8 36L3 8l15 12L32 3l14 17L61 8l-5 28z','#ffc928',N,2.500)}${O(32,25,4,'#c21d4e')}</svg><b>~${h.id}</b>`}
function blesser(i){const b=document.querySelector(`[data-i="${i}"]`);if(!b||!b.classList||b.classList.contains('triste'))return;b.classList.add('triste');b.querySelector('svg').outerHTML=visage(POSTS[i].u,2);b.querySelector('span').textContent='▼ -'+ent(12,480);
 setTimeout(()=>{if(!b.isConnected)return;b.classList.remove('triste');b.querySelector('svg').outerHTML=visage(POSTS[i].u,1);b.querySelector('span').textContent=L(UI.joies)[i]},2600)}
setInterval(()=>{if(ecran!=='intro'||document.hidden||filmEnCours)return;blesser(cible++*5%6);if(cible%3===0){star++;vedette()}},1500);
function dessiner(){
 document.documentElement.lang=E.lang?'fr':'en';$('#logo').innerHTML=`${T('forum')}<small>${T('devise')}</small>`;$('#langue').innerHTML=E.lang?'EN<i>glish</i>':'FR<i>ançais</i>';$('#langue').setAttribute?.('aria-label',E.lang?'English':'Français');$('#k').textContent=nb(E.k);
 voirVague();const m=$('#m');m.className={intro:'plein',heros:'large',fin:'large',fil:'trois',duel:'trois vit'}[ecran]||'seul';
 if(ecran==='intro'){m.innerHTML=accueil();vedette()}
 if(ecran==='heros')m.innerHTML=`<h2>${T('who')}</h2><div class="heros">${HEROS.map(h=>`<button class="carte" data-h="${h.id}">${visage(h.id,undefined,'gros')}<span><b>~${h.id}</b>${H(L(h.b))}</span></button>`).join('')}</div>`;
 if(ecran==='perdu'){const q=E.perdu,c=q==='ban'?['lostBanT','lostBan']:q==='amis'?['niceT','nice']:['lostWaveT','lostWave'];m.innerHTML=`<div class="carte fin perdu">${visage(moi(),q==='amis'?1:2,'enorme')}<h2>${T(c[0])}</h2><p>${T(c[1])}</p>${etagere()}<div class="rang centre"><button class="btn" data-a="encore">${T('retry')}</button><button class="btn pale" data-a="heros">${T('change')}</button></div></div>`}
 if(ecran==='fil'){const une=forum==='all'?(ouvert(POSTS.at(-1))===2?POSTS.at(-1):POSTS.find(p=>ouvert(p)===2)):null,l=POSTS.filter(p=>p!==une&&(forum==='all'||p.s===forum)).sort((a,b)=>ouvert(b)-ouvert(a));
  m.innerHTML=`${nav()}<section>${gagne()?`<button class="btn large" data-a="fin">${T('profile')}</button>`:''}${VIDES[forum]?`<div class="carte">${H(L(VIDES[forum]))}</div>`:'<div id="flux"></div>'}${une?`<button class="carte une" data-p="${une.id}">${vig(une)}<div><span class="etiq">${T('fight')}</span><h3>${H(L(une.t))}</h3><div class="pied"><span class="btn">${T('enter')}</span>${vote(scores[une.id]??=ent(200,900),0,0,'s_'+une.id)}</div></div></button>`:''}<div id="posts">${l.map(p=>{const d=E.done[p.id],o=ouvert(p),v=(d==='broken'||d==='junior')&&!p.boss;
  return `<button class="carte post" data-p="${p.id}" ${o===2?'':'disabled'}>${v?'<div class="vig efface">✕</div>':vig(p)}<div><div class="meta">h/${p.s} · ${v?T('deleted'):'~'+p.u}</div><h3>${H(L(p.t))}</h3><div class="pied">${clos(d)?`<span class="etat ${d}">${H(d==='friend'?T('s_friend'):pourquoi(p))}</span>`:o===1?`<span class="meta">${T('locked')}</span>`:vote(scores[p.id]??=ent(20,400),0,0,'s_'+p.id)}</div></div></button>`}).join('')}</div></section>${cote()}`;voirFlux()}
 if(ecran==='fin'){if(voirSon.e!=='fin')son('bravo');m.innerHTML=ceremonie()}voirSon.e=ecran;voirSon();voirUrl();
 if(ecran==='duel'&&D)duel()}
// --- le combat : il parle, tu choisis UNE vacherie, et si elle porte, combat de pouces
function ouvrir(id){const p=POSTS.find(x=>x.id===id);D={p,but:p.boss?3:2,ok:0,non:0,i:0,rates:0,e:'',opt:[],fil:[]};aller('duel');pouces()}
function phrase(t){if(D.p.l&&D.p.l[t])return D.p.l[t];const n=E.vu[t]||0;E.vu[t]=n+1;return DEFENSES[t][n%2]}
const plus=(ms,f)=>{const d=D;setTimeout(()=>{if(D===d)f()},ms)};
// le fil de commentaires : c = {u pseudo, x texte, niv retrait, h humeur, n votes, g verdict, sup supprime}
let cid=0;
function com(o){if(o.x!=='•••'&&!o.pv)son(o.fan?'pique':'pop');const c=Object.assign({id:++cid,n:1,niv:0},o);D.fil.push(c);voirFil();return c}
function voirCom(c){const mort=D.fini==='broken'&&!D.p.boss&&c.u===D.p.u,x=typeof c.x==='string'?c.x:L(c.x),neuf=!c.vu;c.vu=1;
 return `<li class="com ${c.moi?'moi':c.u===D.p.u?'op':''} ${c.g||''} ${c.sup?'sup':''} ${c.fan?'fan':''} ${c.adieu?'adieu':''} ${c.pv?'fleuri':''} ${mort?'mort':''} ${neuf?'neuf':''}" style="--niv:${c.niv}">${visage(c.u,c.h)}<div><div class="meta"><b>${mort?T('deleted'):'~'+c.u}</b>${c.u===D.p.u&&!mort?`<i>${T('auteur')}</i>`:''}${c.g?`<em>${T('v_'+c.g)}</em>`:''}</div><p>${H(x)}</p></div>${c.pv?`<span id="c${c.id}" class="sauter"><button data-f="${c.id}" aria-label="${T('down')}">▼ ${c.pv}</button></span>`:c.x==='•••'||c.mod?'':`<span id="c${c.id}">${vote(c.n,0,c.n<0)}</span>`}</li>`}
function voirFil(){const z=$('#coms');if(!z)return;z.innerHTML=D.fil.length?D.fil.slice(-16).map(voirCom).join(''):`<li class="ferme">${T('ferme')}</li>`;z.scrollTop=1e5}
// les votes montent ou plongent en direct, et font le karmass
function voter(c,but,fait=0){const d=D,pas=()=>{if(D!==d||c.sup)return;const reste=but-fait,s=Math.sign(reste)*Math.max(1,Math.ceil(Math.abs(reste)/5));fait+=s;c.n+=s;gagner(s);const z=$('#c'+c.id);if(z)z.innerHTML=vote(c.n,0,c.n<0);if(fait!==but)setTimeout(pas,80)};if(but)pas()}
const piquer=(ms)=>plus(ms,()=>{if(D.e!=='fini')com({u:un(VAGUE)[0],x:pioche('groupies',GROUPIES),h:0,niv:3,n:ent(3,60),fan:1})});
// un commentaire gentil debarque : trois pouces bas en 5 s, sinon il coute du karmass
function fleur(){son('fleur');const d=D,c=com({u:un(VAGUE)[0],x:pioche('tendres',TENDRES),h:1,n:ent(5,30),pv:3});setTimeout(()=>{if(D!==d||!c.pv||d.e==='fini')return;son('manque');c.pv=0;c.g='fleur';c.n+=ent(90,200);gagner(-150);pousser(2);voirFil()},5000)}
function couper(id){const c=D&&D.fil.find(x=>id?x.id===id:x.pv);if(!c||!c.pv)return;son(c.pv>1?'pouce':'coupe',.6);c.n-=ent(12,25);gagner(20);if(--c.pv){const b=$('#c'+c.id+' button');if(b)b.textContent='▼ '+c.pv}else{c.n=-ent(15,60);c.x=UI.removed;c.sup=1;voirFil()}}
function manche(){const d=D;let t=d.p.th[(E.partie-1+d.i++)%d.p.th.length];if(d.ok&&!d.redo&&!d.p.boss&&Math.random()<.4){t=un(['redo','critique']);d.redo=1}d.t=t;d.e='attend';d.opt=[];const c=com({u:d.p.u,x:'•••',h:1,n:ent(20,90)});maj();
 plus(600,()=>{son('pop');c.x=phrase(t);voirFil();d.opt=mel([{g:'juste',t,x:pioche(t,REPLIQUES[t])},{g:'faux',x:pioche('hors',HORS)},Math.random()<.5?{g:'gentil',x:pioche('gentil',GENTILS)}:{g:'violent',x:pioche('violent',VIOLENTS)}]);d.e='choix';maj();if(D.fil.length>1&&Math.random()<.5)plus(700,()=>{if(d.e==='choix')fleur()})})}
function jouer(i){const d=D,o=d&&d.e==='choix'&&d.opt[i];if(!o)return;const p=d.p,c=com({u:moi(),x:o.x,moi:1,niv:1});d.toi=o.x;d.e='attend';maj();
 const rep=(x,h,n)=>com({u:p.u,x,h,niv:2,n}),note=n=>{son({juste:'touche',faux:'rate',gentil:'gentil',violent:'touche'}[o.g]);c.g=o.g;voirFil();voter(c,n)};
 if(o.g==='juste'){if(o.t==='try')trophee('blind');if(o.t==='english')trophee('dash');plus(500,()=>note(Math.round(ent(150,300)*(1+.25*Math.min(4,E.serie)))));return plus(1300,()=>{rep(o.x[2]||p.boss&&pioche('boss',BOSS_TOUCHE)||(pioche('t-'+o.t,TOUCHE_TH[o.t]||TOUCHE)),2,ent(2,15));piquer(700);plus(2600,()=>{if(++d.ok<d.but)return manche();const fin=()=>finir(d.ko&&!d.sale&&!p.boss&&nbde('junior')*3<demolis()?'junior':'broken');if(p.boss)return fin();
  const c=com({u:p.u,x:'•••',h:2,n:1,adieu:1});maj();plus(1100,()=>{son('ouin');c.x=ADIEUX[p.id]&&Math.random()<.6?ADIEUX[p.id]:pioche('adieux',ADIEUX2);voirFil();plus(3300,fin)})})})}
 E.serie=0;d.sale=1;
 if(o.g==='faux'){plus(500,()=>note(ent(-9,4)||-1));return plus(1200,()=>{rep(pioche('rate',RATE),1,ent(40,120));piquer(700);pousser(4);plus(1700,()=>++d.non>=2?finir('ratio'):manche())})}
 if(o.g==='gentil'){plus(500,()=>note(-ent(40,95)));return plus(1200,()=>{rep(un(CONTENT),1,ent(90,300));plus(1700,()=>finir('friend'))})}
 E.bans++;plus(500,()=>note(ent(15,45)));plus(1500,()=>{son('modo');gagner(-300);c.x=UI.removed;c.sup=1;com({u:'modo_7',x:[0,1].map(i=>UI.warn[i].replace('{n}',E.bans)),h:0,niv:2,mod:1});maj();plus(1900,()=>{if(E.bans<3)return manche();E.bans=0;if(++E.susp>=3)return perdre('ban');E.jusqua=Date.now()+15e3;son('ban');d.e='bloque';maj()})})}
// combat de pouces : 7 s, les groupies tirent vers le haut, chaque frappe vers le bas
function pouces(){const d=D,c=hero().coupe,force=.9+Math.min(1,finis()*.12)+(d.p.boss?.4:0)-d.rates*.45;d.w={s:5,t:7,n:0,att:0,go:0};d.e='pouces';maj();
 const pas=()=>{if(D!==d)return;const w=d.w;if(!w.go&&++w.att<15)return setTimeout(pas,200);w.go=1;if(w.coupe>0){w.coupe-=.2;if(w.coupe<=0)maj()}else{w.t-=.2;w.s=Math.min(20,w.s+.2*Math.max(1,force+(7-w.t)*.3)*(.6+Math.random()*.8));
   if(c&&!d.vie&&w.t<4){son('panne');d.vie=1;w.coupe=1.4;maj()}else{if(w.n++%2===0)vole(0)}}
  if(w.t<=0||w.s<=-15)return fini(w);voirBras();setTimeout(pas,200)};
 const fini=w=>{const ko=w.s<=-15;if(w.s>=0){son('perdu');pousser(3);d.rates++;d.e='perdu';return E.vague>=100?perdre('vague'):maj()}
  son(ko?'ko':'plonge');gagner(ko?500:300);if(ko)trophee('spam');d.ko=d.ko||ko;d.rates=0;d.e='attend';d.opt=[];maj();plus(500,manche)};
 setTimeout(pas,500)}
function voirBras(){const w=D.w,b=$('#bras');if(!b)return;b.style.width=(w.s+20)*2.5+'%';$('#wt').textContent=Math.ceil(w.t);voirScore()}
// le score du post suit le combat
function voirScore(){const d=D,b=scores[d.p.id]??=ent(200,900),s=d.w?d.w.s:5,n=Math.round(s<0?s*23:b*s/5),z=$('#pvote');if(z)z.innerHTML=vote(n,0,n<0)}
function taper(){if(!D||D.e!=='pouces'||D.w.coupe>0)return;D.w.go=1;D.w.s-=1;son('pouce',Math.max(0,Math.min(1,(6-D.w.s)/20)));gagner(5);voirBras();vole(1)}
function vole(m){const z=$('#scene');if(!z||!z.appendChild)return;const s=document.createElement('span');s.className='vole '+(m?'tomber':'monter');s.textContent=m?'▼':'▲';s.style.left=(m?58:6)+Math.random()*32+'%';s.onanimationend=()=>s.remove();z.appendChild(s)}
function finir(q){const d=D;d.e='fini';d.fini=q;d.pleur=pioche('pleurs',PLEURS);if(q==='ratio')son('honte');if(q==='friend')son('ami');if(q==='broken'||q==='junior'){plus(400,()=>son('supprime'));plus(1700,()=>son('raison'))}d.fil.forEach(c=>c.pv=0);if(!(clos(E.done[d.p.id])&&q==='ratio'))E.done[d.p.id]=q;
 if(q==='ratio'){pousser(6);trophee('ratio')}if(q==='friend'){pousser(12);trophee('kind')}
 if(q==='broken'||q==='junior'){if(q==='broken'&&!d.p.boss)E.why[d.p.id]=RAISONS.indexOf(pioche('raisons',RAISONS));pousser(d.p.part?-18:-14);if(!d.sale&&++E.serie===3)trophee('insult');if(demolis()===3)trophee('sheep');if(q==='junior')trophee('grail');if(d.p.boss)trophee('king')}
 if(E.vague>=100)return perdre('vague');garder();maj()}
function sujet(){const d=D,p=d.p,q=d.fini,fin=q==='broken'||q==='junior',z=$('#scene');if(!z)return;z.className='sujet'+(fin?' mort':'');
 z.innerHTML=fin?`<div class="meta">h/${p.s} · ${p.boss?'~'+p.u:T('deleted')}</div><h2>${H(L(p.t))}</h2><div class="trou ${p.boss?'garde':''}">${vig(p)}<b>${p.boss?'':`<i class="pleur">${d.pleur}</i>`}${T(p.boss?'refus':'suppr')}</b></div><div class="gain succes">${coupe(q==='junior'?'grail':p.boss?'king':'spam','',1)}<div><small>${T('raison')}</small><b>${H(pourquoi(p))}</b></div></div>`
 :`${vig(p)}<div><div class="meta">h/${p.s} · ~${p.u}</div><h2>${H(L(p.t))}</h2><span id="pvote"></span></div>`;if(!fin)voirScore()}
function duel(){$('#m').innerHTML=`${nav()}<section class="arene"><ol id="etapes"></ol><div id="scene"></div><ul id="coms" aria-live="polite"></ul><div id="bas"></div></section>${cote()}`;mesurer();D.fil.forEach(c=>c.vu=1);sujet();voirFil();maj()}
function maj(){if(!D||ecran!=='duel')return;const d=D,p=d.p,z=$('#bas'),btn=(a,t,c='')=>`<button class="btn ${c}" ${a}>${t}</button>`;if(!z)return;
 const a=$('#m aside');if(a)a.outerHTML=cote();
 z.className='bas '+d.e;const et=d.e==='fini'?2:['pouces','perdu'].includes(d.e)?0:1;$('#etapes').innerHTML=L(UI.etapes).map((x,i)=>`<li class="${i===et?'ici':i<et?'fait':''}">${i+1}. ${x}</li>`).join('');
 $('.arene')?.classList?.toggle('duel',et===1);if(d.e==='attend')z.innerHTML=`<div class="ecrit"><i></i><i></i><i></i>${T('ecrit')}</div>`;
 if(d.e==='choix')z.innerHTML=`<div class="consigne">${T('choisir')} ${d.but>1?points(d.ok,d.but):''}</div>`+(d.opt.length?d.opt.map((o,i)=>`<button data-o="${i}" ><kbd>${i+1}</kbd>${H(L(o.x))}</button>`).join(''):'');
 const fl=$('#coms');if(fl)fl.scrollTop=1e5;
 if(d.e==='pouces'){const c=d.w.coupe>0&&hero().coupe;z.innerHTML=`<div class="bras"><span>▲ ${T('camp')}</span><div><i id="bras"></i></div><span>${T('camp2')} ▼</span><b id="wt"></b></div>${c?`<div class="panne">${H(L(c[0]))}</div>`:`<button class="fleche" data-a="pouce" aria-label="${T('down')}">▼<small>${T('marteler')}</small></button>`}`;voirBras()}
 if(d.e==='perdu')z.innerHTML=`<h2>${T('gateT')}</h2>${btn('data-a="pouces"',T('again'))}${btn('data-a="fil"',T('cont'),'pale')}`;
 if(d.e==='bloque')z.innerHTML=`<h2>${T('suspT')} ${E.susp}/3</h2><div class="compte" id="compte">${reste()}</div><p>${T('susp')}</p>`;
 if(d.e==='fini'){const q=d.fini;sujet();voirFil();
  const t={friend:()=>[T('friendT'),T('friend')],ratio:()=>[T('ratioT'),T('ratio')]}[q]?.();
  z.innerHTML=`${t?`<h2>${H(t[0])}</h2><p>${H(t[1])}</p>`:''}${q==='ratio'?btn(`data-p="${p.id}"`,T('again')):''}${p.boss&&q!=='ratio'?btn('data-a="fin"',T('profile')):btn('data-a="fil"',T('cont'),q==='ratio'?'pale':'')}`}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-s],[data-h],[data-v],[data-a],[data-p],[data-o],[data-f],[data-i]');if(!b)return;const d=b.dataset;if((d.a&&d.a!=='pouce')||d.s||d.h||d.p||d.o)son('clic');
 if(d.i){son('ouin');return blesser(+d.i)}if(d.a==='film')return filmer();if(d.f)return couper(+d.f);if(d.o)return jouer(+d.o);if(d.p)return ouvrir(d.p);if(d.a==='pouce')return taper();if(d.a==='pouces')return pouces();if(d.s){forum=d.s;return aller('fil')}if(d.h)return choisir(d.h);if(d.v)return coulerPost(+d.v.slice(1));if(d.a==='encore')return choisir(E.hero);
 if(d.a==='copier'){const t=T('shareT',{r:rang(),t:nbtro(),b:demolis()})+(location.protocol==='https:'?' '+location.href:'');navigator.clipboard?.writeText(t).then(()=>b.textContent=T('copied'),()=>b.textContent=t);return}
 aller(d.a)});
function voirSon(){const b=$('#son');b.innerHTML=`<svg viewBox="0 0 20 20" aria-hidden="true">${P('M2 7h4l5-4v14l-5-4H2z','currentColor')}${E.muet?P('M14 8l4 4M18 8l-4 4','','currentColor',1.800):P('M13.500 7q2 3 0 6M16 5q3.500 5 0 10','','currentColor',1.800)}</svg>`;b.setAttribute?.('aria-label',T('son'));b.setAttribute?.('aria-pressed',!E.muet)}
$('#son').onclick=()=>{E.muet=E.muet?0:1;garder();voirSon();son('pop')};
// faux onglets : un titre change toutes les 9 s, ou tout de suite si on clique dessus
const ONG=mel(ONGLETS.map((_,i)=>i)).slice(0,5);
function voirOnglets(neuf=-1){$('#onglets').innerHTML=`<span class="feux"><i></i><i></i><i></i></span><span class="ong ici"><i>H</i><b>Haters-Network</b><s>×</s><u></u></span>`+ONG.map((k,i)=>`<span class="ong${i===neuf?' neuf':''}" data-g="${i}" title="${H(L(ONGLETS[k]))}"><i>${ONGLETS[k][2]}</i><b>${H(innerWidth<=700?L(ONGLETS[k]).replace(/ [-|] [^-|]*$/,''):L(ONGLETS[k]))}</b><s>×</s></span>`).join('')+'<span class="plus">+</span>';
 // aucun titre coupe : on retire les onglets qui ne tiennent pas, jamais celui qui vient de changer
 const z=$('#onglets');while(z.scrollWidth>z.clientWidth){const l=[...z.querySelectorAll('[data-g]')];if(l.length<2)break;l.filter(x=>+x.dataset.g!==neuf).sort((a,b)=>b.offsetWidth-a.offsetWidth)[0].remove()}}
function voirUrl(){const p=D?.p;$('#sur').textContent=T('sur');$('#url').textContent='haters-network/'+(ecran==='duel'&&p?'h/'+p.s+'/'+p.jeu.toLowerCase().replace(/[^a-z0-9]+/g,'-'):{intro:'',fil:['h/everything','h/tout'][E.lang],perdu:['account-deleted','compte-supprime'][E.lang],fin:['hall-of-shame','palmares'][E.lang]}[ecran]??'');$('#moi').innerHTML=E.hero?visage(E.hero,0):''}
let sacOng=[];function tournerOng(i,force){if(!sacOng.length)sacOng=mel(ONGLETS.map((_,k)=>k));const j=sacOng.findIndex(k=>!ONG.includes(k));ONG[i]=sacOng.splice(j<0?0:j,1)[0];if(j<0)sacOng=[];voirOnglets(i);if(force||(!(D&&ecran==='duel'&&D.e==='pouces')&&Math.random()<.6))lorgner(i)}
// faux focus : l'onglet de tocard passe devant une ou deux secondes, sans rien bloquer
let lorgne=0;function lorgner(i){clearTimeout(lorgne);const z=$('#onglets'),o=z.querySelector(`[data-g="${i}"]`);if(!o)return;z.classList.add('ailleurs');o.classList.add('devant');lorgne=setTimeout(()=>{z.classList.remove('ailleurs');z.querySelector('.devant')?.classList.remove('devant')},1500+Math.random()*1000)}
$('#onglets').onclick=e=>{const o=e.target.closest('[data-g]');if(o){son('pop');tournerOng(+o.dataset.g,1)}};
let tourOng=0;setInterval(()=>{if(!document.hidden){const l=[...document.querySelectorAll('#onglets [data-g]')].filter(x=>x.offsetWidth);if(l.length)tournerOng(+l[tourOng++%l.length].dataset.g)}},9000);
$('#langue').onclick=()=>{E.lang=1-E.lang;garder();dessiner();voirOnglets()};$('#logo').onclick=()=>aller(E.perdu||!E.hero||ecran==='fil'?'intro':'fil');
addEventListener('keydown',e=>{if(ecran!=='duel'||e.ctrlKey||e.metaKey)return;if(e.key.toLowerCase()==='d'&&!e.repeat)D.e==='pouces'?taper():couper();const c=/^(?:Digit|Numpad)([1-3])$/.exec(e.code);if(c||/^[1-3]$/.test(e.key))jouer((c?c[1]:e.key)-1)});
function mesurer(){document.documentElement.style.setProperty('--tete',$('header').offsetHeight+'px')}
addEventListener('resize',()=>{mesurer();voirOnglets()});dessiner();mesurer();
voirOnglets();
// --- l'intro animee, calee sur la musique
const TEMPS=.3872; // 155 battements par minute, mesures sur « Casse-machoire »
const PLAN={
 haine:()=>`<div class="f-gros">${visage('here_since_1999',0)}</div>`,
 pluie:()=>`<div class="f-pluie">${[...Array(34)].map((_,i)=>`<i style="left:${i*29%100}%;font-size:${3+i*7%6}vmax;animation-delay:-${(i*17%30)/10}s;animation-duration:${.9+(i%5)*.22}s">▼</i>`).join('')}</div>`,
 cave:()=>`<div class="f-spot"></div><div class="f-bas">${visage('moms_basement_41',2)}</div>`,
 escargot:()=>`<img class="f-image" alt="" src="${IMAGES.snail||IMAGE}">`,
 talent:()=>`<div class="f-foule">${HEROS.slice(0,12).map(h=>visage(h.id,0)).join('')}</div>`,
 juge:()=>`<div class="f-gros bas">${visage('idea_guy',0)}</div>`,
 lit:()=>`<img class="f-image" alt="" src="${IMAGES.moss||IMAGE}">`,
 compte:()=>`<div class="f-duo">${visage('pondside_otis',1)}${visage('between_jobs_2007',0)}</div>`,
 rien:()=>'',vrai:()=>'',
 prix:()=>`<div class="f-spot"></div><div class="f-spot deux"></div>`,
 pouce:()=>`<div class="f-bas">${visage('cumulus_nina',2)}</div><b class="f-pouce">▼</b>`,
 roi:()=>`<div class="soleil"></div><div class="f-roi">${visage('menu_since_2016',0)}<svg class="couronne" viewBox="0 0 64 40">${P('M8 36L3 8l15 12L32 3l14 17L61 8l-5 28z','#ffc928',N,2.500)}${O(32,25,4,'#c21d4e')}</svg></div>`};
const RAMEAU=`<svg class="rameau" viewBox="0 0 60 150" aria-hidden="true"><path d="M52 145Q4 112 14 40 17 20 30 6" fill="none" stroke="#ffc928" stroke-width="3"/>${[[44,134,-62],[30,120,-48],[20,102,-32],[14,82,-16],[13,61,-2],[16,41,12],[23,23,28]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="#ffc928"><path d="M0 0Q-14-6-13-24 1-17 0 0z"/><path d="M2 0Q16-4 18-21 4-16 2 0z"/></g>`).join('')}</svg>`;
// trophees d'or de l'intro : un par recompense, sur le meme socle
const OR={
 pouce:`<rect x="24" y="14" width="19" height="50" rx="5"/><path d="M47 14h38q12 0 12 11 0 6-5 8 6 3 6 9 0 7-7 9 4 3 3 8-1 8-11 8H71q7 14 6 28-1 12-11 12-9 0-10-11-1-14-9-24z"/><path d="M71 33h21M72 50h19M70 66h14" class="t"/><path d="M53 20h24M30 21v32" class="l"/><path d="M59 104h14l4 20H55z"/>`,
 coupe:`<path d="M33 22H15q-3 34 28 42M87 22h18q3 34-28 42" class="a"/><path d="M28 10h64q2 46-20 62-6 5-6 14v12h12l5 26H37l5-26h12V86q0-9-6-14Q26 56 28 10z"/><path d="M24 6h72v9H24z"/><path d="M80 15l-7 12 8 7-9 13" class="t"/><path d="M36 22q0 24 9 36" class="l"/><circle cx="50" cy="33" r="3.500" class="n"/><circle cx="67" cy="33" r="3.500" class="n"/><path d="M48 52q10-10 21 0" class="t"/><path d="M48 39q-5 8 0 9 5-1 0-9z" fill="#8fd3ff" stroke="none"/>`,
 robot:`<path d="M60 14V4" class="t"/><circle cx="60" cy="5" r="5"/><rect x="31" y="13" width="58" height="42" rx="9"/><rect x="24" y="26" width="7" height="16" rx="3"/><rect x="89" y="26" width="7" height="16" rx="3"/><circle cx="47" cy="30" r="6" class="n"/><circle cx="73" cy="30" r="6" class="n"/><path d="M49 47q11-8 22 0" class="t"/><path d="M75 37q-6 9 0 11 6-2 0-11z" fill="#8fd3ff" stroke="none"/><path d="M39 19h26" class="l"/><rect x="38" y="59" width="44" height="40" rx="7"/><path d="M38 66Q20 70 21 90M82 66q18 4 17 24" class="a"/><path d="M50 72h20M50 80h20M50 88h11" class="t"/><path d="M44 99h11v25H44zM65 99h11v25H65z"/>`};
const statuette=o=>`<svg class="or" viewBox="0 0 120 168" aria-hidden="true"><defs><linearGradient id="or-${o}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".32" stop-color="#ffd23e"/><stop offset=".62" stop-color="#e09a12"/><stop offset=".8" stop-color="#ffdf6b"/><stop offset="1" stop-color="#a8640a"/></linearGradient></defs><g fill="url(#or-${o})" stroke="#5b3204" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">${OR[o]}<path d="M28 122h64l5 12H23z"/></g><path d="M18 134h84l6 30H12z" fill="#241c33" stroke="#0c0a13" stroke-width="2"/><rect x="38" y="141" width="44" height="16" rx="2" fill="url(#or-${o})"/><text x="60" y="153.500" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#3b2003">LOSER</text></svg>`;
const laureat=e=>`<div class="laureat"><div class="scene"><i class="rayons"></i>${RAMEAU}${statuette(e.o)}${RAMEAU}<b class="eclat">✦</b><b class="eclat">✦</b><b class="eclat">✦</b></div><small>${H(e.c)}</small><p>“${H(e.p[0][0])}”</p><div class="notes" role="img" aria-label="0/5">${[0,1,2,3,4].map(i=>`<svg viewBox="0 0 24 24" style="animation-delay:${.25+i*.09}s"><path d="M12 2.500l2.900 6.200 6.800.800-5 4.600 1.300 6.700-6-3.300-6 3.300 1.300-6.700-5-4.600 6.800-.800z" fill="none" stroke="#ffc928" stroke-width="1.700" stroke-linejoin="round"/></svg>`).join('')}<b>0/5</b></div><cite>${H(e.q)}</cite></div>`;
let filmEnCours=0,bande=null;
function couverture(){filmEnCours=1;const z=$('#film');z.hidden=false;z.className='attente';z.innerHTML=`<p>${UI.presente[0]}</p><button class="lire" data-film="go" aria-label="${T('lancer')}">▶</button><button class="saute" data-film="non">${T('passer')} ›</button>`}
function finFilm(){filmEnCours=0;if(bande){try{bande.g.gain.setTargetAtTime(0,OREILLE.c.currentTime,.12);bande.s.stop(OREILLE.c.currentTime+.8)}catch{}bande=null}E.film=1;garder();const z=$('#film');z.className='sortie';setTimeout(()=>{if(!filmEnCours){z.hidden=true;z.innerHTML=''}},500)}
async function filmer(){const n=filmEnCours=Date.now(),z=$('#film');z.hidden=false;z.className='noir';z.innerHTML='';let t0=performance.now()+250;
 if(!E.muet&&typeof AudioContext!=='undefined'){try{oreille();await Promise.race([pret,new Promise(r=>setTimeout(r,2500))]);if(filmEnCours!==n)return;const c=OREILLE.c;await c.resume();t0=performance.now()+250;if(TAMPONS.film){const s=c.createBufferSource(),g=c.createGain();s.buffer=TAMPONS.film[0];g.gain.value=.5;s.connect(g).connect(c.destination);s.start(c.currentTime+.25);bande={s,g}}}catch{}}
 let t=t0;const a=(quand,f)=>setTimeout(()=>{if(filmEnCours===n)f()},quand-performance.now());
 FILM.forEach((e,i)=>{e.p.forEach((m,k)=>{a(t,()=>{if(!k){z.className='joue f-'+e.v;z.innerHTML=`<div class="plan">${PLAN[e.v]()}</div><div class="phrases"></div><button class="saute" data-film="non">${T('passer')} ›</button>`}
   z.dataset.k=k;if(e.c){z.querySelector('.phrases').innerHTML=laureat(e);setTimeout(()=>{if(filmEnCours===n)son('modo')},780)}else{const b=document.createElement('p');b.textContent=m[0];z.querySelector('.phrases').append(b)}son(i===FILM.length-1&&k?'ko':'touche')});t+=m[2]*TEMPS*1000})});
 a(t+300,finFilm)}
$('#film').onclick=e=>{const b=e.target.closest('[data-film]');if(b?.dataset.film==='non')finFilm();else if(b||$('#film').className==='attente')filmer()};
addEventListener('keydown',e=>{if(filmEnCours&&e.key==='Escape')finFilm()});
if((!E.film&&ecran==='intro')||location.hash==='#intro')couverture();
