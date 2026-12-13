{
/* ================= DATA ================= */
const MAP=window.MAP;
const ROWS=MAP.own,TERR=MAP.ter;
const COLS=ROWS[0].length,NR=ROWS.length;
const NA={
 G:{n:'ドイツ',c:'#7f8896',f:'A',m:1,lv:'普通',d:'精強な機甲師団と空軍で電撃戦を仕掛ける'},
 I:{n:'イタリア',c:'#5f9b50',f:'A',m:1,lv:'難しい',d:'地中海とバルカンの覇権を狙う'},
 U:{n:'イギリス',c:'#c9763d',f:'L',m:1,lv:'普通',d:'強大な艦隊に守られた島国'},
 F:{n:'フランス',c:'#4a78c8',f:'L',m:1,lv:'難しい',d:'西部戦線を支える大陸軍'},
 P:{n:'ポーランド',c:'#d68aa0',f:'L',m:1,lv:'至難',d:'開戦直後、二正面から攻め込まれる'},
 S:{n:'ソ連',c:'#a8392f',f:'L',m:1,lv:'普通',d:'無尽蔵の国土と兵力（他国選択時は1941年6月に参戦）'},
 H:{n:'ハンガリー',c:'#94805c',f:'A',lv:'難しい',d:'枢軸側の小国。失地回復を目指す'},
 R:{n:'ルーマニア',c:'#c7ad4c',f:'A',lv:'難しい',d:'油田を抱えソ連と国境を接する'},
 Z:{n:'ブルガリア',c:'#6f8c58',f:'A',lv:'難しい',d:'バルカンの要衝に立つ枢軸の小国'},
 s:{n:'スロバキア',c:'#8a6d8f',f:'A',lv:'至難',d:'ドイツの保護下で生まれた小国'},
 E:{n:'スペイン',c:'#d1a23b',f:'X',lv:'普通',d:'内戦を終えたばかりの中立国'},
 O:{n:'ポルトガル',c:'#5f9c8c',f:'X',lv:'難しい',d:'大西洋に面した中立国'},
 V:{n:'アイルランド',c:'#6aab6a',f:'X',lv:'至難',d:'英国の隣に浮かぶ中立国'},
 N:{n:'ノルウェー',c:'#8b6f9f',f:'X',lv:'難しい',d:'山岳とフィヨルドの中立国'},
 W:{n:'スウェーデン',c:'#5d88ab',f:'X',lv:'普通',d:'鉄鉱石を産する北欧の中立国'},
 Q:{n:'フィンランド',c:'#a2b6c2',f:'X',lv:'難しい',d:'森と湖に守られた北の小国'},
 A:{n:'エストニア',c:'#6f93b5',f:'X',lv:'至難',d:'バルト海に面した小国'},
 B:{n:'ラトビア',c:'#a3896b',f:'X',lv:'至難',d:'バルト三国の中央に位置する'},
 M:{n:'リトアニア',c:'#b5a24f',f:'X',lv:'至難',d:'首都はカウナス。ヴィルノを失った国'},
 D:{n:'デンマーク',c:'#c97070',f:'X',lv:'至難',d:'バルト海の出口を押さえる小国'},
 L:{n:'オランダ',c:'#d38b4b',f:'X',lv:'難しい',d:'低地の中立国'},
 J:{n:'ベルギー',c:'#b8964a',f:'X',lv:'難しい',d:'独仏に挟まれた中立国'},
 C:{n:'スイス',c:'#c84e4e',f:'X',lv:'難しい',d:'アルプスに守られた永世中立国'},
 Y:{n:'ユーゴスラビア',c:'#7e6ba9',f:'X',lv:'普通',d:'多民族からなるバルカンの王国'},
 K:{n:'ギリシャ',c:'#6ba0d2',f:'X',lv:'普通',d:'山岳と島々の王国'},
 T:{n:'トルコ',c:'#b65b3b',f:'X',lv:'普通',d:'海峡を押さえる中立の大国'}};
const MAJ=['G','I','U','F','P','S'];
const ORDER=['G','I','U','F','P','S','H','R','Z','s','E','O','V','N','W','Q','A','B','M','D','L','J','C','Y','K','T'];
const CAP={},NAMES={};for(const[k,n,cap]of MAP.cities){NAMES[k]=n;if(cap)CAP[cap]=k}
const UT={
 inf:{n:'歩兵',cost:30,hp:100,atk:30,mv:2,rng:1,k:'land'},
 tank:{n:'戦車',cost:80,hp:140,atk:55,mv:3,rng:1,k:'land'},
 art:{n:'砲兵',cost:60,hp:90,atk:48,mv:2,rng:2,k:'land'},
 ftr:{n:'戦闘機',cost:100,hp:80,atk:36,mv:0,rng:6,k:'air'},
 bmb:{n:'爆撃機',cost:140,hp:100,atk:58,mv:0,rng:8,k:'air'},
 ship:{n:'戦艦',cost:140,hp:200,atk:60,mv:5,rng:2,k:'sea'}};
const EMV=4;
const TYPES=Object.keys(UT);
const MU={'tank>inf':1.15,'inf>tank':.85,'bmb>tank':1.2,'bmb>ship':1.3,'ftr>bmb':1.6,'ftr>inf':.6,'ftr>tank':.45,'ftr>art':.6,'ftr>ship':.4,'bmb>ftr':.3,'inf>ship':.6,'tank>ship':.6};
const GROUND=['inf','tank','art','ship'],AIRT=['ftr','bmb'];
const TDEF={plain:1,forest:1.2,mtn:1.4,marsh:1.1};const TCOST={plain:1,forest:2,mtn:3,marsh:2};
const TNAME={plain:'平地',forest:'森林',mtn:'山岳',marsh:'湿地',sea:'海'};
const ARMY={G:{inf:28,tank:12,art:7,air:5,ship:3,g:300},I:{inf:22,tank:3,art:6,air:4,ship:5,g:220},U:{inf:18,tank:3,art:4,air:5,ship:9,g:320},F:{inf:32,tank:7,art:9,air:4,ship:4,g:260},P:{inf:18,tank:2,art:4,air:1,g:80},S:{inf:40,tank:10,art:8,air:5,ship:2,g:240},H:{inf:6,art:2,g:60},R:{inf:8,art:1,g:60},Z:{inf:5,g:40},s:{inf:4,g:30}};
const SK={
 plain:['平地戦','平地で戦うとき与ダメージ+{}%',5],street:['市街戦','都市で戦うとき与ダメージ+{}%',5],forest:['森林戦','森林・湿地で戦うとき与ダメージ+{}%',5],mtn:['山岳戦','山岳で戦うとき与ダメージ+{}%',5],
 barr:['弾幕射撃','砲兵のHPが半分以下のとき与ダメージ+{}%',5],tide:['鋼鉄の奔流','戦車のHPが半分以下のとき与ダメージ+{}%',5],bayo:['銃剣突撃','歩兵のHPが半分以下のとき与ダメージ+{}%',5],
 linf:['歩兵指揮','歩兵を指揮時、{}%の確率で致命の一撃（1.5倍）',8],ltank:['機甲指揮','戦車を指揮時、{}%の確率で致命の一撃（1.5倍）',8],lart:['砲兵指揮','砲兵を指揮時、{}%の確率で致命の一撃（1.5倍）',8],lsea:['艦隊指揮','艦船を指揮時、{}%の確率で致命の一撃（1.5倍）',8],lair:['航空指揮','航空隊を指揮時、{}%の確率で致命の一撃（1.5倍）',8],
 crowd:['人海戦術','隣接する味方陸軍の与ダメージ+{}%',4],wolf:['狼群戦術','隣接する味方艦船の与ダメージ+{}%',4],
 eco:['経済専門家','毎ターンの収入+{}',5],mach:['整備','戦車・砲兵を指揮時、毎ターンHP+{}回復',3],repl:['補充','歩兵を指揮時、毎ターンHP+{}回復',3],depot:['工作艦','艦船を指揮時、毎ターンHP+{}回復',3],
 cover:['掩護','{}%の確率で受けるダメージを18%軽減',12],entr:['塹壕','砲兵から受けるダメージ-{}%',6],camo:['偽装','航空隊から受けるダメージ-{}%',6],
 blitz:['電撃戦','戦車を指揮時、{}%の確率で敵が反撃できない',12],guer:['ゲリラ戦','歩兵を指揮時、{}%の確率で敵が反撃できない',12],
 raid:['突撃','歩兵を指揮時、与ダメージ+{}%',6],armor:['機甲突撃','戦車を指揮時、与ダメージ+{}%',6],acc:['精密射撃','砲兵を指揮時、与ダメージ+{}%',6],expl:['爆破','都市・首都への与ダメージ+{}%',8],
 cross:['十字砲火','陸上での反撃ダメージ+{}%',6],sailor:['歴戦の水兵','海上での反撃ダメージ+{}%',6],carpet:['絨毯爆撃','航空隊で都市を攻撃時、与ダメージ+{}%',8],
 rumor:['流言','{}%の確率で攻撃した敵を混乱させ、次のターン行動不能にする',15],mob:['機動','指揮する部隊の移動力+1',0]};
const GENS={
 G:[['グデーリアン',5,'tank',{ltank:4,blitz:4,armor:4,mob:1}],['ロンメル',5,'tank',{armor:5,blitz:3,tide:3,mob:1}],['マンシュタイン',5,'inf',{linf:4,raid:4,cross:3,rumor:2}],['ルントシュテット',4,'inf',{cover:3,entr:3,linf:3}],['ケッセルリンク',4,'air',{lair:4,carpet:4,camo:2}],['デーニッツ',4,'ship',{wolf:5,lsea:3,sailor:2}],['モーデル',4,'tank',{tide:4,mach:3,armor:3}]],
 I:[['バルボ',3,'air',{lair:3,carpet:3}],['メッセ',3,'inf',{mtn:3,cover:3,linf:2}],['グラツィアーニ',2,'inf',{repl:3,plain:2}],['カヴァニャーリ',2,'ship',{lsea:2,sailor:2}]],
 U:[['モントゴメリー',4,'inf',{linf:3,entr:3,cross:3,eco:2}],['オコーナー',4,'tank',{armor:4,blitz:3,mob:1}],['ダウディング',4,'air',{lair:3,camo:3,cover:2}],['カニンガム',4,'ship',{lsea:4,sailor:3,depot:2}],['アレクサンダー',3,'inf',{plain:3,repl:2}]],
 F:[['ド・ゴール',4,'tank',{armor:4,blitz:2,tide:2}],['ジロー',3,'inf',{linf:2,plain:3}],['ヴェイガン',3,'inf',{cross:3,entr:2}],['ガムラン',2,'inf',{entr:3,cover:2}],['ダルラン',3,'ship',{lsea:3,sailor:2}]],
 P:[['アンデルス',3,'inf',{raid:3,bayo:2,mob:1}],['マチェク',3,'tank',{armor:3,tide:2}],['リッツ＝シミグウィ',2,'inf',{eco:2,repl:2}]],
 S:[['ジューコフ',5,'tank',{ltank:4,armor:4,crowd:3}],['コーネフ',4,'art',{lart:4,acc:4,expl:3}],['ロコソフスキー',4,'tank',{tide:3,armor:3,blitz:2}],['チュイコフ',4,'inf',{street:5,bayo:3,cross:3}],['ヴァシレフスキー',4,'inf',{linf:3,crowd:3}],['クズネツォフ',3,'ship',{lsea:3,depot:2}]],
 H:[['ヤーニ',2,'inf',{cover:2,repl:2}]],R:[['アントネスク',3,'inf',{linf:2,repl:2,eco:2}]],Z:[['ルコフ',2,'inf',{mtn:2,entr:2}]],s:[['チャトロシュ',1,'inf',{mtn:2}]],
 E:[['フランコ',4,'inf',{linf:3,mtn:3,guer:2}],['ヤグエ',3,'inf',{raid:3,bayo:2}]],O:[['カルモナ',2,'inf',{entr:2}]],N:[['ルーゲ',2,'inf',{mtn:3,guer:2}]],W:[['トーネル',2,'inf',{forest:2,cover:2}]],
 Q:[['マンネルヘイム',5,'inf',{forest:5,guer:4,entr:3,cover:3}],['シーラスヴオ',3,'inf',{forest:3,guer:3}]],A:[['ライドネル',2,'inf',{forest:2}]],B:[['バロディス',1,'inf',{cover:2}]],M:[['ラシュティキス',1,'inf',{repl:2}]],
 D:[['プライアー',1,'inf',{entr:1}]],L:[['ヴィンケルマン',2,'inf',{entr:2,street:2}]],J:[['ヴァン・オーフェルストラーテン',2,'inf',{entr:2,cover:2}]],C:[['ギザン',3,'inf',{mtn:4,entr:3}]],
 Y:[['シモヴィッチ',2,'air',{lair:2,camo:2}]],K:[['パパゴス',4,'inf',{mtn:4,cover:3,guer:2}]],T:[['チャクマク',3,'inf',{mtn:3,linf:2}]]};
const lv=(u,k)=>u&&u.g&&u.g.sk[k]||0;
const RESC={inf:80,tank:120,art:110,ship:140,ftr:130,bmb:150};

/* ================= STATE ================= */
const K=(c,r)=>c+','+r;
const ax=(c,r)=>[c-(r-(r&1))/2,r];
const off=(q,r)=>[q+(r-(r&1))/2,r];
const DIRS=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
const S=22,SQ=Math.sqrt(3),MG=S;
const px=c=>[MG+S*SQ*(c.c+.5*(c.r&1)+.5),MG+S+S*1.5*c.r];
const WW=MG*2+S*SQ*(COLS+.5),WH=MG*2+S*2+S*1.5*(NR-1);
let POOL={},AIR=[],aid=0,FXD=0,C={},CL=[],LAND=[],gold={},dead={},fac={},tech={},player='G',turn=0,over=false,logs=[],fx=[],baseDirty=true;
let onLog=null,end=()=>{};
const hash=(c,r)=>(((c*73856093)^(r*19349663))>>>0)%100;
const hostile=(a,b)=>!!a&&!!b&&a!==b&&fac[a]!=='X'&&fac[b]!=='X'&&fac[a]!==fac[b];
const friendly=(a,b)=>a===b||(!!a&&!!b&&fac[a]!=='X'&&fac[a]===fac[b]);
function build(){
 C={};CL=[];const TM={p:'plain',f:'forest',m:'mtn',w:'marsh'};
 for(let r=0;r<NR;r++)for(let c=0;c<COLS;c++){const ch=ROWS[r][c];const k=K(c,r);const sea=ch==='.'||ch==='~',vd=ch==='#';
  const x={c,r,k,land:!sea&&!vd,sea,vd,lake:ch==='~',o:(sea||vd)?null:ch,u:null,cap:false,city:false,name:NAMES[k]||''};x.ter=x.land?TM[TERR[r][c]]||'plain':sea?'sea':'void';C[k]=x;CL.push(x)}
 for(const x of CL){x.adj=[];x.nb=[];const[q,r]=ax(x.c,x.r);const[X,Y]=px(x);
  for(const[dq,dr]of DIRS){const[c2,r2]=off(q+dq,r+dr);const n=C[K(c2,r2)]||null;if(n&&!n.vd)x.adj.push(n);
   const[x2,y2]=px({c:c2,r:r2});const e=((Math.round(Math.atan2(y2-Y,x2-X)*180/Math.PI/60)%6)+6)%6;x.nb.push([n,e])}}
 for(const x of CL){const s=new Set(x.adj);for(const a of x.adj)for(const b of a.adj)if(b!==x)s.add(b);x.r2=[...s];x.coast=x.land&&x.adj.some(n=>n.sea&&!n.lake)}
 for(const k in NAMES)if(C[k]&&C[k].land)C[k].city=true;
 for(const n in CAP){const x=C[CAP[n]];if(x)x.cap=true}
 LAND=CL.filter(x=>x.land);baseDirty=true}
function field(src,mode){const d={},q=[];for(const x of CL){if(src(x)){d[x.k]=0;q.push(x)}else d[x.k]=Infinity}
 for(let i=0;i<q.length;i++){const x=q[i];for(const n of x.adj){
  if(mode==='land'&&!n.land)continue;if(mode==='sea'&&!n.sea)continue;
  if(mode!=='sea'&&n.land&&fac[n.o]==='X')continue;
  if(d[n.k]>d[x.k]+1){d[n.k]=d[x.k]+1;q.push(n)}}}return d}
function spawn(x,t,o,fresh){x.u={t,o,hp:UT[t].hp,mv:!!fresh,ac:!!fresh,g:null}}
function seaSpot(x){return x.adj.find(n=>n.sea&&!n.lake&&!n.u)}
function place(){
 for(const n of ORDER){const A=ARMY[n];gold[n]=A?A.g:(n===player?150:30);tech[n]={inf:0,tank:0,art:0,ship:0,ftr:0,bmb:0};
  const own=LAND.filter(x=>x.o===n);if(!own.length)continue;
  const df=field(x=>x.land&&x.o!==n&&fac[x.o]!=='X'&&fac[x.o]!==fac[n],'land');
  const cap=C[CAP[n]];
  const cities=own.filter(x=>x.city&&x!==cap).sort((a,b)=>df[a.k]-df[b.k]);
  const rest=own.filter(x=>!x.city).sort((a,b)=>df[a.k]-df[b.k]);
  const slots=[cap,...cities,...rest].filter(Boolean);
  let list=[];
  if(A){const cnt={...A};const ncity=Math.min(cnt.inf,1+cities.length);for(let i=0;i<ncity;i++)list.push('inf');cnt.inf-=ncity;
   const pat=['tank','inf','art','inf'];let any=true;while(any){any=false;for(const t of pat)if(cnt[t]>0){cnt[t]--;list.push(t);any=true}}
   let sh=A.ship||0;for(const x of[cap,...cities])if(sh>0&&x.coast){const s=seaSpot(x);if(s){spawn(s,'ship',n);sh--}}}
  else{const k=Math.max(1,Math.round(own.length/7));for(let i=0;i<k;i++)list.push('inf')}
  list.forEach((t,i)=>{const x=slots[i];if(x)spawn(x,t,n)});
  if(A&&A.air){const fields=[cap,...cities].filter(Boolean);let k=0;for(let i=0;i<A.air;i++){const t=i%2?'bmb':'ftr';let f=null;for(let j=0;j<fields.length;j++){const c=fields[(k+j)%fields.length];if(planesAt(c.k).length<acap(c)){f=c;k=(k+j+1)%fields.length;break}}if(f)AIR.push({id:++aid,t,o:n,hp:UT[t].hp,b:f.k,used:false,ic:false,g:null})}}
  POOL[n]=[];const gl=GENS[n]||[];for(const[nm,s,pt,sk]of gl){const g={n:nm,s,sk,pt,cd:0,o:n};const pl=pt==='air'?AIR.find(p=>p.o===n&&!p.g&&p.t==='bmb')||AIR.find(p=>p.o===n&&!p.g):null;if(pl){pl.g=g;continue}const cand=pt==='ship'?CL.find(x=>x.u&&x.u.o===n&&x.u.t==='ship'&&!x.u.g):slots.find(x=>x.u&&x.u.t===pt&&!x.u.g);const x=cand||slots.find(x=>x.u&&!x.u.g);if(x)x.u.g=g;else POOL[n].push(g)}}}
function log(m){logs.unshift(m);logs=logs.slice(0,3);if(onLog)onLog()}
function reach(h){const u=h.u,res=new Map();if(!u||u.mv)return res;const T0=UT[u.t],T=lv(u,'mob')?{...T0,mv:T0.mv+1}:T0;
 if(T.k==='air'){const seen={[h.k]:1},q=[[h,0]];for(let i=0;i<q.length;i++){const[x,d]=q[i];if(d>=T.mv)continue;
   for(const n of x.adj){if(seen[n.k])continue;seen[n.k]=1;if(n.land&&!n.u&&friendly(u.o,n.o))res.set(n.k,n);q.push([n,d+1])}}return res}
 const seaBfs=(lim,landing)=>{const seen={[h.k]:1},q=[[h,0]];
  for(let i=0;i<q.length;i++){const[x,d]=q[i];
   if(landing)for(const n of x.adj)if(n.land&&!n.u&&(friendly(u.o,n.o)||hostile(u.o,n.o)))res.set(n.k,n);
   if(d>=lim)continue;
   for(const n of x.adj){if(seen[n.k]||!n.sea)continue;seen[n.k]=1;
    if(n.u){if(friendly(u.o,n.u.o))q.push([n,d+1]);continue}res.set(n.k,n);q.push([n,d+1])}}};
 if(T.k==='sea'){seaBfs(T.mv,false);return res}
 if(h.sea){seaBfs(EMV,true);return res}
 const dist={[h.k]:0},q=[[h,0]];
 while(q.length){let mi=0;for(let i=1;i<q.length;i++)if(q[i][1]<q[mi][1])mi=i;const[x,d]=q.splice(mi,1)[0];if(d>dist[x.k])continue;
  for(const n of x.adj){
   if(n.sea){if(!n.lake&&!n.u&&!res.has(n.k)&&x.coast!==false)res.set(n.k,n);continue}
   if(fac[n.o]==='X'&&n.o!==u.o)continue;
   let nd=d+TCOST[n.ter];
   if(nd>T.mv){if(x!==h)continue;nd=T.mv}
   if(dist[n.k]!==undefined&&dist[n.k]<=nd)continue;dist[n.k]=nd;
   if(n.u){if(friendly(u.o,n.u.o))q.push([n,nd]);continue}
   res.set(n.k,n);if(friendly(u.o,n.o))q.push([n,nd])}}
 return res}
function targetsFrom(p,u){if(!u||u.ac)return[];const T=UT[u.t];
  return(T.rng>1?p.r2:p.adj).filter(x=>x.u&&x.u!==u&&hostile(u.o,x.u.o))}
const gA=u=>u.g?1+.06*u.g.s:1,gD=u=>u.g?1+.05*u.g.s:1;
function est(a,ap,d,dp,counter){const Ta=UT[a.t],Td=UT[d.t];
 let atk=Ta.atk*(1+.12*(tech[a.o]?tech[a.o][a.t]:0))*(a.hp/Ta.hp*.5+.5)*gA(a);
 if(Ta.k==='land'&&ap.sea)atk*=.35;
 atk*=MU[a.t+'>'+d.t]||1;
 let b=0;const bt=Ta.k==='land'?(dp.city?'street':dp.ter==='plain'?'plain':dp.ter==='mtn'?'mtn':(dp.ter==='forest'||dp.ter==='marsh')?'forest':''):'';
 if(bt)b+=5*lv(a,bt);
 const half=a.hp<Ta.hp/2;if(half)b+=5*lv(a,a.t==='art'?'barr':a.t==='tank'?'tide':a.t==='inf'?'bayo':'');
 b+=6*lv(a,a.t==='inf'?'raid':a.t==='tank'?'armor':a.t==='art'?'acc':'');
 if(dp.city){b+=8*lv(a,'expl');if(Ta.k==='air')b+=8*lv(a,'carpet')}
 if(counter)b+=6*lv(a,Ta.k==='sea'?'sailor':'cross');
 const aura=Ta.k==='sea'?'wolf':Ta.k==='land'?'crowd':'';if(aura&&ap.adj)for(const n of ap.adj)if(n.u&&n.u!==a&&n.u.o===a.o)b+=4*lv(n.u,aura);
 atk*=1+b/100;
 let def=(1+.08*(tech[d.o]?tech[d.o][d.t]:0))*gD(d);
 if(a.t==='art')def*=1/(1-.06*lv(d,'entr'));if(Ta.k==='air')def*=1/(1-.06*lv(d,'camo'));
 if(Td.k==='land'){if(dp.land){def*=TDEF[dp.ter]+(dp.cap?.5:dp.city?.25:0);if(a.t==='tank'&&(dp.ter==='mtn'||dp.ter==='forest'))atk*=.85}
  else def*=(a.t==='ship'||Ta.k==='air')?.45:.6}
 return atk/def}
const LEAD={inf:'linf',tank:'ltank',art:'lart',ship:'lsea',ftr:'lair',bmb:'lair'};
function doMove(a,b){const u=a.u;b.u=u;a.u=null;u.mv=true;
 const[x1,y1]=px(a),[x2,y2]=px(b);u.ax=x1-x2;u.ay=y1-y2;u.at=now();
 if(UT[u.t].k==='land'&&b.sea)u.ac=true;
 if(UT[u.t].k==='land'&&b.land&&hostile(u.o,b.o))capture(b,u.o)}
const now=()=>typeof performance!=='undefined'?performance.now():Date.now();
function capture(x,n){const old=x.o;x.o=n;baseDirty=true;
 for(const p of planesAt(x.k).slice())if(!friendly(p.o,n))killPlane(p,`${x.name}の飛行場が占領され、${NA[p.o].n}の${UT[p.t].n}が失われた`);
 if(x.cap&&CAP[old]===x.k&&!dead[old])annex(old,n)}
function annex(old,n){dead[old]=true;for(const p of AIR.filter(p=>p.o===old))killPlane(p);gold[n]+=gold[old]||0;gold[old]=0;
 for(const x of CL){if(x.land&&x.o===old)x.o=n;if(x.u&&x.u.o===old){fxBoom(x);x.u=null}}
 baseDirty=true;log(`★ ${NA[n].n}が${NA[old].n}を併合！`);
 if(old===player)return end(false);
 if(fac[player]!=='X'&&MAJ.filter(m=>fac[m]!=='X'&&fac[m]!==fac[player]).every(m=>dead[m]))end(true)}
function fxBoom(x){const[a,b]=px(x);fx.push({t:'boom',x:a,y:b,t0:now()+FXD})}
function fxNum(x,v,col){const[a,b]=px(x);fx.push({t:'num',x:a,y:b-8,v,col,t0:now()+FXD})}
function attack(a,d){const A=a.u,D=d.u,Ta=UT[A.t],Td=UT[D.t];
 let dmg=est(A,a,D,d)*(.85+Math.random()*.3),tag='';
 if(Math.random()*100<8*lv(A,LEAD[A.t])){dmg*=1.5;tag='致命の一撃！ '}
 if(Math.random()*100<12*lv(D,'cover'))dmg*=.82;
 dmg=Math.max(4,Math.round(dmg));
 D.hp-=dmg;A.mv=true;A.ac=true;fxNum(d,(tag?'!':'')+'-'+dmg,tag?'#ffe14a':'#ffd7c9');sfx(Ta.k==='air'?'air':Ta.k==='sea'||A.t==='art'?'boom':'gun');
 const[x1,y1]=px(a),[x2,y2]=px(d);fx.push({t:'shot',x:x1,y:y1,x2,y2,t0:now()});
 if(D.hp<=0){d.u=null;fxBoom(d);sfx('kill');if(D.g)retire(D);log(`${tag}${NA[A.o].n}の${Ta.n}が${NA[D.o].n}の${Td.n}${D.g?'（'+D.g.n+'）':''}を撃破`);
  if(Ta.k==='land'&&d.land&&a.adj.includes(d)){doMove(a,d);return d}return a}
 if(Math.random()*100<15*lv(A,'rumor')){D.st=1;tag+='敵が混乱！ '}
 const nocnt=Math.random()*100<12*lv(A,A.t==='tank'?'blitz':A.t==='inf'?'guer':'');
 if(a.adj.includes(d)&&!nocnt){let rd=est(D,d,A,a,true)*.5*(.85+Math.random()*.3);if(Math.random()*100<12*lv(A,'cover'))rd*=.82;rd=Math.max(1,Math.round(rd));A.hp-=rd;fxNum(a,'-'+rd,'#ffe9a8');
  if(A.hp<=0){a.u=null;fxBoom(a);if(A.g)retire(A);log(`${NA[A.o].n}の${Ta.n}は反撃で壊滅`);return null}}
 else if(nocnt)tag+='反撃を封じた！ ';
 log(`${tag}${NA[A.o].n}の${Ta.n}が${NA[D.o].n}の${Td.n}に${dmg}ダメージ`);return a}
function retire(u){const g=u.g;u.g=null;g.cd=3;(POOL[u.o]=POOL[u.o]||[]).push(g)}
function appoint(x,g){const p=POOL[x.u.o];const i=p.indexOf(g);if(i<0||g.cd>0||x.u.g)return false;p.splice(i,1);x.u.g=g;return true}
let sfx=()=>{};
function hexDist(a,b){const[q1,r1]=ax(a.c,a.r),[q2,r2]=ax(b.c,b.r);const dq=q1-q2,dr=r1-r2;return(Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2}
const acap=x=>x&&x.land&&x.city?(x.cap?4:2):0;
const planesAt=k=>AIR.filter(p=>p.b===k);
function strikeTargets(p){const b=C[p.b],r=UT[p.t].rng;return CL.filter(x=>x.u&&hostile(p.o,x.u.o)&&hexDist(b,x)<=r)}
function rebaseTargets(p){const b=C[p.b];return LAND.filter(x=>x.city&&x.k!==p.b&&friendly(p.o,x.o)&&planesAt(x.k).length<acap(x)&&hexDist(b,x)<=10)}
function killPlane(p,why){const i=AIR.indexOf(p);if(i>=0)AIR.splice(i,1);if(p.g)retire(p);if(why)log(why)}
function buyPlane(x,t,o){gold[o]-=UT[t].cost;AIR.push({id:++aid,t,o,hp:UT[t].hp,b:x.k,used:true,ic:false,g:null})}
function rebase(p,x){const[a1,b1]=px(C[p.b]),[a2,b2]=px(x);fx.push({t:'fly',x:a1,y:b1,x2:a2,y2:b2,o:p.o,tp:p.t,t0:now(),one:1});p.b=x.k;p.used=true}
function airStrike(p,T){const base=C[p.b],P=UT[p.t];p.used=true;const[a1,b1]=px(base),[a2,b2]=px(T);
 fx.push({t:'fly',x:a1,y:b1,x2:a2,y2:b2,o:p.o,tp:p.t,t0:now()});sfx('air');FXD=520;
 try{
 const ic=AIR.find(f=>f.t==='ftr'&&hostile(f.o,p.o)&&!f.ic&&hexDist(C[f.b],T)<=UT.ftr.rng);
 if(ic){ic.ic=true;const[a3,b3]=px(C[ic.b]);fx.push({t:'fly',x:a3,y:b3,x2:a2,y2:b2,o:ic.o,tp:'ftr',t0:now()});
  const d1=Math.max(3,Math.round(est(ic,C[ic.b],p,T)*(.85+Math.random()*.3)));p.hp-=d1;fxNum(T,'迎撃 -'+d1,'#9fd7ff');
  if(p.t==='ftr'&&p.hp>0){const d2=Math.max(2,Math.round(est(p,base,ic,T)*.6*(.85+Math.random()*.3)));ic.hp-=d2;if(ic.hp<=0)killPlane(ic,`${NA[ic.o].n}の迎撃機が撃墜された`)}
  if(p.hp<=0){killPlane(p,`${NA[p.o].n}の${P.n}は${NA[ic.o].n}の戦闘機に迎撃され撃墜された`);return false}}
 const D=T.u;if(!D)return true;let dmg=est(p,base,D,T)*(.85+Math.random()*.3),tag='';
 if(Math.random()*100<8*lv(p,'lair')){dmg*=1.5;tag='致命の一撃！ '}if(Math.random()*100<12*lv(D,'cover'))dmg*=.82;
 dmg=Math.max(4,Math.round(dmg));D.hp-=dmg;fxNum(T,(tag?'!':'')+'-'+dmg,tag?'#ffe14a':'#ffd7c9');fx.push({t:'boom',x:a2,y:b2,t0:now()+FXD});
 if(D.hp<=0){T.u=null;if(D.g)retire(D);log(`${tag}${NA[p.o].n}の${P.n}が${NA[D.o].n}の${UT[D.t].n}を撃破`);sfx('kill');return true}
 if(Math.random()*100<15*lv(p,'rumor'))D.st=1;
 const aa=Math.max(1,Math.round(est(D,T,p,base)*(UT[D.t].k==='sea'?.4:.22)*(.85+Math.random()*.3)));p.hp-=aa;
 log(`${tag}${NA[p.o].n}の${P.n}が${NA[D.o].n}の${UT[D.t].n}を爆撃：${dmg}ダメージ（対空砲火 ${aa}）`);
 if(p.hp<=0)killPlane(p,`${NA[p.o].n}の${P.n}は対空砲火で撃墜された`);return true}finally{FXD=0}}
function aiAir(n){const ef=fac[n]==='A'?'L':'A';
 for(const p of AIR.filter(p=>p.o===n&&!p.used)){if(over)return;const tg=strikeTargets(p);let best=null,bs=p.t==='ftr'?22:6;
  for(const t of tg){const e=est(p,C[p.b],t.u,t);const s=(e>=t.u.hp?70:e/UT[t.u.t].hp*60)+(t.cap?10:t.city?4:0);if(s>bs){bs=s;best=t}}
  if(best){airStrike(p,best);continue}
  if(!tg.length&&Math.random()<.5){const lf=field(x=>x.land&&hostile(n,x.o),'land');const rb=rebaseTargets(p).sort((a,b)=>lf[a.k]-lf[b.k])[0];if(rb&&lf[rb.k]<lf[p.b])rebase(p,rb)}}}
function income(n){let g=0,h=0;for(const x of LAND)if(x.o===n){h++;g+=x.cap?30:x.city?10:0}for(const x of CL)if(x.u&&x.u.o===n)g+=5*lv(x.u,'eco');for(const p of AIR)if(p.o===n)g+=5*lv(p,'eco');return g+Math.floor(h/12)}
function declare(by,t){if(fac[by]==='X'){fac[by]=fac[t]==='A'?'L':'A';if(fac[t]==='X')fac[t]=fac[by]==='A'?'L':'A';gold[by]+=50;baseDirty=true;log(`⚔ ${NA[by].n}が${NA[t].n}に宣戦布告し、${fac[by]==='A'?'枢軸':'連合'}側で参戦！`);return}
 if(fac[t]!=='X')return;fac[t]=fac[by]==='A'?'L':'A';gold[t]+=50;baseDirty=true;
 log(`⚔ ${NA[by].n}が${NA[t].n}に宣戦布告！ ${NA[t].n}は${fac[t]==='A'?'枢軸':'連合'}側で参戦`)}
function newTurn(){turn++;
 const EV=[[7,'G','D','ヴェーザー演習作戦'],[7,'G','N','ヴェーザー演習作戦'],[8,'G','L','黄色作戦'],[8,'G','J','黄色作戦'],[13,'I','K','ギリシャ侵攻'],[19,'G','Y','ユーゴスラビア侵攻'],[21,'G','S','バルバロッサ作戦']];
 for(const[t,a,b,nm]of EV)if(turn>=t&&a!==player&&!dead[a]&&!dead[b]&&fac[b]==='X'&&fac[a]!=='X'){log(`⚔ ${nm}発動！`);declare(a,b)}
 for(const n of ORDER)if(!dead[n])gold[n]+=Math.floor(income(n)*(fac[n]==='X'?.35:NA[n].m?(n!==player&&fac[n]==='A'?1.3:1):.6));
 for(const x of CL)if(x.u){const u=x.u,mx=UT[u.t].hp;
  if(x.land&&x.city&&friendly(u.o,x.o))u.hp=Math.min(mx,u.hp+25);else if(x.land&&!u.ac&&!u.mv)u.hp=Math.min(mx,u.hp+8);
  const rg={inf:'repl',tank:'mach',art:'mach',ship:'depot'}[u.t];if(rg)u.hp=Math.min(mx,u.hp+3*lv(u,rg));
  u.mv=false;u.ac=false;if(u.st){u.mv=u.ac=true;u.st=0}}
 for(const n in POOL)for(const g of POOL[n])if(g.cd>0)g.cd--;
 for(const p of AIR){p.used=false;p.ic=false;const b=C[p.b];p.hp=Math.min(UT[p.t].hp,p.hp+(b&&b.cap?25:15))}}
function research(n,t){const L=tech[n][t];if(L>=3)return false;const c=RESC[t]*(L+1);if(gold[n]<c)return false;gold[n]-=c;tech[n][t]++;return true}

/* ================= AI ================= */
function aiTurn(n){if(dead[n])return;if(fac[n]==='X')return aiRecruit(n,null);const ef=fac[n]==='A'?'L':'A';
 aiAir(n);if(over)return;
 if(NA[n].m&&turn>=24){const ch={G:.03,I:.03,S:.02}[n]||0;
  if(Math.random()<ch){const nb=new Set();for(const x of LAND)if(x.o===n)for(const y of x.adj)if(y.land&&fac[y.o]==='X'&&y.o!=='S')nb.add(y.o);
   const a=[...nb];if(a.length)declare(n,a[Math.floor(Math.random()*a.length)])}}
 const en=x=>x.land&&hostile(n,x.o);
 const lf=field(en,'land'),af=field(en,'all');
 const sf=field(x=>x.u&&hostile(n,x.u.o)&&(x.sea||x.coast),'sea');
 const hf=field(x=>x.land&&x.city&&friendly(n,x.o),'land');
 const rk={art:0,ship:2,tank:3,inf:4};
 const capC=C[CAP[n]];const cf=capC?field(x=>x===capC,'land'):null;
 let obj=null,od=1e9;if(cf)for(const m of ORDER){if(dead[m]||!hostile(n,m))continue;const c=C[CAP[m]];if(!c||c.o!==m)continue;const d=cf[c.k]-(NA[m].m?6:0);if(d<od){od=d;obj=c}}
 const of=obj?field(x=>x===obj,'land'):null;
 const threat=cf&&CL.some(x=>x.u&&hostile(n,x.u.o)&&cf[x.k]<=4);
 const mine=CL.filter(x=>x.u&&x.u.o===n).sort((a,b)=>rk[a.u.t]-rk[b.u.t]||Math.random()-.5);
 for(let h of mine){if(over)return;if(!h.u||h.u.o!==n)continue;const u=h.u,T=UT[u.t];
  const gar=h.cap&&h.o===n;const weak=u.hp<T.hp*.35;
  const R=reach(h);const opts=gar?[h]:[h,...R.values()];
  let best=null,bs=8;
  for(const p of opts){if(T.k==='land'&&p.sea&&p!==h)continue;
   for(const t of targetsFrom(p,u)){if(p!==h&&t===p)continue;const e=est(u,p,t.u,t);
    const kill=e>=t.u.hp;let s=kill?60+t.u.hp*.15:e/UT[t.u.t].hp*55;
    if(!kill&&p.adj.includes(t)){const r=est(t.u,t,u,p)*.5;s-=r/T.hp*35}
    s+=(t.cap?12:t.city?5:0)+(p===h?2:0);if(weak&&!kill)s-=30;if(s>bs){bs=s;best=[p,t]}}}
  if(best){if(best[0]!==h){doMove(h,best[0]);h=best[0]}if(!over&&h.u&&best[1].u&&hostile(n,best[1].u.o))attack(h,best[1]);continue}
  if(gar)continue;
  const Rv=[...R.values()];let dest=null;
  const pick=(arr,f)=>{let b=f[h.k],d=null;for(const x of arr)if(f[x.k]<b){b=f[x.k];d=x}return d};
  if(T.k==='land'&&threat&&h.land&&cf[h.k]<=10&&cf[h.k]>1){dest=pick(Rv.filter(x=>x.land&&friendly(n,x.o)),cf)}
  else if(T.k==='land'){
   if(weak&&!(h.city&&friendly(n,h.o)))dest=pick(Rv.filter(x=>x.land&&friendly(n,x.o)),hf);
   if(!dest&&h.land){const cap=Rv.filter(x=>x.land&&hostile(n,x.o)).sort((a,b)=>(b.cap*3+b.city)-(a.cap*3+a.city));
    const useO=of&&of[h.k]<Infinity&&(u.t==='tank'||Math.random()<.7);dest=cap[0]||(lf[h.k]<Infinity?pick(Rv.filter(x=>x.land&&friendly(n,x.o)),useO?of:lf):(Math.random()<.3?pick(Rv,af):null))}
   if(!dest&&h.sea){const land=Rv.filter(x=>x.land&&hostile(n,x.o));dest=land[0]||pick(Rv,af)}}
  else if(T.k==='sea')dest=pick(Rv,sf)||(Rv.length&&sf[h.k]===Infinity?Rv[Math.floor(Math.random()*Rv.length)]:null);
  else dest=pick(Rv,af);
  if(dest){doMove(h,dest);h=dest;if(!h.u||over)continue;
   const tg=targetsFrom(h,h.u).sort((a,b)=>a.u.hp-b.u.hp);if(tg.length)attack(h,tg[0])}}
 for(const g of (POOL[n]||[]).slice())if(!g.cd&&g.pt==='air'){const p=AIR.find(p=>p.o===n&&!p.g);if(p){POOL[n].splice(POOL[n].indexOf(g),1);p.g=g}}
 for(const g of (POOL[n]||[]).slice())if(!g.cd&&g.pt!=='air'){const x=CL.find(x=>x.u&&x.u.o===n&&!x.u.g&&x.land&&x.city&&(x.u.t===g.pt||g.pt==='inf'))||CL.find(x=>x.u&&x.u.o===n&&!x.u.g&&x.land&&x.city);if(x)appoint(x,g)}
 if(gold[n]>350&&Math.random()<.35){const t=Object.keys(RESC).filter(t=>t!=='ship'||n==='U'||n==='I').sort((a,b)=>tech[n][a]-tech[n][b])[0];research(n,t)}
aiRecruit(n,en)}
function aiRecruit(n,en){
 const df=en?field(en,'land'):field(x=>x.land&&x.o!==n,'land');
 if(en&&gold[n]>230&&Math.random()<.3){const af=LAND.filter(x=>x.o===n&&x.city&&planesAt(x.k).length<acap(x)).sort((a,b)=>df[a.k]-df[b.k])[0];if(af)buyPlane(af,Math.random()<.55?'bmb':'ftr',n)}
 const spots=LAND.filter(x=>x.o===n&&x.city&&!x.u).sort((a,b)=>df[a.k]-df[b.k]);
 for(const s of spots){if(gold[n]<30)break;
  if(!en&&n!=='S'&&CL.filter(x=>x.u&&x.u.o===n).length>LAND.filter(x=>x.o===n).length/4)break;
  if(en&&s.coast&&(n==='U'||n==='I'||n==='G')&&gold[n]>=140&&Math.random()<.12){const sp=seaSpot(s);if(sp){gold[n]-=140;spawn(sp,'ship',n,true);continue}}
  const w=[['inf',n==='G'?3:4],['tank',gold[n]>=80?(n==='G'||n==='S'?5:3):0],['art',gold[n]>=60?2:0]].filter(a=>a[1]);
  let r=Math.random()*w.reduce((s,a)=>s+a[1],0),t='inf';for(const[a,b]of w){if((r-=b)<0){t=a;break}}
  gold[n]-=UT[t].cost;spawn(s,t,n,true)}}
function init(p){player=p;turn=0;over=false;dead={};logs=[];fx=[];gold={};tech={};fac={};POOL={};AIR=[];aid=0;for(const n in NA)fac[n]=NA[n].f;if(p!=='S')fac.S='X';build();place()}
const KEY='ironcont1939v5';
function save(){try{localStorage.setItem(KEY,JSON.stringify({p:player,t:turn,g:gold,d:dead,te:tech,f:fac,po:POOL,air:AIR,aid,c:CL.filter(x=>x.land||x.u).map(x=>[x.k,x.o,x.u&&{t:x.u.t,o:x.u.o,hp:x.u.hp,mv:x.u.mv,ac:x.u.ac,g:x.u.g,st:x.u.st}])}))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(!s)return false;init(s.p);turn=s.t;gold=s.g;dead=s.d;tech=s.te;fac=s.f;POOL=s.po||{};AIR=s.air||[];aid=s.aid||0;for(const n in tech){tech[n].ftr=tech[n].ftr||0;tech[n].bmb=tech[n].bmb||0}
 for(const x of CL)x.u=null;for(const[k,o,u]of s.c){C[k].o=o;C[k].u=u}baseDirty=true;return true}catch(e){return false}}
if(typeof module!=='undefined')module.exports={get AIR(){return AIR},get POOL(){return POOL},init,aiTurn,newTurn,ORDER,MAJ,get CL(){return CL},get dead(){return dead},get over(){return over},setOver:v=>over=v,setEnd:f=>end=f,get gold(){return gold},get fac(){return fac},get turn(){return turn}};

/* ================= UI ================= */
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
let sortie=null,RB=[],cam={x:0,y:0,z:1},sel=null,R=null,Tg=[],pend=null,dpr=1,busy=false,running=false;
const base=document.createElement('canvas'),BS=1;base.width=Math.ceil(WW*BS);base.height=Math.ceil(WH*BS);const bx=base.getContext('2d');
const TER=new Image(),MASK=new Image();let imgN=0;const onImg=()=>{imgN++;baseDirty=true;draw()};TER.onload=onImg;MASK.onload=onImg;TER.src='terrain.jpg';MASK.src='mask.png';
function hexP(g,x,y,s){g.beginPath();for(let i=0;i<6;i++){const a=Math.PI/180*(60*i-30);g.lineTo(x+s*Math.cos(a),y+s*Math.sin(a))}g.closePath()}
const corner=(x,y,i)=>{const a=Math.PI/180*(60*i-30);return[x+S*Math.cos(a),y+S*Math.sin(a)]};
function rgb(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
function mix(h,h2,t,b=1){const a=rgb(h),c=rgb(h2);return`rgb(${a.map((v,i)=>Math.round(Math.min(255,(v*(1-t)+c[i]*t)*b))).join(',')})`}
const rgba=(h,a)=>`rgba(${rgb(h).join(',')},${a})`;
function drawBase(){const g=bx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,base.width,base.height);g.setTransform(BS,0,0,BS,0,0);
 for(const x of CL){if(x.sea)continue;const[a,b]=px(x);hexP(g,a,b,S+.7);g.fillStyle=x.vd?'rgba(10,10,8,.5)':rgba(NA[x.o].c,fac[x.o]==='X'?.3:.4);g.fill()}
 g.strokeStyle='rgba(255,250,230,.09)';g.lineWidth=.8;g.beginPath();for(const x of LAND){const[a,b]=px(x);for(let i=0;i<3;i++){const p1=corner(a,b,i),p2=corner(a,b,i+1);g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1])}}g.stroke();
 g.lineCap='round';
 const edges=(test,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(const x of LAND){const[a,b]=px(x);for(const[n,e]of x.nb)if(test(x,n)){const p1=corner(a,b,e),p2=corner(a,b,e+1);g.moveTo(p1[0],p1[1]);g.lineTo(p2[0],p2[1])}}g.stroke()};
 const diff=(x,n)=>n&&n.land&&n.o!==x.o&&x.k<n.k;
 edges(diff,'rgba(15,12,8,.7)',3.4);
 edges((x,n)=>diff(x,n)&&hostile(x.o,n.o),'rgba(230,70,45,.95)',1.6);
 edges((x,n)=>diff(x,n)&&!hostile(x.o,n.o),'rgba(255,246,222,.75)',1.1);
 if(imgN>=2){g.globalCompositeOperation='destination-in';g.drawImage(MASK,0,0,WW,WH);g.globalCompositeOperation='source-over'}
 // cities
 for(const x of LAND){if(!x.city)continue;const[a,b]=px(x);const cx=a+S*.55,cy=b-S*.5;
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=3;
  if(x.cap){g.save();g.translate(cx,cy);g.beginPath();for(let i=0;i<10;i++){const r=i%2?3:7,an=Math.PI/5*i-Math.PI/2;g.lineTo(r*Math.cos(an),r*Math.sin(an))}g.closePath();const gr=g.createLinearGradient(0,-7,0,7);gr.addColorStop(0,'#fff0a8');gr.addColorStop(1,'#d99a1e');g.fillStyle=gr;g.strokeStyle='#3a2a00';g.lineWidth=1.2;g.fill();g.stroke();g.restore()}
  else{g.fillStyle='#4a4038';g.fillRect(cx-4.5,cy-2,4,5.5);g.fillStyle='#6a5d50';g.fillRect(cx-1,cy-4.5,5,8);g.fillStyle='#c94';g.beginPath();g.moveTo(cx-1.5,cy-4.5);g.lineTo(cx+1.5,cy-7);g.lineTo(cx+4.5,cy-4.5);g.fill()}
  g.shadowBlur=0}
 g.textAlign='center';g.textBaseline='middle';
 const seen=new Set();const comps=[];
 for(const x of LAND){if(seen.has(x.k))continue;const comp=[x];seen.add(x.k);for(let i=0;i<comp.length;i++)for(const n of comp[i].adj)if(n.land&&n.o===x.o&&!seen.has(n.k)){seen.add(n.k);comp.push(n)}comps.push(comp)}
 const big={};for(const cp of comps){const o=cp[0].o;if(!big[o]||big[o].length<cp.length)big[o]=cp}
 for(const cp of comps){const o=cp[0].o;if(cp.length<4||(cp!==big[o]&&cp.length<14))continue;let sx=0,sy=0;for(const x of cp){const[a,b]=px(x);sx+=a;sy+=b}sx/=cp.length;sy/=cp.length;
  const fs=Math.max(12,Math.min(50,Math.sqrt(cp.length)*4.4));g.font=`900 ${fs}px "Shippori Mincho B1",serif`;
  g.lineWidth=fs*.14;g.strokeStyle='rgba(10,8,6,.45)';g.strokeText(NA[o].n,sx,sy);g.fillStyle='rgba(255,248,228,.72)';g.fillText(NA[o].n,sx,sy)}
 baseDirty=false;drawMiniBase()}
const mm=$('mm'),mg=mm.getContext('2d'),mb=document.createElement('canvas');const MW=264,MH=Math.round(264*WH/WW);mm.width=MW;mm.height=MH;mb.width=MW;mb.height=MH;mm.style.height=(132*WH/WW)+'px';
function drawMiniBase(){const g=mb.getContext('2d'),k=MW/WW;g.fillStyle='#173f5c';g.fillRect(0,0,MW,MH);if(imgN>=1)g.drawImage(TER,0,0,MW,MH);
 for(const x of CL){if(x.sea||x.vd)continue;const[a,b]=px(x);g.fillStyle=rgba(NA[x.o].c,.55);g.fillRect((a-S)*k,(b-S)*k,S*2*k+.5,S*2*k+.5)}}
function drawMini(){if(mm.classList.contains('off'))return;mg.drawImage(mb,0,0);const k=MW/WW;const r=cv.getBoundingClientRect();
 mg.strokeStyle='#ffd65a';mg.lineWidth=2.5;mg.strokeRect(-cam.x/cam.z*k,-cam.y/cam.z*k,r.width/cam.z*k,r.height/cam.z*k)}
const mmMove=e=>{const r=mm.getBoundingClientRect(),c=cv.getBoundingClientRect();const wx=(e.clientX-r.left)/r.width*WW,wy=(e.clientY-r.top)/r.height*WH;cam.x=c.width/2-wx*cam.z;cam.y=c.height/2-wy*cam.z;clampCam();draw()};
let mmDown=false;mm.addEventListener('pointerdown',e=>{mmDown=true;mm.setPointerCapture(e.pointerId);mmMove(e)});mm.addEventListener('pointermove',e=>{if(mmDown)mmMove(e)});mm.addEventListener('pointerup',()=>mmDown=false);
$('mmT').onclick=()=>{mm.classList.toggle('off');draw()};
function resize(){dpr=Math.min(2.5,window.devicePixelRatio||1);const r=cv.getBoundingClientRect();cv.width=r.width*dpr;cv.height=r.height*dpr;draw()}
function center(x,z){const r=cv.getBoundingClientRect();if(z)cam.z=z;const[a,b]=px(x);cam.x=r.width/2-a*cam.z;cam.y=r.height/2-b*cam.z;clampCam()}
function clampCam(){const r=cv.getBoundingClientRect();const w=WW*cam.z,h=WH*cam.z;
 cam.x=w<r.width?(r.width-w)/2:Math.min(60,Math.max(r.width-w-60,cam.x));cam.y=h<r.height?(r.height-h)/2:Math.min(60,Math.max(r.height-h-60,cam.y))}
const UNI={G:'#5d635d',I:'#a2956a',U:'#7c7752',F:'#6e7b66',P:'#6b7352',S:'#5a6a3b',H:'#6f6d4f',R:'#6b704a',Z:'#5f6a47',s:'#66705a',E:'#8a7c56',Q:'#7d8a86',W:'#6d7a80',N:'#6a6f5a',K:'#7f7a5e',T:'#7a7350',Y:'#6c6a50',C:'#6f7568',L:'#6b6f63',J:'#6f6a52'};
const SKIN='#d8b08a',SP={},SPS=4,SW=64,SH=48;
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function lg(g,y0,y1,c){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,mix(c,'#ffffff',.28));gr.addColorStop(.45,c);gr.addColorStop(1,mix(c,'#000000',.45));return gr}
function flagOn(g,o,x,y){g.strokeStyle='#2b241c';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+20);g.stroke();FLAGS.draw(g,o,x+.5,y,11.4,7.6);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.5;g.strokeRect(x+.5,y,11.4,7.6)}
function soldier(g,x,y,c,o){g.lineCap='round';
 g.strokeStyle=mix(c,'#000',.5);g.lineWidth=2.6;g.beginPath();g.moveTo(x-1.2,y-6);g.lineTo(x-2.4,y);g.moveTo(x+1.2,y-6);g.lineTo(x+2.2,y);g.stroke();
 g.fillStyle='#231d16';g.fillRect(x-3.6,y-.8,2.6,1.6);g.fillRect(x+1.2,y-.8,2.6,1.6);
 rr(g,x-3.2,y-14.5,6.4,9.5,2);g.fillStyle=lg(g,y-14.5,y-5,c);g.fill();
 g.fillStyle='#3a2a1a';g.fillRect(x-3.2,y-8.4,6.4,1.2);
 g.strokeStyle='#2e2216';g.lineWidth=1.1;g.beginPath();g.moveTo(x+3.6,y-2);g.lineTo(x+6.4,y-19);g.stroke();g.strokeStyle='#bbb';g.lineWidth=.7;g.beginPath();g.moveTo(x+6.4,y-19);g.lineTo(x+6.9,y-22);g.stroke();
 g.fillStyle=lg(g,y-15,y-8,c);rr(g,x+1.5,y-13.5,2.4,6,1.2);g.fill();
 g.fillStyle=SKIN;g.beginPath();g.arc(x,y-17,2.4,0,7);g.fill();
 const hc=mix(c,'#000',.15);g.fillStyle=lg(g,y-21.5,y-16,hc);g.beginPath();
 if(o==='U'){g.ellipse(x,y-18.3,4.6,1.1,0,0,7);g.fill();g.beginPath();g.arc(x,y-18.3,2.6,Math.PI,0);g.fill()}
 else if(o==='G'||o==='H'){g.arc(x,y-17.8,3.1,Math.PI,0);g.lineTo(x+3.6,y-16.3);g.lineTo(x-3.6,y-16.3);g.fill()}
 else if(o==='F'||o==='I'){g.arc(x,y-17.8,2.9,Math.PI,0);g.fill();g.fillRect(x-.5,y-21.8,1,1.4);g.fillRect(x-3.6,y-18,7.2,.9)}
 else{g.arc(x,y-17.6,3,Math.PI,0);g.fill();g.fillRect(x-3.3,y-17.9,6.6,1)}}
function tankS(g,c){g.fillStyle='#24231f';rr(g,8,30,48,9.5,4.7);g.fill();
 for(let i=0;i<6;i++){g.beginPath();g.arc(13.2+i*7.5,34.8,3.3,0,7);g.fillStyle='#5a5a52';g.fill();g.strokeStyle='#161613';g.lineWidth=.9;g.stroke();g.beginPath();g.arc(13.2+i*7.5,34.8,1.1,0,7);g.fillStyle='#2a2a25';g.fill()}
 g.beginPath();g.moveTo(5,30.5);g.lineTo(10,21.5);g.lineTo(51,21.5);g.lineTo(58.5,27.5);g.lineTo(57,31.5);g.lineTo(7,31.5);g.closePath();g.fillStyle=lg(g,21.5,31.5,c);g.fill();g.strokeStyle=mix(c,'#000',.55);g.lineWidth=.8;g.stroke();
 g.fillStyle=mix(c,'#000',.3);g.fillRect(9,28.4,47,1.4);
 g.beginPath();g.moveTo(19,21.6);g.lineTo(22,12.5);g.lineTo(39,12.2);g.lineTo(44.5,16.5);g.lineTo(44.5,21.6);g.closePath();g.fillStyle=lg(g,12,21.6,c);g.fill();g.stroke();
 g.fillStyle=lg(g,14.6,17.6,mix(c,'#000',.2));g.fillRect(43.5,14.7,17,2.6);g.fillStyle=mix(c,'#000',.5);g.fillRect(58.8,14.1,3.2,3.8);
 g.beginPath();g.arc(28.5,12.4,2.6,Math.PI,0);g.fillStyle=lg(g,9.8,12.4,c);g.fill();
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(11,22);g.lineTo(50.5,22);g.moveTo(22.5,13);g.lineTo(38.5,12.8);g.stroke();
 g.strokeStyle='#1f1e1a';g.lineWidth=.9;g.beginPath();g.moveTo(26,24.5);g.lineTo(26,28);g.stroke()}
function artS(g,c){g.strokeStyle=mix(c,'#000',.35);g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(28,31);g.lineTo(8,39);g.stroke();
 g.strokeStyle=lg(g,10,30,mix(c,'#000',.1));g.lineWidth=3.6;g.beginPath();g.moveTo(26,26);g.lineTo(55,11.5);g.stroke();
 g.lineWidth=5.2;g.strokeStyle=mix(c,'#000',.25);g.beginPath();g.moveTo(25,26.5);g.lineTo(36,21);g.stroke();
 g.beginPath();g.moveTo(20,16);g.lineTo(31,14);g.lineTo(33,28.5);g.lineTo(21,30);g.closePath();g.fillStyle=lg(g,14,30,c);g.fill();g.strokeStyle=mix(c,'#000',.55);g.lineWidth=.8;g.stroke();
 g.beginPath();g.arc(28,32,7,0,7);g.fillStyle='#2b2620';g.fill();g.beginPath();g.arc(28,32,5.4,0,7);g.fillStyle=mix(c,'#000',.2);g.fill();
 g.strokeStyle='#2b2620';g.lineWidth=1;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(28,32);g.lineTo(28+5.4*Math.cos(a),32+5.4*Math.sin(a));g.stroke()}
 g.beginPath();g.arc(28,32,1.6,0,7);g.fillStyle='#1a1712';g.fill()}
function mark(g,o,x,y,r){g.save();g.translate(x,y);
 if(o==='G'){g.fillStyle='#fff';g.fillRect(-r,-r*.32,r*2,r*.64);g.fillRect(-r*.32,-r,r*.64,r*2);g.fillStyle='#111';g.fillRect(-r*.8,-r*.17,r*1.6,r*.34);g.fillRect(-r*.17,-r*.8,r*.34,r*1.6)}
 else if(o==='S'){g.fillStyle='#d11';g.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.42:r,an=Math.PI/5*i-Math.PI/2;g.lineTo(rr*Math.cos(an),rr*Math.sin(an))}g.fill()}
 else if(o==='U'||o==='F'||o==='R'){const cs=o==='F'?['#ef4135','#fff','#0055a4']:o==='U'?['#012169','#fff','#c8102e']:['#002B7F','#FCD116','#CE1126'];g.fillStyle=cs[0];g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle=cs[1];g.beginPath();g.arc(0,0,r*.66,0,7);g.fill();g.fillStyle=cs[2];g.beginPath();g.arc(0,0,r*.34,0,7);g.fill()}
 else if(o==='P'){const q=r*.7;for(let i=0;i<2;i++)for(let k=0;k<2;k++){g.fillStyle=(i+k)%2?'#fff':'#DC143C';g.fillRect(-q+i*q,-q+k*q,q,q)}}
 else FLAGS.draw(g,o,-r*1.2,-r*.8,r*2.4,r*1.6);
 g.restore()}
function airS(g,c,o){g.save();g.translate(34,22);g.rotate(-.35);
 const body=mix(c,'#8a9096',.35);
 g.beginPath();g.moveTo(-3,-6);g.lineTo(-28,-4.5);g.lineTo(-29,1.5);g.lineTo(-3,4);g.lineTo(3,4);g.lineTo(29,1.5);g.lineTo(28,-4.5);g.lineTo(3,-6);g.closePath();
 g.fillStyle=lg(g,-6,4,body);g.fill();g.strokeStyle=mix(body,'#000',.5);g.lineWidth=.7;g.stroke();
 g.beginPath();g.moveTo(-9,15);g.lineTo(9,15);g.lineTo(8,18);g.lineTo(-8,18);g.closePath();g.fill();g.stroke();
 g.beginPath();g.ellipse(0,1,3.6,17,0,0,7);g.fillStyle=lg(g,-16,18,body);g.fill();g.stroke();
 g.fillStyle='rgba(150,200,230,.85)';g.beginPath();g.ellipse(0,-5,2,3.5,0,0,7);g.fill();
 g.fillStyle='rgba(30,30,30,.35)';g.beginPath();g.ellipse(0,-17.5,7,1.6,0,0,7);g.fill();
 mark(g,o,-19,-1,3);mark(g,o,19,-1,3);g.restore()}
function shipS(g,c){const gc='#6d747b';
 g.fillStyle='rgba(235,245,250,.55)';g.beginPath();g.ellipse(32,36.5,30,2.6,0,0,7);g.fill();
 g.beginPath();g.moveTo(2,27);g.lineTo(62,27);g.lineTo(57,36);g.lineTo(8,36);g.closePath();g.fillStyle=lg(g,27,36,gc);g.fill();g.strokeStyle='#2a2e33';g.lineWidth=.8;g.stroke();
 g.fillStyle='#7a2a22';g.fillRect(8,34.4,49,1.6);
 g.fillStyle=lg(g,18,27,mix(gc,'#fff',.1));g.fillRect(22,19,16,8);g.fillRect(26,12,8,7);g.fillRect(29,4,2,8);
 g.fillStyle='#3a3e44';g.fillRect(36,14,4.5,7);
 for(const[x,dir]of[[12,-1],[48,1],[17,-1]]){g.fillStyle=lg(g,21,27,gc);rr(g,x-4,22.5,8,4.5,1.5);g.fill();g.fillStyle='#3d4248';g.fillRect(dir>0?x+3:x-12,23.4,9,1.2);g.fillRect(dir>0?x+3:x-12,25,9,1.1)}
 g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=.7;g.beginPath();g.moveTo(3,27.4);g.lineTo(61,27.4);g.stroke()}
function trS(g){const gc='#5e5a52';g.fillStyle='rgba(235,245,250,.5)';g.beginPath();g.ellipse(32,36.5,24,2.4,0,0,7);g.fill();
 g.beginPath();g.moveTo(9,25);g.lineTo(55,25);g.lineTo(51,36);g.lineTo(12,36);g.closePath();g.fillStyle=lg(g,25,36,gc);g.fill();g.strokeStyle='#26241f';g.lineWidth=.8;g.stroke();
 g.fillStyle=lg(g,15,25,'#8b8470');g.fillRect(40,15,10,10);g.fillStyle='#2f2c27';g.fillRect(43,9,3.4,6);
 g.fillStyle='#6b5a3c';g.fillRect(15,20,8,5);g.fillRect(24,21,7,4)}
function sprite(t,o,emb){const key=t+o+(emb?'e':'');if(SP[key])return SP[key];const cv2=document.createElement('canvas');cv2.width=SW*SPS;cv2.height=SH*SPS;const g=cv2.getContext('2d');g.scale(SPS,SPS);
 const c=UNI[o]||'#6a6e52';g.lineJoin='round';
 if(emb){trS(g);g.save();g.translate(14,6);g.scale(.42,.42);if(t==='inf'){soldier(g,24,34,c,o);soldier(g,38,34,c,o)}else if(t==='tank')tankS(g,c);else artS(g,c);g.restore()}
 else if(t==='inf'){soldier(g,22,30,c,o);soldier(g,42,30,c,o);soldier(g,32,37,c,o)}
 else if(t==='tank')tankS(g,c);else if(t==='art')artS(g,c);else if(t==='air'||t==='ftr'||t==='bmb')airS(g,c,o);else shipS(g,c);
 flagOn(g,o,3,2);SP[key]=cv2;return cv2}
const PT={};
function planeTop(t,o){const key=t+o;if(PT[key])return PT[key];const c=document.createElement('canvas');c.width=c.height=64*SPS;const g=c.getContext('2d');g.scale(SPS,SPS);g.translate(32,32);
 const body=mix(UNI[o]||'#6a6e52','#8a9096',.35),dk=mix(body,'#000',.5),big=t==='bmb';const span=big?30:24,len=big?24:19;
 g.fillStyle=lg(g,-6,6,body);g.strokeStyle=dk;g.lineWidth=.7;
 g.beginPath();g.moveTo(-3,-4);g.lineTo(-span,-1);g.lineTo(-span,3.5);g.lineTo(-3,4.5);g.lineTo(3,4.5);g.lineTo(span,3.5);g.lineTo(span,-1);g.lineTo(3,-4);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-9,len-3);g.lineTo(9,len-3);g.lineTo(8,len);g.lineTo(-8,len);g.closePath();g.fill();g.stroke();
 g.beginPath();g.ellipse(0,2,big?4:3.2,len,0,0,7);g.fill();g.stroke();
 if(big)for(const ex of[-11,11]){g.fillStyle=lg(g,-8,4,mix(body,'#000',.15));g.beginPath();g.ellipse(ex,-2,2.4,7,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(40,40,40,.4)';g.beginPath();g.ellipse(ex,-9.5,5.5,1.2,0,0,7);g.fill()}
 else{g.fillStyle='rgba(40,40,40,.4)';g.beginPath();g.ellipse(0,-len+1,6.5,1.4,0,0,7);g.fill()}
 g.fillStyle='rgba(150,200,230,.9)';g.beginPath();g.ellipse(0,big?-8:-4,1.8,3.2,0,0,7);g.fill();
 mark(g,o,-span*.62,1.2,2.8);mark(g,o,span*.62,1.2,2.8);PT[key]=c;return c}
const POR={},PHOTO={};
function emblem(g0){const k=g0.n;if(POR[k])return POR[k];const W=96,H=120,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d');g.scale(2,2);
 const o=g0.o||'G',nc=NA[o]?NA[o].c:'#777';const bg=g.createRadialGradient(W/2,H*.38,8,W/2,H*.5,80);bg.addColorStop(0,mix(nc,'#ffffff',.15));bg.addColorStop(1,mix(nc,'#000000',.7));g.fillStyle=bg;g.fillRect(0,0,W,H);
 const uc=g0.pt==='ship'?'#1f2a3a':g0.pt==='air'?'#4c5a6c':(UNI[o]||'#5d635d');
 g.beginPath();g.moveTo(6,H);g.quadraticCurveTo(10,H*.66,W/2,H*.62);g.quadraticCurveTo(W-10,H*.66,W-6,H);g.closePath();g.fillStyle=lg(g,H*.6,H,uc);g.fill();
 g.fillStyle=mix(uc,'#000',.35);g.beginPath();g.moveTo(W/2-12,H*.63);g.lineTo(W/2,H*.8);g.lineTo(W/2+12,H*.63);g.closePath();g.fill();
 g.fillStyle=g0.pt==='ship'?'#c9b36a':'#b83a2e';g.fillRect(W/2-20,H*.66,8,4);g.fillRect(W/2+12,H*.66,8,4);
 g.fillStyle='rgba(18,14,10,.92)';g.beginPath();g.ellipse(W/2,H*.43,15,19,0,0,7);g.fill();g.fillRect(W/2-6,H*.5,12,12);
 g.fillStyle=mix(uc,'#000',.2);g.beginPath();g.ellipse(W/2,H*.28,22,8,0,Math.PI,0);g.lineTo(W/2+20,H*.31);g.lineTo(W/2-20,H*.31);g.closePath();g.fill();
 g.fillStyle='#14110c';g.beginPath();g.ellipse(W/2,H*.315,17,4,0,0,Math.PI);g.fill();g.fillStyle='#d9b04a';g.fillRect(W/2-14,H*.29,28,2);
 g.fillStyle='#ffd65a';g.font='900 13px sans-serif';g.textAlign='center';g.fillText('★'.repeat(g0.s),W/2,H-8);
 FLAGS.draw(g,o,5,5,21,14);g.strokeStyle='#c9a24a';g.lineWidth=3;g.strokeRect(1.5,1.5,W-3,H-3);g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=1;g.strokeRect(4,4,W-8,H-8);
 POR[k]=c.toDataURL('image/png');return POR[k]}
const por=g=>PHOTO[g.n]||emblem(g);
for(const n in GENS)for(const[nm,s,pt]of GENS[n]){const f=(window.PORTRAITS||{})[nm];if(f){const im=new Image();im.onload=()=>{PHOTO[nm]=im.src;try{ui()}catch(e){}};im.src='img/generals/'+f}}
function drawUnit(x,u,t){let[a,b]=px(x);if(u.at!==undefined){const k=Math.min(1,(t-u.at)/260);if(k<1){const e=1-(1-k)**3;a+=u.ax*(1-e);b+=u.ay*(1-e)}}
 const T=UT[u.t],emb=T.k==='land'&&x.sea,g=ctx,spent=u.mv&&u.ac&&u.o===player;
 const ring=u.o===player?'#ffd65a':fac[u.o]===fac[player]?'#e8f0ff':fac[u.o]==='X'?'#cfc6b0':'#ff5a45';
 if(T.k!=='sea'&&!emb){g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(a+(T.k==='air'?6:1),b+S*.42+(T.k==='air'?2:0),S*.64,S*.21,0,0,7);g.fill()}
 g.strokeStyle=ring;g.lineWidth=1.6;g.globalAlpha=spent?.45:.9;g.beginPath();g.ellipse(a,b+S*.42,S*.66,S*.22,0,0,7);g.stroke();g.globalAlpha=1;
 const k=S/34,sw=SW*k,sh=SH*k,lift=T.k==='air'?S*.35:0;
 if(spent)g.filter='grayscale(.7) brightness(.8)';
 g.drawImage(sprite(u.t,u.o,emb),a-sw/2,b-sh*.78-lift,sw,sh);
 g.filter='none';
 const hp=Math.max(0,u.hp/T.hp),bw=S*1.0,by=b+S*.6;g.fillStyle='rgba(10,10,10,.8)';g.fillRect(a-bw/2-1,by-1,bw+2,4.6);
 g.fillStyle=hp>.6?'#79d062':hp>.3?'#e7c24a':'#e4513d';g.fillRect(a-bw/2,by,bw*hp,2.6);
 g.fillStyle='rgba(0,0,0,.6)';for(let i=1;i<5;i++)g.fillRect(a-bw/2+bw*i/5,by,.6,2.6);
 if(u.g){const gx=a+S*.62,gy=b-S*.62;g.fillStyle='#1d1608';g.beginPath();g.arc(gx,gy,6.6,0,7);g.fill();g.fillStyle='#ffd65a';g.beginPath();g.arc(gx,gy,5.6,0,7);g.fill();g.fillStyle='#2a1c00';g.font='900 8px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('★'+u.g.s,gx,gy+.5)}}
function draw(){const t=now();if(baseDirty)drawBase();
 const w=cv.width,h=cv.height;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0d2333';ctx.fillRect(0,0,w,h);
 ctx.setTransform(dpr*cam.z,0,0,dpr*cam.z,dpr*cam.x,dpr*cam.y);ctx.imageSmoothingQuality='high';
 if(imgN>=1)ctx.drawImage(TER,0,0,WW,WH);else{ctx.fillStyle='#1c4a68';ctx.fillRect(0,0,WW,WH)}
 ctx.drawImage(base,0,0,WW,WH);
 if(R)for(const x of R.values()){const[a,b]=px(x);hexP(ctx,a,b,S-1);ctx.fillStyle=!x.sea?'rgba(255,255,255,.3)':'rgba(170,225,255,.3)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1;ctx.stroke()}
 const pulse=.6+.4*Math.sin(t/180);
 for(const x of Tg){const[a,b]=px(x);hexP(ctx,a,b,S-2.5);ctx.strokeStyle=`rgba(255,70,50,${x===pend?1:pulse})`;ctx.lineWidth=x===pend?5:3.5;ctx.stroke()}
 if(sel){const[a,b]=px(sel);hexP(ctx,a,b,S-2);ctx.strokeStyle='#ffd65a';ctx.lineWidth=3;ctx.stroke()}
 const vx0=-cam.x/cam.z-S*2,vy0=-cam.y/cam.z-S*2,vx1=vx0+cv.width/dpr/cam.z+S*4,vy1=vy0+cv.height/dpr/cam.z+S*4;
 for(const x of CL)if(x.u){const[a,b]=px(x);if(a>vx0&&a<vx1&&b>vy0&&b<vy1)drawUnit(x,x.u,t)}
 if(cam.z>.75){ctx.textAlign='center';ctx.textBaseline='middle';for(const x of LAND){if(!x.city)continue;const[a,b]=px(x);if(a<vx0||a>vx1||b<vy0||b>vy1)continue;
  const fs=x.cap?10:8.5,y=b+S*.98;ctx.font=`${x.cap?900:700} ${fs}px "Zen Kaku Gothic New",sans-serif`;const w=ctx.measureText(x.name).width+8;
  ctx.fillStyle=x.cap?'rgba(60,40,8,.85)':'rgba(14,12,10,.72)';ctx.beginPath();ctx.roundRect(a-w/2,y-fs*.7,w,fs*1.4,3);ctx.fill();if(x.cap){ctx.strokeStyle='rgba(255,214,90,.8)';ctx.lineWidth=.8;ctx.stroke()}
  ctx.fillStyle=x.cap?'#ffe7a0':'#efe8d6';ctx.fillText(x.name,a,y+.5)}}
 const af={};for(const p of AIR)(af[p.b]=af[p.b]||[]).push(p);
 for(const k in af){const x=C[k];const[a,b]=px(x);if(a<vx0||a>vx1||b<vy0||b>vy1)continue;const ps=af[k],o=ps[0].o,rdy=ps.filter(p=>!p.used).length;
  const bx2=a-S*.98,by2=b-S*.78,w=S*.9;ctx.fillStyle=o===player?'rgba(70,52,8,.92)':fac[o]===fac[player]?'rgba(30,40,55,.9)':'rgba(70,16,12,.9)';ctx.beginPath();ctx.roundRect(bx2,by2,w,S*.46,4);ctx.fill();
  ctx.strokeStyle=o===player?'#ffd65a':fac[o]===fac[player]?'#cfe0ff':'#ff6a55';ctx.lineWidth=.9;ctx.stroke();ctx.drawImage(planeTop('ftr',o),bx2+1,by2-1,S*.5,S*.5);
  ctx.fillStyle='#fff';ctx.font='900 9px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText((o===player?rdy+'/':'')+ps.length,bx2+w*.7,by2+S*.24)}
 for(const x of RB){const[a,b]=px(x);hexP(ctx,a,b,S-2.5);ctx.strokeStyle=`rgba(110,190,255,${pulse})`;ctx.lineWidth=3.5;ctx.stroke()}
 if(sortie){const[a,b]=px(C[sortie.b]);ctx.strokeStyle='rgba(255,214,90,.35)';ctx.setLineDash([5,5]);ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(a,b,UT[sortie.t].rng*S*SQ,0,7);ctx.stroke();ctx.setLineDash([]);
  if(pend){const[a2,b2]=px(pend);ctx.strokeStyle='rgba(255,90,60,.8)';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(a2,b2);ctx.stroke();ctx.setLineDash([])}}
 drawMini();
 let live=Tg.length>0||RB.length>0;
 fx=fx.filter(f=>{const k=(t-f.t0)/(f.t==='num'?1000:f.t==='shot'?260:f.t==='fly'?(f.one?800:1100):600);if(k>=1)return false;live=true;if(k<0)return true;
  if(f.t==='fly'){const q=f.one?k:(k<.5?k*2:2-k*2),e=q*q*(3-2*q),xx=f.x+(f.x2-f.x)*e,yy=f.y+(f.y2-f.y)*e-Math.sin(q*Math.PI)*S*1.2;let an=Math.atan2(f.y2-f.y,f.x2-f.x)+Math.PI/2;if(!f.one&&k>=.5)an+=Math.PI;
   const im=planeTop(f.tp,f.o),sz=S*(f.tp==='bmb'?1.9:1.5);ctx.save();ctx.globalAlpha=.3;ctx.translate(xx+S*.6,yy+S*1.2);ctx.rotate(an);ctx.filter='brightness(0)';ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore();ctx.filter='none';
   ctx.save();ctx.translate(xx,yy);ctx.rotate(an);ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore();return true}
  if(f.t==='boom'){ctx.globalAlpha=1-k;ctx.fillStyle='#ffb347';ctx.beginPath();ctx.arc(f.x,f.y,S*(.3+k*.9),0,7);ctx.fill();ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(f.x,f.y,S*.5*(1-k),0,7);ctx.fill()}
  else if(f.t==='shot'){ctx.globalAlpha=1-k;ctx.strokeStyle='#fff1b0';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+(f.x2-f.x)*Math.min(1,k*2),f.y+(f.y2-f.y)*Math.min(1,k*2));ctx.stroke()}
  else{ctx.globalAlpha=k<.7?1:(1-k)/.3;ctx.font='900 15px "Zen Kaku Gothic New",sans-serif';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='#000';ctx.strokeText(f.v,f.x,f.y-k*26);ctx.fillStyle=f.col;ctx.fillText(f.v,f.x,f.y-k*26)}
  ctx.globalAlpha=1;return true});
 for(const x of CL)if(x.u&&x.u.at!==undefined&&t-x.u.at<300)live=true;
 return live}
function loop(){if(running)return;running=true;const f=()=>{if(draw())requestAnimationFrame(f);else running=false};requestAnimationFrame(f)}
const flag=n=>`<img class="flag" src="${FLAGS.url(n)}" alt="">`;
const skl=g=>Object.entries(g.sk).map(([k,v])=>`<span class="sk">${SK[k][0]}${k==='mob'?'':' Lv'+v}</span>`).join('');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dateStr=t=>{const m=8+t;return`${1939+Math.floor(m/12)}年${m%12+1}月`};
function ui(){$('who').innerHTML=flag(player)+esc(NA[player].n);
 $('gold').innerHTML=`${gold[player]}<small> +${income(player)}</small>`;$('date').textContent=dateStr(turn);
 $('log').innerHTML=logs.map(esc).join('<br>');
 $('end').disabled=busy||over;$('nx').disabled=busy||over;$('bRes').disabled=busy||over;
 const info=$('info'),acts=$('acts');acts.innerHTML='';
 if(busy){info.innerHTML='<span class="h">他国が行動中…</span>';return}
 if(!sel){info.innerHTML='<span class="h">作戦指令</span><br>部隊か領土をタップしてください。ピンチ・ドラッグで地図を移動できます。';return}
 if(sortie){const p=sortie,P=UT[p.t],L=tech[p.o][p.t];let s=`<span class="h">${flag(p.o)} ${P.n}　出撃準備</span><span class="tag">${esc(C[p.b].name)}飛行場</span><br>HP ${p.hp}/${P.hp}　攻${Math.round(P.atk*(1+.12*L))}　作戦半径${P.rng}${p.g?`<br><img class="pt" src="${por(p.g)}" alt=""><span class="gen">将軍 ${esc(p.g.n)} ${'★'.repeat(p.g.s)}</span> ${skl(p.g)}`:''}<br><span style="color:var(--ac)">赤枠の敵をタップで攻撃目標に、青枠の飛行場をタップで移動します</span>`;
  if(pend&&pend.u){const e=est(p,C[p.b],pend.u,pend),lo=Math.round(e*.85),hi=Math.round(e*1.15);const icp=AIR.some(f=>f.t==='ftr'&&hostile(f.o,p.o)&&!f.ic&&hexDist(C[f.b],pend)<=UT.ftr.rng);
   s+=`<br><span class="pv">▶ ${esc(NA[pend.u.o].n)}の${UT[pend.u.t].n}（HP ${pend.u.hp}）を${p.t==='bmb'?'爆撃':'攻撃'}：予想 ${lo}〜${hi}${lo>=pend.u.hp?'（撃破確実）':''}${icp?'　⚠敵戦闘機の迎撃圏内':''}</span>`;
   const b=document.createElement('button');b.className='go';b.textContent='出撃する';b.onclick=()=>{const T=pend;pend=null;const tgt=T;const pl=sortie;sortie=null;airStrike(pl,tgt);sel=C[pl.b]||sel;refresh()};acts.appendChild(b)}
  if(!p.g&&(POOL[player]||[]).some(g=>!g.cd&&g.pt==='air')){const b=document.createElement('button');b.className='gb';b.textContent='将軍を任命する';b.onclick=()=>genUI({plane:p});acts.appendChild(b)}
  const c=document.createElement('button');c.textContent='やめる';c.onclick=()=>{sortie=null;pend=null;refresh()};acts.appendChild(c);
  info.innerHTML=s;return}
 const x=sel;let s='';
 if(x.land){s=`<span class="h">${flag(x.o)} ${esc(x.name||NA[x.o].n+'領')}</span><span class="tag">${TNAME[x.ter]}${x.ter!=='plain'&&x.ter!=='desert'?' 防+'+Math.round((TDEF[x.ter]-1)*100)+'%':''}</span>${x.cap?'<span class="tag">首都</span>':x.city?'<span class="tag">都市</span>':''}${x.name?`<span class="tag">${esc(NA[x.o].n)}</span>`:''}`}
 else s='<span class="h">海域</span>';
 if(x.u){const u=x.u,T=UT[u.t];const L=tech[u.o][u.t];
  s+=`<br>${esc(NA[u.o].n)}の${T.n}${T.k==='land'&&!x.land?'（輸送中）':''}　HP ${u.hp}/${T.hp}　攻${Math.round(T.atk*(1+.12*L))}　移${T.k==='land'&&x.sea?EMV:T.mv}${T.rng>1?'　射程2':''}${L?'　研究Lv'+L:''}`;
  if(u.g)s+=`<br><img class="pt" src="${por(u.g)}" alt=""><span class="gen">将軍 ${esc(u.g.n)} ${'★'.repeat(u.g.s)}</span> ${skl(u.g)}`;
  if(u.o===player)s+=`　<span style="color:var(--ac)">${u.mv&&u.ac?'行動済み':u.mv?'攻撃のみ可':'行動可能'}</span>`}
 if(pend&&sel.u&&pend.u){const e=est(sel.u,sel,pend.u,pend);const lo=Math.round(e*.85),hi=Math.round(e*1.15);
  const adj=sel.adj.includes(pend);const rem=Math.max(0,pend.u.hp-e);const ret=adj&&rem>0?Math.round(est({...pend.u,hp:rem},pend,sel.u,sel)*.5):0;
  s+=`<br><span class="pv">▶ ${esc(NA[pend.u.o].n)}の${UT[pend.u.t].n}（HP ${pend.u.hp}）へ攻撃：予想 ${lo}〜${hi}${lo>=pend.u.hp?'（撃破確実）':hi>=pend.u.hp?'（撃破の可能性）':''}${ret?'　反撃 約'+ret:''}</span>`;
  const b=document.createElement('button');b.className='go';b.textContent='攻撃する';b.onclick=()=>doAttack(pend);acts.appendChild(b)}
 info.innerHTML=s;
 if(pend)return;
 if(x.land&&x.o!==player&&!x.vd&&(fac[x.o]==='X'||fac[player]==='X')&&!dead[x.o]){const b=document.createElement('button');b.className='war';b.textContent=`${NA[x.o].n}に宣戦布告する`;
  b.onclick=()=>{declare(player,x.o);sfx('turn');refresh()};acts.appendChild(b);return}
 if(x.u&&x.u.o===player&&!x.u.g&&x.land&&x.city&&x.o===player&&(POOL[player]||[]).some(g=>!g.cd)){const b=document.createElement('button');b.className='gb';b.textContent='将軍を任命する';b.onclick=()=>genUI(x);acts.appendChild(b)}
 if(x.u&&x.u.g&&x.u.o===player){const b=document.createElement('button');b.className='gb';b.textContent=`${x.u.g.n}のスキル`;b.onclick=()=>genUI(null,x.u.g);acts.appendChild(b)}
 if(x.land&&x.city){const ps=planesAt(x.k);if(ps.length||x.o===player){info.innerHTML+=`<br><span class="tag">飛行場 ${ps.length}/${acap(x)}</span>`+(ps.length&&ps[0].o!==player?` ${esc(NA[ps[0].o].n)}の航空機 ${ps.length}機`:'')}
  if(x.o===player&&!busy&&!over){for(const p of ps.filter(p=>p.o===player)){const b=document.createElement('button');b.className='air';b.disabled=p.used;b.innerHTML=`${UT[p.t].n}${p.g?' ★'+p.g.s:''}<small>${p.used?'出撃済':'HP'+p.hp+'・出撃'}</small>`;b.onclick=()=>{sortie=p;pend=null;sfx('click');refresh()};acts.appendChild(b)}
   if(ps.length<acap(x))for(const t of AIRT){const b=document.createElement('button');b.className='air';b.innerHTML=`${UT[t].n}を生産<small>${UT[t].cost}</small>`;b.disabled=gold[player]<UT[t].cost;b.onclick=()=>{buyPlane(x,t,player);log(`${x.name}の飛行場に${UT[t].n}を配備した（次のターンから出撃可能）`);refresh()};acts.appendChild(b)}}}
 if(x.land&&x.o===player&&x.city&&!x.u){for(const t of GROUND){const b=document.createElement('button');const sp=t==='ship'?seaSpot(x):null;
  b.innerHTML=`${UT[t].n}<small>${UT[t].cost}</small>`;b.disabled=gold[player]<UT[t].cost||(t==='ship'&&!sp);
  b.onclick=()=>{gold[player]-=UT[t].cost;if(t==='ship'){spawn(sp,t,player,true);sel=sp}else spawn(x,t,player,true);log(`${UT[t].n}を配備した`);refresh()};acts.appendChild(b)}}}
function refresh(){if(sortie&&(!AIR.includes(sortie)||sortie.used||busy||over))sortie=null;if(sortie){R=null;Tg=strikeTargets(sortie);RB=rebaseTargets(sortie)}else{const mine=sel&&sel.u&&sel.u.o===player&&!busy&&!over;R=mine?reach(sel):null;Tg=mine?targetsFrom(sel,sel.u):[];RB=[]}if(!Tg.includes(pend))pend=null;ui();draw();loop()}
function doAttack(t){const r=attack(sel,t);sel=r;pend=null;refresh()}
function tap(x){if(busy||over)return;actx();
 if(sortie){if(Tg.includes(x)){pend=x;sfx('click');return refresh()}if(RB.includes(x)){const p=sortie;sortie=null;rebase(p,x);sel=x;log(`${UT[p.t].n}を${x.name}の飛行場へ移動した`);return refresh()}sortie=null;pend=null}
 if(sel&&sel.u&&sel.u.o===player){
  if(Tg.includes(x)){if(pend===x)return doAttack(x);pend=x;return refresh()}
  if(R&&R.has(x.k)){sfx('move');doMove(sel,x);sel=over?null:x;pend=null;return refresh()}}
 pend=null;sel=(sel===x)?null:x;if(sel)sfx('click');refresh()}
end=win=>{over=true;try{localStorage.removeItem(KEY)}catch(e){}
 $('ovt').textContent=win?'勝利':'敗北';$('ovt').style.color=win?'var(--ac)':'var(--red)';
 $('ovp').textContent=win?`${dateStr(turn)}、${NA[player].n}の陣営が大陸を制した。`:`${dateStr(turn)}、${NA[player].n}の首都が陥落した。`;
 setTimeout(()=>$('over').classList.remove('hide'),900)};
onLog=()=>{$('log').innerHTML=logs.map(esc).join('<br>')};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function banner(a,b){$('bnA').textContent=a;$('bnB').textContent=b;$('banner').classList.add('on');setTimeout(()=>$('banner').classList.remove('on'),1500)}
$('end').onclick=async()=>{if(busy||over)return;busy=true;sel=null;pend=null;refresh();
 for(const n of ORDER){if(dead[n]||n===player)continue;if(fac[n]==='X'){aiTurn(n);continue}
  const has=CL.some(x=>x.u&&x.u.o===n)||AIR.some(p=>p.o===n);aiTurn(n);if(has){draw();loop();await wait(260)}if(over)break}
 if(!over){newTurn();save();sfx('turn');banner(dateStr(turn),`${NA[player].n}のターン　収入 +${income(player)}`)}
 busy=false;refresh()};
$('nx').onclick=()=>{const list=CL.filter(x=>x.u&&x.u.o===player&&(!x.u.mv||(!x.u.ac&&targetsFrom(x,x.u).length)));
 if(!list.length){log('行動可能な部隊はありません');return}
 const i=sel?list.indexOf(sel):-1;sel=list[(i+1)%list.length];pend=null;center(sel);refresh()};
$('home').onclick=()=>{const c=C[CAP[player]];if(c){center(c);draw()}};
// research
function resUI(){$('resList').innerHTML=Object.keys(RESC).map(t=>{const L=tech[player][t],c=RESC[t]*(L+1);
 return`<div class="row"><b>${UT[t].n}</b><span class="st">${'★'.repeat(L)}${'☆'.repeat(3-L)}</span><button data-t="${t}" ${L>=3||gold[player]<c?'disabled':''}>${L>=3?'完了':c}</button></div>`}).join('')}
function genUI(x,show){const L=$('genList');let h='';const pl=x&&x.plane;
 if(show)h=`<div class="gcard"><img class="ptl" src="${por(show)}" alt=""><b>${esc(show.n)} <span class="st">${'★'.repeat(show.s)}</span></b><div>攻撃+${show.s*6}%・防御+${show.s*5}%</div>${Object.entries(show.sk).map(([k,v])=>`<div class="sd"><b>${SK[k][0]}${k==='mob'?'':' Lv'+v}</b>　${SK[k][1].replace('{}',SK[k][2]*v)}</div>`).join('')}</div>`;
 else{const own=[];for(const c of CL)if(c.u&&c.u.o===player&&c.u.g)own.push([c.u.g,UT[c.u.t].n+'を指揮中']);for(const p of AIR)if(p.o===player&&p.g)own.push([p.g,UT[p.t].n+'を指揮中']);for(const g of POOL[player]||[])own.push([g,g.cd?`負傷療養中（あと${g.cd}ターン）`:'待機中']);
  if(x)own.sort((a,b)=>(b[1]==='待機中')-(a[1]==='待機中'));h=own.length?own.map(([g,st])=>`<div class="gcard${x&&!g.cd&&st==='待機中'&&(pl?g.pt==='air':g.pt!=='air'||true)?' pick':''}" data-n="${esc(g.n)}"><img class="ptl" src="${por(g)}" alt=""><b>${esc(g.n)} <span class="st">${'★'.repeat(g.s)}</span></b><small>${st}</small><div>${skl(g)}</div></div>`).join(''):'<p>将軍がいません。</p>'}
 L.innerHTML=h;$('genT').textContent=show?'将軍':x?'任命する将軍を選択':'将軍一覧';
 L.onclick=e=>{const c=e.target.closest('.pick');if(!c||!x)return;const g=(POOL[player]||[]).find(g=>g.n===c.dataset.n);if(g&&pl){POOL[player].splice(POOL[player].indexOf(g),1);pl.g=g;log(`${g.n}を${UT[pl.t].n}の指揮官に任命した`);sfx('turn')}else if(g&&appoint(x,g)){log(`${g.n}を${UT[x.u.t].n}の指揮官に任命した`);sfx('turn')}$('gens').classList.add('hide');refresh()};
 $('gens').classList.remove('hide')}
$('genClose').onclick=()=>$('gens').classList.add('hide');
$('mGen').onclick=()=>{$('menu').classList.add('hide');genUI(null)};
let AC=null,muted=false,lastS=0;try{muted=localStorage.getItem('ic_mute')==='1'}catch(e){}
const actx=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
sfx=t=>{if(muted)return;const a=actx();if(!a)return;const n=a.currentTime;if(n-lastS<.07&&t!=='turn')return;lastS=n;
 const noise=(dur,f,vol,dec,dl=0)=>{const b=a.createBuffer(1,Math.floor(a.sampleRate*dur),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,dec);
  const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=f;const g=a.createGain();g.gain.value=vol;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(n+dl)};
 const tone=(f1,f2,dur,vol,type,dl=0)=>{const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,n+dl);o.frequency.exponentialRampToValueAtTime(f2,n+dl+dur);g.gain.setValueAtTime(vol,n+dl);g.gain.exponentialRampToValueAtTime(.001,n+dl+dur);o.connect(g);g.connect(a.destination);o.start(n+dl);o.stop(n+dl+dur)};
 if(t==='gun'){noise(.22,2600,.28,3);noise(.16,2600,.2,3,.09);noise(.2,2600,.18,3,.17)}
 else if(t==='boom'){noise(.9,420,.7,2.2);tone(90,40,.5,.4)}
 else if(t==='kill'){noise(1.5,260,.8,1.5);tone(70,30,.8,.5)}
 else if(t==='air'){tone(220,140,.7,.12,'sawtooth');noise(.4,1800,.18,2,.3)}
 else if(t==='move'){noise(.12,700,.12,2)}
 else if(t==='click'){tone(900,700,.05,.06,'square')}
 else if(t==='turn'){tone(392,392,.18,.12,'triangle');tone(523,523,.32,.12,'triangle',.16)}};
const muteB=()=>{$('bMute').textContent=muted?'🔇':'🔊'};muteB();
$('bMute').onclick=()=>{muted=!muted;try{localStorage.setItem('ic_mute',muted?'1':'0')}catch(e){}muteB();if(!muted)sfx('click')};
$('bRes').onclick=()=>{resUI();$('research').classList.remove('hide')};
$('resList').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(research(player,b.dataset.t))log(`${UT[b.dataset.t].n}の研究が完了`);resUI();ui()};
$('resClose').onclick=()=>$('research').classList.add('hide');
$('bMenu').onclick=()=>{const rows=MAJ.map(n=>`${flag(n)} ${esc(NA[n].n)}　${dead[n]?'<span style="color:var(--red)">滅亡</span>':`領土${LAND.filter(x=>x.o===n).length}・部隊${CL.filter(x=>x.u&&x.u.o===n).length}`}`).join('<br>');
 $('stats').innerHTML=rows;$('menu').classList.remove('hide')};
$('mBack').onclick=()=>$('menu').classList.add('hide');
$('mTitle').onclick=()=>{save();$('menu').classList.add('hide');showTitle()};
// input
const pts=new Map();let dragged=false,pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});if(pts.size>1)dragged=true;
 if(pts.size===2){const[a,b]=[...pts.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;
 if(pts.size===1){if(Math.hypot(e.clientX-p.sx,e.clientY-p.sy)>8)dragged=true;if(dragged){cam.x+=e.clientX-p.x;cam.y+=e.clientY-p.y}}
 p.x=e.clientX;p.y=e.clientY;
 if(pts.size===2){const[a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);const r=cv.getBoundingClientRect();if(pinch)zoomAt(d/pinch,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);pinch=d}
 clampCam();draw()});
const up=e=>{const p=pts.get(e.pointerId);pts.delete(e.pointerId);
 if(p&&!dragged&&pts.size===0){const r=cv.getBoundingClientRect();const wx=(e.clientX-r.left-cam.x)/cam.z,wy=(e.clientY-r.top-cam.y)/cam.z;
  let best=null,bd=S;for(const x of CL){const[a,b]=px(x);const d=Math.hypot(a-wx,b-wy);if(d<bd){bd=d;best=x}}if(best)tap(best)}
 if(pts.size===0)dragged=false;if(pts.size<2)pinch=0};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();zoomAt(e.deltaY<0?1.12:1/1.12,e.clientX-r.left,e.clientY-r.top);clampCam();draw()},{passive:false});
function zoomAt(f,x,y){const r=cv.getBoundingClientRect();const mn=Math.min(r.width/WW,r.height/WH)*.95;const z=Math.min(2.4,Math.max(mn,cam.z*f));f=z/cam.z;cam.x=x-(x-cam.x)*f;cam.y=y-(y-cam.y)*f;cam.z=z}
const zc=f=>{const r=cv.getBoundingClientRect();zoomAt(f,r.width/2,r.height/2);clampCam();draw()};
$('zi').onclick=()=>zc(1.3);$('zo').onclick=()=>zc(1/1.3);
window.addEventListener('resize',()=>{resize();clampCam();draw()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const id of['research','menu'])$(id).classList.add('hide')});
// title
function showTitle(){let has=false;try{has=!!localStorage.getItem(KEY)}catch(e){}$('cont').classList.toggle('hide',!has);$('title').classList.remove('hide');
 init('G');resize();const r=cv.getBoundingClientRect();cam.z=Math.min(r.width/WW,r.height/WH)*1.05;clampCam();sel=null;R=null;Tg=[];draw()}
const GRP=[['枢軸国','A'],['連合国','L'],['中立国','X']];
$('nats').innerHTML=GRP.map(([t,f])=>`<h3 class="grp">${t}</h3><div class="ngrid">`+ORDER.filter(n=>NA[n].f===f).map(n=>`<button data-n="${n}" style="--c:${NA[n].c}"><img src="${FLAGS.url(n)}" alt=""><b>${NA[n].n}</b><span class="lv l${['普通','難しい','至難'].indexOf(NA[n].lv)}">${NA[n].lv}</span><small>${NA[n].d}</small></button>`).join('')+'</div>').join('');
function start(){$('title').classList.add('hide');$('over').classList.add('hide');resize();center(C[CAP[player]],1.3);sel=null;pend=null;refresh();banner(dateStr(turn),`${NA[player].n}のターン`)}
$('nats').onclick=e=>{const b=e.target.closest('button');if(!b)return;init(b.dataset.n);sfx('turn');log(fac[player]==='X'?`${NA[player].n}は中立を保っている。他国を選んで宣戦布告すれば参戦できる`:`${NA[player].n}として開戦。敵陣営の主要国の首都★を全て落とせ`);save();start()};
$('cont').onclick=()=>{if(load()){log('続きから再開');start()}};
$('again').onclick=showTitle;
showTitle();
}
}
