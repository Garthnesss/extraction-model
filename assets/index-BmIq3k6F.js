(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var fe=.082057,ge=298.15,uf=9.80665,df=(e,t,n,r)=>1-((e,t,n)=>t/(t+e*n))(e,t,n/r)**r,i=(e,t,n)=>1-Math.exp(-e*n/t),a=(e,t=1)=>e*fe*ge/t,o=(e,t,n)=>uf*e*e*Math.abs(t)/(18*n);function s(e,t,n,r){let i=o(e,t,r),a=i;for(let t=0;t<40;t++){let t=n*a*e/r,o=.5*(a+i/(1+.15*t**.687));if(Math.abs(o-a)<1e-7*i)return o;a=o}return a}function c(e,t,n,r,i){let a=e/60,o=n*a*a*t**3/r;return .06*(1+3*i)*o**-.6*t}var l={density:.997,viscosity:8901e-7,refractiveIndex:1.333},u=58.44,d=84.01,f=.753,p={name:`Ethyl acetate`,formula:`CH₃CO₂C₂H₅`,density:.8945,viscosity:45e-5,refractiveIndex:1.372,inWater:.0963,waterIn:.0297,tension:.0072,vapor:.1245,hazards:[`Highly flammable: flash point -4 °C. Vapor is explosive from 2.0% to 11.5% in air.`,`Vapor is heavier than air and can travel to a spark. No ignition sources; ground metal containers. Many labs also keep a slow stream of nitrogen through the vessel, because every drain pulls air in.`,`Workplace limit 400 ppm over 8 hours (OSHA, NIOSH). Work in a fume hood.`]},m={name:`Dichloromethane`,formula:`CH₂Cl₂`,density:1.317,viscosity:413e-6,refractiveIndex:1.424,inWater:.0133,waterIn:.0032,tension:.0283,vapor:.5652,hazards:[`Potential occupational carcinogen (NIOSH). Workplace limit 25 ppm over 8 hours, 125 ppm short term (OSHA).`,`Boils at 39.75 °C. It builds pressure in a closed vessel even without a reaction.`,`Passes quickly through common nitrile gloves. Use laminate gloves, with a heavier pair over them for grip, and change them at once after a splash. PVA gloves resist it too, but they dissolve in water, so not here. Work in a fume hood.`,`US rules on this solvent changed in 2026. Check what currently applies to you.`]},h=()=>({product:{label:`Product`,K:4,salting:.1,molarMass:180,feed:.4},impurity:{label:`Water-soluble impurity`,K:.25,salting:.03,molarMass:120,feed:.3},acid:{label:`Acetic acid`,K:1,pKa:4.756,salting:.05,molarMass:60.05,feed:.273}}),g={ethylAcetate:()=>({id:`ethylAcetate`,label:`Water and ethyl acetate`,solvent:{...p},solutes:h(),feedVolume:4,portion:1,stages:3,washVolume:1,realSolubility:!1}),dichloromethane:()=>({id:`dichloromethane`,label:`Water and dichloromethane`,solvent:{...m},solutes:{...h(),acid:{...h().acid,label:`Carboxylic acid (invented)`}},feedVolume:4,portion:1,stages:3,washVolume:1,realSolubility:!1}),custom:()=>({id:`custom`,label:`Custom`,solvent:{...p,name:`Custom solvent`,hazards:[`Look up the hazards of the real solvent you have in mind before you use it.`]},solutes:h(),feedVolume:4,portion:1,stages:3,washVolume:1,realSolubility:!1})},_=[`water`,`solvent`,`nacl`,`bicarb`,`product`,`impurity`,`acid`,`salt`],v=[`product`,`impurity`,`acid`],y=()=>({water:0,solvent:0,nacl:0,bicarb:0,product:0,impurity:0,acid:0,salt:0}),b=1202*.2645/u,x=.884071/l.density,S=(1-x)/b,C=.026,w=e=>e.water+e.solvent+e.nacl*S+e.bicarb*C,T=(e,t,n)=>{let r=w(e);return r>1e-6?(e.water*l.density+e.solvent*t.solvent.density+(e.nacl*u+e.bicarb*d)/1e3)/r:n};function E(e,t,n){let r=Math.min(1,Math.max(0,n));for(let n of _){let i=r>=1?e[n]:e[n]*r;e[n]-=i,t[n]+=i}}function D(e,t,n){let r=w(e);if(r<=0||n<=0)return 0;let i=Math.min(r,n);return E(e,t,i>=r*(1-1e-12)?1:i/r),i}var O=e=>{let t=w(e);return t>1e-6?(e.nacl+e.bicarb+e.salt)/t:0},k=e=>{let t=e.water>1e-6?(e.nacl+e.bicarb+e.salt)/(e.water*l.density):0;return l.viscosity*(1+.0739*t+.014*t*t)},A=(e,t)=>{let n=t.solvent.inWater*10**(-.16*O(e));return n/(1-n)},j=(e,t)=>{let n=t.solvent.waterIn*(e=>1-(1-f)*Math.min(1,O(e)/b))(e);return n/(1-n)};function M(e,t){let n=y();if(e===`solvent`||e===`extract`)return n.water=t.realSolubility?0:t.solvent.waterIn,n.solvent=1-n.water,e===`extract`&&Object.assign(n,{product:.12,impurity:.05,acid:.034}),n;if(e===`brine`?(n.water=x,n.nacl=b):(e===`bicarbonate`&&(n.bicarb=50/d),n.water=1-n.bicarb*C),!t.realSolubility){n.solvent=A(n,t)*n.water;let e=w(n);for(let t of _)n[t]/=e}if(e===`feed`)for(let e of v)n[e]=t.solutes[e].feed/t.feedVolume;return n}var N=e=>e.s.feeds.length===0,ee=e=>e.s.rpm<1&&e.s.bandHeavy+e.s.bandLight<=.0605,te=e=>e.s.valve===0&&e.s.autoDrain===null,P=e=>(t,n)=>t.s.time-n>=e-1e-9,ne=(e,t,n)=>({id:e,commands:[{type:`receiver`,id:t},{type:`autoDrain`,mode:n}],until:te,limit:900}),re=e=>({id:`feed`,commands:[{type:`charge`,what:`feed`,volume:e.feedVolume,rate:.2}],until:N,limit:300}),ie=(e,t=`feed`)=>e.solvent.density>T(M(t,e),e,1);function ae(e,t,n=e.stages,r=e.portion){let i=t===n-1,a=[{id:`solvent`,commands:[{type:`charge`,what:`solvent`,volume:r,rate:.08}],until:N,limit:300},{id:`stir`,commands:[{type:`stir`,rpm:300}],until:P(120),limit:130},{id:`settle`,commands:[{type:`stir`,rpm:0}],until:ee,limit:3e3}];return ie(e)?(a.push(ne(`drainOrganic`,`organic`,`boundary`)),i&&a.push(ne(`rag`,`rag`,`rag`),ne(`drainAqueous`,`aqueous`,`all`))):(a.push(ne(`drainAqueous`,`aqueous`,`boundary`),ne(`rag`,i?`rag`:`aqueous`,`rag`),ne(`drainOrganic`,`organic`,`all`)),i||a.push({id:`returnAqueous`,commands:[{type:`return`,from:`aqueous`,rate:.12}],until:N,limit:300})),a}var oe=e=>[re(e),...Array.from({length:e.stages},(t,n)=>ae(e,n)).flat()],se=.008;function ce(e,t,n){let r=t===`bicarbonate`,i=[{id:`wash`,commands:[{type:`vent`,open:!0},...r?[{type:`stir`,rpm:260}]:[],{type:`charge`,what:t,volume:e.washVolume,rate:r?se:.08}],until:N,limit:600},{id:`stir`,commands:[{type:`stir`,rpm:260}],until:P(120),limit:130},{id:`settle`,commands:[{type:`stir`,rpm:0}],until:ee,limit:3e3}];return ie(e,t)?(i.push(ne(`drainOrganic`,`organic`,`boundary`),ne(`rag`,n?`rag`:`organic`,`rag`),ne(`drainWash`,`wash`,`all`)),n||i.push({id:`returnOrganic`,commands:[{type:`return`,from:`organic`,rate:.12}],until:N,limit:300})):(i.push(ne(`drainWash`,`wash`,`boundary`)),n&&i.push(ne(`rag`,`rag`,`rag`),ne(`drainOrganic`,`organic`,`all`))),i}var le=e=>[{id:`returnOrganic`,commands:[{type:`return`,from:`organic`,rate:.12}],until:N,limit:300},...ce(e,`water`,!1),...ce(e,`bicarbonate`,!1),...ce(e,`brine`,!0)];function ue(e,t,n){for(let r of t){for(let t of r.commands)e.command(t);e.step();let t=e.s.time;if(!e.runUntil(e=>r.until(e,t),r.limit))throw Error(`Step "${r.id}" did not finish in ${r.limit} s`);n?.(r.id)}}var de=(e,t,n)=>Math.PI*n*(e*e+e*t+t*t)/3,e=class{points;cumulative;constructor(e){if(e.length<2)throw Error(`A profile needs at least two points`);this.points=e,this.cumulative=[0];for(let t=1;t<e.length;t++){let n=e[t-1],r=e[t];if(r.y<=n.y)throw Error(`Profile heights must increase`);this.cumulative.push(this.cumulative[t-1]+de(n.r,r.r,r.y-n.y))}}get bottom(){return this.points[0].y}get top(){return this.points[this.points.length-1].y}get capacity(){return this.cumulative[this.cumulative.length-1]}radiusAt(e){let t=this.points;if(e<=t[0].y)return t[0].r;for(let n=1;n<t.length;n++){let r=t[n];if(e<=r.y){let i=t[n-1];return i.r+(r.r-i.r)*(e-i.y)/(r.y-i.y)}}return t[t.length-1].r}volumeAt(e){let t=this.points;if(e<=t[0].y)return 0;for(let n=1;n<t.length;n++)if(e<=t[n].y){let r=t[n-1];return this.cumulative[n-1]+de(r.r,this.radiusAt(e),e-r.y)}return this.capacity}heightAt(e){let t=this.points;if(e<=0)return t[0].y;if(e>=this.capacity)return this.top;let n=1;for(;this.cumulative[n]<e;)n++;let r=t[n-1],i=t[n],a=e-this.cumulative[n-1],o=(i.r-r.r)/(i.y-r.y);if(Math.abs(o)<1e-9)return r.y+a/(Math.PI*r.r*r.r);let s=Math.cbrt(r.r**3+3*a*o/Math.PI);return r.y+(s-r.r)/o}};function pe(e,t,n,r,i){let a=(e,t)=>{let n=Math.hypot(t.r-e.r,t.y-e.y);return{r:(t.r-e.r)/n,y:(t.y-e.y)/n}},o=a(t,e),s=a(t,n),c=Math.acos(o.r*s.r+o.y*s.y)/2,l=r/Math.tan(c),u={r:o.r+s.r,y:o.y+s.y},d=Math.hypot(u.r,u.y),f={r:t.r+u.r/d*(r/Math.sin(c)),y:t.y+u.y/d*(r/Math.sin(c))},p=Math.atan2(t.y+o.y*l-f.y,t.r+o.r*l-f.r),m=Math.atan2(t.y+s.y*l-f.y,t.r+s.r*l-f.r)-p;return m>Math.PI&&(m-=2*Math.PI),m<-Math.PI&&(m+=2*Math.PI),Array.from({length:i+1},(e,t)=>{let n=p+m*t/i;return{r:f.r+r*Math.cos(n),y:f.y+r*Math.sin(n)}})}var me={innerRadius:1.005,wall:.07,neckRadius:.1,neckWall:.035,neckLength:.75,coneHeight:.45,flangeHeight:4.15,probeTip:.4,nominal:10,maxFill:7.5},he=new e(function(){let e=me,t={r:e.neckRadius,y:-e.neckLength},n={r:e.neckRadius,y:0},r={r:e.innerRadius,y:e.coneHeight},i={r:e.innerRadius,y:e.flangeHeight};return[t,...pe(t,n,r,.12,3),...pe(n,r,i,.35,8),i]}());function t(e,t,n,r,i){let a={r:e*.55,y:0},o={r:e,y:.12},s={r:e,y:t},c={r:n,y:t+i},l={r:n,y:r};return[a,...pe(a,o,s,.12,3),...pe(o,s,c,.3,4),...pe(s,c,l,.12,3),l]}var _e=new e(t(.86,2.18,.36,3.05,.42)),ve=new e(t(.47,1.45,.24,2.1,.28)),ye=new e([{r:.05,y:0},{r:.05,y:.22},{r:.36,y:.6},{r:.42,y:.72},{r:.42,y:2.3}]),be=(e=he)=>Array.from({length:me.nominal*2},(t,n)=>{let r=(n+1)/2;return{liters:r,y:e.heightAt(r),major:Number.isInteger(r)}}),xe=.05,Se=.08,Ce=.95,F=.016,we=.25,Te=Math.PI*(me.innerRadius/10)**2,Ee=Math.PI*(me.neckRadius/10)**2,I=.03,et=3e-6,L=.003,R=1.5,tt=[`aqueous`,`organic`,`wash`,`rag`],nt={aqueous:_e.capacity-.15,organic:_e.capacity-.15,wash:_e.capacity-.15,rag:ve.capacity-.08,waste:20,spill:20},rt=()=>({aq:y(),org:y()}),it=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},at=(e,t,n)=>Math.min(n,Math.max(t,e)),ot=e=>w(e.aq)+w(e.org),st=class e{chem;s;constructor(t,n){this.chem=t,this.s=n??e.initial()}static initial(){let e={time:0,vessel:rt(),receivers:{aqueous:rt(),organic:rt(),wash:rt(),rag:rt(),waste:rt(),spill:rt()},charged:y(),reacted:0,co2Dissolved:0,co2Rate:0,rpm:0,rpmSet:0,dropSpeed:0,bandHeavy:0,bandLight:0,droplet:.001,emulsion:0,foam:0,valve:0,autoDrain:null,ventOpen:!0,popped:!1,gas:0,vapor:0,receiver:`aqueous`,swapping:0,feeds:[],bufferPH:null,outflow:0,outAq:0,inflow:0,inflowKind:null,suction:0,events:[]};return e.gas=he.capacity/(fe*ge),e}snapshot(){return structuredClone(this.s)}restore(e){this.s=structuredClone(e)}get heavyIsAqueous(){let{aq:e,org:t}=this.s.vessel;return T(e,this.chem,l.density)>=T(t,this.chem,this.chem.solvent.density)}layout(){let e=this.s,t=this.heavyIsAqueous,n=w(e.vessel.aq),r=w(e.vessel.org),i=t?n:r,a=t?r:n,o=Math.max(0,i-e.bandHeavy),s=e.bandHeavy+e.bandLight,c=i+a,l=e=>he.heightAt(e);return{heavyIsAqueous:t,heavy:i,light:a,clearHeavy:o,band:s,total:c,yBand0:l(o),yBand1:l(o+s),ySplit:l(i),yTop:l(c)}}get probePH(){let e=this.layout(),t=me.probeTip;return w(this.s.vessel.aq)<.02||t>e.yTop?null:(e.heavyIsAqueous?t<e.yBand1:t>e.yBand0)?this.pH():null}get vaporGoal(){let{aq:e,org:t}=this.s.vessel;return ot(this.s.vessel)<.001?0:t.solvent>.001?this.chem.solvent.vapor:this.chem.solvent.vapor*Math.min(1,e.solvent/Math.max(1e-9,A(e,this.chem)*e.water))}get vaporPressure(){return this.s.vapor*fe*ge/Math.max(.05,he.capacity-ot(this.s.vessel))}get gauge(){let e=he.capacity-ot(this.s.vessel);return(this.s.gas+this.s.vapor)*fe*ge/Math.max(.05,e)-1}pH(e=this.s.vessel.aq){let t=w(e);if(t<1e-6)return 7;if(e.bicarb>1e-6){let n=e.bicarb/t,r=Math.min(.034,this.s.co2Dissolved/t+F*n);return Math.min(8.3,6.35+Math.log10(n/Math.max(1e-12,r)))}if(this.s.bufferPH!==null&&e===this.s.vessel.aq)return this.s.bufferPH;let n=10**-(this.chem.solutes.acid.pKa??14),r=e.salt/t+n,i=(-r+Math.sqrt(r*r+4*n*e.acid/t))/2;return i<1e-7?7:-Math.log10(i)}D(e){let t=this.chem.solutes[e],n=this.s.vessel.aq;return((e,t,n)=>t===void 0?e:e/(1+10**(n-t)))(t.K,t.pKa,this.pH())*10**(t.salting*O(n))}contactArea(){let e=this.s,t=this.layout();return t.heavy<1e-4||t.light<1e-4?0:Te+6*(Math.min(e.bandHeavy,e.bandLight)*.001)/e.droplet}exchange(){let e=this.s;return et*(Te*(.6+e.rpm/60)+Math.max(0,this.contactArea()-Te)*(.25+.75*it(60,200,e.rpm)))*1e3}flux(e){let{aq:t,org:n}=this.s.vessel,r=w(t),i=w(n);if(r<1e-5||i<1e-5)return{toOrganic:0,toWater:0};let a=this.D(e),o=this.exchange()/(1+a);return{toOrganic:o*a*t[e]/r,toWater:o*n[e]/i}}*containers(){yield this.s.vessel,yield*Object.values(this.s.receivers)}totals(){let e=y();for(let t of this.containers())for(let n of[t.aq,t.org])for(let t of _)e[t]+=n[t];return e}massBalanceError(){let e=this.totals(),t=this.s.charged,n=[[e.water,t.water],[e.solvent,t.solvent],[e.nacl,t.nacl],[e.bicarb+this.s.reacted,t.bicarb],[e.product,t.product],[e.impurity,t.impurity],[e.acid+e.salt,t.acid]];return Math.max(...n.map(([e,t])=>t>1e-9?Math.abs(e-t)/t:Math.abs(e)))}command(e){let t=this.s;switch(e.type){case`charge`:e.volume>0&&t.feeds.push({what:e.what,remaining:e.volume,rate:e.rate??.1});break;case`stir`:t.rpmSet=at(e.rpm,0,450);break;case`valve`:t.valve=at(e.open,0,1),t.autoDrain=null;break;case`autoDrain`:t.autoDrain=e.mode;break;case`vent`:t.ventOpen=e.open;break;case`receiver`:this.place(e.id);break;case`return`:{this.place(e.from),t.valve=0,t.autoDrain=null;let n=ot(t.receivers[e.from]);n>0&&t.feeds.push({what:e.from,remaining:n,rate:e.rate??.1});break}case`stopFeeds`:t.feeds=[];break;case`combine`:if(e.from!==e.to){let n=nt[e.to]-ot(t.receivers[e.to]),r=Math.min(1,Math.max(0,n)/Math.max(1e-9,ot(t.receivers[e.from])));this.pour(t.receivers[e.from],t.receivers[e.to],r)}break;case`discard`:{let n=t.receivers[e.from],r=n.aq.product+n.org.product;t.charged.product>0&&r/t.charged.product>.1&&this.note(`discardedProduct`,e.from),this.pour(n,t.receivers.waste,1);break}case`retrieve`:{let n=nt[e.to]-ot(t.receivers[e.to]);this.pour(t.receivers.waste,t.receivers[e.to],Math.min(1,Math.max(0,n)/Math.max(1e-9,ot(t.receivers.waste))));break}case`setPH`:t.bufferPH=e.pH===null?null:at(e.pH,0,14);break;case`reseat`:t.popped=!1}}place(e){e!==this.s.receiver&&(this.s.receiver=e,this.s.swapping=R,this.s.valve=0,this.s.autoDrain=null)}pour(e,t,n){E(e.aq,t.aq,n),E(e.org,t.org,n)}note(e,t){let n=this.s.events.findLast(n=>n.kind===e&&n.where===t);n&&this.s.time-n.time<60?n.time=this.s.time:(this.s.events.push({kind:e,time:this.s.time,...t?{where:t}:{}}),this.s.events.length>60&&this.s.events.shift())}run(e){let t=Math.round(e/xe);for(let e=0;e<t;e++)this.step()}runUntil(e,t=3600){let n=Math.round(t/xe);for(let t=0;t<n;t++){if(e(this))return!0;this.step()}return e(this)}step(){this.feed(),this.stirAndSettle(),this.transfer(),this.gasAndFoam(),this.drain(),this.s.time+=xe}feed(){let e=this.s;e.inflow=0,e.inflowKind=null;let t=e.feeds[0];if(!t||e.swapping>0&&t.what in e.receivers)return;let n=Math.min(t.remaining,t.rate*xe);if(ot(e.vessel)+n>me.maxFill+1e-6&&this.note(`aboveLimit`),ot(e.vessel)+n>me.nominal){this.note(`overfill`),e.feeds=[];return}let r=w(e.vessel.aq);if(t.what===`aqueous`||t.what===`organic`||t.what===`wash`||t.what===`rag`){let r=e.receivers[t.what],i=ot(r);i>0&&this.pour(r,e.vessel,i-n<1e-9?1:n/i)}else{let r=M(t.what,this.chem),i=t.what===`solvent`||t.what===`extract`?e.vessel.org:e.vessel.aq;for(let t of _){let a=r[t]*n;i[t]+=a,e.charged[t]+=a}}r<.02&&(e.bufferPH=null),e.inflow=n/xe,e.inflowKind=t.what,t.remaining-=n,t.remaining<=1e-9&&e.feeds.shift()}stirAndSettle(){let e=this.s;e.rpm+=at(e.rpmSet-e.rpm,-150*xe,150*xe),e.dropSpeed=0;let t=this.layout();if(e.bandHeavy=Math.min(e.bandHeavy,t.heavy),e.bandLight=Math.min(e.bandLight,t.light),t.heavy<.001||t.light<.001){e.bandHeavy=e.bandLight=0,e.emulsion=0;return}let n=this.chem,r=t.yTop>1;!r&&e.rpmSet>60&&t.total>.3&&e.feeds.length===0&&e.valve===0&&this.note(`bladesDry`);let i=r?it(90,240,e.rpm):0,a=Math.min(t.heavy,t.light)/t.total,o=t.heavyIsAqueous?e.vessel.aq:e.vessel.org,l=t.heavyIsAqueous?e.vessel.org:e.vessel.aq,u=T(o,n,1)*1e3,d=T(l,n,1)*1e3;if(i>0){let r=xe/5*(.3+e.rpm/250);e.bandHeavy+=Math.max(0,i*t.heavy-e.bandHeavy)*r,e.bandLight+=Math.max(0,i*t.light-e.bandLight)*r;let o=Math.min(.003,c(Math.max(e.rpm,90),Se,u,n.solvent.tension,a));e.droplet+=(o-e.droplet)*Math.min(1,xe/6)}if(r&&e.rpm>340)e.emulsion=Math.min(1,e.emulsion+xe/30*((e.rpm-340)/110)*(e.bandHeavy>.1));else{let t=it(.15,1.2,O(e.vessel.aq)),n=e.rpm>20&&e.rpm<110?1/120:0;e.emulsion*=1-xe*(25e-5+t/25+n)}e.emulsion>.5&&this.note(`emulsion`),e.emulsion<.05&&e.events.some(e=>e.kind===`emulsion`)&&e.events.findLast(e=>e.kind===`emulsion`||e.kind===`emulsionCleared`)?.kind===`emulsion`&&this.note(`emulsionCleared`);let f=1-it(50,170,e.rpm);if(f<=0||e.bandHeavy+e.bandLight<1e-6)return;let p=t.light<=t.heavy,m=p?e.bandLight:e.bandHeavy,h=p?e.bandHeavy:e.bandLight,g=p===t.heavyIsAqueous?k(e.vessel.aq):n.solvent.viscosity,_=p?u:d,v=1-.985*e.emulsion;e.droplet=Math.min(.003,e.droplet*(1+xe/45*f*v));let y=m/Math.max(1e-9,m+h),b=s(e.droplet,u-d,_,g)*(1-y)**3;e.dropSpeed=b*f;let x=Math.min(I,p?t.light:t.heavy),S=Math.min(I,p?t.heavy:t.light),C=Math.max(S,m*.35),w=Math.min(Math.max(0,h-C),Te*b*1e3*xe*f*(.15+.85*v));h-=w;let E=Te*1e3*4e-4*Math.sqrt(e.droplet/.001)*v*f*xe;m-=Math.min(Math.max(0,m-x),E),p?(e.bandLight=m,e.bandHeavy=h):(e.bandHeavy=m,e.bandLight=h)}transfer(){let e=this.s,{aq:t,org:n}=e.vessel,r=w(t),i=w(n);if(r>1e-5&&i>1e-5){let e=this.chem,a=this.exchange();for(let e of v){let o=this.D(e),s=a/(1+o)*(o/r+1/i),c=((t[e]+n[e])*o*i/(r+o*i)-n[e])*(1-Math.exp(-s*xe));n[e]+=c,t[e]-=c}let o=1-Math.exp(-a*(1/r+1/i)*xe),s=t.solvent+n.solvent,c=t.water+n.water,l=(Math.min(s,A(t,e)*t.water)-t.solvent)*o;t.solvent+=l,n.solvent=Math.max(0,n.solvent-l);let u=(Math.min(c,j(t,e)*n.solvent)-n.water)*o;n.water+=u,t.water=Math.max(0,t.water-u)}if(t.bicarb>0&&t.acid>0){let n=Math.min(t.bicarb,t.acid*(1-Math.exp(-3*xe)));t.acid-=n,t.bicarb-=n,t.salt+=n,e.reacted+=n,e.co2Dissolved+=n}}gasAndFoam(){let e=this.s,t=e.co2Dissolved*(1-Math.exp(-.05/(e.rpm>60?4:9)));e.co2Dissolved-=t,e.gas+=t;let n=t*fe*ge;e.co2Rate=n/xe,e.foam+=n-e.foam*(xe/9),e.foam<1e-5&&(e.foam=0);let r=Math.max(.05,he.capacity-ot(e.vessel)),i=r/(fe*ge),a=L*(e.rpm>60?3:1)*Te*1e3/r;if(ot(e.vessel)>.001&&(e.vapor+=(this.vaporGoal*i-e.vapor)*(1-Math.exp(-a*xe))),e.ventOpen||e.popped){let t=e.gas+e.vapor,n=t+(i-t)*(1-Math.exp(-.125));n<t?(e.gas*=n/t,e.vapor*=n/t):e.gas+=n-t}let o=this.gauge;if(o>.08&&this.note(`pressure`),o>.25&&!e.popped){e.popped=!0,this.note(`popped`);let t=ot(e.vessel);t>0&&this.pour(e.vessel,e.receivers.spill,Math.min(.5,.15/t))}if(e.foam>r-.3&&e.foam>.1){this.note(`foam`);let t=ot(e.vessel);t>0&&this.pour(e.vessel,e.receivers.spill,Math.min(.5,.02*xe/t))}}drawdownHeight(e,t,n){let r=uf*Math.max(1,t)/n;return .69*((e*.001)**2/r)**.2*10}drain(){let e=this.s;if(e.outflow=0,e.suction=0,e.swapping>0){e.swapping=Math.max(0,e.swapping-xe);return}let t=this.layout();if(e.autoDrain&&this.autoValve(t),e.valve<=0||t.total<=1e-9)return;let n=e.receivers[e.receiver],r=nt[e.receiver]-ot(n);if(r<=.001){this.note(`receiverFull`,e.receiver),e.valve=0,e.autoDrain=null;return}let i=t.heavyIsAqueous?e.vessel.aq:e.vessel.org,a=t.heavyIsAqueous?e.vessel.org:e.vessel.aq,o=T(i,this.chem,1)*1e3,s=T(a,this.chem,1)*1e3,c=(t.yTop-he.bottom)/10*uf*(o*t.heavy+s*t.light)/Math.max(1e-9,t.total),l=c+this.gauge*101325;if(!e.ventOpen&&l<.1*c&&this.note(`stalled`),l<=0)return;let u=.6*Ee*e.valve**2*Math.sqrt(2*l/o)*1e3,d=Math.min(u*xe,t.total,r),f=0;if(t.clearHeavy>.03&&t.band+t.light>.02){let n=this.drawdownHeight(u,o-s,o);(f=.8*Math.sqrt(at(1-t.yBand0/n,0,1)))>.06&&this.note(`drainedFast`,e.receiver)}e.suction=f;let p=w(n.aq),m=w(n.org),h=t.heavyIsAqueous?n.aq:n.org,g=t.heavyIsAqueous?n.org:n.aq,_=t.light-e.bandLight,v=d,y=Math.min(t.clearHeavy,v*(1-f));if(D(i,h,y),(v-=y)>0&&t.band>1e-9){let n=Math.min(t.band,v),r=n*e.bandHeavy/t.band,o=n-r;D(i,h,r),D(a,g,o),e.bandHeavy=Math.max(0,e.bandHeavy-r),e.bandLight=Math.max(0,e.bandLight-o),v-=n,t.band>.3&&this.note(`drainedEarly`,e.receiver)}v>1e-12&&D(a,g,Math.min(v,_));let b=w(n.aq)-p,x=w(n.org)-m;e.outflow=(b+x)/xe,e.outAq=b/Math.max(1e-12,b+x);let S=w(h),C=w(g);e.receiver!==`rag`&&t.clearHeavy<=1e-6&&S>.5&&C>.08&&S>C&&(t.heavyIsAqueous?x:b)>0&&this.note(`pastBoundary`,e.receiver)}autoValve(e){let t=this.s,n;n=t.autoDrain===`boundary`?e.clearHeavy>.004?(e=>at(.12+e*1.1,.12,.85))(e.clearHeavy-.12):0:t.autoDrain===`rag`?e.clearHeavy+e.band>.003&&e.band>0?.16:0:e.total>1e-6?.85:0,t.valve=n,n===0&&(t.autoDrain=null)}};function ct(e,t){let n=e.s,r={solvent:0,water:0,waste:0},i=(e,n)=>{let i=e.org[t]+(t===`acid`?e.org.salt:0),a=e.aq[t]+(t===`acid`?e.aq.salt:0);n?r.waste+=i+a:(r.solvent+=i,r.water+=a)};i(n.vessel,!1);for(let e of[`aqueous`,`organic`,`wash`,`rag`])i(n.receivers[e],!1);return i(n.receivers.waste,!0),i(n.receivers.spill,!0),r}function lt(e){let t=e.s.vessel.org,n=e.s.receivers.organic.org;return{product:t.product+n.product,impurity:t.impurity+n.impurity,acid:t.acid+t.salt+n.acid+n.salt}}var ut=e=>e.s.charged.product>0?lt(e).product/e.s.charged.product:0;function dt(e){let t=lt(e),n=e.chem.solutes,r={product:t.product*n.product.molarMass,impurity:t.impurity*n.impurity.molarMass,acid:t.acid*n.acid.molarMass},i=r.product+r.impurity+r.acid;return i>1e-9?r.product/i:0}var ft=e=>a(e.s.reacted),pt=e=>Math.max(0,e.gauge)*101325*Math.PI*.1005**2,mt=.5,ht=e=>`${Math.round(e*100)}%`,gt=(e,t=6)=>Math.max(t,e.split(/\s+/).length/2.7+2),_t=(e,t=1)=>({commands:[],until:P(t),limit:t+1,wall:e});function vt(e,t){let n={solvent:1,wash:1,stir:1.3,settle:1.3,drainAqueous:1.2,drainOrganic:.9,drainWash:1.1,rag:.7,returnAqueous:.9,returnOrganic:.9},r=e.reduce((e,t)=>e+(n[t.id]??1),0);return e.map(e=>({commands:e.commands,until:e.until,limit:e.limit,wall:t*(n[e.id]??1)/r}))}function yt(e,t){let n=ie(e),r=e.solvent.name.toLowerCase(),a=Number((e.feedVolume*e.solvent.inWater/(1-e.solvent.inWater)).toPrecision(1)),o=[],s=e=>{let t=`${e.text} ${e.reveal?.text??``}`,{wall:n,...r}=e;o.push({...r,run:e.run??[_t(e.predict?1.5:gt(t,n))]})},c=(e,t,n=8)=>vt(t,gt(e,n)),l=`Meet the vessel`;s({chapter:l,title:`Too heavy to shake`,view:`whole`,text:`When chemists make something, a medicine for example, it comes out mixed with things they don’t want. Two liquids that refuse to mix can pull it out. In a small lab you shake them in a glass funnel by hand. This vessel holds 10 liters, and full it weighs over 10 kg, so a motor stirs it instead.`}),s({chapter:l,title:`The lid`,view:`lid`,text:`The lid holds the stirrer, a funnel for adding liquid, a vent, a pressure gauge and a probe. All of it stands in a *fume hood*, an enclosure that pulls vapor away from you. We are looking in through its open front. That matters: ${n?`the vapor of ${r}, the liquid we add later, is harmful to breathe.`:`the vapor of ${r}, the liquid we add later, catches fire easily.`}`}),s({chapter:l,title:`The way out`,view:`valve`,text:`At the bottom, a narrow *sight glass* leads to the drain valve. Two liquids will leave through here, one after the other. This is where you watch for the change.`}),l=`The mixture`;let u=`Four liters of water go in. Dissolved in it are the *product* we want and two *impurities* we don’t. The real ones are colorless, so the model colors them: product gold, water-soluble impurity blue, acid rose. Together they look green.`;s({chapter:l,title:`What we start with`,view:`vessel`,text:u,run:c(u,[re(e)],11)}),l=`First extraction`;let d=ae(e,0),f=(e,...t)=>e.filter(e=>t.includes(e.id));u=`Now one liter of a *solvent*, here ${r}. It is ${n?`heavier than water, so it sinks`:`lighter than water, so it floats`}. The two mix only a little: 4 liters of water can take up about ${a} L of it. Our water was filled up with it beforehand, so this liter stays a liter. Doing this for real, you wear goggles and gloves${n?` made for this solvent`:`, keep flames and sparks away, and ground the metal parts`}. Chemists call the water the *aqueous layer* and the solvent the *organic layer*.`,s({chapter:l,title:`Add a second liquid`,view:`vessel`,text:u,run:c(u,f(d,`solvent`),10)}),s({chapter:l,title:`Make a guess`,view:`vessel`,text:`This product is an oily kind of molecule. Water molecules cling to each other and leave little room for it, so it is four times more at home in the solvent. A liter of solvent ends up holding four times as much as a liter of water. We have 1 liter of solvent and 4 of water.`,predict:{id:`half`,question:`Once things balance, how much of the product will be in the solvent?`,options:[`About 80%`,`About 50%`,`About 20%`],answer:1}}),u=`The stirrer breaks the solvent into droplets ${t.droplet<13e-5?`about as wide as a hair`:`about twice as wide as a hair`}. Product can only cross where the two liquids touch, and that area has just grown from a small plate, 0.03 m², to about ${Math.round(t.area)} m². So it crosses quickly.`,s({chapter:l,title:`Stir`,view:`mixing`,text:u,run:c(u,f(d,`stir`),15)}),s({chapter:l,title:`Balance, not a stop`,view:`mixing`,jumps:[`droplet`],text:`The amounts have stopped changing. The molecules have not: just as many now cross back as cross over. That balance is called *equilibrium*. Stirring longer would not move any more.`,reveal:{id:`half`,text:`${ht(t.round[0])} has crossed. The solvent holds four times as much per liter, but there is four times as much water, so the two come out even.`}}),u=n?`Stop the stirrer. The solvent droplets sink, meet and merge. Here two clear layers with a sharp *boundary* take about two minutes; a real mixture often needs ten or more. The solvent has turned gold.`:`Stop the stirrer. The solvent droplets rise, meet and merge. Here two clear layers with a sharp *boundary* take about two minutes; a real mixture often needs ten or more. The solvent has turned gold.`,s({chapter:l,title:`Let it settle`,view:`boundary`,text:u,run:c(u,f(d,`settle`),15)}),n?(u=`This solvent is on the bottom, so it leaves first. The valve starts wide and closes to a trickle as the boundary comes near. Drain too fast and the water above is sucked down with it. In a real lab a tube leads the solvent to the bottom of the bottle, so it does not splash.`,s({chapter:l,title:`Drain the solvent`,view:`drain`,text:u,run:c(u,f(d,`drainOrganic`),14)}),s({chapter:l,title:`The water stays put`,view:`drain`,text:`About half the product is still in the water, and the water is already where we need it. With a heavy solvent you simply add the next portion. Not sure which layer is which? Add a drop of water to a small sample: it vanishes in water and stays apart in solvent. A solvent lighter than water makes more work: the water has to be drained out first and then put back.`})):(u=`The water is at the bottom, so it leaves first. The valve starts wide and closes to a trickle as the boundary comes near. Drain too fast and the solvent above is sucked down with it.`,s({chapter:l,title:`Drain the water`,view:`drain`,text:u,run:c(u,f(d,`drainAqueous`),14)}),u=`Watch the sight glass. The cloudy film between the layers is the *rag*, liquid that has not finished separating. It goes with the water this time, because that water is about to be used again.`,s({chapter:l,title:`The last few milliliters`,view:`valve`,text:u,run:c(u,f(d,`rag`),11)}),u=`Next, a clean bottle for the solvent. The product is in here now. In a real lab a tube leads it to the bottom of the bottle, because splashing solvent builds up static. Not sure which layer is which? Add a drop of water to a small sample: it vanishes in water and stays apart in solvent. Keep every layer until you are certain.`,s({chapter:l,title:`Collect the solvent`,view:`drain`,text:u,run:c(u,f(d,`drainOrganic`),9)}),u=`Half the product is still in the water, so the water goes back into the vessel. With a solvent lighter than water, this trip happens every round. With a heavier solvent the water would never have left.`,s({chapter:l,title:`Bring the water back`,view:`whole`,text:u,run:c(u,f(d,`returnAqueous`),11)})),l=`Again, twice`,s({chapter:l,title:`Make a guess`,view:`whole`,text:`We add another fresh liter of solvent to the same water and repeat every step.`,predict:{id:`second`,question:`After this second round, how much of the product will we have collected in all?`,options:[`All of it`,`About 75%`,`Still 50%`],answer:1}}),u=`Fresh solvent holds no product yet, so the balance starts over. Again half of what is in the water crosses, but this time it is half of a half.`,s({chapter:l,title:`Second round`,view:`whole`,text:u,run:c(u,ae(e,1),24),reveal:{id:`second`,text:`50% from the first round and 25% from this one make 75%.${ht(t.round[1])===`75%`?``:` Small losses leave us ${ht(t.round[1])}.`}`}}),u=`Once more. Half of the last quarter crosses, which brings the total to about ${ht(t.round[2])}. (On paper it is 87.5%. A little stays behind in the rag and in the drips.) This time the rag gets its own bottle, so the finished layers stay clean.`;let p=ae(e,2);s({chapter:l,title:`Third round`,view:`whole`,text:u,run:c(u,p,24)}),l=`One big portion or three`,s({chapter:l,title:`Make a guess`,view:`bottles`,text:`Three separate liters of solvent collected about ${ht(t.round[2])} of the product.`,predict:{id:`large`,question:`What if all three liters had gone in at once?`,options:[`The same, about ${ht(t.round[2])}`,`More, about 95%`,`Less, about 75%`],answer:2}}),u=`Here is a fresh batch of the same mixture, with all three liters added in one go. Same water, same solvent, same stirring.`,s({chapter:l,title:`All at once`,view:`vessel`,text:u,run:[{commands:[{type:`charge`,what:`feed`,volume:4,rate:.5}],until:N,limit:60,wall:2.5,save:`extracted`,load:`empty`},{commands:[{type:`charge`,what:`solvent`,volume:3,rate:.3}],until:N,limit:60,wall:3},{commands:[{type:`stir`,rpm:300}],until:P(120),limit:130,wall:5},{commands:[{type:`stir`,rpm:0}],until:ee,limit:3e3,wall:6}]}),s({chapter:l,title:`Small portions win`,view:`vessel`,figure:`portions`,jumps:[`compare-portions`],wall:16,text:`One large portion balances once and then it is done. Three small ones each start empty and pull again. Ever smaller portions creep toward ${ht(i(4,4,3))} and never pass it, so in practice two to four are enough.`,reveal:{id:`large`,text:`Only ${ht(t.oneLarge)}, with exactly the same amount of solvent.`}}),l=`Turn the goal around`,u=`Back to our batch from the three rounds. The vessel, valve and tube are rinsed first. Then its three liters of solvent go back in, and the empty bottle is rinsed too. They hold most of the product, but every round also brought some of each impurity: purity slipped from ${ht(t.purityFirst)} to ${ht(t.purityBefore)}. Getting those out is called *washing*.`,s({chapter:l,title:`Now clean it`,view:`whole`,text:u,run:[{commands:[{type:`return`,from:`organic`,rate:.12}],until:N,limit:300,wall:gt(u,11),load:`extracted`}]}),s({chapter:l,title:`Make a guess`,view:`vessel`,text:`We are about to add clean water, stir, settle and drain, just as before.`,predict:{id:`keep`,question:`Which layer do we keep this time?`,options:[`The water`,`The solvent`],answer:1}}),l=`Water wash`;let m=ce(e,`water`,!1);u=`The blue impurity prefers water, so it moves down into the wash. The product prefers the solvent, so most of it stays.`,n&&(u=`The blue impurity prefers water, so it moves up into the wash. The product prefers the solvent, so most of it stays.`),s({chapter:l,title:`Impurities move, product stays`,view:`vessel`,text:u,run:c(u,f(m,`wash`,`stir`,`settle`),20),reveal:{id:`keep`,text:`The solvent. In extraction we kept the liquid the product moved into. In washing we keep the liquid the impurities leave.`}}),u=n?`The solvent drains first here, the used water is emptied out, and the solvent goes back in. The solvent still holds ${ht(1-t.waterWashLoss)} of what it held before this wash. Every wash costs a little, so nobody washes more than needed.`:`The used water drains away and the solvent never leaves the vessel. It still holds ${ht(1-t.waterWashLoss)} of the product it held before this wash. Every wash costs a little, so nobody washes more than needed.`,s({chapter:l,title:`What it costs`,view:`drain`,text:u,run:c(u,f(m,`drainWash`,`drainOrganic`,`rag`,`returnOrganic`),14)}),l=`Bicarbonate wash`,s({chapter:l,title:`Make a guess`,view:`lid`,text:`The acid is harder to remove, because it likes both liquids equally. So the next wash contains *sodium bicarbonate*, which is baking soda, at 50 grams per liter. That is about six times what the acid needs. It reacts with the acid and gives off carbon dioxide gas. The *vent* is the open tube on the lid that leads into the fume hood.`,predict:{id:`vent`,question:`What happens if the vent is shut during this wash?`,options:[`The gas dissolves again`,`Pressure builds until something gives`,`Nothing you would notice`],answer:1}}),u=`First, the wrong way. The vent is shut, the funnel stopper is clipped down, and the wash is pumped in fast. The liquid squeezes the gas above it, then carbon dioxide piles in. The gauge climbs to ${t.peakBar.toFixed(2)} bar, which pushes up on the lid like a weight of ${Math.round(t.force/9.81/5)*5} kg. Then the stopper lifts anyway and liquid is thrown out. Glass this size is made for little pressure or none.`,s({chapter:l,title:`With the vent shut`,view:`lid`,text:u,warn:!0,reveal:{id:`vent`,text:`Pressure builds until the weakest part gives.`},turn:{view:`accident`,before:6.2},run:[{commands:[{type:`vent`,open:!1},{type:`stir`,rpm:220},{type:`charge`,what:`bicarbonate`,volume:1,rate:.05}],until:e=>e.s.popped,limit:400,wall:gt(u,14)-1,save:`beforeGas`},{..._t(5,5)}]});let h=ce(e,`bicarbonate`,!1);u=`Now the right way: vent open, stirrer already mixing, bicarbonate added slowly. It reacts as it lands, so the fizz keeps pace with the funnel. Added to still layers, it would wait and give off all its gas at once when they mix. The acid becomes a *salt*, and salts stay in water. In all it makes ${t.co2.toFixed(1)} liters of gas.`,s({chapter:l,title:`Vent open, add slowly`,view:`mixing`,text:u,run:vt(f(h,`wash`,`stir`),gt(u,17)).map((e,t)=>t===0?{...e,load:`beforeGas`}:e)}),u=`The acid leaves with the water, now as its salt. Hardly any acid is left with the product. To be sure in a real lab, touch the used wash with pH paper. It should still read about 8. If it doesn’t, wash again. Leave the cap of the used washes loose, because they can go on making gas.`,s({chapter:l,title:`The acid is out`,view:`vessel`,text:u,run:c(u,h.filter(e=>e.id!==`wash`&&e.id!==`stir`),16)}),l=`Brine wash`;let g=ce(e,`brine`,!0);return u=`*Brine* is water holding all the salt it can. All that salt holds on to water, so brine pulls dissolved water out of the solvent. That makes drying easier. Brine also helps break up stubborn cloudy mixtures, called *emulsions*.`,s({chapter:l,title:`Salt water pulls water`,view:`vessel`,text:u,run:c(u,f(g,`wash`,`stir`,`settle`),17)}),u=n?`The clean solvent is collected, the rag gets its own bottle, and the brine goes to the spent washes.`:`The brine goes to the spent washes, the rag gets its own bottle, and the clean solvent is collected last.`,s({chapter:l,title:`Collect the product`,view:`drain`,text:u,run:c(u,f(g,`drainWash`,`rag`,`drainOrganic`),14)}),l=`What you have now`,s({chapter:l,title:`Cleaner, at a price`,view:`bottles`,wall:13,text:`The product went from ${ht(t.purityBefore)} to ${ht(t.purityAfter)} of what is dissolved in the solvent. We kept ${ht(t.yieldAfter)} of all the product. Before the washes we had ${ht(t.round[2])}. That is a lot to lose; shaking the used washes with a little fresh solvent wins much of it back. So keep every bottle until a quick analysis, such as TLC, shows where the product is. Next comes a drying agent, a salt that soaks up the last water, then filtering, then evaporating the solvent.`}),s({chapter:l,title:`The whole idea`,view:`bottles`,figure:`recap`,jumps:[`compare-goals`,`lab`],wall:14,text:`Extraction and washing are the same physics with the goal reversed. Extraction: the product moves, and you keep the liquid it moved into. Washing: the impurities move, and you keep the liquid they left.`}),o[0].run[0].save=`empty`,o}var bt=(e=4,t=4,n=3)=>[1,2,3,6].map(r=>({n:r,share:df(e,t,n,r)})),xt={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},St={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ct=1e3,wt=1001,Tt=1002,Et=1003,en=1004,tn=1005,nn=1006,rn=1007,an=1008,on=1009,sn=1010,cn=1011,ln=1012,un=1013,dn=1014,fn=1015,pn=1016,mn=1017,hn=1018,gn=1020,_n=35902,vn=35899,yn=1021,bn=1022,xn=1023,Sn=1026,Cn=1027,wn=1028,Tn=1029,En=1030,er=1031,tr=1033,nr=33776,rr=33777,ir=33778,ar=33779,or=35840,sr=35841,cr=35842,lr=35843,ur=36196,dr=37492,fr=37496,pr=37488,mr=37489,hr=37490,gr=37491,_r=37808,vr=37809,yr=37810,br=37811,xr=37812,Sr=37813,Cr=37814,wr=37815,Tr=37816,Er=37817,ei=37818,ti=37819,ni=37820,ri=37821,ii=36492,ai=36494,oi=36495,si=36283,ci=36284,li=36285,ui=36286,di=2300,fi=2301,pi=2302,mi=2303,hi=2400,gi=2401,_i=2402,vi=3200,yi=`srgb`,bi=`srgb-linear`,xi=`linear`,Si=`srgb`,Ci=7680,wi=35044,Ti=2e3;function Ei(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ea={};function ta(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function na(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=na(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=na(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ra(...e){let t=e.join(` `);t in ea||(ea[t]=!0,z(...e))}var ia={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},aa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},oa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sa=1234567,ca=Math.PI/180,la=180/Math.PI;function ua(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(oa[e&255]+oa[e>>8&255]+oa[e>>16&255]+oa[e>>24&255]+`-`+oa[t&255]+oa[t>>8&255]+`-`+oa[t>>16&15|64]+oa[t>>24&255]+`-`+oa[n&63|128]+oa[n>>8&255]+`-`+oa[n>>16&255]+oa[n>>24&255]+oa[r&255]+oa[r>>8&255]+oa[r>>16&255]+oa[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function da(e,t){return(e%t+t)%t}function fa(e,t,n){return(1-n)*e+n*t}function pa(e){return 2**Math.floor(Math.log2(e))}function ma(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ha(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ma(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ga(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ma(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _a={DEG2RAD:ca,RAD2DEG:la,generateUUID:ua,clamp:V,euclideanModulo:da,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fa,damp:function(e,t,n,r){return fa(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(da(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sa=e);let t=sa+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ca},radToDeg:function(e){return e*la},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:pa,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ga,denormalize:ha},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},va=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ba.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ba.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ya=new U,ba=new va,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ra(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xa.makeScale(e,t)),this}rotate(e){return ra(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return ra(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xa=new W,Sa=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ca=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wa=function(){let e={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ta(e.r),e.g=Ta(e.g),e.b=Ta(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ea(e.r),e.g=Ea(e.g),e.b=Ea(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bi]:{primaries:t,whitePoint:r,transfer:xi,toXYZ:Sa,fromXYZ:Ca,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:r,transfer:Si,toXYZ:Sa,fromXYZ:Ca,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),e}();function Ta(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ea(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var eo,to=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eo===void 0&&(eo=Ei(`canvas`)),eo.width=e.width,eo.height=e.height;let t=eo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ei(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ta(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ta(t[e]/255)*255):t[e]=Ta(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},no=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(io(r[t].image)):e.push(io(r[t]))}else e=io(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function io(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?to.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ao=0,oo=new U,so=class e extends aa{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wt,i=wt,a=nn,o=an,s=xn,c=on,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=ua(),this.name=``,this.source=new ro(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ct:e.x-=Math.floor(e.x);break;case wt:e.x=e.x<0?0:1;break;case Tt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ct:e.y-=Math.floor(e.y);break;case wt:e.y=e.y<0?0:1;break;case Tt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};so.DEFAULT_IMAGE=null,so.DEFAULT_MAPPING=300,so.DEFAULT_ANISOTROPY=1;var co=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends aa{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new co(0,0,e,t),this.scissorTest=!1,this.viewport=new co(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new so({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fo=class extends so{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},po=class extends so{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ho.setFromMatrixColumn(e,0).length(),i=1/ho.setFromMatrixColumn(e,1).length(),a=1/ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_o,e,vo)}lookAt(e,t,n){let r=this.elements;return xo.subVectors(e,t),xo.lengthSq()===0&&(xo.z=1),xo.normalize(),yo.crossVectors(n,xo),yo.lengthSq()===0&&(Math.abs(n.z)===1?xo.x+=1e-4:xo.z+=1e-4,xo.normalize(),yo.crossVectors(n,xo)),yo.normalize(),bo.crossVectors(xo,yo),r[0]=yo.x,r[4]=bo.x,r[8]=xo.x,r[1]=yo.y,r[5]=bo.y,r[9]=xo.y,r[2]=yo.z,r[6]=bo.z,r[10]=xo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ho.set(r[0],r[1],r[2]).length(),o=ho.set(r[4],r[5],r[6]).length(),s=ho.set(r[8],r[9],r[10]).length();i<0&&(a=-a),go.copy(this);let c=1/a,l=1/o,u=1/s;return go.elements[0]*=c,go.elements[1]*=c,go.elements[2]*=c,go.elements[4]*=l,go.elements[5]*=l,go.elements[6]*=l,go.elements[8]*=u,go.elements[9]*=u,go.elements[10]*=u,t.setFromRotationMatrix(go),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ti,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ti,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ho=new U,go=new mo,_o=new U(0,0,0),vo=new U(1,1,1),yo=new U,bo=new U,xo=new U,So=new mo,Co=new va,wo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return So.makeRotationFromQuaternion(e),this.setFromRotationMatrix(So,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Co.setFromEuler(this),this.setFromQuaternion(Co,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wo.DEFAULT_ORDER=`XYZ`;var To=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Eo=0,es=new U,ts=new va,ns=new mo,rs=new U,is=new U,as=new U,os=new va,ss=new U(1,0,0),cs=new U(0,1,0),ls=new U(0,0,1),us={type:`added`},ds={type:`removed`},fs={type:`childadded`,child:null},ps={type:`childremoved`,child:null},ms=!0,hs=!0,gs=class e extends aa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=ua(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new wo,r=new va,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mo},normalMatrix:{value:new W}}),this.matrix=new mo,this.matrixWorld=new mo,this.matrixAutoUpdate=ms,this.matrixWorldAutoUpdate=hs,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(ss,e)}rotateY(e){return this.rotateOnAxis(cs,e)}rotateZ(e){return this.rotateOnAxis(ls,e)}translateOnAxis(e,t){return es.copy(e).applyQuaternion(this.quaternion),this.position.add(es.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ss,e)}translateY(e){return this.translateOnAxis(cs,e)}translateZ(e){return this.translateOnAxis(ls,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rs.copy(e):rs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(is,rs,this.up):ns.lookAt(rs,is,this.up),this.quaternion.setFromRotationMatrix(ns),r&&(ns.extractRotation(r.matrixWorld),ts.setFromRotationMatrix(ns),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(us),fs.child=e,this.dispatchEvent(fs),fs.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ds),ps.child=e,this.dispatchEvent(ps),ps.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(us),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,as),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,os,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ra(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ms}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ra(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ms=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ra(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ra(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hs=e}};gs.DEFAULT_UP=new U(0,1,0);var _s=class extends gs{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vs={type:`move`},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xs={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Cs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wa.workingColorSpace){return this.r=e,this.g=t,this.b=n,wa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wa.workingColorSpace){if(e=da(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cs(i,r,e+1/3),this.g=Cs(i,r,e),this.b=Cs(i,r,e-1/3)}return wa.colorSpaceToWorking(this,r),this}setStyle(e,t=yi){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yi){let n=bs[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return wa.workingToColorSpace(ws.copy(this),e),Math.round(V(ws.r*255,0,255))*65536+Math.round(V(ws.g*255,0,255))*256+Math.round(V(ws.b*255,0,255))}getHexString(e=yi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wa.workingColorSpace){wa.workingToColorSpace(ws.copy(this),t);let n=ws.r,r=ws.g,i=ws.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wa.workingColorSpace){return wa.workingToColorSpace(ws.copy(this),t),e.r=ws.r,e.g=ws.g,e.b=ws.b,e}getStyle(e=yi){wa.workingToColorSpace(ws.copy(this),e);let t=ws.r,n=ws.g,r=ws.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Ss),xs.s===0&&(xs.h=Ss.h),Ss.s===0&&(Ss.h=xs.h);let n=fa(xs.h,Ss.h,t),r=fa(xs.s,Ss.s,t),i=fa(xs.l,Ss.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ws=new G;G.NAMES=bs;var Ts=class extends gs{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wo,this.environmentIntensity=1,this.environmentRotation=new wo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=new U,ec=new U,tc=new U,nc=new U,rc=new U,ic=new U,ac=new U,oc=new U,sc=new U,cc=new U,lc=new co,uc=new co,dc=new co,fc=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Es.subVectors(e,t),r.cross(Es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Es.subVectors(r,t),ec.subVectors(n,t),tc.subVectors(e,t);let a=Es.dot(Es),o=Es.dot(ec),s=Es.dot(tc),c=ec.dot(ec),l=ec.dot(tc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nc)!==null&&nc.x>=0&&nc.y>=0&&nc.x+nc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,nc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,nc.x),s.addScaledVector(a,nc.y),s.addScaledVector(o,nc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return lc.setScalar(0),uc.setScalar(0),dc.setScalar(0),lc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lc,i.x),a.addScaledVector(uc,i.y),a.addScaledVector(dc,i.z),a}static isFrontFacing(e,t,n,r){return Es.subVectors(n,t),ec.subVectors(e,t),Es.cross(ec).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Es.subVectors(this.c,this.b),ec.subVectors(this.a,this.b),Es.cross(ec).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;rc.subVectors(r,n),ic.subVectors(i,n),oc.subVectors(e,n);let s=rc.dot(oc),c=ic.dot(oc);if(s<=0&&c<=0)return t.copy(n);sc.subVectors(e,r);let l=rc.dot(sc),u=ic.dot(sc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(rc,a);cc.subVectors(e,i);let f=rc.dot(cc),p=ic.dot(cc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ic,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ac.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ac,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(rc,a).addScaledVector(ic,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pc=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,hc):hc.fromBufferAttribute(r,t),hc.applyMatrix4(e.matrixWorld),this.expandByPoint(hc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,hc),hc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cc),wc.subVectors(this.max,Cc),_c.subVectors(e.a,Cc),vc.subVectors(e.b,Cc),yc.subVectors(e.c,Cc),!tl(el,_c,vc,yc,wc)))return!1;bc.subVectors(vc,_c),xc.subVectors(yc,vc),Sc.subVectors(_c,yc);let t=[0,-bc.z,bc.y,0,-xc.z,xc.y,0,-Sc.z,Sc.y,bc.z,0,-bc.x,xc.z,0,-xc.x,Sc.z,0,-Sc.x,-bc.y,bc.x,0,-xc.y,xc.x,0,-Sc.y,Sc.x,0];return tl(t,_c,vc,yc,wc)?(Tc.crossVectors(bc,xc),t=[Tc.x,Tc.y,Tc.z],tl(t,_c,vc,yc,wc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mc=[new U,new U,new U,new U,new U,new U,new U,new U],hc=new U,gc=new pc,_c=new U,vc=new U,yc=new U,bc=new U,xc=new U,Sc=new U,Cc=new U,wc=new U,Tc=new U,Ec=new U,el=[1,0,0,0,1,0,0,0,1];function tl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ec.fromArray(e,a);let o=i.x*Math.abs(Ec.x)+i.y*Math.abs(Ec.y)+i.z*Math.abs(Ec.z),s=t.dot(Ec),c=n.dot(Ec),l=r.dot(Ec);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var nl=new U,rl=new H,il=0,al=class extends aa{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:il++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wi,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e===void 0?void 0:ma(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXYZ(t,nl.x,nl.y,nl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix4(e),this.setXYZ(t,nl.x,nl.y,nl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyNormalMatrix(e),this.setXYZ(t,nl.x,nl.y,nl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.transformDirection(e),this.setXYZ(t,nl.x,nl.y,nl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ha(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ga(e,this.array):Math.round(e*t)}},ol=class extends al{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sl=class extends al{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends al{constructor(e,t,n){super(new Float32Array(e),t,n)}},cl=new pc,ll=new U,ul=new U,dl=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?cl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);let t=ll.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ll,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(ul)),this.expandByPoint(ll.copy(e.center).sub(ul)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fl=0,pl=new mo,ml=new gs,hl=new U,gl=new pc,_l=new pc,vl=new U,yl=new U,bl=new U,xl=class e extends aa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=ua(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?sl:ol)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pl.makeRotationFromQuaternion(e),this.applyMatrix4(pl),this}rotateX(e){return pl.makeRotationX(e),this.applyMatrix4(pl),this}rotateY(e){return pl.makeRotationY(e),this.applyMatrix4(pl),this}rotateZ(e){return pl.makeRotationZ(e),this.applyMatrix4(pl),this}translate(e,t,n){return pl.makeTranslation(e,t,n),this.applyMatrix4(pl),this}scale(e,t,n){return pl.makeScale(e,t,n),this.applyMatrix4(pl),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hl).negate(),this.translate(hl.x,hl.y,hl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gl.setFromBufferAttribute(n),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,gl.min),bl.addVectors(this.boundingBox.max,gl.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(gl.min),this.boundingBox.expandByPoint(gl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(gl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_l.setFromBufferAttribute(n),this.morphTargetsRelative?(yl.addVectors(gl.min,_l.min),bl.addVectors(gl.max,_l.max),gl.expandByPoint(yl),gl.expandByPoint(bl)):(gl.expandByPoint(_l.min),gl.expandByPoint(_l.max))}gl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vl.fromBufferAttribute(a,t),o&&(hl.fromBufferAttribute(e,t),vl.add(hl)),r=Math.max(r,n.distanceToSquared(vl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new al(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new al(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vl.fromBufferAttribute(e,t),vl.normalize(),e.setXYZ(t,vl.x,vl.y,vl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new al(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sl=new U,Cl=new U,wl=new W,Tl=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sl.subVectors(n,t).cross(Cl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wl.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},El=0,eu=class extends aa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=ua(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},tu=new U,nu=new U,ru=new U,iu=new U,au=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tu.copy(this.origin).addScaledVector(this.direction,t),tu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){nu.copy(e).add(t).multiplyScalar(.5),ru.copy(t).sub(e).normalize(),iu.copy(this.origin).sub(nu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ru),o=iu.dot(this.direction),s=-iu.dot(ru),c=iu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(nu).addScaledVector(ru,d),f}intersectSphere(e,t){if(e.radius<0)return null;tu.subVectors(e.center,this.origin);let n=tu.dot(this.direction),r=tu.dot(tu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,P=1/w,ne=T-ee*D,re=E-te*D,ie=O-ee*A,ae=k-te*A,oe=j-ee*N,se=M-te*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ou=class extends eu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},su=new mo,cu=new au,lu=new dl,uu=new U,du=new U,fu=new U,pu=new U,mu=new U,hu=new U,gu=new U,_u=new H,vu=new H,yu=new H,bu=new co,xu=new co,Su=new U,Cu=new U,wu=class extends gs{constructor(e=new xl,t=new ou){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bu.fromBufferAttribute(a[e],t),o?xu.addScaledVector(bu,r):xu.addScaledVector(bu.sub(n),r))}n.add(xu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(i),cu.copy(e.ray).recast(e.near),lu.containsPoint(cu.origin)===!1&&(cu.intersectSphere(lu,uu)===null||cu.origin.distanceToSquared(uu)>(e.far-e.near)**2)||(su.copy(i).invert(),cu.copy(e.ray).applyMatrix4(su),(n.boundingBox===null||cu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Tu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Tu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Tu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Tu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Tu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,du),e.getVertexAttribute(`position`,c,fu),e.getVertexAttribute(`position`,l,pu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Cu.copy(s),Cu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Cu);return c<n.near||c>n.far?null:{distance:c,point:Cu.clone(),object:e}}(e,t,n,r,du,fu,pu,Su);if(u){let t=new U;fc.getBarycoord(Su,du,fu,pu,t),i&&(e.getVertexAttribute(`uv`,s,_u),e.getVertexAttribute(`uv`,c,vu),e.getVertexAttribute(`uv`,l,yu),u.uv=new H().addScaledVector(_u,t.x).addScaledVector(vu,t.y).addScaledVector(yu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_u),e.getVertexAttribute(`uv1`,c,vu),e.getVertexAttribute(`uv1`,l,yu),u.uv1=new H().addScaledVector(_u,t.x).addScaledVector(vu,t.y).addScaledVector(yu,t.z)),o&&(e.getVertexAttribute(`normal`,s,mu),e.getVertexAttribute(`normal`,c,hu),e.getVertexAttribute(`normal`,l,gu),u.normal=new U().addScaledVector(mu,t.x).addScaledVector(hu,t.y).addScaledVector(gu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};fc.getNormal(du,fu,pu,n.normal),u.face=n,u.barycoord=t}return u}var Eu=class extends so{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Et,l=Et,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=class extends al{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},td=new mo,nd=new mo,rd=[],id=new pc,ad=new mo,od=new wu,sd=new dl,cd=class extends wu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ed(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ad)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,td),id.copy(e.boundingBox).applyMatrix4(td),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,td),sd.copy(e.boundingSphere).applyMatrix4(td),this.boundingSphere.union(sd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(od.geometry=this.geometry,od.material=this.material,od.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(n),e.ray.intersectsSphere(sd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,td),nd.multiplyMatrices(n,td),od.matrixWorld=nd,od.raycast(e,rd);for(let e=0,n=rd.length;e<n;e++){let n=rd[e];n.instanceId=i,n.object=this,t.push(n)}rd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eu(new Float32Array(r*this.count),r,this.count,wn,fn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ld=new dl,ud=new H(.5,.5),dd=new U,fd=class{constructor(e=new Tl,t=new Tl,n=new Tl,r=new Tl,i=new Tl,a=new Tl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ld.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ld.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ld)}intersectsSprite(e){return ld.center.set(0,0,0),ld.radius=.7071067811865476+ud.distanceTo(e.center),ld.applyMatrix4(e.matrixWorld),this.intersectsSphere(ld)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dd.x=r.normal.x>0?e.max.x:e.min.x,dd.y=r.normal.y>0?e.max.y:e.min.y,dd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new mo,md=class e{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fd),n[e].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hd=class extends eu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gd=new U,_d=new U,vd=new mo,yd=new au,bd=new dl,xd=new U,Sd=new U,Cd=class extends gs{constructor(e=new xl,t=new hd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gd.fromBufferAttribute(t,e-1),_d.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gd.distanceTo(_d);e.setAttribute(`lineDistance`,new K(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bd.copy(n.boundingSphere),bd.applyMatrix4(r),bd.radius+=i,e.ray.intersectsSphere(bd)===!1)return;vd.copy(r).invert(),yd.copy(e.ray).applyMatrix4(vd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wd(this,e,yd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wd(this,e,yd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wd(this,e,yd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wd(this,e,yd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wd(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gd.fromBufferAttribute(s,i),_d.fromBufferAttribute(s,a),n.distanceSqToSegment(gd,_d,xd,Sd)>r)return;xd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xd);if(!(c<t.near||c>t.far))return{distance:c,point:Sd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Td=class extends so{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ed=class extends so{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ef=class extends so{constructor(e,t,n=dn,r,i,a,o=Et,s=Et,c,l=Sn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tf=class extends ef{constructor(e,t=dn,n=301,r,i,a=Et,o=Et,s,c=Sn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nf=class extends so{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rf=class e extends xl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},af=class e extends xl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},of=class e extends xl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sf=class e extends xl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new mo;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lf=class extends cf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends lf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ff=new U,pf=new U,mf=new r,hf=new r,gf=new r,_f=class extends cf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pf.subVectors(n[0],n[1]).add(n[0]),s=pf);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ff.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ff),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),mf.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hf.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gf.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(mf.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hf.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gf.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(mf.calc(o),hf.calc(o),gf.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xf=class extends cf{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bf(e,n.x,r.x,i.x,a.x),bf(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sf=class extends cf{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bf(e,n.x,r.x,i.x,a.x),bf(e,n.y,r.y,i.y,a.y),bf(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cf=class extends cf{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wf=class extends cf{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tf=class extends cf{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(yf(e,n.x,r.x,i.x),yf(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ef=class extends cf{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(yf(e,n.x,r.x,i.x),yf(e,n.y,r.y,i.y),yf(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ep=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:_f,CubicBezierCurve:xf,CubicBezierCurve3:Sf,EllipseCurve:lf,LineCurve:Cf,LineCurve3:wf,QuadraticBezierCurve:Tf,QuadraticBezierCurve3:Ef,SplineCurve:class extends cf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vf(a,o.x,s.x,c.x,l.x),vf(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),tp=class e extends sf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},np=class e extends xl{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rp=class e extends xl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=class e extends xl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ap=class e extends xl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},op=class e extends xl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},sp=class e extends xl{constructor(e=new Ef(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ep[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(up(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(up(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lp(e){let t={};for(let n=0;n<e.length;n++){let r=cp(e[n]);for(let e in r)t[e]=r[e]}return t}function up(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wa.workingColorSpace}var fp={clone:cp,merge:lp},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hp=class extends eu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new co().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gp=class extends hp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_p=class extends eu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vp=class extends _p{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ra(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ra(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yp=class extends eu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bp=class extends eu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xp=class extends hd{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Sp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Cp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Tp=class extends wp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hi,endingEnd:hi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gi:i=e,o=2*t-n;break;case _i:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gi:a=e,s=2*n-t;break;case _i:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ep=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},em=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},tm=class extends wp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=im(n,t,g,y,r);i[p]=nm(x,o,_,b,m)}return i}};function nm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function rm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function im(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=nm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=rm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var am=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Sp(t,this.TimeBufferType),this.values=Sp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sp(e.times,Array),values:Sp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Cp(e.settings)&&(n.settings={inTangents:Sp(e.settings.inTangents,Array),outTangents:Sp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case di:t=this.InterpolantFactoryMethodDiscrete;break;case fi:t=this.InterpolantFactoryMethodLinear;break;case pi:t=this.InterpolantFactoryMethodSmooth;break;case mi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return di;case this.InterpolantFactoryMethodLinear:return fi;case this.InterpolantFactoryMethodSmooth:return pi;case this.InterpolantFactoryMethodBezier:return mi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cp(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Cp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}am.prototype.ValueTypeName=``,am.prototype.TimeBufferType=Float32Array,am.prototype.ValueBufferType=Float32Array,am.prototype.DefaultInterpolation=fi;var cm=class extends am{constructor(e,t,n){super(e,t,n)}};cm.prototype.ValueTypeName=`bool`,cm.prototype.ValueBufferType=Array,cm.prototype.DefaultInterpolation=di,cm.prototype.InterpolantFactoryMethodLinear=void 0,cm.prototype.InterpolantFactoryMethodSmooth=void 0;var lm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`color`;var um=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`number`;var dm=class extends wp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)va.slerpFlat(i,0,a,c-o,a,c,s);return i}},fm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}};fm.prototype.ValueTypeName=`quaternion`,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends am{constructor(e,t,n){super(e,t,n)}};pm.prototype.ValueTypeName=`string`,pm.prototype.ValueBufferType=Array,pm.prototype.DefaultInterpolation=di,pm.prototype.InterpolantFactoryMethodLinear=void 0,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}};mm.prototype.ValueTypeName=`vector`;var hm=class extends gs{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gm=new mo,_m=new U,vm=new U,ym=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new mo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new co(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bm=new U,xm=new va,Sm=new U,Cm=class extends gs{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mo,this.projectionMatrix=new mo,this.projectionMatrixInverse=new mo,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bm,xm,Sm),Sm.x===1&&Sm.y===1&&Sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bm,xm,Sm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wm=new U,Tm=new H,Em=new H,eh=class extends Cm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wm.x,wm.y).multiplyScalar(-e/wm.z),wm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wm.x,wm.y).multiplyScalar(-e/wm.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,Em),t.subVectors(Em,Tm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},th=class extends Cm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends ym{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rh=class extends hm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gs.DEFAULT_UP),this.updateMatrix(),this.target=new gs,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ih=-90,ah=1,oh=class extends gs{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eh(ih,ah,e,t);r.layers=this.layers,this.add(r);let i=new eh(ih,ah,e,t);i.layers=this.layers,this.add(i);let a=new eh(ih,ah,e,t);a.layers=this.layers,this.add(a);let o=new eh(ih,ah,e,t);o.layers=this.layers,this.add(o);let s=new eh(ih,ah,e,t);s.layers=this.layers,this.add(s);let c=new eh(ih,ah,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sh=class extends eh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ch=RegExp(`[\\[\\]\\.:\\/]`,`g`),lh=`[^\\[\\]\\.:\\/]`,uh=`((?:WC+[\\/:])*)`.replace(`WC`,lh),dh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lh),fh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lh),ph=RegExp(`^`+uh+`([^\\[\\]:\\/]+)?`+dh+fh+`$`),mh=[`material`,`materials`,`bones`,`map`],hh=[`__proto__`,`constructor`,`prototype`],gh=class{constructor(e,t,n){let r=n||_h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ch,``)}static parseTrackName(e){let t=ph.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hh.includes(r)||hh.includes(n.objectIndex)||hh.includes(i)||hh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_h.Composite=gh,_h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_h.prototype.GetterByBindingType=[_h.prototype._getValue_direct,_h.prototype._getValue_array,_h.prototype._getValue_arrayElement,_h.prototype._getValue_toArray],_h.prototype.SetterByBindingTypeAndVersioning=[[_h.prototype._setValue_direct,_h.prototype._setValue_direct_setNeedsUpdate,_h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_array,_h.prototype._setValue_array_setNeedsUpdate,_h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_arrayElement,_h.prototype._setValue_arrayElement_setNeedsUpdate,_h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_fromArray,_h.prototype._setValue_fromArray_setNeedsUpdate,_h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vh=new mo,yh=class{constructor(e,t,n=0,r=1/0){this.ray=new au(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(bh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xh(e[r],this,n,t);return n.sort(bh),n}};function bh(e,t){return e.distance-t.distance}function xh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xh(r[e],t,n,!0)}}var Sh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=V(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(V(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ch=class extends aa{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wh(e,t,n,r){let i=function(e){switch(e){case on:case sn:return{byteLength:1,components:1};case ln:case cn:case pn:return{byteLength:2,components:1};case mn:case hn:return{byteLength:2,components:4};case dn:case un:case fn:return{byteLength:4,components:1};case _n:case vn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case yn:return e*t;case wn:case Tn:return e*t/i.components*i.byteLength;case En:case er:return e*t*2/i.components*i.byteLength;case bn:return e*t*3/i.components*i.byteLength;case xn:case tr:return e*t*4/i.components*i.byteLength;case nr:case rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ir:case ar:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sr:case lr:return Math.max(e,16)*Math.max(t,8)/4;case or:case cr:return Math.max(e,8)*Math.max(t,8)/2;case ur:case dr:case pr:case mr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fr:case hr:case gr:case _r:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case br:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Er:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ei:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ti:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ni:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ri:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ii:case ai:case oi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case si:case ci:return Math.ceil(e/4)*Math.ceil(t/4)*8;case li:case ui:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Eh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},eg=class extends uo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Td(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rf(5,5,5),i=new hp({name:`CubemapFromEquirect`,uniforms:cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=nn),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new oh(1,10,null),this._boxMesh=new wu(new rf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ag(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ng(e,t,n){return new eg(e,{minFilter:an,generateMipmaps:t,type:pn,colorSpace:bi,depthBuffer:n})}function rg(e,t,n){return new hp({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ig(e){return rg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ag(e){return rg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var og=256,sg=256,cg=512,lg=class{constructor(e){this._cubeMapGenerator=new tg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pa(6/i),16),og),o=Math.min(2*a,sg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ng(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pa(n),sg),cg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ng(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},ug={basic:{uniforms:lp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:lp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:lp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:lp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:lp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:lp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:lp([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:lp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:lp([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:lp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:lp([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:lp([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:lp([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ug.physical={uniforms:lp([ug.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var dg={r:0,b:0,g:0},fg=new mo,pg=new W;pg.set(-1,0,0,0,1,0,0,0,1);function mg(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(dg,dp(e)),n.buffers.color.setClear(dg.r,dg.g,dg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new wu(new rf(1,1,1),new hp({name:`BackgroundCubeMaterial`,uniforms:cp(ug.backgroundCube.uniforms),vertexShader:ug.backgroundCube.vertexShader,fragmentShader:ug.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pg),l.material.toneMapped=wa.getTransfer(i.colorSpace)!==Si,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wu(new rp(2,2),new hp({name:`BackgroundMaterial`,uniforms:cp(ug.background.uniforms),vertexShader:ug.background.vertexShader,fragmentShader:ug.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wa.getTransfer(i.colorSpace)!==Si,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function hg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function gg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _g(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function vg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tl,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var yg=256,bg=3,xg=20,Sg=256,Cg=16,wg=3,Tg=new U,Eg=new G,e_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Tg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Eg));let h=new oh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yg,pa(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?yg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ng(e,!1,!1),n=Math.log2(e)-bg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ng(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=rg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Cg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-wg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Sg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function t_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new eg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function n_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ra(`WebGLRenderer: `+e+` extension not supported.`),t}}}function r_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?sl:ol)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function i_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function a_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function o_(e,t,n){let r=new WeakMap,i=new co;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fo(h,p,m,u);g.type=fn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function s_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var c_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function l_(e,t,n,r,i,a){let o=new uo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xl;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new gp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new wu(u,d),p=new th(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new uo(t,n,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new uo(t,n,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ef(t,n),a===!0&&(l.format=Cn,l.type=gn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=c_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u_=new so,d_=new ef(1,1),f_=new tf(1),p_=new fo,m_=new po,h_=new Td,g_=[],__=[],v_=new Float32Array(16),y_=new Float32Array(9),b_=new Float32Array(4);function x_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=g_[i];if(a===void 0&&(a=new Float32Array(i),g_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function S_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function C_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function w_(e,t){let n=__[t];n===void 0&&(n=new Int32Array(t),__[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function T_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2fv(this.addr,t),C_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(S_(n,t))return;e.uniform3fv(this.addr,t),C_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4fv(this.addr,t),C_(n,t)}}function n1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;b_.set(r),e.uniformMatrix2fv(this.addr,!1,b_),C_(n,r)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;y_.set(r),e.uniformMatrix3fv(this.addr,!1,y_),C_(n,r)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),C_(n,t)}else{if(S_(n,r))return;v_.set(r),e.uniformMatrix4fv(this.addr,!1,v_),C_(n,r)}}function a1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2iv(this.addr,t),C_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S_(n,t))return;e.uniform3iv(this.addr,t),C_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4iv(this.addr,t),C_(n,t)}}function l1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S_(n,t))return;e.uniform2uiv(this.addr,t),C_(n,t)}}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S_(n,t))return;e.uniform3uiv(this.addr,t),C_(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S_(n,t))return;e.uniform4uiv(this.addr,t),C_(n,t)}}function p1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function m1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?p1(d_):u_,n.setTexture2D(t||a,i)}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||m_,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?p1(f_):h_,n.setTextureCube(t||a,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||p_,i)}function v1(e,t){e.uniform1fv(this.addr,t)}function y1(e,t){let n=x_(t,this.size,2);e.uniform2fv(this.addr,n)}function b1(e,t){let n=x_(t,this.size,3);e.uniform3fv(this.addr,n)}function x1(e,t){let n=x_(t,this.size,4);e.uniform4fv(this.addr,n)}function S1(e,t){let n=x_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C1(e,t){let n=x_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w1(e,t){let n=x_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T1(e,t){e.uniform1iv(this.addr,t)}function E1(e,t){e.uniform2iv(this.addr,t)}function e0(e,t){e.uniform3iv(this.addr,t)}function t0(e,t){e.uniform4iv(this.addr,t)}function n0(e,t){e.uniform1uiv(this.addr,t)}function r0(e,t){e.uniform2uiv(this.addr,t)}function i0(e,t){e.uniform3uiv(this.addr,t)}function a0(e,t){e.uniform4uiv(this.addr,t)}function o0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i),o;S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?p1(d_):u_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i);S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||m_,a[e])}function c0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i),o;S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?p1(f_):h_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=w_(n,i);S_(r,a)||(e.uniform1iv(this.addr,a),C_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||p_,a[e])}var u0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return T_;case 35664:return E_;case 35665:return e1;case 35666:return t1;case 35674:return n1;case 35675:return r1;case 35676:return i1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return s1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}(t.type)}},d0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return v1;case 35664:return y1;case 35665:return b1;case 35666:return x1;case 35674:return S1;case 35675:return C1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return r0;case 36295:return i0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}(t.type)}},f0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p0=/(\w+)(\])?(\[|\.)?/g;function m0(e,t){e.seq.push(t),e.map[t.id]=t}function h0(e,t,n){let r=e.name,i=r.length;for(p0.lastIndex=0;;){let a=p0.exec(r),o=p0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m0(n,l===void 0?new u0(s,e,t):new d0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f0(s),m0(n,e)),n=e}}}var g0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v0=37297,y0=0,b0=new W;function x0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var S0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},C0=new U;function w0(e){return e!==``}function T0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function tv(e){return e.replace(ev,nv)}function nv(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tv(n)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(e){return e.replace(rv,av)}function av(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ov(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var sv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},cv={302:`ENVMAP_MODE_REFRACTION`},lv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return sv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:lv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(w0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(w0).join(`
`)).length>0&&(g+=`
`)):(h=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(w0).join(`
`),g=[ov(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=S0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){wa._getMatrix(b0,wa.workingColorSpace,e);let t=`mat3( ${b0.elements.map(e=>e.toFixed(4))} )`;switch(wa.getTransfer(e)){case xi:return[t,`LinearTransferOETF`];case Si:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wa.getLuminanceCoefficients(C0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${C0.x.toFixed(4)}, ${C0.y.toFixed(4)}, ${C0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(w0).join(`
`)),o=tv(o),o=T0(o,n),o=E0(o,n),s=tv(s),s=T0(s,n),s=E0(s,n),o=iv(o),s=iv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_0(i,i.VERTEX_SHADER,v),x=_0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=x0(i,b,`vertex`),n=x0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var dv=0,fv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pv(e),t.set(e,n)),n}},pv=class{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}};function mv(e,t,n,r,i,a){let o=new To,s=new fv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ug[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,F=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,R=!!i.specularIntensityMap,tt=ye&&!!i.transmissionMap,nt=ye&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:wa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?lt.length-1:null,envMapSize:re?lt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:F,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:R,transmission:ye,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&wa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&wa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ug[t];n=fp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new uv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _v(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gv),r.length>1&&r.sort(t||_v),i.length>1&&i.sort(t||_v)}}}function yv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new vv,e.set(t,[i])):n>=r.length?(i=new vv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function bv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var xv=0;function Sv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cv(e){let t=new bv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new mo,o=new mo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Sv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=xv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wv(e){let t=new Cv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Tv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wv(e),t.set(n,[a])):r>=i.length?(a=new wv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ty=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ny=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ry=new mo,iy=new U,ay=new U;function oy(e,t,n){let r=new fd,i=new H,a=new H,o=new co,s=new yp,c=new bp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Ev,fragmentShader:ey}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new xl;m.setAttribute(`position`,new al(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new wu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new uo(i.x,i.y,{format:En,type:pn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ef(i.x,i.y,fn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Sn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Et,d.map.depthTexture.magFilter=Et}else l.isPointLight?(d.map=new eg(i.x),d.map.depthTexture=new tf(i.x,dn)):(d.map=new uo(i.x,i.y),d.map.depthTexture=new ef(i.x,i.y,dn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Sn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=nn,d.map.depthTexture.magFilter=nn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Et,d.map.depthTexture.magFilter=Et);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),iy.setFromMatrixPosition(l.matrixWorld),e.position.copy(iy),ay.copy(e.position),ay.add(ty[t]),e.up.copy(ny[t]),e.lookAt(ay),e.updateMatrixWorld(),n.makeTranslation(-iy.x,-iy.y,-iy.z),ry.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ry,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new uo(i.x,i.y,{format:En,type:pn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sy(e,t){let n=new function(){let t=!1,n=new co,r=null,i=new co(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ia[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new co().fromArray(te),re=new co().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ei(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xi:wa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wa.getPrimaries(wa.workingColorSpace),r=o.colorSpace===``?null:wa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Cn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[Ct]:e.REPEAT,[wt]:e.CLAMP_TO_EDGE,[Tt]:e.MIRRORED_REPEAT},P={[Et]:e.NEAREST,[en]:e.NEAREST_MIPMAP_NEAREST,[tn]:e.NEAREST_MIPMAP_LINEAR,[nn]:e.LINEAR,[rn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ra(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Et,s=s!==1003&&s!==1006&&a.mipmaps.length>0?en:Et),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wa.getPrimaries(wa.workingColorSpace),r=o.colorSpace===``?null:wa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Cn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=wh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=wh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ly(e,t){return{convert:function(n,r=``){let i,a=wa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hp({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wu(new rp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},py=class extends aa{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new eh;T.viewport=new co;let E=new eh;E.viewport=new co;let D=[T,E],O=new sh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ys,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ys,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ys,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Cn:Sn,a=_.stencil?gn:dn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new uo(d.textureWidth,d.textureHeight,{format:xn,type:on,depthTexture:new ef(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new uo(f.framebufferWidth,f.framebufferHeight,{format:xn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=la*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,P=new Th;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new eh,o.layers.enable(n),o.viewport=new co,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},my=new mo,hy=new W;hy.set(-1,0,0,0,1,0,0,0,1);function gy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _y(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yy=null,by=class{constructor(e={}){let{canvas:t=function(){let e=Ei(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tr,er,Tn]),g=new Set([on,dn,ln,gn,mn,hn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=yi;let j=0,M=0,N=null,ee=-1,te=null,P=new co,ne=new co,re=null,ie=new G(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new co(0,0,oe,se),fe=new co(0,0,oe,se),pe=!1,me=new fd,he=new md,ge=!1,_e=!1,ve=new mo,ye=new U,be=new co,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return N===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,R,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,bt,!1),t.addEventListener(`webglcontextrestored`,xt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}vt()}catch(e){throw t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),B(`WebGLRenderer: `+e.message),e}function vt(){Te=new n_(F),Te.init(),ht=new ly(F,Te),Ee=new _g(F,Te,e,ht),I=new sy(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new a_(F),L=new hv,R=new cy(F,Te,I,L,Ee,ht,et),tt=new t_(T),nt=new Eh(F),gt=new hg(F,nt),rt=new r_(F,nt,et,gt),it=new s_(F,rt,nt,gt,et),ft=new o_(F,Ee,R),lt=new vg(L),at=new mv(T,tt,Te,Ee,gt,lt),ot=new gy(T,L),st=new yv,ct=new Tv(Te),dt=new mg(T,tt,I,it,p,s),ut=new oy(T,it,Ee),_t=new _y(F,et,Ee,I),pt=new gg(F,Te,et),mt=new i_(F,Te,et),et.programs=at.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=st,T.shadowMap=ut,T.state=I,T.info=et}m!==1009&&(w=new l_(m,t.width,t.height,o,r,i));let yt=new py(T,F);function bt(e){e.preventDefault(),ta(`WebGLRenderer: Context Lost.`),E=!0}function xt(){ta(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ut.enabled,n=ut.autoUpdate,r=ut.needsUpdate,i=ut.type;vt(),et.autoReset=e,ut.enabled=t,ut.autoUpdate=n,ut.needsUpdate=r,ut.type=i}function St(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ct(e){let t=e.target;t.removeEventListener(`dispose`,Ct),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),L.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&lt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.xr=yt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){yt.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(P.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(ne.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=dt.getClearColor(),r=dt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,bt,!1),t.removeEventListener(`webglcontextrestored`,xt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),w!==null&&w.dispose(),dt.dispose(),st.dispose(),ct.dispose(),R.dispose(),L.dispose(),tt.dispose(),it.dispose(),rt.dispose(),gt.dispose(),_t.dispose(),at.dispose(),yt.dispose(),yt.removeEventListener(`sessionstart`,en),yt.removeEventListener(`sessionend`,tn),rn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:wa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==te)){let t=e===te&&r.id===ee;lt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==lt.numPlanes||v.numIntersection!==lt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ft.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(yy===null&&(yy=new Eu(vy,16,16,En,pn),yy.name=`DFG_LUT`,yy.minFilter=nn,yy.magFilter=nn,yy.wrapS=wt,yy.wrapT=wt,yy.generateMipmaps=!1,yy.needsUpdate=!0),yy)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}g0.upload(F,bn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g0.upload(F,bn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];_t.update(n,w),_t.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;gt.setup(i,r,s,n,c);let h,g=pt;if(c!==null&&(h=nt.get(c),(g=mt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=lt.init(this.clippingPlanes,_e))===!0&&lt.setGlobalState(this.clippingPlanes,t),D!==null&&ut.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){rn.stop()}function tn(){rn.start()}let rn=new Th;function sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sn(i[e],t,n,r)}function cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&lt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(P.copy(r)),i.length>0&&fn(i,t,n),a.length>0&&fn(a,t,n),o.length>0&&fn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function un(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new uo(1,1,{generateMipmaps:!0,type:e?pn:on,minFilter:an,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&dt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&lt.setGlobalState(T.clippingPlanes,r),fn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_n(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function fn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_n(o,t,n,s,l,c)}}function _n(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return xn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=lt.uniform),xn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function xn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Sn(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}rn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){Et=e,yt.setAnimationLoop(e),e===null?rn.stop():rn.start()},yt.addEventListener(`sessionstart`,en),yt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=yt.enabled===!0&&yt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(t),t=yt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ct.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,Ti,t.reversedDepth),_e=this.localClippingEnabled,ge=lt.init(this.clippingPlanes,_e),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&sn(e,t,-1/0,T.sortObjects)}sn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(Se=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1)&&dt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&lt.beginShadows();let i=x.state.shadowsArray;if(ut.render(i,e,t),ge===!0&&lt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)un(n,r,e,i[t]);Se&&dt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cn(b,e,n,n.viewport)}}else r.length>0&&un(n,r,e,t),Se&&dt.render(e),cn(b,e,t)}N!==null&&M===0&&(R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),gt.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&lt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,I.viewport(P),I.scissor(ne),I.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(de).multiplyScalar(ce).round(),ne.copy(fe).multiplyScalar(ce).round(),re=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(P),I.scissor(ne),I.setScissorTest(re),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Sn(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ht.convert(c),ht.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=Sn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ht.convert(u),ht.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ht.convert(t.format),_=ht.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,I.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wa._getDrawingBufferColorSpace(e),t.unpackColorSpace=wa._getUnpackColorSpace()}},xy={product:new U(.45,2.7,13),impurity:new U(10.5,2.3,.5),acid:new U(.4,4.2,1.8)},Sy=new U(.16,.06,.04),Cy=new U(.24,.28,.38),wy={product:!0,impurity:!0,acid:!0};function Ty(e,t,n,r){e.copy(n?Sy:Cy);let i=w(t);return i<1e-6||(r.product&&e.addScaledVector(xy.product,t.product/i),r.impurity&&e.addScaledVector(xy.impurity,t.impurity/i),r.acid&&e.addScaledVector(xy.acid,(t.acid+t.salt)/i)),e}var Ey=new U;function e2(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ey.copy(t),Ey[r]=0,Ey.normalize();let l=.5*o/(o+s),u=1-Ey.angleTo(e)/c;return Math.sign(Ey[n])===1?u*l:s/(o+s)+l+l*(1-u)}var t2=class e extends rf{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=e2(m,c,`z`,`y`,i,n),f[a+1]=1-e2(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-e2(m,c,`z`,`y`,i,n),f[a+1]=1-e2(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-e2(m,c,`x`,`z`,i,e),f[a+1]=e2(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-e2(m,c,`x`,`z`,i,e),f[a+1]=1-e2(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-e2(m,c,`x`,`y`,i,e),f[a+1]=1-e2(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=e2(m,c,`x`,`y`,i,e),f[a+1]=1-e2(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},n2=-.72,r2=`
varying vec3 vLocal;
varying vec3 vNormalL;
varying float vMouth;
attribute float mouth;
uniform vec3 uOrigin;
void main() {
  vLocal = position;
  vNormalL = normal;
  vMouth = mouth;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,i2=`
precision highp float;
precision highp sampler3D;

varying vec3 vLocal;
varying vec3 vNormalL;
varying float vMouth;

uniform vec3 uOrigin;
uniform vec3 uCam;            // camera, vessel space
uniform mat4 uViewProj;
uniform sampler2D uScene;     // everything opaque, already drawn
uniform highp sampler2D uSceneDepth;
uniform samplerCube uEnv;
uniform sampler3D uNoise;
uniform float uTime;
uniform float uBackZ;         // back panel, world z
uniform float uFloorY;        // bench, world y

uniform int uSegCount;
uniform vec4 uSeg[16];     // r0, y0, r1, y1
uniform vec2 uSlope[16];   // smoothed dr/dy at each end
uniform float uWall;

uniform float uTop;           // still level of the top surface
uniform float uSplit;         // still level of the boundary
uniform vec3 uAbsLower;       // absorption per dm
uniform vec3 uAbsUpper;
uniform float uIorLower;
uniform float uIorUpper;

uniform float uMenTop;        // meniscus rise, dm
uniform float uMenSplit;

uniform vec4 uPour;           // stream falling in: x, z, radius at the top and where it lands
uniform vec3 uPourAbs;
uniform float uPourCloud;

#ifdef VESSEL_DETAIL
uniform vec2 uBand;           // bottom and top of the dispersed band
uniform float uTurbidity;     // scattering per dm at full density
uniform float uMixed;         // 0 streaks .. 1 even cloud
uniform float uCream;         // 1 when the droplets are as fine as in an emulsion
uniform float uDropR;         // visible droplet radius
uniform float uDropFill;      // chance that a cell holds a droplet
uniform vec2 uDropZone;       // heights where loose droplets travel
uniform vec3 uAbsDrop;
uniform float uRise;          // accumulated droplet travel, dm
uniform float uSwirl;         // accumulated liquid rotation, rad
uniform float uBlade;         // impeller angle, rad
uniform float uBlur;          // impeller motion blur
uniform vec2 uVortex;         // depth scale, core radius
uniform float uBubbles;
uniform float uBubbleRise;
uniform float uFoam;          // foam thickness, dm
uniform vec4 uInlet;          // x, z, radius, on
uniform vec3 uInletAbs;
uniform float uCut;
uniform float uLift;          // internals raised for the exploded view
uniform float uImpellerY;
uniform sampler2D uMarks;
uniform vec4 uMarksRect;      // center angle, half angle, y0, y1
uniform int uSteps;
uniform float uHighlight;
#endif

const float N_GLASS = 1.473;
const float INF = 1e5;

vec3 envAt(vec3 d, float lod) { return textureLod(uEnv, vec3(-d.x, d.yz), lod).rgb; }

float fresnel(float c, float n1, float n2) {
  float f0 = (n1 - n2) / (n1 + n2);
  f0 *= f0;
  return f0 + (1.0 - f0) * pow(clamp(1.0 - c, 0.0, 1.0), 5.0);
}

/** Depth of the nearest thing drawn around this spot. A little wide, so edges softened by smoothing count too. */
float nearest(vec2 uv) {
  vec2 e = 1.5 / vec2(textureSize(uSceneDepth, 0));
  return min(min(textureLod(uSceneDepth, uv + e, 0.0).r, textureLod(uSceneDepth, uv - e, 0.0).r),
    min(textureLod(uSceneDepth, uv + vec2(e.x, -e.y), 0.0).r, textureLod(uSceneDepth, uv + vec2(-e.x, e.y), 0.0).r));
}

/** What a ray leaving the vessel sees: the room behind it, or the studio when off screen. floorY is what it stands on. */
vec3 seenOver(float floorY, vec3 p, vec3 d, float blur) {
  vec3 w = p + uOrigin;
  float t = 40.0;
  if (d.z < -1e-3) t = min(t, (uBackZ - w.z) / d.z);
  if (d.y < -1e-3) t = min(t, max((floorY - w.y) / d.y, 0.0));
  vec4 c = uViewProj * vec4(w + d * t, 1.0);
  vec3 studio = envAt(d, 2.0 + blur);
  if (c.w <= 1e-3) return studio;
  vec2 uv = c.xy / c.w * 0.5 + 0.5;
  // Zoomed in, bent light reaches past the edge of the picture. The room goes on there in the tone it has at the edge.
  float aside = max(abs(uv.x - 0.5) - 0.49, 0.0);
  float beyond = max(aside, abs(uv.y - 0.5) - 0.49);
  uv = clamp(uv, 0.01, 0.99);
  blur += 5.0 * smoothstep(0.0, 0.3, beyond);
  float lost = smoothstep(1.5, 5.0, beyond);
  // Whatever stands nearer than the glass, such as the valve handle, is in front of it and can't be seen through it
  // What it stands on touches it, so there the test is made a little higher
  vec4 here = uViewProj * vec4(w + vec3(0.0, floorY > uFloorY + 1e-3 ? 0.25 : 0.0, 0.0), 1.0);
  float depth = here.z / here.w * 0.5 + 0.5 - 1e-5;
  if (nearest(uv) < depth) {
    // Look past its side instead. The backdrop is even, so what is there has the same tone.
    vec2 past = uv + vec2(0.07, 0.0);
    if (nearest(past) < depth) past = uv - vec2(0.07, 0.0);
    if (nearest(past) < depth) return studio;
    uv = past;
    blur = max(blur, 3.0);
  }
  if (aside <= 0.0) return mix(textureLod(uScene, uv, blur).rgb, studio, lost);
  // The posts stand upright, so above and below they just go on. At the sides one stretched column would show as steps.
  float spread = 0.09 * smoothstep(0.0, 0.12, aside);
  vec3 sum = vec3(0.0);
  for (int i = -3; i <= 3; i++) sum += textureLod(uScene, clamp(uv + vec2(0.0, spread * float(i)), 0.01, 0.99), blur).rgb;
  return mix(sum / 7.0, studio, lost);
}
vec3 background(vec3 p, vec3 d, float blur) { return seenOver(uFloorY, p, d, blur); }

float hash1(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
vec3 hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

/** First hit on the vessel's inner wall. n points outward. */
float hitWall(vec3 o, vec3 d, out vec3 n) {
  float best = INF;
  n = vec3(0.0, -1.0, 0.0);
  for (int i = 0; i < uSegCount; i++) {
    vec4 s = uSeg[i];
    float k = (s.z - s.x) / (s.w - s.y);
    float a0 = s.x + k * (o.y - s.y);
    float a = d.x * d.x + d.z * d.z - k * k * d.y * d.y;
    float b = o.x * d.x + o.z * d.z - k * a0 * d.y;
    float c = o.x * o.x + o.z * o.z - a0 * a0;
    float h = b * b - a * c;
    if (h < 0.0) continue;
    h = sqrt(h);
    for (int j = 0; j < 2; j++) {
      float t = abs(a) < 1e-7 ? -0.5 * c / b : (j == 0 ? -b - h : -b + h) / a;
      if (t < 1e-4 || t >= best) continue;
      float y = o.y + t * d.y;
      if (y < s.y || y > s.w) continue;
      best = t;
      vec3 p = o + t * d;
      float ks = mix(uSlope[i].x, uSlope[i].y, (y - s.y) / (s.w - s.y));
      vec2 e = normalize(p.xz);
      n = normalize(vec3(e.x, -ks, e.y));
    }
  }
  return best;
}

float radiusAt(float y) {
  for (int i = 0; i < uSegCount; i++) {
    vec4 s = uSeg[i];
    if (y <= s.w) return s.x + (s.z - s.x) * clamp((y - s.y) / (s.w - s.y), 0.0, 1.0);
  }
  return uSeg[uSegCount - 1].z;
}

float surfaceShape(float r) {
#ifdef VESSEL_DETAIL
  float rc = uVortex.y;
  float q = r / rc;
  float f = q < 1.0 ? -(1.0 - 0.5 * q * q) : -0.5 / (q * q);
  // offset keeps the mean level at the still level
  float R = 1.005;
  float mean = -(0.75 * rc * rc + rc * rc * log(R / rc)) / (R * R);
  float ripple = 0.0;
  return uVortex.x * (f - mean) + ripple;
#else
  return 0.0;
#endif
}

float surfaceY(int k, vec3 p) {
  float r = length(p.xz);
  float still = k == 0 ? uTop : uSplit;
  float men = k == 0 ? uMenTop : uMenSplit;
  float wall = radiusAt(still);
  float y = still + men * exp(-max(wall - r, 0.0) / 0.022);
#ifdef VESSEL_DETAIL
  float s = surfaceShape(r) * smoothstep(0.0, 0.5, still);
  // the dip never reaches below half the depth, and in the sight glass there is none
  if (k == 1) s = clamp(s, -0.5 * max(uSplit, 0.0), max(uTop - uSplit, 0.0) * 0.8 + 0.02);
  y += s;
  float agitation = min(uVortex.x * 2.0, 1.0);
  if (agitation > 0.01) {
    // Computed waves: slopes taken from the noise texture come in steps, and steps tear the reflections apart
    vec2 q = rot(uSwirl * 0.25) * p.xz;
    float t = uTime * 2.2 + float(k) * 1.7;
    float w = sin(dot(q, vec2(5.3, 2.1)) + t) + 0.8 * sin(dot(q, vec2(-3.2, 6.4)) - 1.3 * t + 0.9 * sin(q.x * 2.7 + 0.6 * t))
            + 0.45 * sin(dot(q, vec2(9.1, -6.7)) + 1.9 * t + 0.8 * sin(q.y * 3.9 - 0.7 * t));
    y += agitation * 0.0045 * w;
  }
#else
  // rings running out from where the stream lands
  if (uPour.z > 0.0) {
    float q = length(p.xz - uPour.xy);
    // A film thinner than the rings rides on them, or the liquid under it would show through in circles
    float rides = k == 0 ? 1.0 : 1.0 - smoothstep(0.0, 0.1, uTop - uSplit);
    y += rides * min(uPour.z * 0.35, 0.02) * (cos(q * 30.0 - uTime * 22.0) * exp(-q * 3.2) + 1.6 * exp(-q * q / (3.0 * uPour.z * uPour.z)));
  }
#endif
  return y;
}

/** Nearest crossing of liquid surface k along the ray. */
float hitSurface(int k, vec3 o, vec3 d, float tmax, out vec3 n) {
  n = vec3(0.0, 1.0, 0.0);
  const int N = 14;
  float tp = 1e-4;
  float fp = o.y + d.y * tp - surfaceY(k, o + d * tp);
  for (int i = 1; i <= N; i++) {
    float u = float(i) / float(N);
    u = u < 0.5 ? 2.0 * u * u : 1.0 - 2.0 * (1.0 - u) * (1.0 - u);
    float t = max(tmax * u, 2e-4);
    vec3 p = o + d * t;
    float f = p.y - surfaceY(k, p);
    if (f * fp < 0.0) {
      float a = tp, b = t, fa = fp;
      for (int j = 0; j < 7; j++) {
        float m = 0.5 * (a + b);
        vec3 pm = o + d * m;
        float fm = pm.y - surfaceY(k, pm);
        if (fm * fa < 0.0) b = m; else { a = m; fa = fm; }
      }
      t = 0.5 * (a + b);
      p = o + d * t;
      const float e = 0.004;
      float y0 = surfaceY(k, p);
      n = normalize(vec3(y0 - surfaceY(k, p + vec3(e, 0, 0)), e, y0 - surfaceY(k, p + vec3(0, 0, e))));
      return t;
    }
    tp = t;
    fp = f;
  }
  return INF;
}

/** Each liquid surface climbs the glass a little and shows as a thin dark ring where it meets the wall */
float contactLine(vec3 q, float px) {
  float reach = max(0.010, 0.9 * px);
  float a = abs(q.y - surfaceY(0, q));
  if (uTop - uSplit > 4e-3) a = min(a, abs(q.y - surfaceY(1, q)));
  return (1.0 - smoothstep(reach * 0.5, reach + 0.5 * px, a)) * clamp(0.02 / px, 0.35, 1.0);
}

#define MARKS_CUT ${n2.toFixed(2)}
/** An upper layer under 0.4 mm is thinner than the steps the rays take, and too thin to see */
bool twoLayers() { return uTop - uSplit > 4e-3; }

int mediumAt(vec3 p) {
  if (p.y > surfaceY(0, p)) return 0;
  if (twoLayers() && p.y > surfaceY(1, p)) return 1;
  return 2;
}
float iorOf(int m) { return m == 0 ? 1.0 : (m == 1 ? uIorUpper : uIorLower); }
vec3 absOf(int m) { return m == 0 ? vec3(0.0) : (m == 1 ? uAbsUpper : uAbsLower); }

// Soft light from the studio plus the fill an operator's side of the room gives
vec3 irradiance(vec3 n) {
  vec3 fill = mix(vec3(0.50, 0.53, 0.54), vec3(0.98, 1.0, 1.0), smoothstep(-0.8, 0.9, n.y * 0.6 + n.z * 0.45 - n.x * 0.25));
  return envAt(n, 7.0) * 0.45 + fill * 0.62;
}

float hitCylinder(vec3 o, vec3 d, vec2 c, float r, float y0, float y1, out vec3 n) {
  vec2 q = o.xz - c;
  float a = dot(d.xz, d.xz);
  float b = dot(q, d.xz);
  float h = b * b - a * (dot(q, q) - r * r);
  n = vec3(0, 1, 0);
  float best = INF;
  if (h >= 0.0) {
    float t = (-b - sqrt(h)) / a;
    float y = o.y + t * d.y;
    if (t > 1e-4 && y > y0 && y < y1) { best = t; n = vec3(q + d.xz * t, 0.0).xzy / r; }
  }
  for (int i = 0; i < 2; i++) {
    float yc = i == 0 ? y0 : y1;
    float t = (yc - o.y) / d.y;
    if (t > 1e-4 && t < best && length(q + d.xz * t) < r) { best = t; n = vec3(0.0, i == 0 ? -1.0 : 1.0, 0.0); }
  }
  return best;
}

#ifdef VESSEL_DETAIL
float hitBox(vec3 o, vec3 d, vec3 b, out vec3 n) {
  vec3 m = 1.0 / d;
  vec3 k = abs(m) * b;
  vec3 t1 = -m * o - k, t2 = -m * o + k;
  float tn = max(max(t1.x, t1.y), t1.z), tf = min(min(t2.x, t2.y), t2.z);
  if (tn > tf || tn < 1e-4) return INF;
  n = -sign(d) * step(t1.yzx, t1.xyz) * step(t1.zxy, t1.xyz);
  return tn;
}

/** Shaft, hub, blades and probe. m: 1 white PTFE, 2 steel */
float hitInternals(vec3 o, vec3 d, float tmax, out vec3 n, out float m) {
  float best = tmax;
  vec3 nn;
  m = 0.0;
  float iy = uImpellerY + uLift;
  float t = hitCylinder(o, d, vec2(0.0), 0.08, iy, 6.0, nn);
  if (t < best) { best = t; n = nn; m = 1.0; }
  t = hitCylinder(o, d, vec2(0.0), 0.145, iy - 0.12, iy + 0.12, nn);
  if (t < best) { best = t; n = nn; m = 1.0; }
  t = hitCylinder(o, d, vec2(0.6, -0.34), 0.045, ${me.probeTip.toFixed(2)} + uLift, 6.0, nn);
  if (t < best) { best = t; n = nn; m = 2.0; }
  vec3 q = o - vec3(0.0, iy, 0.0);
  float slab = abs(d.y) < 1e-4 ? 0.0 : min((0.1 - q.y) / d.y, (-0.1 - q.y) / d.y);
  if (length((q + d * max(slab, 0.0)).xz) < 1.6) {
    for (int i = 0; i < 4; i++) {
      float a = uBlade + float(i) * 1.5707963;
      mat2 r = rot(a);
      vec3 qo = q, qd = d;
      qo.xz = r * qo.xz;
      qd.xz = r * qd.xz;
      qo.x -= 0.26;
      const float c = 0.70710678;
      mat2 tilt = mat2(c, -c, c, c);
      qo.yz = tilt * qo.yz;
      qd.yz = tilt * qd.yz;
      t = hitBox(qo, qd, vec3(0.14, 0.012, 0.085), nn);
      if (t < best) {
        best = t;
        nn.yz = transpose(tilt) * nn.yz;
        nn.xz = transpose(r) * nn.xz;
        n = nn;
        m = 1.0;
      }
    }
  }
  return m > 0.0 ? best : INF;
}

vec3 shadeInternal(vec3 p, vec3 d, vec3 n, float m) {
  vec3 r = reflect(d, n);
  // Seen edge-on a thin bright line would break into dots, so there the room is mirrored softly
  if (m > 1.5) return envAt(r, mix(6.0, 3.0, smoothstep(0.15, 0.6, max(dot(-d, n), 0.0)))) * vec3(0.72, 0.73, 0.75);
  float f = 0.03 + 0.2 * pow(1.0 - max(dot(-d, n), 0.0), 5.0);
  return irradiance(n) * vec3(0.86, 0.87, 0.86) + envAt(r, 4.5) * f;
}

/** Walks a grid whose cells may each hold one sphere. */
bool hitDrops(vec3 o, vec3 d, float tmax, float cell, float radius, float fill, float rise, vec2 zone, float seed,
              out float tHit, out vec3 n) {
  vec3 q = o;
  vec3 e = d;
  mat2 r = rot(uSwirl * (seed > 1.0 ? 0.7 : 1.0));
  q.xz = r * q.xz;
  e.xz = r * e.xz;
  q.y -= rise;
  // tilt the lattice so its rows never line up with the eye
  const mat3 tilt = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6);
  q = tilt * q;
  e = tilt * e;
  q /= cell;
  float T = tmax / cell;
  vec3 c = floor(q);
  vec3 stp = sign(e);
  vec3 inv = 1.0 / max(abs(e), vec3(1e-5));
  vec3 next = (stp * (c - q) + stp * 0.5 + 0.5) * inv;
  float t = 0.0;
  for (int i = 0; i < 56; i++) {
    vec3 h = hash3(c + seed * 17.0);
    float y = (transpose(tilt) * (c + 0.5)).y * cell + rise;
    // Fewer and fewer toward the ends of the zone, so it has no ruled edge
    float some = fill * smoothstep(zone.x, zone.x + 0.22, y) * (1.0 - smoothstep(zone.y - 0.22, zone.y, y));
    if (h.x * 0.999 < some) {
      float s = radius / cell * mix(0.45, 1.0, h.y * h.y);
      vec3 ctr = c + 0.5 + (h.zxy - 0.5) * (1.0 - 2.0 * s);
      vec3 w = q - ctr;
      float b = dot(w, e);
      float k = b * b - dot(w, w) + s * s;
      if (k > 0.0) {
        float th = -b - sqrt(k);
        if (th > 1e-3 && th < T) {
          tHit = th * cell;
          n = transpose(tilt) * normalize(w + e * th);
          n.xz = transpose(r) * n.xz;
          return true;
        }
      }
    }
    vec3 m = step(next.xyz, next.yzx) * step(next.xyz, next.zxy);
    t = dot(m, next);
    if (t > T) return false;
    c += m * stp;
    next += m * inv;
  }
  return false;
}

/** Local density of the dispersed band, 0..1 */
float bandDensity(vec3 p) {
  float edge = mix(0.05, 0.02, uMixed);
  float s = surfaceShape(length(p.xz)) * 0.6 * step(0.02, uVortex.x);
  float lo = uBand.x + s, hi = uBand.y + s;
  if (hi - lo < 1e-3) return 0.0;
  vec3 q = p;
  q.xz = rot(uSwirl + 1.1 * length(p.xz)) * q.xz;
  q.y -= uSwirl * 0.05;
  vec4 a = textureLod(uNoise, q * vec3(0.55, 0.9, 0.55), 0.0);
  vec4 b = textureLod(uNoise, q * vec3(1.5, 3.4, 1.5) + 0.3, 0.0);
  float w = (a.r - 0.5) * edge * 3.0;
  float inside = smoothstep(lo - edge, lo + edge * 0.4, p.y + w) * (1.0 - smoothstep(hi - edge * 0.4, hi + edge, p.y - w));
  float n = a.r * 0.65 + b.r * 0.35;
  float streak = smoothstep(0.62 - 0.45 * uMixed, 0.72 - 0.2 * uMixed, n);
  return inside * mix(streak, 0.9 + 0.2 * n, uMixed);
}

float foamDensity(vec3 p) {
  if (uFoam < 0.005) return 0.0;
  float s = surfaceY(0, p);
  float w = textureLod(uNoise, vec3(p.xz * 0.8, uTime * 0.05), 0.0).r - 0.5;
  float h = uFoam * (1.0 + 0.6 * w);
  return p.y > s - 0.03 && p.y < s + h ? 1.0 : 0.0;
}

/** Bubbles large and small, wet and tinted at the foot, dry and pale on top */
vec3 foamBody(vec3 q) {
  float h = clamp((q.y - uTop) / max(uFoam, 0.02), 0.0, 1.0);
  float big = textureLod(uNoise, q * vec3(2.1, 2.4, 2.1), 0.0).g;
  float small = textureLod(uNoise, q * vec3(4.6, 5.0, 4.6) + 0.4, 0.0).g;
  float film = mix(smoothstep(0.02, 0.34, small), smoothstep(0.02, 0.30, big), smoothstep(0.15, 0.75, h));
  // Each bubble has a bright heart, so it reads as round and not as a flat cell
  float heart = smoothstep(0.45, 0.85, mix(small, big, smoothstep(0.15, 0.75, h)));
  return (mix(0.90, 1.10, film) + 0.14 * heart) * exp(-uAbsUpper * 0.45 * (1.0 - h));
}
#endif

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

vec3 trace(vec3 p, vec3 d, vec3 light, vec3 through, int medium) {
  vec3 L = light;
  vec3 T = through;
  float jitter = dither(gl_FragCoord.xy);
  for (int bounce = 0; bounce < 7; bounce++) {
    vec3 nw, n0, n1, n;
    float tWall = hitWall(p, d, nw);
    float yb = uSeg[0].y, yt = uSeg[uSegCount - 1].w;
    float t = tWall;
    int kind = 0;               // 0 wall, 1 surface, 2 floor, 3 ceiling, 4 internals
    n = nw;
    float tf = d.y < 0.0 ? (yb - p.y) / d.y : INF;
    if (tf < t) { t = tf; kind = 2; n = vec3(0, -1, 0); }
    float tc = d.y > 0.0 ? (yt - p.y) / d.y : INF;
    if (tc < t) { t = tc; kind = 3; n = vec3(0, 1, 0); }
    if (t > 50.0) { L += T * background(p, d, 0.0); return L; }

    bool two = twoLayers();
    if (uTop > yb + 1e-3) {
      float t0 = medium == 2 && two ? INF : hitSurface(0, p, d, t, n0);
      if (t0 < t) { t = t0; n = n0; kind = 1; }
      if (two && medium != 0) {
        float t1 = hitSurface(1, p, d, t, n1);
        if (t1 < t) { t = t1; n = n1; kind = 5; }
      }
    }
    vec3 absorb = absOf(medium);

#ifndef VESSEL_DETAIL
    // Stream from the valve, seen inside the bottle down to the liquid it falls into
    if (uPour.z > 0.0 && medium == 0) {
      float near = max(0.0, dot(uPour.xy - p.xz, d.xz) / max(dot(d.xz, d.xz), 1e-5));
      float y = clamp(p.y + d.y * near, uTop, yt);
      float r = mix(uPour.w, uPour.z, (y - uTop) / max(yt - uTop, 1e-3)) * (1.0 + 0.1 * sin(-y * 7.0 - uTime * 26.0));
      vec3 ns;
      float ts = hitCylinder(p, d, uPour.xy, r, uTop - 0.03, 9.0, ns);
      if (ts < t) {
        float c = clamp(dot(-d, ns), 0.0, 1.0);
        // Bent as little as the thread above the bottle: a true lens this thin squeezes the room into stripes
        vec3 seen = background(p + d * ts, normalize(d - 0.1 * ns), 2.0) * exp(-uPourAbs * 0.5 * (0.35 + 0.65 * c));
        seen = mix(seen, vec3(0.86, 0.88, 0.87) * exp(-uPourAbs * 0.12), uPourCloud * 0.85) * mix(0.42, 1.0, smoothstep(0.0, 0.55, c));
        float f = 0.03 + 0.6 * pow(1.0 - c, 4.0);
        return L + T * (seen * (1.0 - f) + f * envAt(reflect(d, ns), 3.0));
      }
    }
#endif

#ifdef VESSEL_DETAIL
    float mat;
    float ti = hitInternals(p, d, t, nw, mat);
    if (ti < t) { t = ti; n = nw; kind = 4; }

    // Incoming stream, falling through the headspace
    if (uInlet.w > 0.5 && medium == 0) {
      vec3 ns;
      float ts = hitCylinder(p, d, uInlet.xy, uInlet.z, -1.0, 6.0, ns);
      if (ts < t) {
        float f = fresnel(max(dot(-d, ns), 0.0), 1.0, 1.36);
        vec3 r = refract(d, ns, 1.0 / 1.36);
        // A stream this thin is a pixel or two wide, so what it bends is seen softly or it would sparkle in dashes
        L += T * (f * envAt(reflect(d, ns), 3.5) + (1.0 - f) * background(p + d * ts, r, 3.0) * exp(-uInletAbs * uInlet.z * 3.0));
        return L;
      }
    }

    if (medium != 0) {
      float td;
      vec3 nd;
      if (uDropFill > 0.002) {
        float cell = max(uDropR * 3.0, 0.05);
        if (hitDrops(p, d, t, cell, uDropR, uDropFill, uRise, uDropZone, 1.0, td, nd)) {
          vec3 q = p + d * td;
          float band = bandDensity(q) * uTurbidity;
          if (band < 14.0) {
            t = td; kind = 6; n = nd;
          }
        }
      }
      if (uBubbles > 0.002) {
        if (hitDrops(p, d, t, 0.085, 0.017, uBubbles, uBubbleRise, vec2(-1.0, 6.0), 2.0, td, nd)) { t = td; kind = 7; n = nd; }
      }
    }

    // Cloudy band and foam: march with scattering
    float y0 = p.y, y1 = p.y + d.y * t;
    float lo = min(y0, y1), hi = max(y0, y1);
    bool nearBand = medium != 0 && uTurbidity > 0.01 && hi > uBand.x - 0.6 && lo < uBand.y + 0.4 && uBand.y - uBand.x > 1e-3;
    bool nearFoam = medium == 0 && uFoam > 0.005 && lo < uTop + uFoam * 1.4 + uVortex.x;
    if (nearBand || nearFoam) {
      float a = 0.0, b = t;
      // March only through the heights where there is cloud or foam, so its surface is met smoothly
      float dip = uVortex.x * 1.2;
      float y2 = nearFoam ? uTop - 0.05 - dip : uBand.x - 0.13 - dip;
      float y3 = nearFoam ? uTop + uFoam * 1.4 + 0.02 + dip : uBand.y + 0.13 + dip;
      if (abs(d.y) > 1e-4) {
        float ta = (y2 - p.y) / d.y, tb = (y3 - p.y) / d.y;
        a = clamp(min(ta, tb), 0.0, t);
        b = clamp(max(ta, tb), a, t);
      }
      vec3 tint = medium == 0 ? vec3(0.0) : 0.5 * (uAbsLower + uAbsUpper);
      float Ts = 1.0;
      vec3 S = vec3(0.0);
      for (int i = 0; i < uSteps; i++) {
        // finer steps near the wall, where a dense cloud is actually seen
        float u = (float(i) + jitter) / float(uSteps);
        float tt = a + (b - a) * u * u;
        // The exact width of this step: a jittered width would print a dot pattern on an even cloud
        float w = (b - a) * float(2 * i + 1) / float(uSteps * uSteps);
        vec3 q = p + d * tt;
        float den = nearFoam ? foamDensity(q) * 60.0 * smoothstep(0.02, 0.07, uFoam) : bandDensity(q) * uTurbidity;
        if (den < 0.01) continue;
        float r = length(q.xz);
        vec3 nq = normalize(vec3(q.x, 0.12, q.z) + 1e-4);
        vec3 E = 0.7 * irradiance(nq) + 0.3 * irradiance(-d);
        vec3 grain = vec3(1.0);
        if (nearFoam) {
          grain = foamBody(q);
        } else {
          // Creamy and even: the droplets are far too small to see one by one. Soft streaks lie along the
          // turning flow and climb the wall, and the cloud is a little brighter where it thins at the sides.
          float turn = (atan(q.z, q.x) + uSwirl + 0.5 * r) / 6.2831853;
          float streaks = textureLod(uNoise, vec3(turn, q.y * 0.62 + turn - uSwirl * 0.012, r * 0.35), 0.0).r;
          float wisps = textureLod(uNoise, vec3(turn * 2.0, q.y * 1.7 + turn - uSwirl * 0.02, r * 0.6 + 0.3), 0.0).b;
          float thin = 1.0 - abs(dot(d, nq));
          grain = vec3(0.95 + 0.20 * (streaks - 0.5) + 0.09 * (wisps - 0.5) + 0.12 * thin * thin);
          // Fine grain close to the glass, where single droplets can almost be made out
          grain += 0.16 * (textureLod(uNoise, vec3(rot(uSwirl) * q.xz, q.y - uSwirl * 0.03).xzy * 7.0, 0.0).b - 0.5) * smoothstep(0.80, 1.0, r);
        }
        // Light wanders before it leaves a cloud, so it picks up the color of both liquids
        // Finer droplets scatter more often, so less color is picked up on the way: an emulsion looks like cream
        vec3 body = E * mix(1.18, 1.26, uCream) * mix(grain, vec3(1.0), 0.7 * uCream) * exp(-tint * mix(0.55, 0.16, uCream));
        float att = exp(-den * w);
        S += Ts * (1.0 - att) * body * exp(-tint * tt * 0.25);
        Ts *= att;
        if (Ts < 0.01) break;
      }
      L += T * S;
      T *= Ts;
      if (Ts < 0.015) return L;
    }
#endif

#ifdef VESSEL_DETAIL
    // Sight glass: 20 mm of liquid is nearly colorless, so its color is deepened to keep the boundary readable
    // The color eases in through the neck, so it does not jump where the cone begins.
    if (uCut < 0.5 && p.y < 0.45) absorb *= mix(max(1.0, min(3.0, 0.6 / max(t, 1e-3))), 1.0, smoothstep(0.12, 0.45, p.y));
    // Section drawing: an even depth of color instead of the depth behind the cut
    if (uCut > 0.5) absorb *= bounce == 0 ? (0.75 + 0.35 * t) / max(t, 1e-3) : 0.35;
#endif
    T *= exp(-absorb * t);
    vec3 q = p + d * t;

#ifdef VESSEL_DETAIL
    if (kind == 4) { L += T * shadeInternal(q, d, n, mat); return L; }
    if (kind == 6) {
      float c = max(dot(-d, n), 0.0);
      float nm = iorOf(medium), no = medium == 1 ? uIorLower : uIorUpper;
      vec3 r = refract(d, n, nm / no);
      if (dot(r, r) < 0.1) r = reflect(d, n);
      // a droplet flips what is behind it, which gives the dark rim and bright heart
      vec3 r2 = normalize(r - n * (0.55 * (1.0 - c)));
      vec3 seen = background(q, r2, 2.5) * mix(0.55, 1.0, smoothstep(0.0, 0.55, c));
      L += T * (seen * exp(-uAbsDrop * 0.3) + 0.35 * envAt(reflect(d, n), 2.0) * pow(1.0 - c, 3.0));
      return L;
    }
    if (kind == 7) {
      float c = max(dot(-d, n), 0.0);
      vec3 seen = background(q, d, 1.0) * smoothstep(0.25, 0.75, c);
      float glint = pow(max(dot(reflect(d, n), normalize(vec3(-0.5, 0.8, 0.5))), 0.0), 24.0);
      L += T * (seen * 0.95 + envAt(reflect(d, n), 2.0) * (0.10 + 0.8 * pow(1.0 - c, 4.0)) + glint * 1.5);
      return L;
    }
    if (kind == 2) { L += T * irradiance(vec3(0, 1, 0)) * 0.8; return L; }
    if (kind == 3) { L += T * irradiance(vec3(0, -1, 0)) * 0.75; return L; }
#endif

    if (kind == 1 || kind == 5) {
      int to = kind == 1 ? (medium == 0 ? (two ? 1 : 2) : 0) : (medium == 1 ? 2 : 1);
      if (dot(d, n) > 0.0) n = -n;
      float a = iorOf(medium), b = iorOf(to);
#ifdef VESSEL_DETAIL
      if (uCut > 0.5) a = b;
#endif
      float c = -dot(d, n);
#ifdef VESSEL_DETAIL
      // Foam too thin to march through is a film on the surface. Marching it would print a dot pattern.
      if (kind == 1 && uFoam > 0.0005 && uFoam < 0.07) {
        vec2 fq = rot(uSwirl * 0.25) * q.xz;
        float patchy = textureLod(uNoise, vec3(fq * 0.9, uTime * 0.03), 0.0).r;
        float film = (1.0 - smoothstep(0.02, 0.07, uFoam)) * smoothstep(0.75 - uFoam * 40.0, 1.05 - uFoam * 40.0, patchy) * (1.0 - exp(-uFoam * 90.0 / max(c, 0.25)));
        vec3 white = (0.7 * irradiance(vec3(0.0, 1.0, 0.0)) + 0.3 * irradiance(-d)) * foamBody(vec3(fq.x, uTop + 0.3 * uFoam, fq.y));
        L += T * film * white * (medium == 0 ? vec3(1.0) : exp(-0.4 * uAbsUpper));
        T *= 1.0 - film;
      }
#endif
      vec3 r = refract(d, n, a / b);
      float f = fresnel(c, a, b);
      if (dot(r, r) < 0.1) {
        d = reflect(d, n);
        p = q + n * 1e-3;
        continue;
      }
#ifdef VESSEL_DETAIL
      L += T * f * envAt(reflect(d, n), 1.5);
#else
      // Softened: a sharp lamp would look like a white card lying on the liquid
      // And tinted: the pale room mirrored in it made the liquid look like a grey plate from the side
      L += T * f * envAt(reflect(d, n), 4.5) * mix(vec3(1.0), exp(-0.6 * absOf(medium == 0 ? to : medium)), 0.7);
#endif
      T *= 1.0 - f;
      medium = to;
      p = q - n * 1e-3;
      // That step can jump right over a film a tenth of a millimeter thick, so see where it landed
      if (two && uTop - uSplit < 0.02) medium = mediumAt(p);
      d = r;
      continue;
    }

    // Leaving through the wall
    if (uTop > uSeg[0].y + 0.02) T *= 1.0 - 0.3 * contactLine(q, 0.012);
    float rr = max(length(q.xz), 1e-3);
    // The floor is a flat plate, so only the round wall squeezes the light
    float squeeze = kind == 2 ? 1.0 : rr / (rr + uWall);
    float a = iorOf(medium);
#ifdef VESSEL_DETAIL
    if (uCut > 0.5) { a = 1.0; squeeze = 1.0; }
#endif
#ifdef VESSEL_DETAIL
    // The curved base would bend the dark floor into a zone with an edge as crisp as a real boundary.
    // Light leaves it much as it leaves the straight wall above, so one liquid keeps one tone.
    if (medium != 0 && uCut < 0.5) {
      float curved = smoothstep(0.0, 0.25, -n.y);
      n = normalize(mix(n, vec3(n.x, 0.0, n.z) / max(length(n.xz), 1e-3) + (0.6 + 6.0 * max(-d.y, 0.0)) * curved * d, curved));
    }
#endif
    float c = dot(d, n);
    vec3 tan = d - n * c;
    float st = length(tan) * a * squeeze;
    if (st > 0.999) {
#ifdef VESSEL_DETAIL
      // Perfect mirrors in the curved base would show dark, hard-edged ghosts of the layers. Most of that light is let out instead.
      if (medium != 0) {
        float out_ = 0.85 * (1.0 - smoothstep(0.9, 1.6, q.y)) * smoothstep(0.02, 0.2, q.y);
        L += T * out_ * vec3(0.80, 0.86, 0.84) * exp(-absOf(medium) * 0.4) * background(q, normalize(d + n * 0.4), 3.0);
        T *= 1.0 - out_;
      }
#endif
      d = reflect(d, -n);
      T *= vec3(0.80, 0.86, 0.84);
      p = q - n * 1e-3;
      continue;
    }
    vec3 e = normalize(tan + 1e-6) * st + n * sqrt(1.0 - st * st);
    float f = min(fresnel(sqrt(1.0 - st * st), 1.0, N_GLASS) * 1.6, medium == 0 ? 1.0 : 0.4);
    T *= (1.0 - f) * exp(-vec3(0.30, 0.12, 0.17) * uWall / max(c, 0.12));
#ifdef VESSEL_DETAIL
    // The bends of the empty base squeeze the whole room into slivers a pixel wide, so there it is seen softly
    float soft = medium == 0 ? 4.0 * smoothstep(0.35, 0.8, st) * (1.0 - smoothstep(0.55, 0.9, q.y)) : 0.0;
#else
    // A bottle stands on the tray, a glass thickness below its floor
    if (kind == 2) { L += T * seenOver(uOrigin.y + yb - 0.05, q, e, 1.0); return L; }
    const float soft = 0.0;
#endif
    L += T * background(q, e, soft);
    return L;
  }
  L += T * envAt(d, 4.0);
  return L;
}

void main() {
  vec3 P = vLocal;
  vec3 rd = normalize(P - uCam);
  vec3 N = normalize(vNormalL);

#ifdef VESSEL_DETAIL
  if (uCut > 0.5 && P.z > 0.0) {
    if (rd.z > -1e-3) discard;
    float tp = -P.z / rd.z;
    vec3 ni;
    float mi;
    float to = hitInternals(P, rd, tp, ni, mi);
    if (to < tp) { gl_FragColor = vec4(shadeInternal(P + rd * to, rd, ni, mi), 1.0); return; }
    vec3 Q = P + rd * tp;
    float yb = uSeg[0].y, yt = uSeg[uSegCount - 1].w;
    if (Q.y < yb || Q.y > yt) discard;
    float ri = radiusAt(Q.y), x = abs(Q.x);
    float wallHere = mix(0.035, uWall, smoothstep(0.1, 0.6, ri)) ;
    if (x > ri + wallHere) discard;
    if (x > ri) {
      vec3 face = irradiance(vec3(0, 0, 1)) * vec3(0.55, 0.80, 0.76);
      gl_FragColor = vec4(face, 1.0);
      return;
    }
    int m = mediumAt(Q);
    vec3 L0 = m == 0 ? vec3(0.0) : 0.03 * envAt(reflect(rd, vec3(0, 0, 1)), 2.0);
    vec3 seen = trace(Q, rd, L0, vec3(1.0), m);
    // The front half, with the scale on it, is gone. The same scale is drawn on the far half, beside the shaft,
    // and over the liquid: this is a section drawing, and a mixed layer would hide the very number that matters.
    vec3 nf;
    float tw = hitWall(Q, rd, nf);
    if (tw < 50.0 && hitInternals(Q, rd, tw, ni, mi) >= tw) {
      vec3 q = Q + rd * tw;
      vec2 uv = vec2((atan(q.x, -q.z) - MARKS_CUT) / uMarksRect.y * 0.5 + 0.5, (q.y - uMarksRect.z) / (uMarksRect.w - uMarksRect.z));
      if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
        vec4 mk = textureLod(uMarks, uv, 0.0);
        seen = seen * (1.0 - mk.a) + mk.rgb * 0.8;
      }
    }
    gl_FragColor = vec4(seen, 1.0);
    return;
  }
#endif

  if (vMouth > 0.5) {
    gl_FragColor = vec4(trace(P + rd * 1e-3, rd, vec3(0.0), vec3(1.0), 0), 1.0);
    return;
  }

  float c = clamp(-dot(rd, N), 0.0, 1.0);
  float f = fresnel(c, 1.0, N_GLASS);
  vec3 L = f * envAt(reflect(rd, N), 0.0);
  vec3 T = vec3(1.0 - f);

#ifdef VESSEL_DETAIL
  // Fired-on graduations sit on the outer surface
  float ang = atan(P.x, P.z);
  vec2 uv = vec2((ang - uMarksRect.x) / uMarksRect.y * 0.5 + 0.5, (P.y - uMarksRect.z) / (uMarksRect.w - uMarksRect.z));
  if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
    vec4 mk = texture2D(uMarks, uv);
    if (mk.a > 0.002) {
      vec3 ink = mk.rgb / max(mk.a, 1e-3);
      L += T * mk.a * ink * irradiance(N);
      T *= 1.0 - mk.a;
    }
  }
#endif

  vec3 g = refract(rd, N, 1.0 / N_GLASS);
  vec3 nw;
  float tg = hitWall(P - N * 1e-4, g, nw);
  if (tg > 6.0) {
    // The ray stays in the glass: the bright and dark lines at the rim
    vec3 o = refract(g, N, N_GLASS);
    gl_FragColor = vec4(L + T * vec3(0.62, 0.74, 0.71) * envAt(normalize(mix(rd, g, 1.5)), 2.0), 1.0);
    return;
  }
  T *= exp(-vec3(0.30, 0.12, 0.17) * tg);
  vec3 q = P + g * tg;
  int m = mediumAt(q);
  float n2 = iorOf(m);
#ifdef VESSEL_DETAIL
  // Foam wets the wall, so light passes into it as it does into the liquid
  if (m == 0 && foamDensity(q) > 0.0) n2 = 1.333;
#endif
  // Contact line: each liquid surface climbs the glass and shows as a thin dark ring
  if (uTop > uSeg[0].y + 0.02) {
    float px = max(fwidth(q.y), 1e-4);
    // From above the two liquids blend into each other behind the glass, so the line at the wall gets heavier
    float above = smoothstep(0.12, 0.5, -rd.y);
    T *= 1.0 - mix(0.5, 0.8, above) * contactLine(q, px * (1.0 + 0.8 * above));
  }
  float ci = max(-dot(g, nw), 0.0);
  float f2 = fresnel(ci, N_GLASS, n2);
  L += T * f2 * envAt(reflect(rd, nw), 0.5);
  vec3 d = refract(g, nw, N_GLASS / n2);
  if (dot(d, d) < 0.1) {
    // Total reflection at the inner wall: light arrives from the side, so edges read dark
    vec3 r = reflect(g, nw);
    gl_FragColor = vec4(L + T * vec3(0.70, 0.82, 0.79) * background(q, normalize(r + rd * 0.6), 2.0) * 0.72, 1.0);
    return;
  }
  T *= 1.0 - f2;
#ifdef VESSEL_DETAIL
  // Bent light would show the underside of the cloud through the sloping cone and hide the clear layer in it.
  // Bending is eased there, so every boundary is seen at its own height.
  if (m != 0) d = normalize(mix(d, rd, 0.85 * (1.0 - smoothstep(0.55, 1.15, q.y)) * smoothstep(-0.05, 0.05, q.y)));
#endif
  vec3 col = trace(q - nw * 1e-3, d, L, T, m);
#ifdef VESSEL_DETAIL
  col += uHighlight * vec3(0.10, 0.22, 0.24) * pow(1.0 - c, 2.0);
#endif
  gl_FragColor = vec4(col, 1.0);
}
`,a2=new Eu(new Uint8Array(4),1,1);a2.needsUpdate=!0;var o2=class{mesh;uniforms;profile;constructor(e,t,n){this.profile=e,this.uniforms=function(e,t,n){return{uOrigin:{value:new U},uCam:{value:new U},...function(e){let t=e.points;if(t.length-1>16)throw Error(`Profile has too many segments for the shader`);let n=t.slice(1).map((e,n)=>({a:t[n],b:e})),r=n.map(({a:e,b:t})=>(t.r-e.r)/(t.y-e.y)),i=n.map(({a:e,b:t})=>Math.hypot(t.r-e.r,t.y-e.y)>.3),a=e=>e===0?r[0]:e===n.length||i[e-1]?r[e-1]:i[e]?r[e]:(r[e-1]+r[e])/2,o=[],s=[];for(let e=0;e<16;e++){let t=n[e];o.push(t?new co(t.a.r,t.a.y,t.b.r,t.b.y):new co(1,100,1,101)),s.push(t?new H(a(e),a(e+1)):new H)}return{uSegCount:{value:n.length},uSeg:{value:o},uSlope:{value:s}}}(e),uWall:{value:t.wall},uTop:{value:e.bottom},uSplit:{value:e.bottom},uAbsLower:{value:new U},uAbsUpper:{value:new U},uIorLower:{value:1.333},uIorUpper:{value:1.372},uMenTop:{value:0},uMenSplit:{value:0},uPour:{value:new co},uPourAbs:{value:new U},uPourCloud:{value:0},uBand:{value:new H(0,0)},uTurbidity:{value:0},uMixed:{value:0},uCream:{value:0},uDropR:{value:.012},uDropFill:{value:0},uDropZone:{value:new H(0,0)},uAbsDrop:{value:new U},uRise:{value:0},uSwirl:{value:0},uBlade:{value:0},uBlur:{value:0},uVortex:{value:new H(0,.24)},uBubbles:{value:0},uBubbleRise:{value:0},uFoam:{value:0},uInlet:{value:new co(-.5,.35,.03,0)},uInletAbs:{value:new U},uCut:{value:0},uLift:{value:0},uImpellerY:{value:.95},uMarks:{value:n},uMarksRect:{value:new co(0,.5,0,1)},uSteps:{value:14},uHighlight:{value:0}}}(e,n,a2);let r=new hp({vertexShader:r2,fragmentShader:i2,uniforms:{...this.uniforms,...t},defines:n.detail?{VESSEL_DETAIL:1}:{},side:0,toneMapped:!1});this.mesh=new wu(function(e,t){let n=e.points,r=[],i=n.map((e,t)=>{let r=n[Math.max(0,t-1)],i=n[Math.min(n.length-1,t+1)],a=Math.hypot(i.y-r.y,i.r-r.r);return{r:(i.y-r.y)/a,y:-(i.r-r.r)/a,x:e.r}});if(n.forEach((e,a)=>{let o=i[a],s=a===0||a===n.length-1,c=t.neckWall!==void 0&&e.r<.4?t.neckWall+(t.wall-t.neckWall)*Math.max(0,(e.r-.12)/.4):t.wall;r.push(new H(e.r+(s?c:o.r*c),e.y+(s?0:o.y*c)))}),t.flange){let{x:e,y:t}=r.pop();r.push(new H(e,t-.42),new H(e+.015,t-.3),new H(e+.16,t-.16),new H(e+.18,t-.13),new H(e+.18,t-.01),new H(e+.17,t),new H(n[n.length-1].r,t))}let a=[];r.forEach((e,t)=>{let n=r[t-1];if(n&&n.distanceTo(e)>.3){let t=e.clone().sub(n).setLength(.01);a.push(n.clone().add(t),e.clone().sub(t))}a.push(e)});let o=new np(t.detail?a:[new H(0,-.05),new H(a[0].x,-.05),...a],128),s=o.attributes.position.count,c=new Float32Array(s);if(o.setAttribute(`mouth`,new al(c,1)),!t.mouth)return o;let l=n[n.length-1],u=[...o.attributes.position.array],d=[...o.attributes.normal.array],f=[...c],p=[...o.index.array],m=u.length/3;u.push(0,l.y,0),d.push(0,1,0),f.push(1);for(let e=0;e<=48;e++){let t=e/48*Math.PI*2;u.push(Math.sin(t)*(l.r+.02),l.y,Math.cos(t)*(l.r+.02)),d.push(0,1,0),f.push(1),e>0&&p.push(m,m+e,m+e+1)}let h=new xl;return h.setAttribute(`position`,new K(u,3)),h.setAttribute(`normal`,new K(d,3)),h.setAttribute(`mouth`,new K(f,1)),h.setIndex(p),h}(e,n),r),this.mesh.onBeforeRender=(e,t,n)=>{this.mesh.getWorldPosition(this.uniforms.uOrigin.value),n.getWorldPosition(this.uniforms.uCam.value).sub(this.uniforms.uOrigin.value)}}},s2=(e,t,n)=>Math.min(n,Math.max(t,e)),c2=(e,t,n)=>{let r=s2((n-e)/(t-e),0,1);return r*r*(3-2*r)},l2=class{blade=0;swirl=0;rise=0;bubbles=0;even=1;advance(e,t,n,r){let i=e.s,a=e.layout(),o=i.rpm/60*2*Math.PI;r||(this.blade=(this.blade+o*t)%(2*Math.PI),this.swirl+=o*.22*t),this.rise+=(a.light<=a.heavy?1:-1)*Math.min(i.dropSpeed*10*n,1.2*t),this.bubbles+=1.3*t;let s=a.total>.01?a.band/a.total:0,c=i.rpm>40?c2(.25,.9,s):1;this.even+=(c-this.even)*Math.min(1,t*3)}};function u2(e,t,n,r,i=!1){let a=e.uniforms,o=t.s,s=t.chem,c=t.layout(),l=c.heavyIsAqueous?o.vessel.aq:o.vessel.org,u=c.heavyIsAqueous?o.vessel.org:o.vessel.aq;a.uTop.value=c.yTop,a.uSplit.value=c.light<=c.heavy?c.yBand1:c.yBand0,Ty(a.uAbsLower.value,l,c.heavyIsAqueous,r),Ty(a.uAbsUpper.value,u,!c.heavyIsAqueous,r),a.uIorLower.value=c.heavyIsAqueous?1.336:s.solvent.refractiveIndex,a.uIorUpper.value=c.heavyIsAqueous?s.solvent.refractiveIndex:1.336,a.uBand.value.set(c.yBand0,c.yBand1);let d=Math.min(o.bandHeavy,o.bandLight),f=c.band>1e-4?d/c.band:0,p=c.band>.0605?1:.55;a.uTurbidity.value=s2(1.5*f/(o.droplet*10)*.17*p,c.band>.01?9:0,52),a.uMixed.value=n.even,a.uCream.value=c2(.2,.7,o.emulsion);let m=c.light<=c.heavy;a.uAbsDrop.value.copy(m?a.uAbsUpper.value:a.uAbsLower.value);let h=c2(25e-5,7e-4,o.droplet)*+(c.band>.1);a.uDropR.value=s2(o.droplet*10/2,.005,.016),a.uDropFill.value=h*s2(f*1.6,0,.5);let g=.35*c2(.1,.8,c.band);a.uDropZone.value.set(c.yBand0-(m?g:0),c.yBand1+(m?0:g)),a.uRise.value=n.rise,a.uBlade.value=n.blade,a.uSwirl.value=n.swirl;let _=o.rpm/60*2*Math.PI,v=c2(1,1.35,c.yTop);a.uBlur.value=i?0:c2(60,260,o.rpm),a.uVortex.value.set((_*.24)**2/98.1*v,.24),a.uBubbles.value=s2(o.co2Rate/.05,0,1)*.3,a.uBubbleRise.value=n.bubbles,a.uFoam.value=s2(o.foam/(Math.PI*me.innerRadius**2),0,he.top-c.yTop)}function d2(e,t,n,r){let i=e.uniforms,a=w(t.aq),o=w(t.org),s=T(t.aq,n,.997)>=T(t.org,n,n.solvent.density);i.uSplit.value=e.profile.heightAt(s?a:o),i.uTop.value=e.profile.heightAt(a+o),Ty(i.uAbsLower.value,s?t.aq:t.org,s,r),Ty(i.uAbsUpper.value,s?t.org:t.aq,!s,r)}function f2(e){let t=e.uniforms,n=e.profile.volumeAt(t.uSplit.value);return{lower:n,upper:e.profile.volumeAt(t.uTop.value)-n,absLower:t.uAbsLower.value.toArray(),absUpper:t.uAbsUpper.value.toArray()}}var p2=(e,t,n)=>{let r=w(t.aq),i=w(t.org),a=Ty(new U,t.aq,!0,n),o=Ty(new U,t.org,!1,n);return e.copy(a).lerp(o,i/Math.max(1e-9,r+i))};function m2(e,t){let n=Math.max(2.2,e/(Math.PI*.085**2));return Math.max(.012,Math.sqrt(e/(Math.PI*Math.sqrt(n*n+196.2*Math.max(0,t)))))}function h2(e,t,n,r,i,a){let o=e.uniforms;t<=0?o.uPour.value.z=0:(o.uPour.value.set(n,0,m2(t,r-e.profile.top),m2(t,r-o.uTop.value)),o.uPourAbs.value.copy(i),o.uPourCloud.value=a)}var g2=()=>new _p({color:`#dde1e2`,metalness:1,roughness:.3}),_2=()=>new _p({color:`#d0d5d6`,metalness:1,roughness:.45}),v2=()=>new _p({color:`#eef0ee`,roughness:.42}),y2=()=>new _p({color:`#23302e`,roughness:.5}),b2=()=>new _p({color:`#d5dcda`,roughness:.38,metalness:.05});function x2(e,t=!1){return new hp({uniforms:{uScene:e.uScene,uSceneDepth:e.uSceneDepth,uEnv:e.uEnv,uTime:e.uTime,uAbs:{value:new U},uDepth:{value:1},uFilled:{value:1},uTube:{value:+!!t},uCloud:{value:0}},vertexShader:`varying vec3 vN; varying vec3 vP; varying vec4 vC;
      void main(){ vec4 w = modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vC=projectionMatrix*viewMatrix*w; gl_Position=vC; }`,fragmentShader:`varying vec3 vN; varying vec3 vP; varying vec4 vC;
      uniform sampler2D uScene; uniform highp sampler2D uSceneDepth; uniform samplerCube uEnv; uniform vec3 uAbs; uniform float uDepth, uFilled, uTube, uTime, uCloud;
      void main(){
        vec3 n=normalize(vN), v=normalize(cameraPosition-vP);
        float c=clamp(abs(dot(n,v)),0.,1.);
        vec3 vn=(viewMatrix*vec4(n,0.)).xyz;
        vec2 uv=vC.xy/vC.w*.5+.5;
        vec2 bent=uv - vn.xy*mix(.012,.035,uFilled);
        vec3 seen=textureLod(uScene, bent, 1.0).rgb;
        // What stands in front of the thread can't be seen through it, so look past its side instead
        float front=0.;
        for(int i=0;i<4;i++){ vec2 q=bent+.0025*vec2(i<2?-1.:1.,(i&1)==0?-1.:1.); front+=.25*step(textureLod(uSceneDepth,q,0.).r+1e-5,gl_FragCoord.z); }
        if(front>0.){
          vec2 past=bent+vec2(.07,0.);
          if(textureLod(uSceneDepth,past,0.).r+1e-5<gl_FragCoord.z) past=bent-vec2(.07,0.);
          seen=mix(seen,textureLod(uScene,past,3.).rgb,smoothstep(0.,.5,front));
        }
        seen*=mix(vec3(1.),exp(-uAbs*uDepth*(.35+.65*c)),uFilled);
        seen=mix(seen,vec3(.86,.88,.87)*exp(-uAbs*.12),uCloud*.85*uFilled);
        seen*=mix(.42,1.,smoothstep(0.,.55,c));
        vec3 r=reflect(-v,n);
        float f=.03+.6*pow(1.-c,4.);
        gl_FragColor=vec4(seen*(1.-f)+textureLod(uEnv,vec3(-r.x,r.yz),1.5).rgb*f,1.);
      }`,toneMapped:!1})}function S2(e,t,n){let r=Object.assign(document.createElement(`canvas`),{width:e,height:t});n(r.getContext(`2d`));let i=new Ed(r);return i.colorSpace=yi,i.anisotropy=8,i}function C2(e=64){let t=function(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(7),n=e=>{let n=new Float32Array(e*e*e).map(()=>t());return(t,r,i)=>{let a=t*e,o=r*e,s=i*e,c=Math.floor(a),l=Math.floor(o),u=Math.floor(s),d=e=>e*e*e*(e*(e*6-15)+10),f=d(a-c),p=d(o-l),m=d(s-u),h=(t,r,i)=>n[(t%e*e+r%e)*e+i%e],g=(e,t,n)=>e+(t-e)*n;return g(g(g(h(c,l,u),h(c+1,l,u),f),g(h(c,l+1,u),h(c+1,l+1,u),f),p),g(g(h(c,l,u+1),h(c+1,l,u+1),f),g(h(c,l+1,u+1),h(c+1,l+1,u+1),f),p),m)}},r=[n(4),n(8),n(16)],i=[n(8),n(16),n(32)],a=Array.from({length:729},()=>[t(),t(),t()]),o=new Uint8Array(e**3*4);for(let t=0,n=0;t<e;t++)for(let s=0;s<e;s++)for(let c=0;c<e;c++,n+=4){let l=c/e,u=s/e,d=t/e,f=e=>e[0](l,u,d)*.55+e[1](l,u,d)*.3+e[2](l,u,d)*.15,p=9,m=9,h=Math.floor(l*9),g=Math.floor(u*9),_=Math.floor(d*9);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=e=>(e+9)%9,i=a[(r(h+e)*9+r(g+t))*9+r(_+n)],o=Math.hypot(h+e+i[0]-l*9,g+t+i[1]-u*9,_+n+i[2]-d*9);o<p?(m=p,p=o):o<m&&(m=o)}o[n]=Math.min(255,Math.max(0,(f(r)-.5)*1.7+.5)*255),o[n+1]=Math.min(255,(m-p)*255),o[n+2]=Math.min(255,Math.max(0,(f(i)-.5)*1.8+.5)*255),o[n+3]=255}let s=new po(o,e,e,e);return s.format=xn,s.minFilter=s.magFilter=nn,s.wrapS=s.wrapT=s.wrapR=Ct,s.needsUpdate=!0,s}var w2=(e,t,n,r,i,a=.25)=>{let o=new hp({uniforms:{c:{value:new G(n).multiplyScalar(r)},s:{value:a}},vertexShader:`varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u; uniform vec3 c; uniform float s; void main(){vec2 e=smoothstep(vec2(0.),vec2(s),u)*smoothstep(vec2(0.),vec2(s),1.-u);gl_FragColor=vec4(c*e.x*e.y,e.x*e.y);}`,transparent:!0,side:2,toneMapped:!1}),s=new wu(new rp(e,t),o);return s.position.set(...i),s.lookAt(0,0,0),s},T2=`
varying vec2 vUv;
uniform sampler2D tex;
uniform vec2 px;
uniform float smoothing;
uniform float exposure;
float luma(vec3 c) { return dot(min(c, vec3(1.0)), vec3(0.299, 0.587, 0.114)); }
vec3 tone(vec3 c) {
  // Khronos PBR Neutral: keeps the liquids' hues where filmic curves would bleach them
  const float s = 0.8 - 0.04, d = 0.15;
  float x = min(c.r, min(c.g, c.b));
  float o = x < 0.08 ? x - 6.25 * x * x : 0.04;
  c -= o;
  float p = max(c.r, max(c.g, c.b));
  if (p < s) return c;
  float e = 1.0 - s;
  float n = 1.0 - e * e / (p + e - s);
  c *= n / p;
  float g = 1.0 - 1.0 / (d * (p - n) + 1.0);
  return mix(c, vec3(n), g);
}
void main() {
  vec3 c = texture2D(tex, vUv).rgb;
  if (smoothing > 0.5) {
    // Short edge filter for lines traced inside the glass, which hardware smoothing cannot see
    vec3 n = texture2D(tex, vUv + vec2(0, px.y)).rgb, s = texture2D(tex, vUv - vec2(0, px.y)).rgb;
    vec3 e = texture2D(tex, vUv + vec2(px.x, 0)).rgb, w = texture2D(tex, vUv - vec2(px.x, 0)).rgb;
    float l = luma(c), a = luma(n), b = luma(s), f = luma(e), g = luma(w);
    float mx = max(l, max(max(a, b), max(f, g))), mn = min(l, min(min(a, b), min(f, g)));
    float r = smoothstep(0.03, 0.22, mx - mn);
    vec2 dir = vec2(-(a - b), f - g);
    float ln = length(dir);
    if (ln > 1e-4) {
      dir = dir / ln * px;
      vec3 q = 0.5 * (texture2D(tex, vUv + dir * 0.75).rgb + texture2D(tex, vUv - dir * 0.75).rgb);
      c = mix(c, 0.4 * c + 0.6 * q, r);
    }
  }
  c = tone(max(c, 0.0) * exposure);
  vec2 v = vUv - 0.5;
  c *= 1.0 - 0.22 * dot(v, v);
  c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}`,E2=class{renderer;shared;environment;back;main;quad;quadScene=new Ts;quadCam=new th(-1,1,1,-1,0,1);width=1;height=1;scale=1;constructor(e){this.renderer=new by({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.outputColorSpace=bi,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1;let t=function(e){let t=new Ts,n=new wu(new ap(30,32,24),new hp({side:1,toneMapped:!1,vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p; void main(){vec3 d=normalize(p);
        float back=smoothstep(-.15,.95,-d.z);
        vec3 c=mix(vec3(.13,.145,.15),vec3(.88,.92,.92),back);
        c*=mix(.42,1.12,smoothstep(-.75,.7,d.y));
        gl_FragColor=vec4(c,1.);}`}));t.add(n),t.add(w2(5,22,`#fff8ee`,5,[-17,5,9],.3)),t.add(w2(2.2,20,`#f2f8ff`,4,[18,4,5],.35)),t.add(w2(18,12,`#ffffff`,2.4,[0,20,3],.4));let r=new eg(512,{type:pn,generateMipmaps:!0,minFilter:an});new oh(.1,100,r).update(e,t);let i=new e_(e),a=i.fromScene(t,.02).texture;return i.dispose(),{cube:r.texture,pmrem:a}}(this.renderer);this.environment=t.pmrem;let n={type:pn,samples:4,colorSpace:bi};this.back=new uo(1,1,{...n,generateMipmaps:!0,minFilter:an,depthTexture:new ef(1,1,dn)}),this.main=new uo(1,1,n),this.shared={uViewProj:{value:new mo},uScene:{value:this.back.texture},uSceneDepth:{value:this.back.depthTexture},uEnv:{value:t.cube},uNoise:{value:C2()},uTime:{value:0},uBackZ:{value:-4},uFloorY:{value:-5}},this.quad=new wu(new rp(2,2),new hp({vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:T2,uniforms:{tex:{value:this.main.texture},px:{value:new H},smoothing:{value:1},exposure:{value:1}},depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}resize(e,t,n){this.width=e,this.height=t;let r=Math.max(1,Math.round(e*n*this.scale)),i=Math.max(1,Math.round(t*n*this.scale));this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.back.setSize(r,i),this.main.setSize(r,i),this.quad.material.uniforms.px.value.set(1/r,1/i)}get aspect(){return this.width/Math.max(1,this.height)}render(e,t,n){t.updateMatrixWorld(),this.shared.uTime.value=n,this.shared.uViewProj.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.layers.set(0),t.layers.enable(2),this.renderer.setRenderTarget(this.back),this.renderer.render(e,t),t.layers.set(0),t.layers.enable(1),this.renderer.shadowMap.autoUpdate=!1,this.renderer.setRenderTarget(this.main),this.renderer.render(e,t),this.renderer.shadowMap.autoUpdate=!0,this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCam)}},e4=-4.92,t4=-1.5,n4=me.flangeHeight+.04,r4=1.95,i4={aqueous:-1.5*r4,organic:-.5*r4,wash:.5*r4,rag:1.5*r4-.22},a4={aqueous:[`WATER LAYER`,`aqueous`],organic:[`SOLVENT LAYER`,`organic`],wash:[`SPENT WASHES`,`keep until tested`],rag:[`RAG`,``]},o4=new U(-1.22,n4+.62,.5),s4=new H(-.68,.36),c4=new H(-.58,-.45),l4=(e,t,n=48,r=e)=>new of(r,e,t,n),u4=(e,t=96)=>new np(e.map(([e,t])=>new H(e,t)),t),d4=(e,t,n=!1)=>S2(512,2048,r=>{let i=n=>2048*(1-(n-e)/(t-e)),a=`#4a2716`;r.textBaseline=`middle`,r.lineCap=`butt`;for(let e of be()){let t=i(e.y),o=e.liters===me.maxFill;(!n||e.major)&&(r.fillStyle=o?`#b3261e`:a,r.fillRect(60,t-(e.major||o?4:3)*(n?1.6:1),e.major||o?190:110,(e.major||o?8:6)*(n?1.6:1)),e.major&&(r.font=n?`600 118px "Barlow Semi Condensed", sans-serif`:`600 74px "Barlow Semi Condensed", sans-serif`,r.fillText(String(e.liters),275,t+4)),o&&(r.font=`600 46px "Barlow Semi Condensed", sans-serif`,r.fillText(`MAX`,275,t+3)))}r.fillStyle=a,r.font=`600 74px "Barlow Semi Condensed", sans-serif`,n&&(r.font=`600 118px "Barlow Semi Condensed", sans-serif`),r.fillText(`L`,n?400:372,i(he.heightAt(10))+4)});function f4(e,t){let n=e.getContext(`2d`);n.fillStyle=`#0d1816`,n.fillRect(0,0,384,224),n.fillStyle=`#d9f3ea`,n.textAlign=`right`,n.textBaseline=`alphabetic`,n.font=`600 150px "Barlow Semi Condensed", sans-serif`,n.fillText(String(t),262,164),n.font=`500 48px "Barlow Semi Condensed", sans-serif`,n.fillText(`rpm`,356,164)}var p4=2600,m4=new mo,h4=new U,g4=new U(0,1,0),_4=new U,v4=new va,y4=98.1,b4=class{group=new _s;vessel;bottles;pickable=[];motion=new l2;anchors={};parts=new Map;movers=[];funnel;tray=new _s;lever=new _s;ventLever=new _s;needle=new _s;stopper;spinner=new _s;internals=new _s;blades=new _s;stream;line;puddle;spray;display;meter;explode=0;trayX=-i4.aqueous;hose=0;liftHose=()=>void 0;pipe;constructor(e){this.pipe=e;let t=e.shared;this.vessel=new o2(he,t,{detail:!0,wall:me.wall,neckWall:me.neckWall,flange:!0,mouth:!1}),this.vessel.mesh.layers.set(1),this.vessel.uniforms.uMarks.value=d4(0,3.6),this.vessel.uniforms.uMarksRect.value.set(.5,.42,0,3.6),this.vessel.mesh.userData.part=`vessel`,this.group.add(this.vessel.mesh),this.pickable.push(this.vessel.mesh),this.anchor(`vessel`,this.group,[-.95,2.6,.4]),this.anchor(`graduations`,this.group,[.2,2.5,1.02]),this.anchor(`sight`,this.group,[.12,-.4,.1]),this.buildFrame(),this.buildLid(),this.buildDrive(),this.stopper=this.buildFunnelStopper(),this.funnel=this.buildFunnel(),this.buildInstruments(),this.buildValve(),this.bottles=this.buildReceivers(),this.display=this.buildDisplay(),this.meter=this.buildMeter(),this.buildAxis();let n=new of(1,1,1,20,24,!0);n.translate(0,-.5,0),this.stream=new wu(n,x2(t)),this.stream.layers.set(1),this.stream.visible=!1,this.group.add(this.stream),this.line=this.buildReturnLine(),this.puddle=new wu(function(){let e=new ip(0,1,96,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let[n,r]=[t.getX(e),t.getY(e)],i=Math.min(1,Math.hypot(n,r)),a=Math.atan2(r,n),o=1+i*(.09*Math.sin(3*a+.7)+.06*Math.sin(5*a)+.03*Math.sin(8*a+2));t.setXYZ(e,n*o,r*o,.045*Math.sqrt(1-i**4))}return e.computeVertexNormals(),e}(),new _p({roughness:.05,metalness:.1,transparent:!0,opacity:.82})),this.puddle.rotation.x=-Math.PI/2,this.puddle.position.set(1.7,-4.908,1.5),this.group.add(this.puddle),this.spray=new cd(new tp(1,2),new vp({roughness:.06,clearcoat:1,emissive:`#ffffff`,emissiveIntensity:.3,transparent:!0,opacity:.8}),p4),this.spray.frustumCulled=!1,this.spray.visible=!1,this.group.add(this.spray)}steady(e){for(let t=e;t;t=t.parent)if(t===this.spinner)return this.internals;return e}anchor(e,t,n){let r=new gs;r.position.set(...n),t.add(r),this.anchors[e]=r}mesh(e,t,n,r,i=[0,0,0]){let a=new wu(t,n);return a.position.set(...i),a.castShadow=a.receiveShadow=!0,a.userData.part=e,r.add(a),this.pickable.push(a),this.parts.set(e,[...this.parts.get(e)??[],a]),a}moves(e,t){this.movers.push({object:e,home:e.position.clone(),away:new U(...t)})}buildFrame(){let e=new _s;this.group.add(e);let t=g2(),n=_2();for(let r of[-1.62,1.62]){this.mesh(`frame`,l4(.11,12.7,32),t,e,[r,1.4299999999999997,-1.35]),this.mesh(`frame`,l4(.13,.08,32),y2(),e,[r,7.800000000000001,-1.35]);let i=this.mesh(`frame`,new t2(.34,.16,2.9,3,.05),n,e,[r,-4.84,-.85]);i.castShadow=!0,this.mesh(`frame`,l4(.2,.2,32),n,e,[r,-4.68,-1.35])}for(let r of[6.45,3.74,-1.75]){let i=this.mesh(`frame`,l4(.075,3.24,24),t,e,[0,r,-1.35]);i.rotation.z=Math.PI/2;for(let t of[-1.62,1.62])this.mesh(`frame`,new t2(.36,.3,.36,3,.05),n,e,[t,r,-1.35])}this.mesh(`frame`,u4([[1.079,-.02],[1.15,-.02],[1.15,.13],[1.1,.13],[1.082,.06],[1.079,-.02]]),y2(),e,[0,3.68,0]);let r=this.mesh(`frame`,u4([[1.14,0],[1.27,0],[1.29,.02],[1.29,.1],[1.27,.12],[1.14,.12],[1.14,0]]),t,e,[0,3.68,0]);r.castShadow=!0;for(let n of[-.75,.75]){let r=this.mesh(`frame`,l4(.065,.62,20),t,e,[n,3.74,-1.14]);r.rotation.x=Math.PI/2}this.anchor(`frame`,e,[1.62,1.4,-1.25]),this.moves(e,[0,0,-1.1])}buildLid(){let e=new _s;this.group.add(e);let t=g2();this.mesh(`clamp`,u4([[1.16,-.34],[1.36,-.34],[1.4,-.28],[1.4,.2],[1.36,.26],[1.12,.26],[1.12,.2],[1.3,.16],[1.3,-.2],[1.2,-.26],[1.16,-.34]]),t,e,[0,n4,0]);for(let n=0;n<3;n++){let r=.62+n*2*Math.PI/3,i=this.mesh(`clamp`,new t2(.26,.36,.2,3,.04),t,e,[Math.sin(r)*1.46,n4+.05,Math.cos(r)*1.46]);i.rotation.y=r,this.mesh(`clamp`,l4(.05,.62,16),t,e,[Math.sin(r)*1.53,n4+.1,Math.cos(r)*1.53]),this.mesh(`clamp`,l4(.11,.14,6),t,e,[Math.sin(r)*1.53,n4+.32,Math.cos(r)*1.53])}this.anchor(`clamp`,e,[1.42,n4+.02,.3]),this.moves(e,[0,.55,0]);let n=new _s;this.group.add(n);let r=v2();this.mesh(`lid`,u4([[0,0],[1.1,0],[1.1,.06],[1.12,.3],[1.1,.34],[1.02,.4],[0,.4]]),r,n,[0,n4-.02,0]),this.mesh(`lid`,u4([[0,0],[.98,0],[.98,-.1],[0,-.1]]),r,n,[0,n4,0]),this.mesh(`lid`,u4([[1.01,0],[1.24,0],[1.24,.03],[1.01,.03],[1.01,0]]),y2(),n,[0,me.flangeHeight,0]);for(let[e,i,a]of[[-.68,.36,.17],[-.58,-.45,.13],[.92,0,.13],[.6,-.34,.13],[.36,.74,.13]])this.mesh(`lid`,l4(a,.16,32),r,n,[e,n4+.44,i]),this.mesh(`lid`,l4(a+.035,.13,20),t,n,[e,n4+.55,i]);this.anchor(`lid`,n,[-.35,n4+.4,.85]),this.moves(n,[0,1.25,0])}buildDrive(){let e=n4+.36,t=new _s;this.group.add(t),this.mesh(`bearing`,u4([[0,0],[.3,0],[.3,.12],[.22,.16],[.22,.42],[.18,.46],[0,.46]]),g2(),t,[0,e,0]),this.mesh(`bearing`,l4(.17,.08,32),v2(),t,[0,e+.5,0]),this.anchor(`bearing`,t,[.24,e+.24,.1]),this.moves(t,[0,1.75,0]),this.group.add(this.internals),this.internals.add(this.spinner),this.mesh(`shaft`,l4(.08,.5,32),v2(),this.spinner,[0,e+.72,0]),this.anchor(`shaft`,this.internals,[.06,e+.74,.06]),this.spinner.add(this.blades);let n=v2();this.mesh(`shaft`,l4(.08,4.12,32),n,this.blades,[0,2.98,0]),this.mesh(`impeller`,l4(.145,.24,32),n,this.blades,[0,.95,0]);for(let e=0;e<4;e++){let t=new _s;t.rotation.y=e*Math.PI/2;let r=this.mesh(`impeller`,new t2(.28,.024,.17,2,.01),n,t,[.26,.95,0]);r.rotation.x=Math.PI/4,this.blades.add(t)}this.blades.visible=!1,this.anchor(`impeller`,this.group,[.36,.95,.12]),this.moves(this.internals,[-3.05,.4,.4]);let r=new _s;this.group.add(r);let i=e+1.12;this.mesh(`coupling`,l4(.18,.17,40),g2(),r,[0,i-.12,0]),this.mesh(`coupling`,l4(.165,.09,40),y2(),r,[0,i,0]),this.mesh(`coupling`,l4(.18,.17,40),g2(),r,[0,i+.12,0]),this.anchor(`coupling`,r,[.17,i,.06]),this.moves(r,[0,2.05,0]);let a=new _s;this.group.add(a);let o=e+1.42;this.mesh(`motor`,l4(.07,.3,24),g2(),a,[0,o-.1,0]),this.mesh(`motor`,l4(.3,.12,48),g2(),a,[0,o+.05,0]),this.mesh(`motor`,new t2(1,1.55,1.1,5,.12),b2(),a,[0,o+.88,0]);for(let e=0;e<6;e++)this.mesh(`motor`,new t2(1.1,.03,.9,1,.012),b2(),a,[0,o+1.06+e*.085,-.05]);let s=this.mesh(`motor`,new t2(.42,.42,.95,3,.05),_2(),a,[0,o+.62,-.95]);s.castShadow=!0;let c=new _f([[.3,o+1.1,-.5],[.55,o+1.05,-.95],[1.2,o+.4,-1.25],[1.78,n4+1.85,-1.1],[1.76,n4+1.32,-1]].map(e=>new U(...e)));this.mesh(`motor`,new sp(c,48,.03,10),y2(),a),this.anchor(`motor`,a,[.5,o+1.25,.4]),this.moves(a,[0,2.3,0]),this.motorGroup=a,this.motorY=o}axis=new _s;buildAxis(){let e=n4+.4,t=new xp({color:`#3d4a47`,dashSize:.09,gapSize:.07});for(let[n,r]of[[[0,n4-.6,0],[0,e+5.2,0]],[[-3.05,e+1.4,.4],[0,e+1.4,0]]]){let e=new Cd(new xl().setFromPoints([new U(...n),new U(...r)]),t);e.computeLineDistances(),this.axis.add(e)}this.axis.visible=!1,this.group.add(this.axis)}motorGroup;motorY=0;buildDisplay(){let e=Object.assign(document.createElement(`canvas`),{width:384,height:224}),t=new Ed(e);t.colorSpace=yi;let n=this.mesh(`motor`,new rp(.76,.443),new ou({map:t,toneMapped:!1}),this.motorGroup,[0,this.motorY+.62,.556]);n.castShadow=!1;let r=this.mesh(`motor`,l4(.12,.1,40),y2(),this.motorGroup,[0,this.motorY+.24,.58]);return r.rotation.x=Math.PI/2,{canvas:e,texture:t,shown:-1}}buildMeter(){let e=Object.assign(document.createElement(`canvas`),{width:256,height:166}),t=new Ed(e);t.colorSpace=yi;let n=this.mesh(`probe`,new rp(.36,.234),new ou({map:t,toneMapped:!1}),this.group,[1.62,n4+.62+.42,-.883]);return n.castShadow=!1,{canvas:e,texture:t,shown:``}}funnelGroup=new _s;buildFunnelStopper(){this.group.add(this.funnelGroup);let e=o4.y+ye.top;return this.mesh(`funnel`,u4([[0,-.18],[.36,-.18],[.39,.02],[.46,.02],[.46,.14],[.17,.2],[.17,.36],[.12,.4],[0,.4]],48),v2(),this.funnelGroup,[o4.x,e,o4.z])}buildFunnel(){let e=new o2(ye,this.pipe.shared,{detail:!1,wall:.035,mouth:!1});e.mesh.layers.set(1),e.mesh.position.copy(o4),e.mesh.userData.part=`funnel`,this.funnelGroup.add(e.mesh),this.pickable.push(e.mesh);let t=new _f([new U(o4.x,o4.y-.12,o4.z),new U(o4.x+.02,o4.y-.24,o4.z),new U(s4.x-.12,n4+.72,s4.y+.04),new U(s4.x,n4+.55,s4.y)]);this.mesh(`funnel`,new sp(t,32,.075,20),v2(),this.funnelGroup),this.mesh(`funnel`,l4(.13,.22,32),v2(),this.funnelGroup,[o4.x,o4.y-.02,o4.z]);let n=this.mesh(`funnel`,l4(.05,.5,20),v2(),this.funnelGroup,[o4.x,o4.y-.02,o4.z+.08]);n.rotation.x=Math.PI/2,this.mesh(`funnel`,new t2(.34,.09,.07,2,.03),v2(),this.funnelGroup,[o4.x,o4.y-.02,o4.z+.34]),this.mesh(`funnel`,new op(.49,.035,12,48).rotateX(Math.PI/2),g2(),this.funnelGroup,[o4.x,o4.y+1.5,o4.z]);let r=this.mesh(`funnel`,l4(.035,1.44,16),g2(),this.funnelGroup,[-1.44,o4.y+1.5,-.62]);return r.rotation.x=Math.PI/2,r.rotation.z=.12,this.anchor(`funnel`,this.funnelGroup,[o4.x-.3,o4.y+1.3,o4.z+.3]),this.moves(this.funnelGroup,[-.95,1.5,.35]),e}buildInstruments(){let e=new _s;this.group.add(e);let t=n4+.62;this.mesh(`vent`,l4(.07,.3,24),v2(),e,[.92,t+.1,0]);let n=this.mesh(`vent`,l4(.13,.36,32),v2(),e,[.92,t+.34,0]);n.rotation.x=Math.PI/2,this.ventLever.position.set(.92,t+.34,.22),e.add(this.ventLever),this.mesh(`vent`,new t2(.09,.46,.06,2,.03),new _p({color:`#1f6f63`,roughness:.4}),this.ventLever,[0,.12,0]);let r=new _f([[.92,t+.45,0],[.95,t+.9,-.05],[1.3,t+1.35,-.5],[2.1,t+1.35,-1.7],[2.7,t+1.5,-3.2],[2.75,t+1.6,-4.1],[2.75,t+1.6,-4.45]].map(e=>new U(...e)));this.mesh(`vent`,new sp(r,64,.06,16),new _p({color:`#c9d2d0`,roughness:.35}),e);let i=this.mesh(`hood`,u4([[.07,0],[.24,0],[.24,.06],[.13,.1],[.12,.2],[.07,.2]],48),_2(),this.group,[2.75,t+1.6,-4.32]);i.rotation.x=Math.PI/2;let a=new _p({color:`#eef3f1`,roughness:.5,emissive:`#dfe8e5`,emissiveIntensity:.42});this.mesh(`hood`,new t2(1.5,1.5,.07,3,.03),a,this.group,[2.75,t+1.6,-4.355]);for(let[e,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])this.mesh(`hood`,l4(.055,.03,24).rotateX(Math.PI/2),g2(),this.group,[2.75+.6*e,t+1.6+.6*n,-4.31]);this.anchor(`hood`,this.group,[3.35,t+1.25,-4.3]),this.anchor(`vent`,e,[.98,t+.42,.22]),this.moves(e,[.75,1.5,.1]);let o=new _s;this.group.add(o);let s=t+.66;this.mesh(`gauge`,l4(.05,.5,20),g2(),o,[.36,t+.2,.74]);let c=this.mesh(`gauge`,l4(.33,.16,56),g2(),o,[.36,s,.74]);c.rotation.x=Math.PI/2;let l=S2(512,512,e=>{e.fillStyle=`#fbfcfb`,e.beginPath(),e.arc(256,256,256,0,7),e.fill();let t=e=>Math.PI*(.75+1.5*((e+.1)/.6));e.lineWidth=26,e.strokeStyle=`#c2392f`,e.beginPath(),e.arc(256,256,212,t(.21),t(.5)),e.stroke(),e.strokeStyle=`#14211f`,e.fillStyle=`#14211f`,e.textAlign=`center`,e.textBaseline=`middle`;for(let n=-1;n<=5;n++){let r=t(n/10);e.lineWidth=8,e.beginPath(),e.moveTo(256+180*Math.cos(r),256+180*Math.sin(r)),e.lineTo(256+226*Math.cos(r),256+226*Math.sin(r)),e.stroke(),(n>=0&&n%2==0||n===5)&&(e.font=`600 56px "Barlow Semi Condensed", sans-serif`,e.fillText(n===0?`0`:`.${n}`,256+138*Math.cos(r),256+138*Math.sin(r)))}e.font=`600 52px "Barlow Semi Condensed", sans-serif`,e.fillText(`bar`,256,400)});this.mesh(`gauge`,new af(.29,48),new _p({map:l,roughness:.5}),o,[.36,s,.822]),this.needle.position.set(.36,s,.83),o.add(this.needle),this.mesh(`gauge`,new rf(.15,.018,.006),y2(),this.needle,[.045,0,0]),this.mesh(`gauge`,l4(.03,.02,20).rotateX(Math.PI/2),y2(),this.needle),this.anchor(`gauge`,o,[.6,s+.1,.8]),this.moves(o,[.5,1.5,.9]);let u=new _s;this.group.add(u),this.mesh(`probe`,l4(.045,.7,20),g2(),u,[.6,t+.25,-.34]),this.mesh(`probe`,l4(.09,.5,28),y2(),u,[.6,t+.8,-.34]);let d=new _f([[.6,t+1.04,-.34],[.62,t+1.35,-.4],[1,t+1.3,-.95],[1.5,t+1.15,-1.1],[1.62,t+.72,-.98]].map(e=>new U(...e)));this.mesh(`probe`,new sp(d,40,.022,10),y2(),u);let f=new t2(.56,.84,.36,3,.05);this.mesh(`probe`,f,b2(),this.group,[1.62,t+.3,-1.08]),this.mesh(`probe`,new t2(.4,.26,.02,2,.01),y2(),this.group,[1.62,t+.42,-.895]),this.anchor(`probe`,u,[.68,t+.85,-.3]),this.moves(u,[.35,2.6,-.3])}buildValve(){let e=new _s;this.group.add(e);let t=g2();this.mesh(`valve`,u4([[.137,.02],[.27,.02],[.27,-.12],[.2,-.15],[.2,-.18]]),t,e,[0,-.72,0]),this.mesh(`valve`,u4([[.2,-.88],[.24,-.9],[.24,-1.2],[.2,-1.22],[.125,-1.3],[.125,t4],[.09,t4],[.09,-1.2]]),v2(),e);let n=this.mesh(`valve`,l4(.17,.62,40),t,e,[0,-1.05,0]);n.rotation.x=Math.PI/2,this.lever.position.set(0,-1.05,.34),e.add(this.lever),this.mesh(`valve`,l4(.12,.1,40).rotateX(Math.PI/2),y2(),this.lever),this.mesh(`valve`,new t2(.62,.13,.08,3,.04),new _p({color:`#1f6f63`,roughness:.4}),this.lever,[.22,0,.05]),this.anchor(`valve`,e,[.26,-1.05,.3]),this.moves(e,[0,-.24,.1])}buildReceivers(){let e={};this.group.add(this.tray);let t=_2();this.mesh(`receivers`,new t2(8.1,.1,2,3,.04),t,this.tray,[0,-4.79,0]);for(let e of[-.6,.6]){let t=this.mesh(`receivers`,new t2(9.6,.07,.12,2,.02),g2(),this.group,[0,-4.88,e]);t.receiveShadow=!0}for(let t of tt){let n=t===`rag`,r=n?ve:_e,i=new o2(r,this.pipe.shared,{detail:!1,wall:n?.035:.045,mouth:!0}),a=n?_e.top-ve.top:0;n&&this.mesh(`receivers`,new t2(1.05,a-.02,1.05,3,.05),v2(),this.tray,[i4[t],-4.74+a/2,0]),i.mesh.position.set(i4[t],-4.74+a,0),i.mesh.layers.set(1),i.mesh.userData.part=`receivers`,this.tray.add(i.mesh),this.pickable.push(i.mesh);let[o,s]=a4[t],c=S2(1024,320,e=>{e.fillStyle=`#f6f8f7`,e.fillRect(0,0,1024,320),e.fillStyle=`#14211f`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 ${n?190:138}px "Barlow Semi Condensed", sans-serif`,e.fillText(o,512,s?122:165),s&&(e.font=`500 82px Barlow, sans-serif`,e.fillText(s,512,240))}),l=(n?.505:.905)+.008,u=n?.24:.4,d=u*1024/320/l,f=new of(l,l,u,48,1,!0,-d/2,d),p=this.mesh(`receivers`,f,new _p({map:c,roughness:.6}),this.tray,[i4[t],-4.74+a+(n?.42:.62),0]);p.castShadow=!1,p.layers.set(1);let m=new wu(new np(r.points.map(e=>new H(e.r+.04,e.y)),40),new ou({color:`#b9c6c4`,transparent:!0,opacity:.35,depthWrite:!1}));m.layers.set(2),m.position.copy(i.mesh.position),this.tray.add(m),e[t]=i}return this.anchor(`receivers`,this.group,[-.5,-3.82,.6]),e}buildReturnLine(){let e=[-2.75,-4.4,-1.9],t=new _s;this.group.add(t),this.mesh(`returnLine`,new t2(1,.95,.9,4,.08),b2(),t,e);let n=e[2]+.45;this.mesh(`returnLine`,new t2(.62,.62,.3,3,.03),v2(),t,[e[0],e[1]+.05,n+.15]),this.mesh(`returnLine`,l4(.24,.08,48).rotateX(Math.PI/2),_2(),t,[e[0],e[1]+.05,n+.33]);for(let[r,i]of[[-1,-1],[1,-1],[-1,1],[1,1]])this.mesh(`returnLine`,l4(.035,.05,6).rotateX(Math.PI/2),g2(),t,[e[0]+r*.24,e[1]+.05+i*.24,n+.32]);this.mesh(`returnLine`,l4(.09,.16,6).rotateZ(Math.PI/2),g2(),t,[e[0]+.38,e[1]+.05,n+.15]),this.mesh(`returnLine`,l4(.09,.16,6),g2(),t,[e[0],e[1]+.43,n+.15]);let r=(e,t,n)=>new U(e,t,n),i=new _f([r(-.2,-4.5,-.08),r(-.2,-2.32,-.08),r(-.24,-1.54,-.1),r(-.75,-1.4,-.6),r(-1.7,-2.52,-1.08),r(-1.98,-4.12,-1.16),r(-2.3,-4.35,-1.3),r(-2.68,-4.35,-1.3),r(-2.75,-4.28,-1.3),r(-2.75,-3.87,-1.3),r(-2.68,-3.2199999999999998,-1.3),r(-2.15,0,-1.3),r(-2.05,3.2,-1.25),r(-1.75,5.1,-1),r(-.95,5.55,-.65),r(c4.x,5.1,c4.y),r(c4.x,n4+.55,c4.y)],!1,`centripetal`),a=new wu(new sp(i,260,.06,14),x2(this.pipe.shared,!0)),o=Array.from({length:261},(e,t)=>i.getPointAt(t/260)),s=o.findIndex(e=>e.y>-4.74+_e.top+.12),c=a.geometry.getAttribute(`position`),l=c.array.slice();this.liftHose=e=>{if(e===this.hose)return;this.hose=e;let t=new U;for(let n=0;n<s;n++){i.getPointAt((n+(s-n)*e)/260,t).sub(o[n]);for(let e=n*15;e<(n+1)*15;e++)c.setXYZ(e,l[e*3]+t.x,l[e*3+1]+t.y,l[e*3+2]+t.z)}c.needsUpdate=!0},a.layers.set(1),a.userData.part=`returnLine`,this.pickable.push(a),t.add(a);let u=new wu(a.geometry,new _p({color:`#cfd8d6`,roughness:.3,depthWrite:!1}));return u.renderOrder=1,u.layers.set(2),t.add(u),this.anchor(`returnLine`,t,[e[0],e[1]+.3,e[2]+.45]),this.moves(t,[-1.1,0,-.4]),a}highlight(e){for(let[t,n]of this.parts)for(let r of n)if(r.material instanceof _p){let n=r.material.userData.own??r.material;if(t===e){let e=n.clone();e.emissive.set(`#1f8f7f`),e.emissiveIntensity=.38,e.userData.own=n,r.material=e}else r.material!==n&&(r.material.dispose(),r.material=n)}this.vessel.uniforms.uHighlight.value=e===`vessel`||e===`sight`||e===`graduations`?1.6:0}static glassPart(e){if(e.y<.02)return`sight`;let t=Math.atan2(e.x,e.z);return e.y>.1&&e.y<3.55&&Math.abs(t-.5)<.42?`graduations`:`vessel`}update(e,t,n,r,i){let a=e.s;this.motion.advance(e,t,n,i.still),u2(this.vessel,e,this.motion,r,i.still);let o=this.vessel.uniforms;if(o.uCut.value=+!!i.cut,i.explode!==this.explode){this.explode=i.explode;for(let e of this.movers)e.object.position.copy(e.home).addScaledVector(e.away,i.explode)}let s=i.explode>.001;this.axis.visible=i.explode>.98,this.blades.visible=s,o.uLift.value=s?50:0,this.spinner.rotation.y=-this.motion.blade,this.anchors.impeller.position.set(...s?[-3.05*i.explode+.36,.95+.4*i.explode,.5]:[.36,.95,.12]);let c=this.vessel.profile,l=c.radiusAt(2)*.98;this.anchors.vessel.position.set(...i.cut?[-c.radiusAt(2.3)-.03,2.3,0]:[-.95,2.6,.4]),this.anchors.graduations.position.set(...i.cut?[Math.sin(n2)*l,2,-Math.cos(n2)*l]:[.2,2.5,1.02]),this.anchors.sight.position.set(...i.cut?[-.04,-.4,0]:[.12,-.4,.1]),this.lever.rotation.z=-a.valve*(Math.PI/2),this.ventLever.rotation.z=a.ventOpen?0:Math.PI/2,this.needle.rotation.z=-Math.PI*(.75+1.5*(Math.min(.5,Math.max(-.1,e.gauge*1.01325))+.1)/.6);let u=a.feeds[0],d=this.funnel.uniforms,f=u&&!(u.what in a.receivers)?Math.min(u.remaining,1):0;d.uTop.value=d.uSplit.value=ye.heightAt(f);let p=a.inflow>0,m=p&&a.inflowKind!==null&&a.inflowKind in a.receivers;u?(u.what in a.receivers?p2(o.uInletAbs.value,a.receivers[u.what],r):Ty(o.uInletAbs.value,M(u.what,e.chem),u.what!==`solvent`&&u.what!==`extract`,r),u.what in a.receivers||(d.uAbsLower.value.copy(o.uInletAbs.value),d.uAbsUpper.value.copy(o.uInletAbs.value))):Ty(d.uAbsLower.value,y(),!0,r);let h=m?c4:s4;o.uInlet.value.set(h.x,h.y,.012+.075*Math.sqrt(a.inflow),p&&!s?1:0);let g=this.line.material.uniforms;g.uFilled.value=+!!m,g.uAbs.value.copy(o.uInletAbs.value),g.uDepth.value=.5;let _=-i4[a.receiver],v=Math.abs(this.trayX-_);i.still||t===0?(this.trayX=_,this.liftHose(0)):(this.liftHose(Math.min(1,Math.max(0,this.hose+(v>.02?t:-t)*4))),this.hose===1&&(this.trayX=v<.02?_:this.trayX+(_-this.trayX)*(1-Math.exp(-t*12)))),this.tray.position.x=this.trayX;for(let t of tt)d2(this.bottles[t],a.receivers[t],e.chem,r);let b=!s&&a.outflow>1e-6&&Math.abs(this.trayX-_)<.03;if(this.stream.visible=b,b){let e=this.bottles[a.receiver],t=e.mesh.position.y+e.uniforms.uTop.value,n=Math.max(.05,t4-t),i=this.stream.geometry.attributes.position,o=this.stream.geometry.attributes.uv,s=this.stream.geometry.attributes.normal;for(let e=0;e<i.count;e++){let t=1-o.getY(e),r=m2(a.outflow,t*n)*(1+.1*Math.sin(t*n*7-this.motion.bubbles*26));i.setXYZ(e,s.getX(e)*r,-t*n,s.getZ(e)*r)}i.needsUpdate=!0,this.stream.geometry.computeBoundingSphere(),this.stream.position.set(0,-1.48,0);let c=this.stream.material.uniforms,l=Ty(new U,a.vessel.aq,!0,r),u=Ty(new U,a.vessel.org,!1,r);c.uAbs.value.copy(l).multiplyScalar(a.outAq).addScaledVector(u,1-a.outAq),c.uDepth.value=.5,c.uCloud.value=4*a.outAq*(1-a.outAq)}for(let e of tt){let t=this.bottles[e];h2(t,b&&e===a.receiver?a.outflow:0,-(i4[e]+this.trayX),t4-t.mesh.position.y,this.stream.material.uniforms.uAbs.value,4*a.outAq*(1-a.outAq))}let x=function(e){let t=e.s.events.findLast(e=>e.kind===`popped`);return t?{age:e.s.time-t.time,speed:mt*Math.sqrt(2*we*101325/1e3),volume:ot(e.s.receivers.spill)}:null}(e),S=o4.y+ye.top;if(a.popped){let e=(x?.speed??0)*10*.7,t=S- -4.46,n=(e+Math.sqrt(e*e+2*y4*t))/y4,r=Math.min(n,x?.age??n),i=r/n;this.stopper.position.set(o4.x+(.55-o4.x)*i,S+e*r-y4/2*r*r,o4.z+(2.35-o4.z)*i),this.stopper.rotation.z=1.62+(i-1)*4*Math.PI}else this.stopper.position.set(o4.x,S,o4.z),this.stopper.rotation.z=0;let C=ot(a.receivers.spill),w=x!==null&&x.age<1.6&&C>.005,T=1;if(this.spray.visible=w,w){let e=Math.cbrt(3*x.volume/(4*Math.PI*p4)),t=0;for(let n=0;n<p4;n++){let r=n*.6180339887%1,i=n*.7548776662%1,a=n*.5698402911%1,o=x.age-.22*a,s=x.speed*10*(.4+.6*i),c=.42*Math.sqrt(r),l=n*2.39996,u=S+s*Math.cos(c)*o-y4/2*o*o,d=o<0||u<-4.9;o>0&&d&&t++;let f=s*Math.sin(c)*o,p=e*(.35+n*.3819660113%1)/.9385;h4.set(.8+s*Math.sin(c)*Math.cos(l),s*Math.cos(c)-y4*Math.max(0,o),1.2+s*Math.sin(c)*Math.sin(l));let m=1+Math.min(1.6,h4.length()/22);m4.makeRotationFromQuaternion(v4.setFromUnitVectors(g4,h4.normalize())).scale(_4.set(p/Math.sqrt(m),p*m,p/Math.sqrt(m))).setPosition(o4.x+.8*o+f*Math.cos(l),u,o4.z+1.2*o+f*Math.sin(l)),d&&m4.makeScale(0,0,0),this.spray.setMatrixAt(n,m4)}this.spray.instanceMatrix.needsUpdate=!0,T=t/p4}if(this.puddle.visible=C>.005&&T>.01,this.puddle.visible){this.puddle.scale.setScalar(Math.min(1.9,2.1*Math.sqrt(C*T)));let e=p2(new U,a.receivers.spill,r);this.puddle.material.color.setRGB(.8*Math.exp(-e.x*.6),.82*Math.exp(-e.y*.6),.8*Math.exp(-e.z*.6))}if(w){let e=p2(new U,a.receivers.spill,r);this.spray.material.color.setRGB(.95*Math.exp(-e.x*.25),.95*Math.exp(-e.y*.25),.93*Math.exp(-e.z*.25)),this.spray.material.emissive.copy(this.spray.material.color)}let E=e.probePH?.toFixed(1)??`–`;if(E!==this.meter.shown){this.meter.shown=E;let e=this.meter.canvas.getContext(`2d`);e.fillStyle=`#0d1816`,e.fillRect(0,0,256,166),e.fillStyle=`#d9f3ea`,e.textBaseline=`alphabetic`,e.textAlign=`left`,e.font=`500 48px "Barlow Semi Condensed", sans-serif`,e.fillText(`pH`,22,118),e.textAlign=`right`,e.font=`600 104px "Barlow Semi Condensed", sans-serif`,e.fillText(E,236,118),this.meter.texture.needsUpdate=!0}let D=Math.round(a.rpm/5)*5;D!==this.display.shown&&(this.display.shown=D,f4(this.display.canvas,D),this.display.texture.needsUpdate=!0)}report(){let e=this.vessel.uniforms;return{vessel:{...f2(this.vessel),band:[he.volumeAt(e.uBand.value.x),he.volumeAt(e.uBand.value.y)],turbidity:e.uTurbidity.value,dropRadius:e.uDropR.value,vortex:e.uVortex.value.x,bubbles:e.uBubbles.value},bottles:Object.fromEntries(tt.map(e=>[e,f2(this.bottles[e])])),stream:this.stream.visible,lever:-this.lever.rotation.z/(Math.PI/2),underValve:tt.find(e=>Math.abs(i4[e]+this.trayX)<.3)??null}}};function x4(e){e.background=new G().setRGB(.6,.66,.655);let t=[],n=(n,r)=>(n.position.set(...r),n.userData.part=`hood`,e.add(n),t.push(n),n),r=[[-70,60],[-70,-1.8000000000000003]];for(let e=1;e<=14;e++){let t=e/14*(Math.PI/2);r.push([-67.4-2.6*Math.cos(t),-1.8000000000000003-2.6*Math.sin(t)])}for(let e=0;e<=14;e++){let t=e/14*(Math.PI/2);r.push([67.4+2.6*Math.sin(t),-1.8000000000000003-2.6*Math.cos(t)])}r.push([70,60]);let i=[],a=[];r.forEach(([e,t],n)=>{i.push(e,e4-6,t,e,20,t),n>0&&a.push(2*n-2,2*n,2*n-1,2*n-1,2*n,2*n+1)});let o=new xl;o.setAttribute(`position`,new K(i,3)),o.setIndex(a),n(new wu(o,new hp({side:0,toneMapped:!1,vertexShader:`varying vec3 p; void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p; void main(){
      vec2 q=vec2(p.x*.62,p.y-1.6);
      float a=smoothstep(13.5,0.,length(q));
      vec3 c=mix(vec3(.52,.585,.585),vec3(.95,.985,.975),a);
      c=mix(c,vec3(.66,.72,.715),smoothstep(-3.,4.,p.z)*.8);
      c*=mix(.80,1.,smoothstep(${e4.toFixed(2)},${(e4+2.6).toFixed(2)},p.y));
      // The far sides even out
      c=mix(c,vec3(.6,.66,.655),smoothstep(4.4,8.7,abs(p.x)));
      gl_FragColor=vec4(c,1.); }`})),[0,0,0]);let s=new _p({color:`#c3cccb`,roughness:.36});s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`varying float vFar;
void main() {
  vFar = abs((modelMatrix * vec4(position, 1.0)).x);`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vFar;
void main() {`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.6, 0.66, 0.655), smoothstep(6.0, 17.0, vFar));`)};let c=new wu(new rf(140,.5,70,40),s);c.receiveShadow=!0,n(c,[0,e4-.25,29]);let l=new rh(`#fff6ea`,1.5);return l.position.set(-6,13,9),l.target.position.set(0,-1,0),l.castShadow=!0,l.shadow.mapSize.set(4096,4096),Object.assign(l.shadow.camera,{left:-7,right:12,top:9,bottom:-8,near:1,far:32}),l.shadow.radius=4,l.shadow.bias=-6e-4,l.shadow.normalBias=.05,e.add(l,l.target),t}var S4=.95,C4=-1.55,w4=(e,t,n=40)=>new of(e,e,t,n),T4=class{group=new _s;vessel;motion=new l2;other;keep;stream;lever=new _s;discard;display={canvas:Object.assign(document.createElement(`canvas`),{width:384,height:224}),shown:-1};readout=new Ed(this.display.canvas);constructor(e,t,n){this.discard=n,this.group.position.x=t;let r=(e,t,n)=>{let r=new wu(e,t);return r.position.set(...n),r.castShadow=r.receiveShadow=!0,this.group.add(r),r};this.vessel=new o2(he,e.shared,{detail:!0,wall:me.wall,neckWall:me.neckWall,flange:!0,mouth:!1}),this.vessel.mesh.layers.set(1),this.group.add(this.vessel.mesh),this.vessel.uniforms.uMarks.value=d4(0,3.6,!0),this.vessel.uniforms.uMarksRect.value.set(-.62,.42,0,3.6);let i=g2(),a=me.flangeHeight+.04;r(new np([[0,0],[1.24,0],[1.28,.05],[1.28,.22],[1.22,.28],[0,.28]].map(([e,t])=>new H(e,t)),80),v2(),[0,a-.02,0]),r(new np([[1.16,-.32],[1.33,-.32],[1.36,-.26],[1.36,.12],[1.29,.14],[1.29,-.2],[1.2,-.25],[1.16,-.32]].map(([e,t])=>new H(e,t)),80),i,[0,a,0]),r(w4(.08,.5),v2(),[0,a+.45,0]),r(w4(.2,.2),i,[0,a+.36,0]);let o=a+1.06;r(w4(.26,.1,48),i,[0,o-.52,0]),r(new t2(1,.95,1,5,.12),b2(),[0,o,0]);for(let e=0;e<3;e++)r(new t2(1.08,.03,.8,1,.012),b2(),[0,o+.18+e*.085,-.05]);r(w4(.09,o-3.67),i,[0,(o+3.67)/2,-1.5]);let s=r(w4(.08,1.1),i,[0,o-.05,-1]);s.rotation.x=Math.PI/2,this.readout.colorSpace=yi;let c=r(new rp(.76,.443),new ou({map:this.readout,toneMapped:!1}),[0,o-.02,.506]);c.castShadow=!1,r(new t2(.84,.52,.02,2,.008),y2(),[0,o-.02,.495]);let l=r(w4(.07,.5),i,[0,3.67,-1.28]);l.rotation.x=Math.PI/2,r(new np([[1.079,0],[1.2,0],[1.2,.1],[1.082,.1],[1.079,0]].map(([e,t])=>new H(e,t)),80),i,[0,3.62,0]),r(w4(.21,.34),i,[0,-.93,0]),this.lever.position.set(0,-.95,.24),this.group.add(this.lever);let u=new wu(new t2(.6,.11,.07,3,.03),new _p({color:`#1f6f63`,roughness:.4}));u.position.x=.22,this.lever.add(u);for(let e of[-1,1])r(new sp(new _f([[0,-1.05,0],[.12*e,-1.2,0],[.78*e,-1.32,0],[S4*e,-1.42,0],[S4*e,C4,0]].map(e=>new U(...e))),40,.075,18),i,[0,0,0]);let d=(t,n)=>{let i=new o2(_e,e.shared,{detail:!1,wall:.045,mouth:!0});if(i.mesh.position.set(S4*t,e4+.18,0),i.mesh.layers.set(1),this.group.add(i.mesh),n){let e=new wu(w4(.92,.14,72),new _p({color:`#f7f9f8`,roughness:.55,emissive:`#f7f9f8`,emissiveIntensity:.3}));e.position.set(S4*t,e4+.08,0),this.group.add(e);let n=S2(256,256,e=>{e.fillStyle=`#14211f`,e.beginPath(),e.arc(128,128,124,0,7),e.fill(),e.strokeStyle=`#f6f8f7`,e.lineWidth=26,e.lineCap=e.lineJoin=`round`,e.beginPath(),e.moveTo(72,134),e.lineTo(112,174),e.lineTo(186,88),e.stroke()}),r=new wu(new af(.25,48),new ou({map:n,transparent:!0,toneMapped:!1}));r.position.set(S4*t,e4+2,.93),r.layers.set(1),this.group.add(r)}else r(w4(.92,.14,72),_2(),[S4*t,e4+.08,0]);return i};this.other=d(-1,!1),this.keep=d(1,!0),this.stream=new wu(new of(1,1,1,18,1,!0).translate(0,-.5,0),x2(e.shared)),this.stream.layers.set(1),this.group.add(this.stream)}update(e,t,n,r,i){let a=e.s;this.motion.advance(e,t,n,i),u2(this.vessel,e,this.motion,r,i),this.vessel.uniforms.uDropR.value*=1.5,this.vessel.uniforms.uDropFill.value*=.3,d2(this.other,a.receivers[this.discard],e.chem,r),d2(this.keep,a.receivers.organic,e.chem,r);let o=Math.round(a.rpm/5)*5;o!==this.display.shown&&(this.display.shown=o,f4(this.display.canvas,o),this.readout.needsUpdate=!0);let s=a.receiver===`organic`?1:-1;this.lever.rotation.z=Math.PI/2*(s*Math.min(1,a.valve*2.5)-1);let c=this.vessel.uniforms,l=a.feeds[0];l&&a.inflow>0?(l.what in a.receivers?p2(c.uInletAbs.value,a.receivers[l.what],r):Ty(c.uInletAbs.value,M(l.what,e.chem),l.what!==`solvent`&&l.what!==`extract`,r),c.uInlet.value.set(-.5,.3,.012+.075*Math.sqrt(a.inflow),1)):c.uInlet.value.w=0;let u=a.outflow>1e-6;if(this.stream.visible=u,u){let e=a.receiver===`organic`?this.keep:this.other,t=C4-(e.mesh.position.y+e.uniforms.uTop.value);this.stream.position.set(e.mesh.position.x,-1.53,0);let n=m2(a.outflow,C4-(e.mesh.position.y+e.profile.top));this.stream.scale.set(n,Math.max(.05,t),n);let i=this.stream.material.uniforms,o=Ty(new U,a.vessel.aq,!0,r),s=Ty(new U,a.vessel.org,!1,r);i.uAbs.value.copy(o).multiplyScalar(a.outAq).addScaledVector(s,1-a.outAq),i.uDepth.value=.5,i.uCloud.value=4*a.outAq*(1-a.outAq)}for(let e of[this.keep,this.other])h2(e,u&&e===this.keep==(a.receiver===`organic`)?a.outflow:0,0,C4-e.mesh.position.y,this.stream.material.uniforms.uAbs.value,4*a.outAq*(1-a.outAq))}foot(e,t){return this.beside(e,0,e4-.1,.95).add(new U(t,0,0))}point(e,t){return new U(this.group.position.x+e,t,0)}beside(e,t,n,r=0){let i=e.matrixWorld.elements,a=Math.hypot(i[0],i[2])||1,[o,s]=[i[0]/a,i[2]/a];return new U(this.group.position.x+o*t-s*r,n,s*t+o*r)}edge(e,t){let n=this.vessel.profile.radiusAt(t)*.93;return this.beside(e,-n*Math.cos(.45),t,n*Math.sin(.45))}report(){return{rpm:this.display.shown,vessel:f2(this.vessel),other:f2(this.other),keep:f2(this.keep)}}},E4={side:.5,low:0,high:.45},e3={azimuth:0,elevation:.07},t3={top:6.45,bottom:-5.75,width:9.4},n3={top:5.9,bottom:-6.35},r3=class{turn={...e3};distance=30;middle=new U;scene=new Ts;camera=new eh(24,1,.5,120);left;right;constructor(e,t){this.scene.environment=e.environment,this.scene.environmentIntensity=.9,this.left=new T4(e,-2.35,`aqueous`),this.right=new T4(e,2.35,t===`goals`?`wash`:`aqueous`),this.scene.add(this.left.group,this.right.group);let n=new wu(w4(.1,60),g2());n.rotation.z=Math.PI/2,n.position.set(0,3.67,-1.5),n.castShadow=n.receiveShadow=!0,this.scene.add(n),x4(this.scene)}resize(e,t,n){this.camera.aspect=e;let r=Math.tan(_a.degToRad(12)),{top:i,bottom:a}=n?n3:t3;this.middle.y=(i+a)/2,this.distance=Math.max((i-a)/2/r,t3.width/2/r/e)+.8,this.camera.updateProjectionMatrix(),this.place(),this.left.vessel.uniforms.uSteps.value=this.right.vessel.uniforms.uSteps.value=t}place(){let e=1+.26*Math.abs(this.turn.azimuth)+.12*Math.abs(this.turn.elevation-e3.elevation);this.camera.position.setFromSphericalCoords(this.distance*e,Math.PI/2-this.turn.elevation,this.turn.azimuth).add(this.middle),this.camera.lookAt(this.middle),this.camera.updateMatrixWorld()}nudge(e,t){this.turn.azimuth=_a.clamp(this.turn.azimuth+e,-E4.side,E4.side),this.turn.elevation=_a.clamp(this.turn.elevation+t,E4.low,E4.high),this.place()}face(){Object.assign(this.turn,e3),this.place()}get turned(){return Math.abs(this.turn.azimuth-e3.azimuth)+Math.abs(this.turn.elevation-e3.elevation)<.01?0:this.turn.azimuth>0?1:-1}};function i3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?fn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new al(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var o3={product:`#d99a12`,impurity:`#1c7fa8`,acid:`#c2416f`},s3=46,c3=130,l3={x:5.2,y:3.6,z:1.5};function u3(e){let t=(e,t,n)=>new ap(e,28,20).translate(t,n,0);return e===`product`?i3([t(.17,-.12,-.07),t(.17,.12,-.07),t(.17,0,.13)]):e===`impurity`?i3([t(.17,-.12,0),t(.17,.12,0)]):t(.18,0,0)}var d3=class{scene=new Ts;camera=new eh(32,1,.1,60);crossed={product:{toOrganic:0,toWater:0},impurity:{toOrganic:0,toWater:0},acid:{toOrganic:0,toWater:0}};pools={product:[],impurity:[],acid:[]};meshes;rings;skin;backdrop;due={product:[0,0],impurity:[0,0],acid:[0,0]};seed=7;time=0;ready=!1;outside=6;constructor(e){this.scene.environment=e;let t=new rh(`#fff6ea`,2.2);t.position.set(-4,7,8),this.scene.add(t),this.meshes={};for(let e of v){let t=new cd(u3(e),new vp({color:o3[e],roughness:.28,clearcoat:.6,clearcoatRoughness:.25}),92);t.frustumCulled=!1,this.meshes[e]=t,this.scene.add(t)}this.rings=new cd(new op(.29,.022,10,40),new _p({color:`#14211f`,roughness:.4}),s3),this.rings.frustumCulled=!1,this.scene.add(this.rings);let n=`varying vec2 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xy; gl_Position=projectionMatrix*viewMatrix*p; }`,r=`uniform float t; float edge(float x){ return -.045*x*x + .5 + .07*sin(x*1.3+t*.7) + .04*sin(x*2.9-t*1.1); }`;this.backdrop=new wu(new rp(60,40),new hp({uniforms:{t:{value:0},organicBelow:{value:1},absWater:{value:new U},absOil:{value:new U}},vertexShader:n,fragmentShader:`varying vec2 w; uniform float organicBelow; uniform vec3 absWater, absOil; ${r}
        void main(){ vec2 q=w*.72; float d=q.y-edge(q.x);
          // The liquids keep the colors they have in the vessel, paler because we look through so little of them
          float deep=.16+.10*clamp(abs(d)*.24,0.,1.);
          vec3 water=vec3(.90,.945,.95)*exp(-absWater*deep);
          vec3 oil=vec3(.975,.965,.93)*exp(-absOil*deep);
          float s=smoothstep(-.012,.012,d);
          vec3 c=mix(mix(water,oil,organicBelow),mix(oil,water,organicBelow),s);
          c*=1.-.10*exp(-abs(d)*9.);
          gl_FragColor=vec4(c,1.); }`})),this.backdrop.position.z=-3,this.skin=new wu(new rp(26,6),new hp({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:n,fragmentShader:`varying vec2 w; ${r}
        void main(){ float d=w.y-edge(w.x);
          float line=smoothstep(.05,.0,abs(d));
          float glow=smoothstep(.42,.0,abs(d))*.30;
          float glint=smoothstep(.03,.0,abs(d-.035))*.9;
          gl_FragColor=vec4(mix(vec3(.93,.97,.97),vec3(1.),glint),max(line*.75,glow)); }`})),this.scene.add(this.backdrop,this.skin),this.camera.position.set(0,.4,13),this.camera.lookAt(0,.4,0)}tint(e,t){return`rgb(${Ty(new U,e.s.vessel.org,!1,t).add(Ty(new U,e.s.vessel.aq,!0,t)).toArray().map((e,t)=>Math.round(255*[.95,.96,.94][t]*Math.exp(-e*.1))).join(` `)})`}random(){return this.seed=this.seed*1664525+0x3c6ef35f>>>0,this.seed/4294967296}edge(e){return-.045*e*e+.5+.07*Math.sin(e*1.3+this.time*.7)+.04*Math.sin(e*2.9-this.time*1.1)}spawn(e,t,n){let r=t?(this.random()<.5?-1:1)*this.outside:(this.random()*2-1)*l3.x,i=this.edge(Math.max(-l3.x,Math.min(l3.x,r))),a=e>0?l3.y+.4-i:l3.y-.2+i;return{p:new U(r,i+e*(.4+this.random()*Math.max(.3,a-.4)),(this.random()*2-1)*l3.z),v:new U,side:e,phase:this.random()*6.28,scale:1,leaving:!1,entering:t,crossing:0,charged:n}}resize(e){this.camera.aspect=e,this.camera.fov=e<1.25?Math.min(52,32*(1.25/e)**.6):32,l3.x=Math.min(5.2,Math.tan(_a.degToRad(this.camera.fov/2))*12.4*e),this.outside=Math.tan(_a.degToRad(this.camera.fov/2))*(this.camera.position.z+l3.z)*e+.4,this.camera.updateProjectionMatrix()}ringed=!1;get organicBelow(){return this.backdrop.material.uniforms.organicBelow.value>.5}update(e,t,n,r){this.time+=r?0:t;let i=e.s,a=w(i.vessel.aq),o=w(i.vessel.org),s=a>.01&&o>.01,c=o<=a;this.backdrop.material.uniforms.organicBelow.value=+!!c,this.backdrop.material.uniforms.t.value=this.skin.material.uniforms.t.value=this.time,Ty(this.backdrop.material.uniforms.absWater.value,i.vessel.aq,!0,n),Ty(this.backdrop.material.uniforms.absOil.value,i.vessel.org,!1,n);let l=c?-1:1,u=0,d=new gs,f=Math.min(1,e.exchange()*14);for(let c of v){let p=this.pools[c],m={[l]:o>.01?i.vessel.org[c]/o:0,[-l]:a>.01?i.vessel.aq[c]/a:0},h=c===`acid`&&a>.01?Math.min(20,Math.round(i.vessel.aq.salt/a*c3)):0;c===`acid`&&(this.ringed=h>0);let g={1:Math.min(s3,Math.round(m[1]*c3)),[-1]:Math.min(s3,Math.round(m[-1]*c3))};for(let e of[1,-1])for(let n of[!1,!0]){let i=n?e===-l?h:0:g[e],a=p.filter(t=>t.side===e&&t.charged===n&&!t.leaving);if(a.length<i&&(t>0||!this.ready)){let t=this.ready?Math.max(1,Math.floor((i-a.length)/8)):i-a.length;for(let i=0;i<t;i++)p.push(this.spawn(e,this.ready&&!r,n))}else if(a.length>i){let e=a[0];for(let t of a)Math.abs(t.p.y)>Math.abs(e.p.y)&&t.crossing<=0&&(e=t);e.leaving=!0}}let _=e.D(c),v=s?[m[-l]*_/(1+_)*40*f,m[l]/(1+_)*40*f]:[0,0];for(let e of[0,1]){this.due[c][e]+=v[e]*(r?0:t);let n=e===0?-l:l;if(this.due[c][e]>=1){let t=p.filter(e=>e.side===n&&!e.leaving&&!e.entering&&!e.charged&&e.crossing<=0);if(t.length>0){let r=t[0];for(let e of t)Math.abs(e.p.y-this.edge(e.p.x))<Math.abs(r.p.y-this.edge(r.p.x))&&(r=e);r.crossing=1.1,r.side=-n,e===0?this.crossed[c].toOrganic++:this.crossed[c].toWater++}this.due[c][e]=Math.min(1,this.due[c][e]-1)}}let y=this.meshes[c],b=0,x=r?0:t;for(let e of p){if(x>0){let t=this.edge(Math.max(-l3.x,Math.min(l3.x,e.p.x)));e.v.multiplyScalar(Math.exp(-x*2.4));let n=5.2*Math.sqrt(x);e.v.x+=(this.random()-.5)*n,e.v.y+=(this.random()-.5)*n,e.v.z+=(this.random()-.5)*n*.6;let r=(e.p.y-t)*e.side;e.crossing>0?(e.crossing-=x,e.v.y+=e.side*9*x,r>.7&&(e.crossing=0)):r<.34&&(e.v.y+=e.side*(.34-r)*60*x),Math.abs(e.p.x)<=l3.x&&(e.entering=!1),e.entering&&(e.v.x-=Math.sign(e.p.x)*14*x),e.leaving&&(e.v.x+=(Math.sign(e.p.x)||1)*14*x),e.p.addScaledVector(e.v,x),Math.abs(e.p.x)>l3.x&&!e.entering&&!e.leaving&&(e.p.x=Math.sign(e.p.x)*l3.x,e.v.x*=-.5),Math.abs(e.p.z)>l3.z&&(e.p.z=Math.sign(e.p.z)*l3.z,e.v.z*=-.5);let i=l3.y+.4;e.p.y>i&&(e.p.y=i,e.v.y*=-.5),e.p.y<-l3.y+.2&&(e.p.y=-l3.y+.2,e.v.y*=-.5),e.phase+=x*.7}e.leaving&&(r||Math.abs(e.p.x)>this.outside)&&(e.scale=0),e.scale<=0||b>=92||!n[c]||(d.position.copy(e.p),d.rotation.set(Math.sin(e.phase)*.5,e.phase,e.phase*.6),d.scale.setScalar(Math.max(.01,e.scale)),d.updateMatrix(),y.setMatrixAt(b++,d.matrix),e.charged&&u<s3&&(d.rotation.set(.2,.25,0),d.updateMatrix(),this.rings.setMatrixAt(u++,d.matrix)))}this.pools[c]=p.filter(e=>e.scale>0),y.count=b,y.instanceMatrix.needsUpdate=!0}this.rings.count=u,this.rings.instanceMatrix.needsUpdate=!0,s&&(this.ready=!0)}count(e){let t=this.organicBelow?-1:1,n=this.pools[e].filter(e=>!e.leaving&&!e.charged);return{solvent:n.filter(e=>e.side===t).length,water:n.filter(e=>e.side!==t).length}}restart(){for(let e of v)this.pools[e]=[],this.crossed[e]={toOrganic:0,toWater:0},this.due[e]=[0,0];this.ready=!1}},f3={type:`change`},p3={type:`start`},m3={type:`end`},h3=new au,g3=new Tl,_3=Math.cos(70*_a.DEG2RAD),v3=new U,y3=2*Math.PI,b3={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},x3=1e-6,S3=class extends Ch{constructor(e,t=null){super(e,t),this.state=b3.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:xt.ROTATE,MIDDLE:xt.DOLLY,RIGHT:xt.PAN},this.touches={ONE:St.ROTATE,TWO:St.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new va,this._lastTargetPosition=new U,this._quat=new va().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sh,this._sphericalDelta=new Sh,this._scale=1,this._panOffset=new U,this._rotateStart=new H,this._rotateEnd=new H,this._rotateDelta=new H,this._panStart=new H,this._panEnd=new H,this._panDelta=new H,this._dollyStart=new H,this._dollyEnd=new H,this._dollyDelta=new H,this._dollyDirection=new U,this._mouse=new H,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=w3.bind(this),this._onPointerDown=C3.bind(this),this._onPointerUp=T3.bind(this),this._onContextMenu=a6.bind(this),this._onMouseWheel=t6.bind(this),this._onKeyDown=n6.bind(this),this._onTouchStart=r6.bind(this),this._onTouchMove=i6.bind(this),this._onMouseDown=E3.bind(this),this._onMouseMove=e6.bind(this),this._interceptControlDown=o6.bind(this),this._interceptControlUp=s6.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=b3.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(f3),this.update(),this.state=b3.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;v3.copy(t).sub(this.target),v3.applyQuaternion(this._quat),this._spherical.setFromVector3(v3),this.autoRotate&&this.state===b3.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=y3:n>Math.PI&&(n-=y3),r<-Math.PI?r+=y3:r>Math.PI&&(r-=y3),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(v3.setFromSpherical(this._spherical),v3.applyQuaternion(this._quatInverse),t.copy(this.target).add(v3),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=v3.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new U(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new U(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=v3.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(h3.origin.copy(this.object.position),h3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(h3.direction))<_3?this.object.lookAt(this.target):(g3.setFromNormalAndCoplanarPoint(this.object.up,this.target),h3.intersectPlane(g3,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>x3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>x3||this._lastTargetPosition.distanceToSquared(this.target)>x3?(this.dispatchEvent(f3),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?y3/60/60*this.autoRotateSpeed:y3/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){v3.setFromMatrixColumn(t,0),v3.multiplyScalar(-e),this._panOffset.add(v3)}_panUp(e,t){this.screenSpacePanning===!0?v3.setFromMatrixColumn(t,1):(v3.setFromMatrixColumn(t,0),v3.crossVectors(this.object.up,v3)),v3.multiplyScalar(e),this._panOffset.add(v3)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;v3.copy(r).sub(this.target);let i=v3.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(y3*this._rotateDelta.x/t.clientHeight),this._rotateUp(y3*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(y3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-y3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(y3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-y3*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(y3*this._rotateDelta.x/t.clientHeight),this._rotateUp(y3*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new H,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function C3(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function w3(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function T3(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(m3),this.state=b3.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function E3(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=b3.DOLLY;break;case xt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=b3.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=b3.ROTATE}break;case xt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=b3.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=b3.PAN}break;default:this.state=b3.NONE}this.state!==b3.NONE&&this.dispatchEvent(p3)}function e6(e){switch(this.state){case b3.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case b3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case b3.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function t6(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===b3.NONE&&(e.preventDefault(),this.dispatchEvent(p3),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(m3))}function n6(e){this.enabled!==!1&&this._handleKeyDown(e)}function r6(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case St.ROTATE:if(this.enableRotate===!1){this.state=b3.NONE;break}this._handleTouchStartRotate(e),this.state=b3.TOUCH_ROTATE;break;case St.PAN:if(this.enablePan===!1){this.state=b3.NONE;break}this._handleTouchStartPan(e),this.state=b3.TOUCH_PAN;break;default:this.state=b3.NONE}break;case 2:switch(this.touches.TWO){case St.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=b3.TOUCH_DOLLY_PAN;break;case St.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=b3.TOUCH_DOLLY_ROTATE;break;default:this.state=b3.NONE}break;default:this.state=b3.NONE}this.state!==b3.NONE&&this.dispatchEvent(p3)}function i6(e){switch(this._trackPointer(e),this.state){case b3.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case b3.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case b3.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case b3.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=b3.NONE}}function a6(e){this.enabled!==!1&&e.preventDefault()}function o6(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function s6(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var c6={motor:{name:`Overhead motor`,material:`Sealed aluminum housing with cooling fins, 90 to 120 W class`,purpose:`Turns the stirrer at a steady speed, 0 to 450 rpm.`,why:`Being above the vessel does not protect it from vapor. With a flammable solvent the motor must be rated for explosive atmospheres (ATEX, or Class I in the US) or driven by air.`},coupling:{name:`Coupling`,material:`Stainless steel with a flexible insert`,purpose:`Joins the motor to the stirrer shaft.`,why:`It takes up small misalignments, so the shaft does not wobble and chip the glass.`},bearing:{name:`Stirrer bearing`,material:`PTFE and stainless steel`,purpose:`Guides the shaft through the lid and seals vapor in.`},shaft:{name:`Stirrer shaft`,material:`PTFE over a steel core, 16 mm`,purpose:`Carries the turning force down to the impeller.`,why:`PTFE is not attacked by the solvents, and steel keeps it stiff.`},impeller:{name:`Pitched-blade impeller`,material:`PTFE, four blades at 45°, 80 mm across`,purpose:`Breaks one liquid into droplets inside the other.`,why:`Angled blades push liquid up and down as well as around. That pulls the layers into each other with less tearing than flat blades, which lowers the risk of an emulsion.`},lid:{name:`Lid`,material:`PTFE, DN200`,purpose:`Closes the vessel and holds the ports.`,why:`Each opening has one job: stirrer in the center, then funnel, vent, probe, gauge and return line.`},clamp:{name:`Lid clamp`,material:`Stainless steel`,purpose:`Presses the lid evenly onto the ground glass flange.`},funnel:{name:`Addition funnel`,material:`Borosilicate glass, 1 L, PTFE stopcock`,purpose:`Lets liquid in slowly and under control.`,why:`Slow addition matters most with bicarbonate, which makes gas. While liquid runs in, the stopper sits loose, so air can follow it.`},vent:{name:`Vent`,material:`PTFE valve with a hose into the hood`,purpose:`Lets gas out and air in.`,why:`Closed, the vessel builds pressure when gas forms, and pulls a vacuum when you drain it. Many real rigs add a low-pressure relief valve or a bubbler here. This one has none, so you can see why it matters.`},gauge:{name:`Pressure gauge`,material:`Stainless steel, 0 to 0.6 bar`,purpose:`Shows pressure above the liquid.`,why:`Glass this size is made for little or no pressure. Published limits for similar vessels run from none at all to about 0.5 bar.`},probe:{name:`Temperature and pH probe`,material:`Glass and stainless steel`,purpose:`Reads the liquid without opening the lid.`,why:`pH decides whether an acid sits in the water or in the solvent. The meter goes blank when the tip is not in water, because a pH reading in solvent means nothing.`},vessel:{name:`Vessel`,material:`Borosilicate glass 3.3, 201 mm inside, 7 mm wall`,purpose:`Holds up to 10 L. You see every layer.`,why:`Work to about 7.5 L, 75% full. That is a rule of thumb: the space above leaves room for the vortex, foam and gas.`},graduations:{name:`Graduations`,material:`Fired-on brown stain`,purpose:`Show volume, every half liter to 10 L.`,why:`The lowest marks are uneven because the bottom is a cone. In the straight wall one liter is 31.5 mm.`},sight:{name:`Sight glass`,material:`Borosilicate glass, 20 mm bore`,purpose:`The place to watch the boundary arrive.`,why:`In a narrow tube a small volume covers a long distance, so you can stop within a few milliliters. The stirrer hardly reaches the liquid in here. In a real lab, run off a little after stirring, pour it back in and stir once more.`},valve:{name:`Drain valve`,material:`PTFE plug in a glass and steel body, 20 mm bore`,purpose:`Lets liquid out from the very bottom.`,why:`The plug sits right under the sight glass, so almost nothing is trapped below it.`},frame:{name:`Support frame`,material:`Stainless steel`,purpose:`Carries the vessel, the motor and over 10 kg of liquid.`},receivers:{name:`Receiving bottles`,material:`Borosilicate glass, three of 5 L and one of 1 L`,purpose:`One each for the water layer, the organic layer, the spent washes and the rag.`,why:`Label every bottle before you open the valve, and keep them all until you know where the product is. In a real lab a tube carries the solvent to the bottom of the bottle, because splashing builds up static. Leave the cap of the spent washes loose: acid water and leftover bicarbonate meet there and keep making gas.`},returnLine:{name:`Return pump and line`,material:`Clear FEP tube and a diaphragm pump with a PTFE head`,purpose:`Sends a bottle back into the vessel.`,why:`Four liters weighs about 4 kg. A pump is safer than lifting it above your head. Vapor collects low on the bench, so the pump must be rated for it too, and solvent flowing through plastic builds up static: ground the pump, the frame and any metal, use a conductive hose, and pump slowly. Glass bottles do not conduct, so a wire on them does nothing.`},hood:{name:`Fume hood`,material:`Coated steel, lit back panel, epoxy worktop`,purpose:`Pulls solvent vapor away from the operator. You are looking in through its open front; the sliding sash is not drawn.`,why:`Ethyl acetate vapor can catch fire, and dichloromethane vapor is harmful to breathe.`}},l6=Object.keys(c6),u6={whole:{target:[0,1.2,0],width:7,height:14,azimuth:.36,elevation:.13},vessel:{target:[0,1.75,0],width:3.4,height:5.9,azimuth:.3,elevation:.09},mixing:{target:[0,1.45,0],width:2.9,height:4.1,azimuth:.26,elevation:.2},boundary:{target:[0,1.6,0],width:2.7,height:2.5,azimuth:.3,elevation:.06},valve:{target:[0,-.35,0],width:2.4,height:3,azimuth:.3,elevation:.05},drain:{target:[0,-1.4,0],width:3.9,height:7.6,azimuth:.32,elevation:.08},bottles:{target:[0,-2.45,0],width:8.9,height:4.6,azimuth:.2,elevation:.16},lid:{target:[0,5.2,.1],width:3.8,height:4.4,azimuth:.42,elevation:.32},accident:{target:[0,2.5,0],width:7.4,height:15.6,azimuth:.3,elevation:.17},dive:{target:[0,1.6,0],width:.5,height:.5,azimuth:.1,elevation:.02},exploded:{target:[-.5,2.6,0],width:10.4,height:15.6,azimuth:.3,elevation:.12}},d6=new Set([`vessel`,`graduations`,`sight`,`receivers`,`funnel`,`returnLine`]),f6={high:{ratio:2,steps:18,drops:1},medium:{ratio:1.25,steps:14,drops:1},low:{ratio:.8,steps:12,drops:.5}},p6=24,m6=class{pipe;scene=new Ts;camera=new eh(p6,1,.5,120);rig;controls;other=null;explodeGoal=0;explode=0;cut=!1;reducedMotion=!1;foot=0;quality=`high`;view=`whole`;room;ray=new yh;spots=new Map;covered=new Set;spotLists=new Map;spotView={seen:``,done:``};glide=null;host;clock=0;userCamera=!1;onUserCamera=null;constructor(e,t){this.host=t,this.pipe=new E2(e),this.pipe.shared.uBackZ.value=-4.4,this.pipe.shared.uFloorY.value=e4,this.scene.environment=this.pipe.environment,this.scene.environmentIntensity=.9,this.rig=new b4(this.pipe),this.scene.add(this.rig.group),this.room=x4(this.scene),this.controls=new S3(this.camera,e),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.09,minAzimuthAngle:-1.13,maxAzimuthAngle:1.13,minPolarAngle:Math.PI/2-.74,maxPolarAngle:Math.PI/2+.05,minDistance:4.5,maxDistance:46,rotateSpeed:.6,zoomSpeed:.7,panSpeed:.7}),this.controls.addEventListener(`start`,()=>{this.glide=null,this.userCamera=!0,this.onUserCamera?.()}),this.resize(),this.setView(`whole`,!0)}resize(){let e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight),{ratio:n}=f6[this.quality];this.pipe.resize(e,t,this.quality===`high`?n:Math.min(devicePixelRatio,n)),this.camera.aspect=e/t,this.foot=this.host.querySelector(`.toolbar`)?.offsetHeight??0,this.foot>0&&(this.foot+=14),this.camera.setViewOffset(e,t,0,this.foot/2,e,t)}setQuality(e){this.quality=e,this.rig.vessel.uniforms.uSteps.value=f6[e].steps,this.resize()}place(e){let t=Math.tan(_a.degToRad(p6/2)),n=Math.max(1,this.host.clientHeight),r=Math.max(e.height/2/t/(1-Math.min(.3,this.foot/n)),e.width/2/t/this.camera.aspect)+.8;return[new U(...e.target),new Sh(r,Math.PI/2-e.elevation,e.azimuth)]}refit(){if(this.userCamera)return;let e=this.glide?.time??0,t=this.glide?.t??0;this.setView(this.view,e===0),this.glide&&e>0&&(this.glide.time=Math.max(.2,e-t))}setView(e,t=!1){this.view=e,this.userCamera=!1;let n=this.place(u6[e]);if((e===`boundary`||e===`dive`)&&(n[0].y=this.boundaryY()),e===`bottles`){let e=u6.bottles;n[0].set(this.rig.trayX,e4-.75+Math.max(e.height,e.width/this.camera.aspect)/2,0)}let r=[this.controls.target.clone(),new Sh().setFromVector3(this.camera.position.clone().sub(this.controls.target))];this.glide={t:0,time:t||this.reducedMotion?0:1.4,from:r,to:n},this.glide.time===0&&this.stepCamera(0)}boundaryY(){let e=this.rig.vessel.uniforms,t=u6.boundary.target[1],{x:n,y:r}=e.uBand.value,i=e.uSplit.value<-me.neckLength+.02&&r-n>.01?r:e.uSplit.value;return e.uTop.value-i<.03||i<-me.neckLength+.02?t:i<0?Math.max(-.3,i+.5):Math.min(3.2,Math.max(.2,i>t?Math.max(t,i-.5):Math.min(t,i+.5)))}nudge(e,t,n=1){if(this.other)return;this.glide=null,this.userCamera=!0;let r=new Sh().setFromVector3(this.camera.position.clone().sub(this.controls.target));r.theta=_a.clamp(r.theta+e,this.controls.minAzimuthAngle,this.controls.maxAzimuthAngle),r.phi=_a.clamp(r.phi-t,this.controls.minPolarAngle,this.controls.maxPolarAngle),r.radius=_a.clamp(r.radius*n,this.controls.minDistance,this.controls.maxDistance),this.camera.position.setFromSpherical(r).add(this.controls.target),this.onUserCamera?.()}stepCamera(e){let t=this.glide;if(t){t.t+=e;let n=t.time<=0?1:Math.min(1,t.t/t.time),r=n<.5?4*n*n*n:1-(-2*n+2)**3/2;this.controls.target.lerpVectors(t.from[0],t.to[0],r);let i=new Sh(_a.lerp(t.from[1].radius,t.to[1].radius,r),_a.lerp(t.from[1].phi,t.to[1].phi,r),_a.lerp(t.from[1].theta,t.to[1].theta,r));this.camera.position.setFromSpherical(i).add(this.controls.target),this.camera.lookAt(this.controls.target),n>=1&&(this.glide=null)}else{if(this.view===`boundary`&&!this.userCamera){let t=(this.boundaryY()-this.controls.target.y)*(this.reducedMotion||e===0?1:1-Math.exp(-e*1.5));this.controls.target.y+=t,this.camera.position.y+=t}if(this.view===`bottles`&&!this.userCamera){let e=this.rig.trayX-this.controls.target.x;this.controls.target.x+=e,this.camera.position.x+=e}this.controls.target.y=_a.clamp(this.controls.target.y,e4+.6,7),this.controls.target.x=_a.clamp(this.controls.target.x,-4,4),this.controls.target.z=_a.clamp(this.controls.target.z,-1,1),this.controls.update()}}frame(e,t,n,r){if(this.clock+=t,this.controls.enabled=this.other===null,this.other){this.pipe.render(this.other.scene,this.other.camera??this.camera,this.clock);return}let i=this.explodeGoal-this.explode;this.explode=this.reducedMotion||Math.abs(i)<.002?this.explodeGoal:this.explode+i*(1-Math.exp(-t*4)),this.rig.update(e,t,n,r,{explode:this.explode,cut:this.cut,still:this.reducedMotion}),this.rig.vessel.uniforms.uDropFill.value*=f6[this.quality].drops,this.stepCamera(t),this.pipe.render(this.scene,this.camera,this.clock)}pick(e,t){if(this.other)return null;let n=this.host.clientWidth,r=this.host.clientHeight;this.ray.layers.enable(1),this.ray.setFromCamera(new H(e/n*2-1,1-t/r*2),this.camera);let i=this.ray.intersectObjects([...this.rig.pickable,...this.room],!1).filter(e=>e.object.visible&&(e.object.parent?.visible??!0))[0];if(!i)return`hood`;let a=i.object.userData.part;if(a!==`vessel`)return a;let o=this.rig.group.worldToLocal(i.point.clone());if(this.explode<.01){let e=this.ray.ray,t=o.y,n=e.closestPointToPoint(new U(0,.95,0),new U);if(Math.abs(n.y-.95)<.13&&Math.hypot(n.x,n.z)<.42)return`impeller`;if(t>1&&Math.hypot(n.x,n.z)<.5){let t=new U;if(e.distanceSqToSegment(new U(0,1.05,0),new U(0,4.1,0),void 0,t),e.distanceToPoint(t)<.1)return`shaft`}}return b4.glassPart(o)}locate(e){let t=this.spots.get(e);if(t)return this.project(t.on.localToWorld(t.at.clone()));let n=this.rig.anchors[e];if(!n)return null;let r=n.getWorldPosition(new U);return this.project(r)}findSpots(){let e=[...this.camera.matrixWorld.elements,...this.camera.projectionMatrix.elements,this.explode,Number(this.cut),this.host.clientWidth,this.host.clientHeight].map(e=>e.toFixed(4)).join(),t=e===this.spotView.seen;if(this.spotView.seen=e,!t||e===this.spotView.done||this.other)return;this.spotView.done=e;let n=(e,t)=>t!==null&&t.x>0&&t.y>0&&t.x<this.host.clientWidth&&t.y<this.host.clientHeight&&this.pick(t.x,t.y)===e,r=(e,t)=>n(e,t)&&[[5,0],[-5,0],[0,5],[0,-5]].filter(([r,i])=>n(e,{x:t.x+r,y:t.y+i})).length>=3;for(let e of Object.keys(this.rig.anchors)){this.spots.delete(e),this.covered.delete(e);let t=this.locate(e);if(!t||r(e,t))continue;let i=this.spotsOn(e).map(e=>({spot:e,p:this.project(e.mesh.localToWorld(e.at.clone()))})).sort((e,n)=>Math.hypot((e.p?.x??1e6)-t.x,(e.p?.y??1e6)-t.y)-Math.hypot((n.p?.x??1e6)-t.x,(n.p?.y??1e6)-t.y)),a,o=i.find(t=>n(e,t.p)?(a??=t,r(e,t.p)):!1)??(n(e,t)?void 0:a);if(o){let{mesh:t,at:n}=o.spot,r=this.rig.steady(t);this.spots.set(e,{on:r,at:r.worldToLocal(t.localToWorld(n.clone()))})}else n(e,t)||t.x>0&&t.y>0&&t.x<this.host.clientWidth&&t.y<this.host.clientHeight&&!d6.has(this.pick(t.x,t.y))&&this.covered.add(e)}}spotsOn(e){let t=this.spotLists.get(e);if(t)return t;t=[];let n=this.rig.pickable.filter(t=>t instanceof wu&&t.userData.part===e),r=Math.max(2,Math.ceil(24/Math.max(1,n.length)));for(let e of n){let n=e.geometry.getAttribute(`position`),i=new pc().setFromBufferAttribute(n).getCenter(new U);for(let a=0;a<r;a++){let o=new U().fromBufferAttribute(n,Math.floor((a+.5)/r*n.count));for(let n of[.8,.55,.35])t.push({mesh:e,at:i.clone().lerp(o,n)})}}return this.spotLists.set(e,t),t}project(e){let t=e.clone().project(this.other?.camera??this.camera);return t.z>1?null:{x:(t.x+1)/2*this.host.clientWidth,y:(1-t.y)/2*this.host.clientHeight}}get size(){return{x:this.host.clientWidth,y:this.host.clientHeight}}get moving(){return this.glide!==null}};function Y(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2),n):e===`html`?r.innerHTML=String(n):r.setAttribute(e,n===!0?``:String(n)));for(let e of n)e!=null&&e!==!1&&r.append(typeof e==`number`?String(e):e);return r}function h6(e,t={},...n){let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,String(n));return r.append(...n),r}function g6(e,t){e.textContent!==t&&(e.textContent=t)}var _6=(e,t=0)=>`${(100*e).toFixed(t)}%`;function v6(e,t=3){if(!Number.isFinite(e))return`0`;let n=Math.abs(e);if(n<1e-12)return`0`;if(n>=1e3)return Math.round(e).toLocaleString(`en-US`);if(n<.001){let r=Math.floor(Math.log10(n));return`${(e/10**r).toFixed(Math.max(0,t-2))} × 10${[...String(r)].map(e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[Number(e)]??`⁻`).join(``)}`}return e.toFixed(Math.min(6,Math.max(0,t-1-Math.floor(Math.log10(n)))))}var y6=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,b6=(e,t,...n)=>{let r=Y(`dialog`,{class:`sheet`,"aria-labelledby":e});return r.append(Y(`header`,{},Y(`h2`,{id:e},t),Y(`button`,{class:`quiet`,onclick:()=>r.close()},`Close`)),...n),r.addEventListener(`click`,e=>{e.target===r&&r.close()}),r.addEventListener(`close`,()=>r.remove()),document.body.append(r),r.showModal(),r},x6=(...e)=>Y(`ul`,{},...e.map(e=>Y(`li`,{},e))),S6=[[`Solute`,`Anything dissolved in a liquid. Here: product, impurity and acid.`],[`Feed`,`The liquid you start with: water holding the product and the impurities.`],[`Solvent`,`A liquid that dissolves other things. Here it always means the one that does not mix with water.`],[`Aqueous layer`,`The water and whatever is dissolved in it.`],[`Organic layer`,`The solvent and whatever is dissolved in it. Chemists call carbon-based liquids like this one organic.`],[`Yield`,`How much of the product you started with is now in the solvent you keep. Solvent that went out with the rag or a wash does not count.`],[`Purity`,`How much of what is dissolved in the solvent is product, by mass. The table counts molecules instead, and product molecules are the heaviest, so the two do not match directly.`],[`Mass balance`,`Everything added up again. It should stay at 100%, because nothing can vanish.`],[`mol, mmol`,`A count of molecules. One mole is 6 × 10²³ of them, and 1,000 mmol make one mole.`],[`mol/L`,`Concentration: how many moles are in each liter.`],[`K`,`How strongly a solute prefers the solvent: its concentration there divided by its concentration in the water, at balance.`],[`D`,`The same ratio for an acid or base, counting that its charged form stays in the water.`],[`Equilibrium`,`Balance. Equal numbers cross each way, so amounts stay the same.`],[`pH`,`How acidic water is. 7 is neutral, lower is acidic, higher is alkaline.`],[`Acid`,`A substance that gives off hydrogen ions in water, such as the acetic acid in vinegar.`],[`Charged form`,`An acid that has given up its hydrogen ion carries an electric charge. Charged particles stay in water.`],[`Salt`,`What an acid turns into after reacting with a base such as bicarbonate. Table salt is one example.`],[`Bicarbonate`,`Baking soda. It turns acid into salt and gives off carbon dioxide gas.`],[`Brine`,`Water holding all the table salt it can.`],[`Rag`,`The thin cloudy film left at the boundary.`],[`Emulsion`,`Droplets that will not merge.`],[`Saturated`,`Holding as much as it can. Water shaken with solvent takes up a little of it, then no more.`],[`TLC`,`Thin-layer chromatography: a drop of liquid climbs a coated plate, and each substance stops at its own height. It shows in minutes what a bottle holds.`],[`rpm`,`Turns per minute.`],[`Grounding`,`Joining metal parts to earth with a wire, so static electricity drains away and no spark can jump.`],[`Flash point`,`The temperature above which a liquid gives off enough vapor to catch fire from a spark.`],[`ppm`,`Parts per million. 25 ppm in air is 25 liters of vapor in a million liters of air.`],[`pH paper`,`Paper that changes color with the acidity of the drop you put on it.`],[`bar`,`A unit of pressure. The air around us presses with about 1 bar; the gauge shows what is on top of that.`],[`Drying agent`,`A salt that soaks up the last traces of water from a solvent. You filter it out afterwards.`]],C6=()=>Y(`dl`,{class:`words`},...S6.flatMap(([e,t])=>[Y(`dt`,{},e),Y(`dd`,{},t)])),w6=()=>b6(`words-title`,`Words used`,C6()),T6=()=>Y(`button`,{class:`quiet words-button`,onclick:w6},`What do the words mean?`),E6=e=>`<mtext>${e}</mtext>`,X=(e,t=3)=>`<mn>${typeof e==`number`?v6(e,t):e}</mn>`,Z=e=>`<mo>${e}</mo>`,Q=(...e)=>`<mrow>${e.join(``)}</mrow>`,eb=(e,t)=>`<mfrac>${Q(e)}${Q(t)}</mfrac>`,tb=(e,t)=>`<msub><mi>${e}</mi><mtext>${t}</mtext></msub>`,nb=(e,t)=>`<msup>${Q(e)}${Q(t)}</msup>`,rb=e=>`<mtext>&#8239;${e}</mtext>`,ib=(...e)=>Q(Z(`(`),...e,Z(`)`)),$=Z(`=`),ab=Z(`×`),ob={product:`product`,impurity:`water-soluble impurity`,acid:`acid`},sb=null;function cb(e,t){let n=function(e,t){let[n=``,r=``,a=``]=e.split(`:`),u=t.s,d=t.chem,f=u.vessel.aq,p=u.vessel.org,m=w(f),h=w(p),g=r;switch(n){case`yield`:{let e=lt(t).product;return{title:`Yield`,lead:`The share of all the product you started with that is now in the solvent you are keeping: in the vessel and in the solvent bottle.`,lines:[Q(E6(`yield`),$,eb(E6(`product in kept solvent`),E6(`product you started with`))),Q($,eb(Q(X(e*1e3),rb(`mmol`)),Q(X(u.charged.product*1e3),rb(`mmol`))),$,X(_6(ut(t),1)))]}}case`purity`:{let e=lt(t),n=d.solutes,r=[e.product*n.product.molarMass,e.impurity*n.impurity.molarMass,e.acid*n.acid.molarMass];return{title:`Purity`,lead:`Of everything dissolved in the kept solvent, how much of the mass is product. The solvent itself is not counted, because it is evaporated later.`,lines:[Q(E6(`purity`),$,eb(tb(`m`,`product`),Q(tb(`m`,`product`),Z(`+`),tb(`m`,`impurity`),Z(`+`),tb(`m`,`acid`)))),Q($,eb(Q(X(r[0]),rb(`g`)),Q(X(r[0]),Z(`+`),X(r[1]),Z(`+`),X(r[2]),rb(`g`))),$,X(_6(dt(t),1)))],note:`Molar masses used: ${n.product.molarMass}, ${n.impurity.molarMass} and ${n.acid.molarMass} g/mol. The first two belong to invented compounds.`}}case`balance`:{let e=ct(t,`product`),n=e.solvent+e.water+e.waste;return{title:`Mass balance`,lead:`Nothing may appear or vanish. The product is added up everywhere it can be, including waste and spills, and compared with what was charged. Water, solvent and salts get the same check.`,lines:[Q(E6(`found`),$,E6(`in solvent`),Z(`+`),E6(`in water`),Z(`+`),E6(`waste`)),Q($,X(e.solvent*1e3),Z(`+`),X(e.water*1e3),Z(`+`),X(e.waste*1e3),$,X(n*1e3,4),rb(`mmol`)),Q(E6(`charged`),$,X(u.charged.product*1e3,4),rb(`mmol`))],note:`Largest gap across every component: ${v6(t.massBalanceError()*100,2)}%.`}}case`share`:{let e=ct(t,g),n=u.charged[g],r=t.D(g),i=m>.02&&h>.02,a=f[g]+p[g]+(g===`acid`?f.salt:0);return{title:`Where the ${ob[g]} is`,lead:`Share of the ${ob[g]} now in solvent, counting the vessel and every bottle.`,lines:[Q(eb(E6(`amount in solvent`),E6(`amount charged`)),$,eb(Q(X(e.solvent*1e3),rb(`mmol`)),Q(X(n*1e3),rb(`mmol`))),$,X(_6(n>0?e.solvent/n:0,1))),...i?[Q(E6(`at balance, in this vessel:&#160;`),eb(Q(Z(`D`),tb(`V`,`solvent`)),Q(Z(`D`),tb(`V`,`solvent`),Z(`+`),tb(`V`,`water`)))),Q($,eb(Q(X(r),ab,X(h)),Q(X(r),ab,X(h),Z(`+`),X(m))),$,X(_6(r*h/(r*h+m),1)),E6(`&#160;(now ${_6(a>0?p[g]/a:0,1)})`))]:[]],note:`D is how strongly the solute prefers solvent over water right now. Open a value under “In the vessel” to see where it comes from.`}}case`conc`:{let e=a===`org`,n=e?p:f,r=e?h:m,i=n[g]+(g===`acid`?n.salt:0),o=t.D(g),s=d.solutes[g],c=f[g]+(g===`acid`?f.salt:0),l=m>.02&&h>.02&&c>1e-9?p[g]/h/(c/m):null,u=10**(s.salting*((f.nacl+f.bicarb+f.salt)/Math.max(1e-6,m)));return{title:`${ob[g][0].toUpperCase()}${ob[g].slice(1)} in the ${e?`solvent`:`water`}`,lead:`Concentration is amount divided by the volume of the layer.`,lines:[Q(Z(`C`),$,eb(Z(`n`),Z(`V`)),$,eb(Q(X(i),rb(`mol`)),Q(X(r),rb(`L`))),$,X(r>1e-6?i/r:0),rb(`mol/L`)),...l===null?[]:[Q(eb(tb(`C`,`solvent`),tb(`C`,`water`)),$,X(l),E6(`&#160;now, and at balance&#160;`),Z(`D`),$,X(o))],...s.pKa===void 0?[Q(Z(`D`),$,Z(`K`),$,X(s.K))]:[Q(Z(`D`),$,eb(Z(`K`),Q(X(`1`),Z(`+`),nb(X(`10`),Q(E6(`pH`),Z(`−`),tb(`p`,`Ka`))))),$,eb(X(s.K),Q(X(`1`),Z(`+`),nb(X(`10`),Q(X(t.pH(),3),Z(`−`),X(s.pKa,4))))))],...u>1.01?[Q(E6(`dissolved salt raises it by&#160;`),ab,X(u))]:[]],note:s.pKa===void 0?`K is the ratio of the two concentrations once traffic both ways is equal.`:`Only the uncharged acid dissolves in the solvent. Above its pKa most of it is charged, so it stays in the water. The water side counts both forms, also acid that bicarbonate has turned into its salt.`+(f.salt>1e-6&&f.bicarb>1e-6&&h>.02?` In this model bicarbonate takes the acid one way only, so the solvent runs down to almost nothing. Really a trace would stay, about ${(o*c*h/m*1e3).toFixed(2)} mmol.`:``)}}case`volume`:{let e=t.layout(),n=r===`org`,i=n?h:m;return{title:`Volume of the ${n?`solvent`:`water`} layer`,lead:`Heights come from the real inside shape of the vessel. In the straight wall each liter fills the same height.`,lines:[Q(eb(Z(`h`),Z(`V`)),$,eb(X(`1`),Q(Z(`π`),nb(Z(`r`),X(`2`)))),$,eb(X(`1000`),Q(Z(`π`),ab,nb(Q(X((me.innerRadius*10).toFixed(2)),rb(`cm`)),X(`2`)))),$,X(10/(Math.PI*me.innerRadius**2),3),rb(`cm per liter`)),Q(Z(`V`),$,X(i),rb(`L`))],note:`Surface at ${v6(he.volumeAt(e.yTop))} L on the scale. Density: ${v6(T(n?p:f,d,n?d.solvent.density:l.density))} kg/L.`}}case`pH`:return{title:`pH of the water layer`,lead:f.bicarb>1e-6?`Bicarbonate and dissolved carbon dioxide hold the pH near 8.`:u.bufferPH===null?`A weak acid gives up only a few of its protons, so the water is mildly acidic.`:`You set this value yourself. The model holds the water there.`,lines:f.bicarb>1e-6?[Q(E6(`pH`),$,X(`6.35`),Z(`+`),tb(`log`,`10`),eb(E6(`[bicarbonate]`),E6(`[CO₂]`)),$,X(t.pH(),3))]:u.bufferPH===null?[Q(nb(E6(`[H⁺]`),X(`2`)),Z(`+`),tb(`K`,`a`),E6(`[H⁺]`),$,tb(`K`,`a`),E6(`[acid]`)),Q(tb(`K`,`a`),$,nb(X(`10`),Q(Z(`−`),X(d.solutes.acid.pKa??14,4))),Z(`,`),E6(`&#160;[acid]`),$,X(m>0?f.acid/m:0),rb(`mol/L`)),Q(E6(`pH`),$,X(t.pH(),3))]:[Q(E6(`pH`),$,X(t.pH(),3))]};case`co2`:return{title:`Carbon dioxide made`,lead:`Each molecule of acid uses one bicarbonate and releases one carbon dioxide.`,lines:[Q(Z(`V`),$,eb(Q(Z(`n`),Z(`R`),Z(`T`)),Z(`p`)),$,eb(Q(X(u.reacted),ab,X(fe,4),ab,X(ge.toFixed(0))),X(`1`)),$,X(ft(t)),rb(`L`))],note:`25 °C and 1 atm. For acetic acid: CH₃COOH + NaHCO₃ gives CH₃COONa + H₂O + CO₂.`};case`gauge`:{let e=he.capacity-ot(u.vessel);return{title:`Pressure above the liquid`,lead:`With the vent open the gauge stays at zero. Closed, everything has to fit in the headspace: air, carbon dioxide and solvent vapor. Pouring liquid in squeezes it further.`,lines:[Q(Z(`p`),$,eb(Q(Z(`n`),Z(`R`),Z(`T`)),tb(`V`,`headspace`)),Z(`−`),X(`1`),rb(`atm`)),Q(Z(`n`),$,X(u.gas,3),rb(`mol gas`),Z(`+`),X(u.vapor,3),rb(`mol vapor`)),Q(Z(`p`),$,eb(Q(X(u.gas+u.vapor,4),ab,X(fe,4),ab,X(ge.toFixed(0))),Q(X(e),rb(`L`))),Z(`−`),X(`1`),$,X(t.gauge*1.01325,2),rb(`bar`)),Q(E6(`push on the lid`),$,Z(`p`),ab,Z(`A`),$,X(pt(t),2),rb(`N`))],note:`This model treats all the gas as leaving the liquid. In reality some stays dissolved for a while. The vapor heads for the solvent’s vapor pressure at 25 °C; how fast it gets there is an estimate. The stopper is set to lift at 0.25 bar, which is our estimate.`}}case`droplet`:{let e=u.rpm,n=Math.min(m,h)/Math.max(1e-6,m+h),r=t.heavyIsAqueous?T(f,d,1):T(p,d,1),i=r*1e3*(e/60)**2*Se**3/d.solvent.tension;return{title:`Droplet size`,lead:`Stirring tears droplets apart; surface tension holds them together. The Weber number compares the two.`,lines:[Q(Z(`We`),$,eb(Q(Z(`ρ`),nb(Z(`N`),X(`2`)),nb(Z(`D`),X(`3`))),Z(`σ`)),...e>60?[$,eb(Q(X(r*1e3),ab,nb(X(e/60),X(`2`)),ab,nb(X(`0.08`),X(`3`))),X(d.solvent.tension,2)),$,X(i)]:[]),Q(Z(`d`),$,X(`0.06`),ab,ib(X(`1`),Z(`+`),X(`3`),Z(`φ`)),ab,nb(Z(`We`),Q(Z(`−`),X(`0.6`))),ab,Z(`D`),...e>60?[$,X(c(e,Se,r*1e3,d.solvent.tension,n)*1e3),rb(`mm`)]:[]),Q(E6(`average droplet now:&#160;`),X(u.droplet*1e3),rb(`mm`))],note:`The power of −0.6 comes from published theory. The 0.06 and the crowding term are our estimates. When stirring stops, droplets merge and grow at a rate we tuned.`}}case`settle`:{let e=t.heavyIsAqueous,n=T(f,d,l.density)*1e3,r=T(p,d,d.solvent.density)*1e3,i=m>=h,a=i?k(f):d.solvent.viscosity,c=o(u.droplet,n-r,a)*1e3,g=s(u.droplet,n-r,i?n:r,a)*1e3;return{title:`Droplet speed`,lead:`How fast one droplet ${i===e?`rises`:`sinks`} through the other liquid.`,lines:[Q(Z(`v`),$,eb(Q(Z(`g`),nb(Z(`d`),X(`2`)),Z(`Δρ`)),Q(X(`18`),Z(`μ`))),$,eb(Q(X(`9.81`),ab,nb(ib(X(u.droplet)),X(`2`)),ab,X(Math.abs(n-r))),Q(X(`18`),ab,X(a))),$,X(c),rb(`mm/s`)),Q(E6(`with drag for larger droplets:&#160;`),X(g),rb(`mm/s`))],note:`The first line is Stokes’ law, good for tiny droplets. The second uses the Schiller-Naumann drag formula. Crowding slows droplets further, by (1 − φ)³ in this model.`}}case`area`:return{title:`Contact area`,lead:`Product can only cross where the liquids touch. Many small droplets have far more surface than one flat boundary.`,lines:[Q(Z(`A`),$,tb(`A`,`flat`),Z(`+`),eb(Q(X(`6`),tb(`V`,`droplets`)),Z(`d`))),Q($,X(`0.032`),Z(`+`),eb(Q(X(`6`),ab,X(Math.min(u.bandHeavy,u.bandLight)/1e3)),X(u.droplet)),$,X(t.contactArea()),rb(`m²`))]};case`flow`:return{title:`Flow through the valve`,lead:`Liquid leaves faster when the valve is open wider and when more liquid stands above it.`,lines:[Q(Z(`Q`),$,X(`0.6`),ab,Z(`A`),ab,`<msqrt>${Q(X(`2`),Z(`g`),Z(`h`))}</msqrt>`),Q($,X(u.outflow*60),rb(`L per minute`))],note:`The opening A grows with the square of the handle position. Gas pressure adds to the push; a vacuum from a closed vent takes away from it.`};case`portions`:{let e=Number(r),t=Number(a),n=3/e;return{title:e===1?`One portion of 3 L`:`${e} portions of ${v6(n,2)} L`,lead:`Each portion leaves the same fraction behind, so the fractions multiply.`,lines:[Q(E6(`left in water`),$,nb(ib(eb(tb(`V`,`water`),Q(tb(`V`,`water`),Z(`+`),Z(`K`),tb(`V`,`portion`)))),Z(`n`))),Q($,nb(ib(eb(X(`4`),Q(X(`4`),Z(`+`),X(t),ab,X(n)))),X(String(e))),$,X(_6(1-df(t,4,3,e),1))),Q(E6(`extracted`),$,X(`1`),Z(`−`),X(_6(1-df(t,4,3,e),1)),$,X(_6(df(t,4,3,e),1))),Q(E6(`limit for endless portions`),$,X(`1`),Z(`−`),nb(Z(`e`),Q(Z(`−`),X(t),ab,X(`3`),Z(`/`),X(`4`))),$,X(_6(i(t,4,3),1)))],note:`The runs shown come out slightly lower, because a little liquid is lost with the rag.`}}default:return{title:`Not available`,lead:``,lines:[]}}}(e,t);sb?.remove();let r=()=>sb?.close();(sb=Y(`dialog`,{class:`sheet math`,"aria-labelledby":`math-title`},Y(`header`,{},Y(`h2`,{id:`math-title`},n.title),Y(`button`,{class:`quiet`,onclick:r},`Close`)),Y(`p`,{},n.lead),...n.lines.map(e=>Y(`div`,{class:`equation`,html:`<math display="block">${e}</math>`})),n.note?Y(`p`,{class:`fine`},n.note):null)).addEventListener(`click`,e=>{e.target===sb&&r()}),document.body.append(sb),sb.showModal()}function lb(e,t,n,r=``){return Y(`button`,{class:`figure ${r}`,"data-label":n,title:`Show the math`,onclick:()=>cb(e(),t())})}var ub=class{element;overlay=Y(`div`,{class:`compare-overlay`,hidden:!0});kind=`portions`;n=3;K=4;front=Y(`button`,{class:`front`,hidden:!0,onclick:()=>this.hooks.front()},`Front view`);names=Array.from({length:6},()=>({tag:Y(`b`),line:Y(`i`,{class:`leader`}),dot:Y(`i`,{class:`dot`})}));body=Y(`div`);marks=h6(`svg`,{class:`marks-svg`});tags=[Y(`div`,{class:`unit-tag`}),Y(`div`,{class:`unit-tag`})];left=Y(`i`);right=Y(`i`);leftValue=Y(`button`,{class:`figure`});rightValue=Y(`button`,{class:`figure`});pick;hooks;constructor(e){this.hooks=e,this.overlay.append(this.marks,Y(`div`,{class:`layer-tags`,"aria-hidden":`true`},...this.names.flatMap(e=>[e.line,e.dot,e.tag])),...this.tags,this.front);let t=(t,n)=>Y(`button`,{class:`tab`,onclick:()=>{this.kind=t,this.draw(),e.change()}},n);this.pick={portions:t(`portions`,`One large or several small`),goals:t(`goals`,`Extraction or washing`)},this.leftValue.addEventListener(`click`,()=>cb(`portions:1:${this.K}`,e.sim().sim)),this.rightValue.addEventListener(`click`,()=>cb(`portions:${this.n}:${this.K}`,e.sim().sim)),this.element=Y(`section`,{class:`panel compare`,id:`controls`,"aria-label":`Compare`},Y(`div`,{class:`tabs`},this.pick.portions,this.pick.goals),this.body),this.draw()}draw(){for(let e of[`portions`,`goals`])this.pick[e].setAttribute(`aria-pressed`,String(this.kind===e));if(this.kind===`goals`){this.body.replaceChildren(Y(`h2`,{},`Same moves, opposite goal`),Y(`p`,{},`Both vessels go through the same steps together. The lit bottle with the tick is the one you keep.`),Y(`h3`,{},`Left: extraction`),Y(`p`,{},`The product starts in the water. It moves up into fresh solvent, and you keep the solvent.`),Y(`h3`,{},`Right: washing`),Y(`p`,{},`The product is already in the solvent. The impurity moves down into fresh water, and you keep the solvent.`),Y(`p`,{class:`fine`},`The solvent here floats on water. Colored gold: product. Colored blue: the impurity, shown only on the right, where it is the thing being moved.`));return}let e=Y(`output`,{for:`cmp-n`},String(this.n)),t=Y(`output`,{for:`cmp-k`},String(this.K)),n=Y(`input`,{type:`range`,id:`cmp-n`,min:2,max:6,step:1,value:this.n,oninput:()=>{this.n=Number(n.value),g6(e,n.value),this.result()},onchange:()=>this.hooks.change()}),r=Y(`input`,{type:`range`,id:`cmp-k`,min:.5,max:12,step:.5,value:this.K,oninput:()=>{this.K=Number(r.value),g6(t,r.value),this.result()},onchange:()=>this.hooks.change()});this.body.replaceChildren(Y(`h2`,{},`Same solvent, split up`),Y(`p`,{},`Both vessels treat 4 L of the same feed with 3 L of solvent in all. The left one uses it in one go. Only the product is colored here, so the feed looks yellow, not green.`),Y(`div`,{class:`control`},Y(`label`,{for:`cmp-n`},`Portions on the right`),e,n),Y(`div`,{class:`control`},Y(`label`,{for:`cmp-k`},`K, how much the product prefers solvent`),t,r),Y(`h3`,{},`Product moved into solvent so far`),Y(`div`,{class:`bars`},Y(`div`,{},Y(`span`,{},`1 × 3 L`),this.left,this.leftValue),Y(`div`,{},Y(`span`,{id:`cmp-label`}),this.right,this.rightValue),Y(`div`,{},Y(`span`,{class:`full`},`all of it: 100%`))),Y(`p`,{class:`fine`},`The two sides take a different number of steps, so one can be ahead for a while. Compare them at the end.`),this.verdict),this.result()}verdict=Y(`p`,{class:`verdict`});result(){let e=df(this.K,4,3,1),t=df(this.K,4,3,this.n),n=this.element?this.element.querySelector(`#cmp-label`):null;n&&(n.textContent=`${this.n} × ${Number((3/this.n).toFixed(2))} L`),this.verdict.textContent=`At the end: ${_6(e,1)} against ${_6(t,1)} on paper. ${t-e>.05?`Each fresh portion starts empty, so it pulls again. The water bottles show it best: the paler one has less product left in it, ${_6(1-t,1)} against ${_6(1-e,1)}.`:`When the product strongly prefers one side, splitting changes little.`}`}update(e,t,n,r){let i=ut(e.sim),a=ut(t.sim);if(this.kind===`portions`){this.left.style.width=`${i*100}%`,this.right.style.width=`${a*100}%`,g6(this.leftValue,_6(i,1)),g6(this.rightValue,_6(a,1));let e=this.element.querySelector(`#cmp-label`);e&&!e.textContent&&this.result()}let o=this.overlay.clientWidth<600,s=n.camera;this.tags.forEach((e,t)=>{let i=t===0?n.left:n.right,a=r(o?i.beside(s,t===0?-.8:.8,5.3):i.point(0,5.82));e.hidden=!a,a&&(e.style.transform=o?`translate(${a.x}px, ${a.y}px) translate(${t===0?-100:0}%, -50%)`:`translate(calc(${a.x}px - 50%), ${Math.max(34,a.y)}px) translateY(-100%)`)}),g6(this.tags[0],this.kind===`goals`?`Extraction`:`1 × 3 L: ${_6(i)}${o?``:` in solvent`}`),g6(this.tags[1],this.kind===`goals`?`Washing`:`${this.n} × ${Number((3/this.n).toFixed(2))} L: ${_6(a)}${o?``:` in solvent`}`);let c=[],l=(e,...t)=>t.forEach((t,n)=>{if(!e)return;let r=h6(`text`,{class:`layer-name foot`,x:e.x,y:e.y+9+n*16});r.textContent=t,c.push(r)});[[e,n.left],[t,n.right]].forEach(([e,t],i)=>{this.nameLayers(e,t,i,s,r);let{receivers:a,charged:c}=e.sim.s,u=e=>this.kind===`portions`&&w(a[e].aq)+w(a[e].org)>.05?[`${_6((a[e].aq.product+a[e].org.product)/c.product)} ${e===`organic`?`kept`:`left`}`]:[],d=(e,t)=>o&&n.turned!==0&&u(t).length>0?u(t):[e,...u(t)];l(r(t.foot(s,-S4)),...d(`Water`,`aqueous`)),l(r(t.foot(s,S4)),...d(`Solvent`,`organic`))}),this.front.hidden=n.turned===0,this.front.classList.toggle(`left`,n.turned>0),this.kind===`goals`&&[[e,n.left,`product`],[t,n.right,`impurity`]].forEach(([e,t,n])=>{let i=e.sim.layout();if(i.heavy<.05||i.light<.05)return;let a=e.sim.D(n),{aq:o,org:l}=e.sim.s.vessel,u=(o[n]+l[n])*a*i.light/(a*i.light+i.heavy),d=Math.min(1,Math.abs(u-l[n])/Math.max(1e-9,.35*(o[n]+l[n]))),f=r(t.point(0,i.ySplit+.62)),p=r(t.point(0,i.ySplit-.62)),m=e.sim.s.time>0&&i.heavy>.5&&(e.sim.s.rpm>0||d<.6);if(f&&p&&m){let e=n===`product`,t=e?p:f,r=e?f:p,i=Math.abs(p.y-f.y)*.2,a=Math.sign(r.y-t.y),o=r.y-a*i*1.7;c.push(h6(`path`,{class:`big-arrow ${n}`,opacity:(.55+.45*d).toFixed(2),d:`M${t.x-i*.5} ${t.y}V${o}H${t.x-i*1.25}L${t.x} ${r.y}L${t.x+i*1.25} ${o}H${t.x+i*.5}V${t.y}Z`}))}let h=i.band<.4,g=r(t.beside(s,1.24,i.ySplit+.04)),_=r(t.beside(s,1.24,i.yTop-.02));if(h&&g&&_){let e=(g.y+_.y)/2;c.push(h6(`path`,{class:`bracket`,d:`M${g.x} ${g.y}h9V${_.y}h-9`}),h6(`circle`,{class:`tick-disc`,cx:g.x+24,cy:e,r:11}),h6(`path`,{class:`tick-mark`,d:`M${g.x+19} ${e}l4 4.5l7-8.5`}))}}),this.marks.replaceChildren(...c)}nameLayers(e,t,n,r,i){let a=e.sim.layout(),o=t.vessel.uniforms,{x:s,y:c}=o.uBand.value,l=[[`Solvent`,c,o.uTop.value],[e.sim.s.emulsion>.5?`Emulsion`:`Mixed`,s,c],[`Water`,t.vessel.profile.bottom,s]],u=-99;l.forEach(([e,o,s],c)=>{let{tag:l,line:d,dot:f}=this.names[n*3+c],p=Math.max(o,.12),m=a.total>.05&&s-p>.12?i(t.edge(r,(p+s)/2)):null;if(l.hidden=d.hidden=f.hidden=!m,!m)return;g6(l,e);let h=Math.max(m.y,u+25);u=h;let g=i(t.beside(r,-1.12,(p+s)/2)).x,_=Math.max(4+l.offsetWidth,g-(g>120?16:4));l.style.transform=`translate(${_-l.offsetWidth}px, ${h-12}px)`,f.style.transform=`translate(${m.x-3.5}px, ${m.y-3.5}px)`,d.style.transform=`translate(${_}px, ${h}px) rotate(${Math.atan2(m.y-h,m.x-_)}rad)`,d.style.width=`${Math.hypot(m.x-_,m.y-h)}px`})}},db={product:`Product`,impurity:`Water-soluble impurity`,acid:`Acid`},fb={product:`Product`,impurity:`Impurity`,acid:`Acid`},pb={product:``,impurity:`7 3`,acid:`2 3`};function mb(e){let t={product:[[8,5],[4.6,11],[11.4,11]],impurity:[[4.6,8],[11.4,8]],acid:[[8,8]]}[e];return h6(`svg`,{viewBox:`0 0 16 16`,class:`glyph ${e}`,"aria-hidden":`true`},...t.map(([e,t])=>h6(`circle`,{cx:e,cy:t,r:3.7})))}var hb=300,gb=128,_b={l:30,r:6,t:8,b:20},vb=class{element;lines;dots;axis;cross;tip;body;table;data=[];span=60;origin=0;hover=null;constructor(){this.lines={},this.dots={};let e=e=>_b.t+(1-e)*(gb-_b.t-_b.b),t=[0,.5,1].flatMap(t=>[h6(`line`,{x1:_b.l,x2:hb-_b.r,y1:e(t),y2:e(t),class:`grid`}),h6(`text`,{x:_b.l-5,y:e(t)+3.5,class:`tick`,"text-anchor":`end`},`${t*100}%`)]);this.axis=h6(`g`),this.cross=h6(`line`,{y1:_b.t,y2:gb-_b.b,class:`cross`,visibility:`hidden`});for(let e of v)this.lines[e]=h6(`path`,{class:`line ${e}`,"stroke-dasharray":pb[e]}),this.dots[e]=h6(`circle`,{class:`dot ${e}`,r:4,visibility:`hidden`});let n=h6(`svg`,{viewBox:`0 0 ${hb} ${gb}`,class:`plot`,role:`img`,"aria-label":`Share of each solute in solvent over process time. The table below holds the same values.`},...t,this.axis,this.cross,...v.map(e=>this.lines[e]),...v.map(e=>this.dots[e]));this.tip=Y(`div`,{class:`tip`,hidden:!0}),this.body=Y(`tbody`),this.table=Y(`details`,{class:`chart-table`,ontoggle:()=>this.fillTable()},Y(`summary`,{},`Same data as a table`),Y(`table`,{},Y(`thead`,{},Y(`tr`,{},Y(`th`,{},`Minute`),...v.map(e=>Y(`th`,{},fb[e])))),this.body)),this.element=Y(`div`,{class:`chart`},Y(`div`,{class:`plot-box`},n,this.tip),this.table),n.addEventListener(`pointermove`,e=>{let t=n.getBoundingClientRect();this.hover=(e.clientX-t.left)/t.width*hb,this.drawHover()}),n.addEventListener(`pointerleave`,()=>{this.hover=null,this.drawHover()})}x(e){return _b.l+(e-this.origin)/this.span*(hb-_b.l-_b.r)}y(e){return _b.t+(1-e)*(gb-_b.t-_b.b)}draw(e,t){this.data=e;let n=e[0]?.time??0,r=e.at(-1)?.time??0;this.origin=n,this.span=Math.max(120,r-n);let i=[60,120,300,600,900,1800,3600].find(e=>this.span/e<=6)??7200,a=[];for(let e=0;e<=this.span;e+=i)a.push(h6(`text`,{x:this.x(n+e),y:123,class:`tick`,"text-anchor":e===0?`start`:`middle`},e===0?`0 min`:String(e/60)));this.axis.replaceChildren(...a);let o=Math.max(1,Math.floor(e.length/400));for(let n of v){let r=``;e.forEach((t,i)=>{(i%o===0||i===e.length-1)&&(r+=`${r?`L`:`M`}${this.x(t.time).toFixed(1)} ${this.y(t[n]).toFixed(1)}`)}),this.lines[n].setAttribute(`d`,t[n]?r:``)}this.drawHover()}drawHover(){let e=this.hover===null||this.data.length<2,t=this.data.at(-1);if(!e){let e=this.origin+(this.hover-_b.l)/(hb-_b.l-_b.r)*this.span;for(let n of this.data)Math.abs(n.time-e)<Math.abs(t.time-e)&&(t=n);this.cross.setAttribute(`x1`,String(this.x(t.time))),this.cross.setAttribute(`x2`,String(this.x(t.time))),this.tip.replaceChildren(Y(`b`,{},`${((t.time-this.origin)/60).toFixed(1)} min`),...v.map(e=>Y(`span`,{},mb(e),`${fb[e]} ${_6(t[e])}`))),this.tip.style.left=`${Math.min(62,Math.max(0,this.x(t.time)/hb*100-20))}%`}this.tip.hidden=e,this.cross.setAttribute(`visibility`,e?`hidden`:`visible`);for(let e of v){let n=t&&this.data.length>1&&this.lines[e].getAttribute(`d`);this.dots[e].setAttribute(`visibility`,n?`visible`:`hidden`),t&&(this.dots[e].setAttribute(`cx`,String(this.x(t.time))),this.dots[e].setAttribute(`cy`,String(this.y(t[e]))))}}fillTable(){if(!this.table.open)return;let e=Math.max(1,Math.floor(this.data.length/12)),t=this.data.filter((t,n)=>n%e===0||n===this.data.length-1);this.body.replaceChildren(...t.map(e=>Y(`tr`,{},Y(`td`,{},((e.time-this.origin)/60).toFixed(1)),...v.map(t=>Y(`td`,{},_6(e[t]))))))}},yb=class{element;updates=[];chart=new vb;chartEmpty;shown;constructor(e,t,n){this.shown=t;let r=(t,n,r,i=``)=>{let a=lb(typeof t==`string`?()=>t:t,e,n,i);return this.updates.push(e=>{let t=r(e);a.textContent!==t&&(a.textContent=t,a.setAttribute(`aria-label`,`${n}: ${t}. Show the math`))}),a},i=Y(`dl`,{class:`heads`},Y(`div`,{},Y(`dt`,{},`Yield`),Y(`dd`,{},r(`yield`,`Yield`,e=>e.s.charged.product>0?_6(ut(e),1):`–`,`big`))),Y(`div`,{},Y(`dt`,{},`Purity`),Y(`dd`,{},r(`purity`,`Purity`,e=>ut(e)>.005?_6(dt(e),1):`–`,`big`))),Y(`div`,{},Y(`dt`,{},`Mass balance`),Y(`dd`,{},r(`balance`,`Mass balance`,e=>e.s.charged.water+e.s.charged.solvent>0?_6(1-e.massBalanceError(),1):`–`,`big`)))),a=Y(`div`,{class:`where`},...v.map(e=>{let t=Y(`i`,{class:`seg ${e}`}),i=Y(`i`,{class:`seg water ${e}`}),a=Y(`i`,{class:`seg lost`}),o=Y(`button`,{class:`swatch`,"aria-pressed":`true`,title:`Show or hide the ${fb[e].toLowerCase()} color`,onclick:()=>n(e)},mb(e),Y(`span`,{},db[e]));return this.updates.push(n=>{let r=ct(n,e),s=r.solvent+r.water+r.waste,c=e=>s>0?100*e/s:0;t.style.width=`${c(r.solvent)}%`,i.style.width=`${c(r.water)}%`,a.style.width=`${c(r.waste)}%`,o.setAttribute(`aria-pressed`,String(this.shown()[e]))}),Y(`div`,{class:`solute`},o,r(`share:${e}`,`${db[e]} in solvent`,t=>t.s.charged[e]>0?_6(ct(t,e).solvent/t.s.charged[e]):`0%`),Y(`div`,{class:`bar`,"aria-hidden":`true`},t,i,a))}),Y(`p`,{class:`key`,"aria-hidden":`true`},Y(`i`,{class:`chip`}),`in solvent, any bottle`,Y(`i`,{class:`chip water`}),`in water`,Y(`i`,{class:`chip lost`}),`waste`)),o=e=>{let t=Y(`small`);return this.updates.push(n=>{let r=n.layout(),i=r.heavy>.02&&r.light>.02;g6(t,i?e===`aq`===r.heavyIsAqueous?`below`:`on top`:``)}),t},s=(e,t)=>{let n=Y(`small`);return this.updates.push(r=>{let i=r.s.vessel[t];g6(n,`${v6((i[e]+(e===`acid`?i.salt:0))*1e3)} mmol`)}),Y(`td`,{},r(`conc:${e}:${t}`,`${db[e]} concentration in the ${t===`aq`?`water`:`solvent`}`,n=>{let r=n.s.vessel[t],i=w(r);return i>.005?v6((r[e]+(e===`acid`?r.salt:0))/i):`–`}),n)},c=Y(`table`,{class:`layers`},Y(`thead`,{},Y(`tr`,{},Y(`td`),Y(`th`,{scope:`col`},`Solvent `,o(`org`)),Y(`th`,{scope:`col`},`Water `,o(`aq`)))),Y(`tbody`,{},Y(`tr`,{},Y(`th`,{scope:`row`},`Volume, L`),Y(`td`,{},r(`volume:org`,`Solvent volume`,e=>v6(w(e.s.vessel.org)))),Y(`td`,{},r(`volume:aq`,`Water volume`,e=>v6(w(e.s.vessel.aq))))),...v.map(e=>Y(`tr`,{},Y(`th`,{scope:`row`},mb(e),`${fb[e]}, mol/L`),s(e,`org`),s(e,`aq`))))),l=(e,t)=>Y(`div`,{},Y(`dt`,{},e),Y(`dd`,{},t)),u=e=>w(e.s.vessel.aq)>.02&&w(e.s.vessel.org)>.02,d=Y(`dl`,{class:`readings`},l(`pH of the water`,r(`pH`,`pH`,e=>w(e.s.vessel.aq)>.02?e.pH().toFixed(1):`–`)),l(`Pressure`,r(`gauge`,`Pressure`,e=>`${Math.abs(e.gauge)<5e-4?`0`:(e.gauge*1.01325).toFixed(3)} bar`)),l(`Droplet size`,r(`droplet`,`Droplet size`,e=>u(e)&&e.s.bandHeavy+e.s.bandLight>.065?`${v6(e.s.droplet*1e3,2)} mm`:`–`)),l(`Droplet speed`,r(`settle`,`Droplet speed`,e=>e.s.dropSpeed>0&&e.s.bandHeavy+e.s.bandLight>.065?`${v6(e.s.dropSpeed*1e3,2)} mm/s`:`–`)),l(`Contact area`,r(`area`,`Contact area`,e=>u(e)?`${v6(e.contactArea(),2)} m²`:`–`)),l(`Drain flow`,r(`flow`,`Drain flow`,e=>e.s.outflow>1e-6?`${v6(e.s.outflow*60,2)} L/min`:`0`)),l(`CO₂ made`,r(`co2`,`Carbon dioxide made`,e=>`${ft(e).toFixed(2)} L`)));this.chartEmpty=Y(`p`,{class:`fine`},`The chart starts with your first move.`),this.element=Y(`section`,{class:`panel data`,id:`data`,"aria-label":`Live data`},i,Y(`h2`,{},`Where each solute is`),a,Y(`h2`,{},`Share in solvent over time`),this.chartEmpty,this.chart.element,Y(`h2`,{},`In the vessel now`),c,Y(`h2`,{},`Readings`),d,Y(`p`,{class:`fine`},`Colors are false. Open any number to see its equation.`),T6())}update(e,t){for(let t of this.updates)t(e);let n=t.length>2;this.chart.element.hidden=!n,this.chartEmpty.hidden=n,n&&this.chart.draw(t,this.shown())}},bb=20;function xb(e){let t=t=>{let n=e.s.charged[t];return n>0?ct(e,t).solvent/n:0};return{time:e.s.time,product:ut(e),impurity:t(`impurity`),acid:t(`acid`)}}var Sb=class{spans=[];history=[];sim;wall;ticks;actions=new Map;snapshots=[];tick=0;constructor(e,t,n,r){this.sim=new st(e,n?structuredClone(n):void 0);let i=new Map,a=new Map,o=[],s=0,c=0,l=()=>{s%bb===0&&(this.snapshots.push(this.sim.snapshot()),o.push(xb(this.sim)),this.history.push({path:o,count:o.length}))};for(let[e,n]of t.entries()){n.save&&(i.set(n.save,this.sim.snapshot()),a.set(n.save,[...o]));let t=s*xe;n.load&&(o=[...a.get(n.load)??[]]),l();let u=n.load?i.get(n.load):void 0,d={...u?{load:u}:{},commands:n.commands};this.actions.set(s,[...this.actions.get(s)??[],d]),this.apply(d);let f=Math.round(n.limit/xe),p=!1,m=0;for(let t=0;t<f&&!p;t++)t>0&&l(),this.sim.step(),s++,t===0&&(m=this.sim.s.time),p=n.until(this.sim,m),r?.(this.sim,e);if(!p)throw Error(`A lesson step did not finish in ${n.limit} s: ${JSON.stringify(n.commands)}`);this.spans.push({t0:t,t1:s*xe,w0:c,w1:c+n.wall}),c+=n.wall}this.snapshots.push(this.sim.snapshot()),this.ticks=s,this.tick=s,this.wall=c,this.seek(0)}apply(e){e.load&&this.sim.restore(e.load);for(let t of e.commands)this.sim.command(t)}seek(e){let t=Math.min(this.ticks,Math.max(0,Math.round(e/xe)));if(t<this.tick||t-this.tick>80){let e=Math.min(this.snapshots.length-1,Math.floor(t/bb)),n=e*bb;n<=t&&(t<this.tick||n>this.tick)&&(this.sim.restore(this.snapshots[e]),this.tick=n)}for(;this.tick<t;){for(let e of this.actions.get(this.tick)??[])this.apply(e);this.sim.step(),this.tick++}}historyNow(){let e=this.history[Math.min(this.history.length-1,Math.floor(this.tick/bb))];return e?e.path.slice(0,e.count):[]}indexAt(e){let t=this.spans.findIndex(t=>e<t.w1-1e-9);return t<0?this.spans.length-1:t}timeAt(e){let t=this.spans[this.indexAt(e)],n=Math.min(1,Math.max(0,(e-t.w0)/(t.w1-t.w0)));return t.t0+(t.t1-t.t0)*n}speedAt(e){let t=this.spans[this.indexAt(e)];return(t.t1-t.t0)/(t.w1-t.w0)}seekWall(e){this.seek(this.timeAt(e))}},Cb={aqueous:`water layer bottle`,organic:`solvent layer bottle`,wash:`spent washes bottle`,rag:`rag bottle`},wb=e=>!!e?.step.commands.some(e=>e.type===`autoDrain`&&e.mode===`boundary`),Tb=(e,t)=>{let n=new st(e);return ue(n,t([re(e),...ae(e,0)])),n},Eb=[{id:`emulsion`,title:`Stir too hard`,events:[`emulsion`],ask:`Set the stirrer to 450 rpm for a minute or two, then stop it and see whether the layers separate.`,setup:e=>Tb(e,e=>e.slice(0,2)).snapshot(),act:[{id:`hard`,commands:[{type:`stir`,rpm:450}],until:P(90),limit:100},{id:`stop`,commands:[{type:`stir`,rpm:0}],until:P(120),limit:130}]},{id:`early`,title:`Drain too early or too fast`,events:[`drainedEarly`,`drainedFast`],ask:`The stirrer has just stopped and the layers are still mixed. Open the drain valve now.`,setup:e=>{let t=Tb(e,e=>e.slice(0,3));return t.command({type:`stir`,rpm:0}),t.command({type:`receiver`,id:ie(e)?`organic`:`aqueous`}),t.run(4),t.snapshot()},act:[{id:`open`,commands:[{type:`valve`,open:.6}],until:P(9),limit:10},{id:`shut`,commands:[{type:`valve`,open:0}],until:P(2),limit:3}]},{id:`past`,title:`Drain past the boundary`,events:[`pastBoundary`],ask:`The layers are settled. Open the valve and leave it open after the boundary has gone by.`,setup:e=>{let t=Tb(e,e=>e.slice(0,4));return t.command({type:`receiver`,id:ie(e)?`organic`:`aqueous`}),t.snapshot()},act:[{id:`open`,commands:[{type:`valve`,open:.5}],until:e=>e.layout().total<(e.heavyIsAqueous?.55:3.55),limit:200},{id:`shut`,commands:[{type:`valve`,open:0}],until:P(2),limit:3}]},{id:`vent`,title:`Wash with the vent shut`,events:[`pressure`,`popped`],ask:`The solvent still holds acid. Shut the vent, then add 1 L of bicarbonate and stir at about 250 rpm. Watch the gauge.`,setup:e=>{let t=new st(e);ue(t,oe(e));let n=le(e);return ue(t,n.slice(0,n.findIndex(e=>e.id===`wash`&&e.commands.some(e=>e.type===`charge`&&e.what===`bicarbonate`)))),t.snapshot()},act:[{id:`gas`,commands:[{type:`vent`,open:!1},{type:`stir`,rpm:250},{type:`charge`,what:`bicarbonate`,volume:1,rate:.05}],until:e=>e.s.popped,limit:400},{id:`look`,commands:[],until:P(3),limit:4}]},{id:`discard`,title:`Throw out the wrong layer`,events:[`discardedProduct`],ask:`Extraction is finished. Pick the solvent layer bottle and choose “Discard”.`,setup:e=>{let t=new st(e);return ue(t,oe(e)),t.snapshot()},act:[{id:`throw`,commands:[{type:`discard`,from:`organic`}],until:P(1),limit:2}]}];function e8(e){let t=e.s,n=[t.co2Rate>5e-4||t.co2Dissolved>1e-4?`carbon dioxide is forming`:``,t.feeds.length>0?`the liquid going in squeezes the gas above it`:``,e.vaporGoal-e.vaporPressure>.02?`solvent is evaporating`:``].filter(Boolean);if(n.length===0)return`Gas is trapped above the liquid.`;let r=n.length>1?`${n.slice(0,-1).join(`, `)} and ${n.at(-1)}`:n[0];return`${r[0].toUpperCase()}${r.slice(1)}.`}var t8=e=>`${(100*e).toFixed(+(e<.1))}%`;function n8(e,t,n,r){let i=n.s,a=Math.max(1e-9,i.charged.product),o=t&&t in i.receivers?i.receivers[t]:null,s=t===`aqueous`||t===`wash`,c=o?s?o.org:o.aq:null,l={label:`Put it back and let it settle`,steps:()=>[{id:`back`,commands:[{type:`return`,from:t??`aqueous`,rate:.15}],until:N,limit:300},{id:`settle`,commands:[{type:`stir`,rpm:0}],until:ee,limit:4e3}]},u=c?`${w(c).toFixed(2)} L of ${s?`solvent`:`water`} is now in the ${Cb[t]}${s?`, with ${t8(c.product/a)} of your product`:``}.`:``,d=r?.step.commands.find(e=>e.type===`receiver`),f=r?.step.commands.some(e=>e.type===`autoDrain`&&e.mode===`all`);if((e===`drainedFast`||e===`pastBoundary`)&&d?.type===`receiver`&&f&&t&&t!==d.id)return{kind:e,title:`Wrong bottle`,text:`This step fills the ${Cb[d.id]}, but the ${Cb[t]} is under the valve. ${u}`,recover:`Nothing is lost. Return that bottle to the vessel, let it settle, and drain each layer into its own bottle.`,fix:l};switch(e){case`emulsion`:return{kind:e,title:`You made an emulsion`,text:`Fast stirring made droplets only ${(i.droplet*1e3).toFixed(2)} mm across, and they will not merge. Traces of soap-like material or fine solids coat them and hold them apart. Left alone, this could take hours to clear instead of two minutes.`,recover:`Add salt or brine, stir very slowly and give it time. Next time stir more gently. The limit here is near 350 rpm; a real mixture has its own, and a very clean one may never form an emulsion.`,fix:{label:`Add brine and stir gently`,steps:()=>[{id:`brine`,commands:[{type:`stir`,rpm:0},{type:`charge`,what:`brine`,volume:.6,rate:.05}],until:N,limit:60},{id:`gentle`,commands:[{type:`stir`,rpm:60}],until:P(180),limit:190},{id:`settle`,commands:[{type:`stir`,rpm:0}],until:ee,limit:4e3}]}};case`emulsionCleared`:return{kind:e,title:`The emulsion has broken`,text:`Droplets are merging again and the layers will separate.`,recover:`Carry on. The brine added a little water to the lower layer.`};case`drainedEarly`:return{kind:e,title:`Drained before it settled`,text:`Mixed liquid went through the valve. ${u}`,recover:`Close the valve, return the bottle to the vessel and wait for a sharp boundary.`,fix:l};case`drainedFast`:return{kind:e,title:`Drained too fast`,text:`Close to the outlet, fast flow sucks the upper layer down through the lower one. ${u}`,recover:`Slow to a trickle for the last half liter. To undo this, return the bottle and let it settle.`,fix:l};case`pastBoundary`:return{kind:e,title:`Past the boundary`,text:`The upper layer has followed the lower one out. ${u}`,recover:`Close the valve. Nothing is lost: return the bottle, let it settle and drain again.`,fix:l};case`pressure`:return{kind:e,title:`Pressure is building`,text:`The gauge reads ${(n.gauge*1.01325).toFixed(2)} bar. ${e8(n)} With the vent shut there is no way out.`,recover:`Stop adding, stop stirring and open the vent slowly.`,fix:{label:`Stop and open the vent`,steps:()=>[{id:`open`,commands:[{type:`stopFeeds`},{type:`stir`,rpm:0},{type:`vent`,open:!0}],until:P(10),limit:11}]}};case`popped`:return{kind:e,title:`The stopper lifted`,text:`At ${.2533125.toFixed(2)} bar the funnel stopper gave way. ${ot(i.receivers.spill).toFixed(2)} L was thrown out, with ${t8((i.receivers.spill.org.product+i.receivers.spill.aq.product)/a)} of your product. It could have been the glass.`,recover:`Spilled product is gone. In a real lab: stop the stirrer and stop adding, pull the front window of the fume hood down, keep flames and sparks away, stay clear until the gas stops. Then open the vent, put the stopper back and go on slowly.`,fix:{label:`Open the vent and put the stopper back`,steps:()=>[{id:`open`,commands:[{type:`stopFeeds`},{type:`stir`,rpm:0},{type:`vent`,open:!0}],until:P(20),limit:21},{id:`seat`,commands:[{type:`reseat`}],until:P(1),limit:2}]}};case`discardedProduct`:return{kind:e,title:`That bottle held your product`,text:`${t8((i.receivers.waste.org.product+i.receivers.waste.aq.product)/a)} of the product is now in the waste.`,recover:`Here the waste container was kept, so you can fetch it back. Had it been emptied, the product would be gone. Keep every layer until you know where the product is, and test an unknown layer with a drop of water.`,fix:{label:`Fetch it back from waste`,steps:()=>[{id:`fetch`,commands:[{type:`retrieve`,to:t??`organic`}],until:P(1),limit:2}]}};case`bladesDry`:return{kind:e,title:`The blades are above the liquid`,text:`The stirrer turns in air. The vessel holds ${n.layout().total.toFixed(1)} L, and its blades need about ${he.volumeAt(Ce+.05).toFixed(1)} L to reach the liquid.`,recover:`Add more liquid before you stir, or the layers barely mix.`};case`receiverFull`:return{kind:e,title:`This bottle is full`,text:`The valve was closed to stop it overflowing.`,recover:`Choose another bottle, or empty this one first.`};case`aboveLimit`:return{kind:e,title:`Above the working limit`,text:`The vessel holds ${n.layout().total.toFixed(1)} L. The red MAX line is at 7.5 L.`,recover:`Stop adding. Stirring lifts the liquid and gas makes foam, and both need the room above the line. Drain some before you stir.`,fix:{label:`Stop adding`,steps:()=>[{id:`enough`,commands:[{type:`stopFeeds`}],until:P(1),limit:2}]}};case`stalled`:return{kind:e,title:`The flow has stopped`,text:`The vent is shut, so no air can get in to take the place of the liquid. The gauge reads ${(n.gauge*1.01325).toFixed(3)} bar, and that vacuum holds the liquid up.`,recover:`Close the valve, then open the vent slowly. Glass vessels like this one are not made for vacuum.`,fix:{label:`Close the valve and open the vent`,steps:()=>[{id:`air`,commands:[{type:`valve`,open:0},{type:`vent`,open:!0}],until:P(3),limit:4}]}};case`overfill`:return{kind:e,title:`The vessel is full`,text:`Adding stopped at the 10 L mark. The working limit is 7.5 L, because stirring and gas need room.`,recover:`Drain something first.`};case`foam`:return{kind:e,title:`Foaming over`,text:`Gas is forming faster than the foam can collapse, and foam has reached the lid.`,recover:`Stop adding, slow the stirrer and let it fall. Then add more slowly.`,fix:{label:`Stop and wait`,steps:()=>[{id:`wait`,commands:[{type:`stopFeeds`},{type:`stir`,rpm:60},{type:`vent`,open:!0}],until:P(40),limit:41}]}}}}var r8=class{sim;tasks;at=0;playing=!0;speed=5;history=[];notice=null;mistake=null;auto=[];autoSpeed=0;taskStart;carry=0;autoAge=0;since=null;waiting=!1;refilled=!1;returning=!1;drained=0;lastSample=-1;seen=new Set;batch=null;undo=[];constructor(e){this.sim=new st(e),this.tasks=function(e){let t=(t,n)=>{let r=t.commands.find(e=>e.type===`receiver`),i=r?.type===`receiver`?Cb[r.id]:``;switch(t.id){case`feed`:return[`Add the feed`,`Pump ${e.feedVolume} L of feed in from its container. The funnel holds only 1 L.`];case`solvent`:return[`Add solvent`,`Add ${Number(e.portion.toFixed(2))} L of ${e.solvent.name.toLowerCase()}.${e.realSolubility?``:` The feed already holds as much of it as water can take up.`}`];case`stir`:return n===`bicarbonate`?[`Stir until the fizz ends`,`Keep the vent open and the stirrer at about 260 rpm until no more gas comes. If the layers were still while you added it, most of the gas is yet to come: speed up in small steps.`]:[`Stir to balance`,`Stir at about 300 rpm until the numbers stop changing. Stay below 350.`];case`settle`:return[`Let it settle`,`Stop the stirrer and wait for a sharp boundary.${n!==``&&ie(e,n)!==ie(e)?` Watch out: the ${n} is ${ie(e)?`heavier`:`lighter`} than your solvent, so the layers trade places. The solvent is now ${ie(e)?`on top`:`at the bottom`}.`:``}`];case`wash`:return[`Add the ${n} wash`,n===`bicarbonate`?`Vent open. First stir at about 260 rpm, so both layers mix. Then add ${e.washVolume} L of bicarbonate slowly. It reacts as it goes in.`:`Add ${e.washVolume} L of ${n}.`];case`returnAqueous`:return[`Return the water`,`Pump the water layer back into the vessel.`];case`returnOrganic`:return[`Return the solvent`,`${n===``?`Empty and rinse the vessel, valve and tube first. Once the solvent is out of its bottle, rinse that too, because the clean product goes back into it. Pump`:`Pump`} the solvent layer back into the vessel.`];case`rag`:return[`Drain the rag`,`Choose the ${i}. Open the valve a little and watch the sight glass. Between the two clear liquids comes a cloudy, paler film. Close the valve as soon as the clear upper layer follows it.${i===Cb.aqueous?` It goes with the water this time, because that water is used again.`:``}`];case`drainAqueous`:case`drainOrganic`:case`drainWash`:{let e=t.commands.some(e=>e.type===`autoDrain`&&e.mode===`all`);return[`Drain into the ${i}`,e?`Choose the ${i} first. Then open the valve, and close it once the vessel is empty.`:`Choose the ${i}. Open the valve, then ease it closed as the boundary reaches the sight glass.${n===`bicarbonate`?` In a real lab, touch the used water with pH paper. It should read about 8. If it doesn’t, wash again.`:``}`]}default:return[t.id,``]}},n=[],r=(r,i)=>{let a=0,o=0,s=``;for(let c of r){c.id===`solvent`&&a++;let r=c.commands.find(e=>e.type===`charge`);c.id===`wash`&&r?.type===`charge`&&(o++,s=r.what);let[l,u]=t(c,s),d=i===`Extraction`?a===0?`Start`:`Round ${a} of ${e.stages}`:o===0?`Start`:`${s[0].toUpperCase()}${s.slice(1)} wash`;n.push({step:c,part:i,round:d,title:l,how:u})}};return r(oe(e),`Extraction`),r(le(e),`Washing`),n}(e),this.taskStart=this.sim.snapshot()}load(e,t=0){this.remember(),this.sim.restore(e),this.at=t,this.auto=[],this.notice=null,this.seen=new Set(e.events.map(e=>`${e.kind}:${e.where??``}`)),this.history=[xb(this.sim)],this.lastSample=this.sim.s.time,this.taskStart=this.sim.snapshot(),this.playing=!0,this.waiting=!1}remember(){this.undo.push({state:this.sim.snapshot(),at:this.at,history:this.history.length}),this.undo.length>60&&this.undo.shift()}get canUndo(){return this.undo.length>0}back(){let e=this.undo.pop();e&&(this.batch&&this.undo.length<=this.batch.depth?this.finish():(this.sim.restore(e.state),this.history=this.history.slice(0,e.history).filter(t=>t.time<=e.state.time),this.at=e.at,this.auto=[],this.notice=null,this.taskStart=this.sim.snapshot(),this.lastSample=e.state.time,this.seen=new Set(e.state.events.map(e=>`${e.kind}:${e.where??``}`))))}do(...e){(e.length!==1||e[0].type!==`stir`&&e[0].type!==`valve`||this.lastDrag!==e[0].type)&&this.remember(),this.lastDrag=e.length===1?e[0].type:``,this.auto=[],this.waiting=!1;for(let t of e)this.sim.command(t);this.playing=!0}lastDrag=``;released(){this.lastDrag=``}perform(e){this.remember(),this.auto=[...e],this.waiting=!1,this.refilled=e[0]?.id===`back`,this.autoAge=0,this.startAuto(),this.playing=!0}startAuto(){let e=this.auto[0];if(e){this.autoAge=0,this.since=null;for(let t of e.commands)this.sim.command(t);this.autoSpeed={stir:16,settle:14,feed:5,solvent:4,wash:10,gentle:20,stop:14,hard:12}[e.id]??8}}doTask(){let e=this.tasks[this.at];if(!e)return;let t=this.swapped(e);t?this.notice=t:this.perform([e.step])}swapped(e){let t=this.sim.layout(),n=e.step.commands.find(e=>e.type===`receiver`);if(!e.step.commands.some(e=>e.type===`autoDrain`&&e.mode===`boundary`)||n?.type!==`receiver`||t.heavy<.1||t.light<.1||n.id===`organic`==!t.heavyIsAqueous)return null;let r=t.heavyIsAqueous?e.part===`Washing`?`wash`:`aqueous`:`organic`;return{kind:`swapped`,title:`The layers have traded places`,text:`The ${t.heavyIsAqueous?`water`:`solvent`} is at the bottom now, because it is the heavier liquid. This step would send it to the ${Cb[n.id]}.`,recover:`Drain the lower layer into the ${Cb[r]} instead. Then empty the upper layer into its own bottle and skip the steps you have done.`,fix:{label:`Drain it into the right bottle`,steps:()=>[{id:`right`,commands:[{type:`receiver`,id:r},{type:`autoDrain`,mode:`boundary`}],until:e=>e.s.valve===0&&e.s.autoDrain===null,limit:900}]}}}get productIn(){let e=this.sim.s,t={vessel:e.vessel,...e.receivers};return Object.keys(t).reduce((e,n)=>t[n].org.product+t[n].aq.product>t[e].org.product+t[e].aq.product?n:e)}skip(){wb(this.tasks[this.at])&&(this.drained=this.sim.s.charged.solvent+this.sim.s.charged.water),this.at=Math.min(this.tasks.length,this.at+1),this.taskStart=this.sim.snapshot()}drainAgain(){this.refilled=!1;let e=this.sim.s;if(this.mistake||w(e.vessel.aq)<.1||w(e.vessel.org)<.1)return;let t=Math.min(this.at,this.tasks.length-1);for(;t>=0&&!wb(this.tasks[t]);){if([`feed`,`stir`,`settle`].includes(this.tasks[t].step.id))return;t--}t<1||t<this.at&&this.drained&&e.charged.solvent+e.charged.water>this.drained+.05||(this.at=ee(this.sim)?t:t-1,this.taskStart=this.sim.snapshot())}get rate(){if(!this.playing||this.untouched)return 0;let e=this.sim.s.popped?this.sim.s.events.findLast(e=>e.kind===`popped`):void 0;return e&&this.sim.s.time-e.time<2?1:this.auto.length>0?Math.max(this.speed,this.autoSpeed):this.speed}get untouched(){if(this.waiting)return!0;let e=this.sim.s;return e.charged.water+e.charged.solvent===0&&e.feeds.length===0&&e.rpmSet===0&&this.auto.length===0}advance(e){if(this.untouched)return 0;this.carry+=e*this.rate;let t=Math.min(400,Math.floor(this.carry/.05));this.carry-=t*.05;for(let e=0;e<t;e++){this.sim.step();let n=this.sim.s.feeds.some(e=>e.what in this.sim.s.receivers);this.returning&&!n&&this.drainAgain(),this.returning=n;let r=this.auto[0];r&&(this.autoAge+=.05,this.since===null&&(this.since=this.sim.s.time),r.until(this.sim,this.since)||this.autoAge>r.limit)&&(this.auto.shift(),r===this.tasks[this.at]?.step&&this.skip(),this.startAuto(),this.auto.length===0&&this.refilled&&this.drainAgain()),(this.sim.s.time-this.lastSample>=1||this.history.length===0)&&(this.history.push(xb(this.sim)),this.lastSample=this.sim.s.time,this.history.length>2e4&&this.history.splice(0,5e3)),(e%10==0||e===t-1)&&this.watch()}return t*.05}watch(){for(let e of this.sim.s.events){let t=`${e.kind}:${e.where??``}`;this.seen.has(t)||(this.seen.add(t),this.notice=n8(e.kind,e.where,this.sim,this.mistake?void 0:this.tasks[this.at]))}if(this.notice&&(this.notice.kind!==`emulsion`||this.sim.s.rpm>300)){let e=this.sim.s.events.findLast(e=>e.kind===this.notice.kind);e&&this.sim.s.time-e.time<.6&&(this.notice=n8(e.kind,e.where,this.sim,this.mistake?void 0:this.tasks[this.at]))}let e=this.tasks[this.at];e&&this.auto.length===0&&function(e,t,n){let r=t.s,i=t.layout(),a=r.feeds.length===0,o=r.valve===0&&r.autoDrain===null,s=e.step;switch(s.id){case`feed`:return a&&r.charged.product-n.charged.product>=.9*t.chem.solutes.product.feed;case`solvent`:return a&&r.charged.solvent-n.charged.solvent>=.85*t.chem.portion;case`wash`:return a&&r.charged.water-n.charged.water>=.6*t.chem.washVolume;case`stir`:{let e=w(r.vessel.aq),i=w(r.vessel.org);return e<.01||i<.01||r.time-n.time<5?!1:v.every(n=>{let a=t.D(n),o=r.vessel.aq[n]+r.vessel.org[n];return o<.02*r.charged[n]||Math.abs(r.vessel.org[n]/o-a*i/(a*i+e))<.01})}case`settle`:return ee(t);case`returnAqueous`:return a&&ot(r.receivers.aqueous)<.02;case`returnOrganic`:return a&&ot(r.receivers.organic)<.02;case`rag`:return o&&i.band<.012&&i.clearHeavy<.02;default:{let e=s.commands.some(e=>e.type===`autoDrain`&&e.mode===`all`);return o&&(e?i.total<.03:i.clearHeavy<.05&&i.heavy<.2)}}}(e,this.sim,this.taskStart)&&this.skip()}dismiss(){if(this.notice)for(let e of[...this.seen])e.startsWith(`${this.notice.kind}:`)&&this.seen.delete(e);this.sim.s.events=this.sim.s.events.filter(e=>e.kind!==this.notice?.kind),this.notice=null}begin(e){this.batch??={state:this.sim.snapshot(),at:this.at,history:this.history,depth:this.undo.length},this.load(e.setup(this.sim.chem),this.tasks.length),this.mistake=e,this.waiting=!0}make(){let e=this.mistake;e&&(this.waiting||this.begin(e),this.perform(e.act))}get hasBatch(){return this.batch!==null&&this.batch.state.charged.water+this.batch.state.charged.solvent>0}finish(){let e=this.batch;this.mistake=null,this.batch=null,e&&(this.load(e.state,e.at),this.history=e.history.length>0?e.history:this.history,this.undo.length=e.depth)}},i8={aqueous:`Water layer`,organic:`Solvent layer`,wash:`Spent washes`,rag:`Rag`},a8=class{element;refresh=[];constructor(e){let t=e.lab,n=t=>()=>{t(),e.changed()},r=()=>t().hasBatch?`Back to your batch`:`Back to the procedure`,i=Y(`div`,{class:`notice`,role:`alert`,hidden:!0}),a=null;this.refresh.push(()=>i.classList.toggle(`more`,i.scrollHeight-i.scrollTop-i.clientHeight>14)),this.refresh.push(()=>{let e=t().notice;if(e===a)return;let o=a;a=e,i.hidden=!e,e&&(o&&o.kind===e.kind&&i.childElementCount>0?g6(i.querySelector(`.what`),e.text):(i.classList.toggle(`good`,e.kind===`emulsionCleared`),i.replaceChildren(Y(`h2`,{},e.title),Y(`p`,{class:`what`},e.text),Y(`p`,{},Y(`b`,{},`What to do: `),e.recover),Y(`div`,{class:`row`},e.fix?Y(`button`,{class:`primary`,onclick:n(()=>{let n=e.fix;t().dismiss(),t().perform(n.steps(t().sim.chem))})},e.fix.label):null,Y(`button`,{onclick:n(()=>t().dismiss())},`Dismiss`),t().mistake?Y(`button`,{onclick:n(()=>t().finish())},r()):null))))});let o=Y(`p`,{class:`where-in`}),s=Y(`h2`),c=Y(`p`),l=Y(`button`,{class:`primary`,onclick:n(()=>t().doTask())},`Do this step for me`),u=Y(`button`,{onclick:n(()=>t().skip())},`Skip`),d=Y(`ol`,{class:`steps`}),f=Y(`details`,{class:`fold`},Y(`summary`,{},`All steps`),d),p=Y(`div`,{class:`procedure`},o,s,c,Y(`div`,{class:`row`},l,u)),m=``;this.refresh.push(()=>{let e=t(),n=`${e.at}/${e.tasks.length}/${e.mistake?.id??``}/${e.auto.length>0}/${e.notice!==null}/${e.sim.chem.id}`;if(n===m)return;m=n;let i=e.tasks[e.at],a=e.mistake;if(f.hidden=!!a,a)g6(o,`Try a mistake`),g6(s,a.title),g6(c,a.ask),g6(l,`Make the mistake for me`),g6(u,r());else{g6(o,i?`${i.part}. ${i.round}`:`Done`);let t=e.productIn,n=i||t===`organic`?``:e.sim.s.charged.product<=0?`nothing was extracted`:t===`vessel`?`still in the vessel`:t===`waste`?`in the waste`:t===`spill`?`on the bench`:`in the ${Cb[t]}`;g6(s,i?i.title:n===``?`Your product is in the solvent bottle`:e.sim.s.charged.product<=0?`No product went in`:`Most of your product is ${n}`),g6(c,i?i.how:n===``?`Next in a real lab: a drying agent takes out the last water, then you filter and evaporate the solvent. Start over to run it again.`:`It is not in the solvent bottle, where it should be. Step back to the point where it went another way, or start over.`),g6(l,e.auto.length>0?`Working…`:`Do this step for me`),g6(u,`Skip`)}l.hidden=!a&&!i,l.style.visibility=u.style.visibility=a&&e.notice!==null?`hidden`:``,u.hidden=!a&&!i,l.disabled=e.auto.length>0,d.replaceChildren(...e.tasks.map((t,n)=>Y(`li`,{class:n<e.at?`done`:n===e.at?`now`:``,...n===e.at?{"aria-current":`step`}:{}},`${t.round}: ${t.title.toLowerCase()}`)))}),l.addEventListener(`click`,n=>{t().mistake&&(n.stopImmediatePropagation(),t().make(),e.changed())},{capture:!0}),u.addEventListener(`click`,n=>{t().mistake&&(n.stopImmediatePropagation(),t().finish(),e.changed())},{capture:!0});let h=Y(`select`,{id:`add-what`,onchange:()=>y()}),g=Y(`input`,{type:`number`,id:`add-volume`,min:.1,max:7.5,step:.1,value:4}),_=Y(`select`,{id:`add-rate`},Y(`option`,{value:String(se)},`slowly`),Y(`option`,{value:`0.08`,selected:!0},`steadily`),Y(`option`,{value:`0.25`},`quickly`)),v=Y(`button`,{class:`primary`,onclick:n(()=>{let e=t();e.sim.s.feeds.length>0?e.do({type:`stopFeeds`}):e.do({type:`charge`,what:h.value,volume:Math.min(10,Math.max(0,Number(g.value)||0)),rate:Number(_.value)})})},`Add`),y=()=>{let e=t().sim.chem;g.value=String(Number(({feed:e.feedVolume,solvent:e.portion,extract:3}[h.value]??e.washVolume).toFixed(2))),_.value=h.value===`bicarbonate`?String(se):h.value===`feed`?`0.25`:`0.08`},b=``,x;this.refresh.push(()=>{let e=t().sim.chem;if(b!==e.solvent.name+e.portion){b=e.solvent.name+e.portion;let t=h.value||`feed`;h.replaceChildren(...[[`feed`,`Feed (water with product)`],[`solvent`,e.solvent.name],[`water`,`Water`],[`bicarbonate`,`Bicarbonate solution, 5%`],[`brine`,`Brine`],[`extract`,`Solvent already holding product`]].map(([e,t])=>Y(`option`,{value:e},t))),h.value=t,y()}let n=t().mistake?void 0:t().tasks[t().at];if(n!==x){x=n;let e=n?.step.commands.find(e=>e.type===`charge`);e?.type===`charge`&&(h.value=e.what,y())}g6(v,t().sim.s.feeds.length>0?`Stop adding`:`Add`)});let S=(e,r,i,a,o,s,c)=>{let l=Y(`output`,{for:e}),u=Y(`input`,{type:`range`,id:e,min:0,max:i,step:a,value:0,oninput:n(()=>s(Number(u.value))),onchange:()=>t().released()});return this.refresh.push(()=>{let e=c();(document.activeElement!==u||Math.abs(Number(u.value)-e)>a)&&(u.value=String(e)),u.setAttribute(`aria-valuetext`,o(e)),g6(l,o(e))}),Y(`div`,{class:`control`},Y(`label`,{for:e},r),l,u)},C=S(`stir`,`Stirrer`,450,10,e=>`${Math.round(e)} rpm`,e=>t().do({type:`stir`,rpm:e}),()=>t().sim.s.rpmSet),w=S(`valve`,`Drain valve`,1,.01,e=>e===0?`closed`:`${Math.round(e*100)}% open`,e=>t().do({type:`valve`,open:e}),()=>t().sim.s.valve),T=Y(`button`,{role:`switch`,class:`switch`,"aria-checked":`true`,id:`vent`,onclick:n(()=>t().do({type:`vent`,open:!t().sim.s.ventOpen}))}),E=Y(`button`,{onclick:n(()=>t().do({type:`reseat`}))},`Put the stopper back`);this.refresh.push(()=>{let e=t().sim.s.ventOpen;T.setAttribute(`aria-checked`,String(e)),g6(T,e?`Open`:`Shut`),E.hidden=!t().sim.s.popped});let D=tt.map(r=>{let i=Y(`span`,{class:`amount`}),a=Y(`input`,{type:`radio`,name:`bottle`,id:`bottle-${r}`,value:r,onchange:n(()=>t().do({type:`receiver`,id:r}))}),o=(e,t)=>Y(`button`,{"aria-label":`${e}: ${i8[r]}`,onclick:n(t)},e),s=o(`Return`,()=>t().do({type:`return`,from:r,rate:.12})),c=o(`Test`,()=>e.test(r)),l=o(`Discard`,()=>t().do({type:`discard`,from:r}));return this.refresh.push(()=>{let e=ot(t().sim.s.receivers[r]);g6(i,e<5e-4?`empty`:`${e.toFixed(2)} L`),a.checked=t().sim.s.receiver===r,s.disabled=c.disabled=l.disabled=e<5e-4}),Y(`div`,{class:`bottle`},a,Y(`label`,{for:`bottle-${r}`},i8[r]),i,Y(`div`,{class:`row`},s,c,l))}),O=Y(`button`,{onclick:n(()=>t().do({type:`retrieve`,to:t().sim.s.receiver}))},`Fetch waste back into this bottle`);this.refresh.push(()=>{O.hidden=ot(t().sim.s.receivers.waste)<5e-4});let k=Y(`select`,{id:`solvent`,onchange:()=>k.value===`custom`?e.custom():e.solvent(k.value)},Y(`option`,{value:`ethylAcetate`},`Ethyl acetate (floats on water)`),Y(`option`,{value:`dichloromethane`},`Dichloromethane (sinks in water)`),Y(`option`,{value:`custom`},`Custom`)),A=Y(`button`,{onclick:e.custom},`Edit values`),j=Y(`p`,{class:`fine`},`Not shown here: strong base breaks real ethyl acetate down, over hours at pH 11 and within minutes from pH 12.`),M=Y(`input`,{type:`checkbox`,id:`hold-ph`,onchange:n(()=>t().do({type:`setPH`,pH:M.checked?Number(N.value):null}))}),N=Y(`input`,{type:`range`,id:`ph`,min:1,max:13,step:.1,value:4.2,"aria-label":`pH of the water`,oninput:n(()=>{M.checked=!0,t().do({type:`setPH`,pH:Number(N.value)})})}),ee=Y(`output`,{for:`ph`});this.refresh.push(()=>{let e=t().sim.s;k.value=t().sim.chem.id,A.hidden=t().sim.chem.id!==`custom`,M.checked=e.bufferPH!==null,j.hidden=t().sim.chem.solvent.name!==`Ethyl acetate`,e.bufferPH!==null&&(N.value=String(e.bufferPH)),g6(ee,e.bufferPH===null?`not set`:e.bufferPH.toFixed(1))});let te=Eb.map(r=>Y(`button`,{class:`wide`,onclick:()=>{n(()=>t().begin(r))(),e.look(r.id===`vent`?`lid`:r.id===`discard`?`whole`:`vessel`),s.tabIndex=-1,s.focus(),this.element.parentElement&&(this.element.parentElement.scrollTop=0)}},r.title)),P=(e,...t)=>Y(`fieldset`,{},Y(`legend`,{},e),...t);this.element=Y(`section`,{class:`panel lab-panel`,id:`controls`,"aria-label":`Lab controls`},Y(`div`,{class:`notice-place`},i),p,Y(`div`,{class:`lab`},f,P(`Add liquid`,Y(`label`,{for:`add-what`,class:`sr`},`Liquid`),h,Y(`div`,{class:`row add`},Y(`label`,{for:`add-volume`,class:`sr`},`Liters`),g,Y(`span`,{},`L`),Y(`label`,{for:`add-rate`,class:`sr`},`Speed of adding`),_,v)),P(`Stir and drain`,C,w,Y(`div`,{class:`row`},Y(`button`,{onclick:n(()=>t().do({type:`valve`,open:0}))},`Close valve`),Y(`button`,{onclick:n(()=>t().do({type:`autoDrain`,mode:`boundary`}))},`Drain to the boundary`)),Y(`div`,{class:`control inline`},Y(`label`,{for:`vent`},`Vent`),T),E),P(`Bottle under the valve`,...D,O,Y(`div`,{class:`row`},Y(`span`,{class:`fine`},`Not sure which layer is which?`),Y(`button`,{onclick:()=>e.test(`top`)},`Test top layer`),Y(`button`,{onclick:()=>e.test(`bottom`)},`Test bottom layer`))),P(`Chemistry`,Y(`label`,{for:`solvent`},`Solvent`),k,A,Y(`div`,{class:`control`},Y(`span`,{class:`check`},M,Y(`label`,{for:`hold-ph`},`Hold the water at a set pH`)),ee,N),j),P(`What can go wrong`,Y(`p`,{class:`fine`},`Each one sets up the rig, lets you make the mistake, and shows how to recover. Your own batch waits for you.`),...te),T6()))}update(){for(let e of this.refresh)e()}},o8={droplet:`Look at a droplet up close`,"compare-portions":`Compare the two side by side`,"compare-goals":`See both side by side`,lab:`Try it yourself in the free lab`},s8=class{element;body=Y(`div`,{class:`caption`,"aria-live":`polite`});back;next;hooks;solvent;constructor(e){this.hooks=e,this.back=Y(`button`,{onclick:()=>e.step(-1)},`Back`),this.next=Y(`button`,{class:`primary`,onclick:()=>e.step(1)},`Next`),this.solvent=Y(`select`,{id:`lesson-solvent`,onchange:()=>e.solvent(this.solvent.value)},Y(`option`,{value:`ethylAcetate`},`Ethyl acetate, floats`),Y(`option`,{value:`dichloromethane`},`Dichloromethane, sinks`)),this.element=Y(`section`,{class:`panel lesson`,id:`controls`,"aria-label":`Lesson`},this.body,T6(),Y(`div`,{class:`row lesson-solvent`},Y(`label`,{for:`lesson-solvent`},`Lesson uses`),this.solvent),Y(`div`,{class:`row nav`},this.back,this.next))}show(e,t,n,r,i,a){let o=e.predict,s=o?i.get(o.id):void 0,c=e.reveal?a.find(t=>t.predict?.id===e.reveal.id)?.predict:void 0,l=e.reveal?i.get(e.reveal.id):void 0,u=c&&l===c.answer;this.body.replaceChildren(Y(`p`,{class:`where-in`},`Chapter ${r.n} of ${r.of}: ${e.chapter}`),Y(`h2`,{class:e.warn?`warn`:``},e.title),...e.reveal&&c?[Y(`div`,{class:`reveal`},Y(`p`,{},Y(`b`,{},l===void 0?c.question:u?`You guessed it: ${c.options[c.answer].toLowerCase()}.`:`You guessed “${c.options[l].toLowerCase()}”. The answer: ${c.options[c.answer].toLowerCase()}.`)),Y(`p`,{},e.reveal.text))]:[],Y(`p`,{class:`say`,html:e.text.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/\*([^*]+)\*/g,`<dfn>$1</dfn>`)}),...o?[Y(`fieldset`,{class:`predict`},Y(`legend`,{},o.question),...o.options.map((e,t)=>Y(`button`,{class:`option`,"aria-pressed":String(s===t),onclick:()=>this.hooks.answer(o.id,t)},e)),Y(`p`,{class:`fine`},s===void 0?`Pick one to go on. There is no score.`:`Noted. Watch what happens.`))]:[],...e.figure?[e.figure===`portions`?Y(`div`,{class:`bars`,role:`img`,"aria-label":bt().map(e=>`${e.n} portions: ${_6(e.share,1)}`).join(`, `)},...bt().map(e=>Y(`div`,{},Y(`span`,{},`${e.n} × ${Number((3/e.n).toFixed(1))} L`),Y(`i`,{style:`width:${(e.share*100).toFixed(1)}%`}),Y(`b`,{},_6(e.share,1)))),Y(`p`,{class:`fine`},`Product extracted, calculated for a perfect separation. Same 3 L of solvent each time.`)):Y(`table`,{class:`recap`},Y(`thead`,{},Y(`tr`,{},Y(`td`),Y(`th`,{scope:`col`},`Extraction`),Y(`th`,{scope:`col`},`Washing`))),Y(`tbody`,{},Y(`tr`,{},Y(`th`,{scope:`row`},`What moves`),Y(`td`,{},`Product`),Y(`td`,{},`Impurities`)),Y(`tr`,{},Y(`th`,{scope:`row`},`What you keep`),Y(`td`,{},`The liquid it moved into`),Y(`td`,{},`The liquid they left`)),Y(`tr`,{},Y(`th`,{scope:`row`},`What you add`),Y(`td`,{},`Fresh solvent`),Y(`td`,{},`Fresh water, bicarbonate, brine`))))]:[],...(e.jumps??[]).map(e=>Y(`button`,{class:`wide`,onclick:()=>this.hooks.jump(e)},o8[e]))),this.back.disabled=t===0,this.next.textContent=o&&s===void 0?`Skip the question`:t===n-1?`Watch again`:`Next`}},c8=new Set([`coupling`,`bearing`,`shaft`,`clamp`,`gauge`,`vent`,`probe`]),l8=class{card=Y(`aside`,{class:`part-card`,hidden:!0,"aria-live":`polite`});tags=Y(`div`,{class:`tags`,hidden:!0});hover=Y(`div`,{class:`hover-tag`,hidden:!0,"aria-hidden":`true`});chosen=null;labels=new Map;stage;more=Y(`button`,{class:`more-names`,hidden:!0,onclick:()=>this.hooks.closer()},`${c8.size} more on the lid`);hooks;constructor(e,t){this.stage=e,this.hooks=t;for(let e of l6){let t=Y(`button`,{class:`tag`,onclick:()=>this.choose(e)},c6[e].name),n=Y(`i`,{class:`leader`});this.labels.set(e,{tag:t,line:n})}this.tags.append(...[...this.labels.values()].map(e=>e.line),...[...this.labels.values()].map(e=>e.tag),this.more)}choose(e){let t=[...this.card.querySelectorAll(`button`)].indexOf(document.activeElement),n=this.chosen;this.chosen=e,this.stage.rig.highlight(e),this.card.hidden=e===null;for(let[t,n]of this.labels)n.tag.setAttribute(`aria-pressed`,String(t===e));if(e===null){t>=0&&n&&this.labels.get(n).tag.focus(),this.hooks.changed();return}let r=c6[e],i=t=>()=>this.choose(l6[(l6.indexOf(e)+t+l6.length)%l6.length]);this.card.replaceChildren(Y(`header`,{},Y(`h2`,{},r.name),Y(`button`,{class:`quiet`,onclick:()=>this.choose(null)},`Close`)),Y(`p`,{class:`material`},r.material),Y(`p`,{},r.purpose),...r.why?[Y(`p`,{class:`fine`},r.why)]:[],Y(`div`,{class:`row`},Y(`button`,{onclick:i(-1)},`Previous part`),Y(`button`,{onclick:i(1)},`Next part`))),this.hooks.changed(),t>=0&&this.card.querySelectorAll(`button`)[t].focus();let a=this.stage.locate(e),o=this.stage.size;(!a||a.x<8||a.x>o.x-8||a.y<8||a.y>o.y-60)&&this.hooks.reveal()}placeCard(e){let t=this.chosen&&this.stage.locate(this.chosen);if(!t||e<600)return;let n=this.card.classList.contains(`left`),r=this.card.offsetWidth+40,i=this.card.offsetTop+this.card.offsetHeight+20;t.y<i&&(n?t.x<r:t.x>e-r)&&this.card.classList.toggle(`left`,!n)}layout(e,t){if(this.placeCard(e),this.tags.hidden)return;this.stage.findSpots();let n=e<600,r=n&&this.stage.view===`whole`&&this.stage.explodeGoal===0&&this.chosen===null;this.more.hidden=!r;let i=[];for(let n of l6){let a=this.stage.locate(n),o=!(r&&c8.has(n))&&(this.chosen===null?!this.stage.covered.has(n):this.chosen===n)&&a!==null&&a.x>0&&a.x<e&&a.y>0&&a.y<t,s=this.labels.get(n);s.tag.hidden=s.line.hidden=!o,o&&i.push({id:n,p:a})}i.sort((e,t)=>e.p.x-t.p.x);let a=this.chosen===null?Math.ceil(i.length/2):Number(n?i[0]&&i[0].p.x<e/2:!this.card.classList.contains(`left`)),o=(i,a)=>{i.sort((e,t)=>e.p.y-t.p.y);let o=Math.max(n?21:24,Math.min(46,(t-(r&&!a?158:118)-(a?30:12))/i.length)),s=a?42:12,c=t-(r&&!a?114:74),l=i.map(({p:e},t)=>{let n=Math.max(s,Math.min(e.y-11,c-(i.length-1-t)*o-22));return s=n+o,n}),u=new Map(i.map(({id:e})=>[e,this.labels.get(e).tag.offsetWidth+10])),d=(t,n)=>Math.hypot(i[t].p.x-(a?u.get(i[t].id):e-u.get(i[t].id)),i[t].p.y-l[n]-11);for(let e=0,t=!0;t&&e<12;e++){t=!1;for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++)d(e,e)+d(n,n)>d(n,e)+d(e,n)+1&&([i[e],i[n]]=[i[n],i[e]],t=!0)}i.forEach(({id:t,p:n},r)=>{let i=this.labels.get(t),o=l[r],s=i.tag.offsetWidth,c=a?10:e-s-10;i.tag.style.transform=`translate(${c}px, ${o}px)`;let u=a?c+s:c,d=o+11;i.line.style.transform=`translate(${u}px, ${d}px) rotate(${Math.atan2(n.y-d,n.x-u)}rad)`,i.line.style.width=`${Math.hypot(n.x-u,n.y-d)}px`})};o(i.slice(0,a),!0),o(i.slice(a),!1)}point(e,t,n){this.hover.hidden=e===null,e!==null&&(g6(this.hover,c6[e].name),this.hover.style.transform=`translate(${t+14}px, ${n+14}px)`)}},u8=-.66,d8=class{element=Y(`div`,{class:`layer-tags`,"aria-hidden":`true`});rows=[``,`Mixed`,``].map(e=>({tag:Y(`b`,{},e),line:Y(`i`,{class:`leader`}),dot:Y(`i`,{class:`dot`})}));stage;constructor(e){this.stage=e,this.element.append(...this.rows.map(e=>e.line),...this.rows.map(e=>e.dot),...this.rows.map(e=>e.tag))}edge(e,t=.6){let n=this.stage.rig.vessel.profile.radiusAt(e)*.93;if(this.stage.cut)return m8.set(-n,e,0);let r=this.stage.camera.matrixWorld.elements,i=Math.hypot(r[0],r[2])||1,[a,o]=[r[0]/i,r[2]/i];return m8.set((-a*Math.cos(t)-o*Math.sin(t))*n,e,(-o*Math.cos(t)+a*Math.sin(t))*n)}inFront(e,t,n){if(this.stage.cut)return!0;let{profile:r}=this.stage.rig.vessel;f8.copy(this.stage.camera.position).sub(e).normalize().multiplyScalar(.03),p8.copy(e);let i=this.stage.rig.vessel.uniforms.uTop.value,a=!1;for(let e=0;e<160;e++){let e=p8.y<i&&p8.y>r.bottom&&Math.hypot(p8.x,p8.z)<r.radiusAt(p8.y)+.12;if(e&&a||e&&(p8.y<t||p8.y>n))return!1;a||=!e,p8.add(f8)}return!0}layout(e,t,n,r){if(this.element.hidden=!t,!t)return;let i=e.layout(),a=this.stage.rig.vessel.uniforms,o=this.stage.rig.vessel.profile.bottom,[s,c]=[a.uBand.value.x,a.uBand.value.y],l=a.uTop.value,u=i.band<.1,d=e=>i.band<1e-4?0:u?.06:a.uSplit.value===e?0:.1,f=[[i.heavyIsAqueous?`Solvent`:`Water`,c+d(c),l],[u?`Rag`:e.s.emulsion>.5?`Emulsion`:`Mixed`,s,c],[i.heavyIsAqueous?`Water`:`Solvent`,o,s-d(s)]],p=-99;f.forEach(([e,t,a],o)=>{let{tag:s,line:c,dot:l}=this.rows[o],d=null,f=o===1&&u,m=f?.95:.6,h=!u&&o===2&&a<.1,g=i.total>.05&&a>t&&!h?this.stage.project(this.edge(t)):null,_=g&&this.stage.project(this.edge(a));if(g&&_&&Math.hypot(g.x-_.x,g.y-_.y)>(f?2:6)){let e=((a>.25?Math.max(t,.12):t)+a)/2,i=Array.from({length:15},(e,n)=>t+(n+.5)/15*(a-t)).sort((t,n)=>Math.abs(t-e)-Math.abs(n-e));for(let o of f?[t-.025,t,e]:[e,...i]){if(o<u8||!this.inFront(this.edge(o,m),f?t-.09:t,f?a+.04:a))continue;let e=this.stage.project(this.edge(o,m));if(e&&e.y>50&&e.y<r-60&&e.x>0&&e.x<n){d=e;break}}}if(s.hidden=c.hidden=l.hidden=!d,!d)return;g6(s,e);let v=Math.max(d.y,p+25);p=v;let y=Math.max(6+s.offsetWidth,d.x-30);s.style.transform=`translate(${y-s.offsetWidth}px, ${v-12}px)`,l.style.transform=`translate(${d.x-3.5}px, ${d.y-3.5}px)`,c.style.transform=`translate(${y}px, ${v}px) rotate(${Math.atan2(d.y-v,d.x-y)}rad)`,c.style.width=`${Math.hypot(d.x-y,d.y-v)}px`})}},f8=new U,p8=new U,m8=new U,h8=class{element;card;above=Y(`b`,{class:`side above`});below=Y(`b`,{class:`side below`});note=Y(`p`,{class:`fine`});rows;constructor(e){this.rows={};let t=Y(`div`,{class:`traffic`},Y(`span`),Y(`span`,{class:`head`},`into solvent`),Y(`span`,{class:`head`},`back to water`));for(let e of v){let n=Y(`i`,{class:`flow ${e}`}),r=Y(`i`,{class:`flow ${e}`}),i=Y(`span`),a=Y(`span`);this.rows[e]={into:i,back:a,a:n,b:r},t.append(Y(`span`,{class:`who`},mb(e),db[e]),Y(`div`,{},n,i),Y(`div`,{},r,a))}this.card=Y(`div`,{class:`traffic-card`},Y(`header`,{},Y(`h2`,{},`Crossing, all droplets together`),Y(`button`,{class:`quiet`,onclick:e},`Back to the vessel`)),t,this.note),this.element=Y(`div`,{class:`droplet`,hidden:!0},this.above,this.below,this.card)}update(e,t,n){g6(this.above,t?`Water`:`Solvent`),g6(this.below,t?`Solvent, inside the droplet`:`Water, inside the droplet`);let r=1e-9,i=v.map(t=>[t,e.flux(t)]);for(let[,e]of i)r=Math.max(r,e.toOrganic,e.toWater);let a=!1;for(let[e,t]of i){let n=this.rows[e];n.a.style.width=`${60*t.toOrganic/r}%`,n.b.style.width=`${60*t.toWater/r}%`,g6(n.into,`${v6(t.toOrganic*1e3,2)} mmol/s`),g6(n.back,`${v6(t.toWater*1e3,2)} mmol/s`);let i=Math.max(t.toOrganic,t.toWater);i>.001*r&&Math.abs(t.toOrganic-t.toWater)>.03*i&&(a=!0)}r<=1e-8?g6(this.note,`Nothing is crossing: there is only one liquid in the vessel, or nothing dissolved in it.`):g6(this.note,[a?`Something is crossing more one way than the other, so the amounts are still changing.`:`Equal traffic both ways. Nothing has stopped, yet the amounts no longer change. This is equilibrium.`,n?`Ringed molecules are the acid’s salt: charged, so they stay in the water.`:``,t?``:`There is less water than solvent now, so the water is the liquid in droplets.`].filter(Boolean).join(` `))}},g8=class{element;play;range;marks=Y(`div`,{class:`marks`,"aria-hidden":`true`});chapters;time=Y(`span`,{class:`time`});total=1;constructor(e){this.play=Y(`button`,{class:`play`,onclick:e.toggle,"aria-label":`Play`}),this.range=Y(`input`,{type:`range`,min:0,max:1e3,step:1,value:0,"aria-label":`Position`,oninput:()=>e.seek(Number(this.range.value)/1e3*this.total)}),this.chapters=Y(`select`,{"aria-label":`Chapter`,onchange:()=>e.seek(Number(this.chapters.value)+.01)}),this.element=Y(`div`,{class:`transport`},this.play,this.chapters,Y(`div`,{class:`scale`},this.marks,this.range),this.time)}setMarks(e,t){this.total=t,this.marks.replaceChildren(...e.map(e=>Y(`i`,{class:e.major?`major`:``,style:`left:${100*e.at/t}%`})));let n=e.filter(e=>e.major);this.chapters.replaceChildren(...n.map((e,t)=>Y(`option`,{value:e.at},`${t+1}. ${e.label}`))),this.chapters.hidden=n.length<2}update(e,t,n){let r=String(Math.round(e/this.total*1e3));this.range.value!==r&&(this.range.value=r),this.range.style.setProperty(`--at`,`${100*e/this.total}%`),this.range.setAttribute(`aria-valuetext`,`${n}, ${y6(e)} of ${y6(this.total)}`),this.play.setAttribute(`aria-label`,t?`Pause`:`Play`),this.play.dataset.state=t?`playing`:`paused`,g6(this.time,`${y6(e)} / ${y6(this.total)}`);let i=``;for(let t of this.chapters.options)Number(t.value)<=e+.02&&(i=t.value);i&&this.chapters.value!==i&&document.activeElement!==this.chapters&&(this.chapters.value=i)}},_8=(e,t)=>{let n=e=>({feed:.8,solvent:.7,stir:1.2,settle:1.2,drainAqueous:1,rag:.4,drainOrganic:.7,returnAqueous:.6})[e.id]??1,r=e.reduce((e,t)=>e+n(t),0);return e.map(e=>({commands:e.commands,until:e.until,limit:e.limit,wall:t*n(e)/r}))},v8=[[`whole`,`Whole rig`],[`vessel`,`Vessel`],[`boundary`,`Boundary`],[`valve`,`Valve`],[`lid`,`Lid`],[`bottles`,`Bottles`]],y8=class{mode=`lesson`;shown={...wy};stage;lab;lesson;compare=null;droplet=!1;resume=!1;frames=0;compareScenes={};molecules;host;stageBox;side;labPanel;lessonPanel;comparePanel;data;parts;drop;layers;transport;labBar;speedTag=Y(`p`,{class:`speed-tag`});toolbar;tools;viewButtons=new Map;viewSelect=Y(`select`,{class:`view-select`,"aria-label":`Camera`});back=`vessel`;pickedAt=null;tabs;veil=Y(`div`,{class:`veil`});labRefresh=[];last=0;sinceUi=1;motionQuery=matchMedia(`(prefers-reduced-motion: reduce)`);constructor(e){this.host=e;let t=Y(`canvas`,{tabindex:0,"aria-label":`3D view of the vessel. Arrow keys turn it, plus and minus zoom. The parts list names every part.`});this.stageBox=Y(`div`,{class:`stage`},t),e.append(this.stageBox),this.stage=new m6(t,this.stageBox),this.molecules=new d3(this.stage.pipe.environment),this.lab=new r8(g.ethylAcetate()),this.lesson=this.makeLesson(`ethylAcetate`),this.lessonPanel=new s8({answer:(e,t)=>this.answer(e,t),step:e=>this.stepLesson(e),jump:e=>this.jump(e),solvent:e=>this.setLessonSolvent(e)}),this.labPanel=new a8({lab:()=>this.lab,solvent:e=>this.resetLab(g[e]()),changed:()=>{this.sinceUi=1,this.followLab()},custom:()=>function(e,t){let n=structuredClone(e);n.id=`custom`,n.label=`Custom`;let r=(e,t,n,r,i,a,o=``)=>{let s=`f-${e.replace(/\W+/g,`-`).toLowerCase()}`,c=Y(`input`,{type:`number`,id:s,value:t,min:n,max:r,step:i,required:!0,onchange:()=>a(Math.min(r,Math.max(n,Number(c.value))))});return Y(`div`,{class:`field`},Y(`label`,{for:s},e),c,o?Y(`small`,{},o):null)},i=n.solutes,a=Y(`input`,{type:`checkbox`,id:`real`,onchange:()=>n.realSolubility=a.checked});a.checked=n.realSolubility;let o=()=>n.feedVolume+n.portion,s=Y(`p`,{class:`fine`,role:`status`});return b6(`custom-title`,`Custom chemistry`,Y(`form`,{method:`dialog`,novalidate:!0,onsubmit:e=>{o()>7.5?(e.preventDefault(),s.textContent=`Feed and one portion come to ${o().toFixed(1)} L. The working limit is 7.5 L.`):(n.solvent.name=`Custom solvent`,t(n))}},Y(`div`,{class:`fields`},r(`Product K`,i.product.K,.01,100,.01,e=>i.product.K=e),r(`Impurity K`,i.impurity.K,.01,100,.01,e=>i.impurity.K=e),r(`Acid K`,i.acid.K,.01,100,.01,e=>i.acid.K=e,`for the uncharged form`),r(`Acid pKa`,i.acid.pKa??4.756,0,14,.01,e=>i.acid.pKa=e),r(`Feed, L`,n.feedVolume,1,6.5,.1,e=>n.feedVolume=e),r(`Solvent per portion, L`,n.portion,.2,5,.1,e=>n.portion=e),r(`Extractions`,n.stages,1,6,1,e=>n.stages=Math.round(e)),r(`Wash volume, L`,n.washVolume,.2,3,.1,e=>n.washVolume=e),r(`Solvent density, kg/L`,n.solvent.density,.6,1.6,.001,e=>n.solvent.density=function(e,t){let n=e=>[`feed`,`bicarbonate`,`brine`].every(n=>Math.abs(e-T(M(n,{...t,solvent:{...t.solvent,density:e}}),t,1))>=.03);for(let t=0;t<.3;t+=.001)for(let r of[e+t,e-t])if(n(r))return Number(r.toFixed(4));return e}(e,n),`sinks in water above 1, in brine above 1.2`),r(`Vapor pressure, bar`,Number((n.solvent.vapor*1.01325).toFixed(2)),0,.9,.01,e=>n.solvent.vapor=e/1.01325,`at 25 °C`),r(`Surface tension, mN/m`,Number((n.solvent.tension*1e3).toFixed(1)),1,60,.1,e=>n.solvent.tension=e/1e3)),Y(`p`,{class:`check`},a,Y(`label`,{for:`real`},`Let water and solvent dissolve in each other for real`)),Y(`p`,{class:`fine`},`A density within 0.03 of water, bicarbonate solution or brine is moved away from it, because those layers would never separate. Four liters of fresh water can swallow about 0.4 L of ethyl acetate.`),s,Y(`div`,{class:`row`},Y(`button`,{class:`primary`,type:`submit`},`Use these and start over`))))}(this.lab.sim.chem.id===`custom`?this.lab.sim.chem:{...g.custom()},e=>this.resetLab(e)),test:e=>this.testLayer(e),look:e=>{this.setDroplet(!1,!0),this.pickedAt=null,this.stage.setView(this.stage.explodeGoal>0?`exploded`:e),this.syncTools()}}),this.comparePanel=new ub({change:()=>this.loadCompare(),front:()=>this.compare?.scene.face(),sim:()=>this.compare?.left??null}),this.data=new yb(()=>this.sim,()=>this.shown,e=>this.toggleColor(e)),this.parts=new l8(this.stage,{closer:()=>this.look(`lid`),reveal:()=>{this.stage.setView(this.stage.explodeGoal>0?`exploded`:`whole`),this.syncTools()},changed:()=>this.placeCounters()}),this.layers=new d8(this.stage),this.drop=new h8(()=>this.setDroplet(!1)),this.transport=new g8({toggle:()=>this.togglePlay(),seek:e=>this.seek(e)});let n=(e,t)=>Y(`button`,{class:`tab`,onclick:()=>this.setMode(e)},t);this.tabs={lesson:n(`lesson`,`Guided lesson`),lab:n(`lab`,`Free lab`),compare:n(`compare`,`Compare`)};let r=Y(`select`,{id:`quality`,onchange:()=>this.stage.setQuality(r.value)},Y(`option`,{value:`high`},`High`),Y(`option`,{value:`medium`},`Medium`),Y(`option`,{value:`low`},`Low`)),i=new URLSearchParams(location.search).get(`quality`);(i===`high`||i===`medium`||i===`low`)&&(r.value=i),this.stage.setQuality(r.value);let a=Y(`header`,{class:`top`},Y(`h1`,{},`Extraction and washing`,Y(`small`,{},` in a 10 L vessel`)),Y(`nav`,{class:`tabs`,"aria-label":`Mode`},this.tabs.lesson,this.tabs.lab,this.tabs.compare),Y(`div`,{class:`row end`},Y(`label`,{for:`quality`},`Picture`),r,Y(`button`,{onclick:()=>function(e){b6(`about-title`,`About this model`,Y(`p`,{},Y(`b`,{},`This is a teaching model. `),`It does not replace your lab’s own procedures, risk assessment or training.`),Y(`h3`,{},`Safety`),x6(...e.solvent.hazards,`Wear splash goggles, a lab coat and gloves chosen for the solvent. Work in a fume hood with its front window down.`,`Glass vessels of this size are made for little or no pressure. Published limits for similar ones run from none at all to about 0.5 bar. Keep the vent open whenever gas can form.`,`Bicarbonate and acid make carbon dioxide. Add it slowly, with the vent open and the stirrer already mixing both layers, so it reacts as it goes in. Most of the gas comes when the layers mix, not when the liquid is added.`,`Solvent and wash bottles are chemical waste. Label them, and never pour them down a sink.`),Y(`h3`,{},`What is simplified`),x6(`The product and the water-soluble impurity are invented. Their values (K of 4 and 0.25, molar masses) are illustrative. With ethyl acetate the acid is acetic acid; its K of 1.0 is our estimate, rounded from measurements in stronger solutions. No measured value was found for dichloromethane, so there the acid is an invented one with the same numbers.`,`Colors are false. Real solutes like these are colorless. Color in the narrow sight glass is deepened so the boundary can be seen.`,`Each solute keeps one K at every concentration, at a fixed 25 °C.`,`The feed and every wash are already saturated with solvent, and the solvent with water, so layer volumes hold steady. With fresh water and ethyl acetate, the first liter would leave a layer of only about 0.6 L and extract about a third of the product, not half. “Custom” in the free lab has a switch for real mutual solubility.`,`Salt pushing solutes out of water (“salting out”) uses estimated constants.`,`Pressure counts air, carbon dioxide and solvent vapor at 25 °C. No carbon dioxide stays dissolved for long, and how fast solvent evaporates is an estimate. The solvent that turns to vapor, a few milliliters, is not taken off the layers. The stopper lifting at 0.25 bar, and how fast liquid is thrown out, are estimates. They take the stopper to be clipped down and the wash to be pumped in. A loose stopper lifts far sooner, and gas would bubble back up through an open funnel.`,`Droplets share one average size at any moment and are treated as hard spheres. The size constant is an estimate.`,`Bicarbonate takes the acid one way only. In truth a trace, near a thousandth of it, would stay in the solvent.`,`The liquid in the sight glass is stirred along with the rest. In a real vessel that plug hardly mixes.`,`Nothing reacts in the bottles. In a real lab the acid wash and leftover bicarbonate would go on making gas in the spent washes.`,`Merging, emulsions, foam, the rag and the speed of transfer are simplified and tuned to realistic times, not predicted.`,`The 75% fill limit is a rule of thumb. Makers often allow more for liquid that is not being stirred.`,`Bicarbonate is assumed to thicken water as much as table salt does. How freely the drain flows, and the point where fast draining pulls the top layer down with it, are estimates too.`,`The surface tension between dichloromethane and water (28 mN/m) could not be checked at its source, so treat it as an estimate.`,`The stirrer turns at its true speed on screen even when process time runs faster.`),Y(`h3`,{},`Where the numbers come from`),Y(`p`,{},`Vessel size follows DN200 glass of the 10 liter class: 201 mm inside, 7 mm wall, 20 mm drain. Solvent densities, solubilities, surface tension and hazard limits come from published sources, all listed with links in docs/SOURCES.md in the project.`),Y(`h3`,{},`Words used`),C6())}(this.mode===`lesson`?this.lesson.chem:this.lab.sim.chem)},`About and safety`))),o=(e,t)=>Y(`button`,{"aria-pressed":`false`,onclick:t},e);this.tools={parts:o(`Parts`,()=>this.toggleParts()),explode:o(`Exploded`,()=>this.toggleExplode()),cut:o(`Cutaway`,()=>{this.stage.cut=!this.stage.cut,this.syncTools()}),droplet:o(`Droplet`,()=>this.setDroplet(!this.droplet))};let s=Y(`div`,{class:`views`,role:`group`,"aria-label":`Camera`},...v8.map(([e,t])=>{let n=Y(`button`,{onclick:()=>this.look(e)},t);return this.viewButtons.set(e,n),n}));this.viewSelect.append(Y(`option`,{value:``,hidden:!0},`Camera`),...v8.map(([e,t])=>Y(`option`,{value:e},t))),this.viewSelect.addEventListener(`change`,()=>this.look(this.viewSelect.value)),this.toolbar=Y(`div`,{class:`toolbar`},Y(`div`,{class:`tools`,role:`group`,"aria-label":`View options`},...Object.values(this.tools)),s,this.viewSelect),this.stageBox.append(this.layers.element,this.parts.tags,this.parts.card,this.parts.hover,this.drop.element,this.comparePanel.overlay,this.speedTag,this.toolbar,this.veil),this.side=Y(`div`,{class:`side`,onscroll:()=>this.markMore()},this.lessonPanel.element),this.labBar=this.makeLabBar();let c=t=>{e.dataset.panel=t},l=Y(`div`,{class:`swap tabs`,role:`group`,"aria-label":`Panel`},Y(`button`,{class:`tab`,onclick:()=>c(`controls`)},`Steps and controls`),Y(`button`,{class:`tab`,onclick:()=>c(`data`)},`Live data`));c(`controls`),e.append(a,l,this.side,this.data.element,Y(`footer`,{class:`bottom`},this.transport.element,this.labBar)),this.applyLesson(),this.setMode(`lesson`),this.bindStage(t);let u=()=>{this.stage.reducedMotion=this.motionQuery.matches};this.motionQuery.addEventListener(`change`,u),u(),new ResizeObserver(()=>this.resize()).observe(this.stageBox),addEventListener(`keydown`,e=>{let n=e.target;e.key===` `&&(n===document.body||n===t)&&(e.preventDefault(),this.togglePlay()),e.key===`Escape`&&(this.droplet?this.setDroplet(!1):this.parts.choose(null))}),requestAnimationFrame(e=>{this.last=e,this.loop(e)})}get sim(){return this.mode===`lab`?this.lab.sim:this.mode===`compare`&&this.compare?this.compare.left.sim:this.lesson.line.sim}makeLesson(e){let t=g[e](),n=yt(t,function(e,t){let n={round:[0,0,0],purityFirst:0,purityBefore:0,purityAfter:0,yieldAfter:0,oneLarge:0,waterWashLoss:0,co2:0,area:0,droplet:0,peakBar:0,force:0},r=yt(e,n),i=(e,t=!0)=>r.map((e,t)=>[e.title,t]).filter(([t])=>t===e).at(t?-1:0)[1],a=new Map,o=e=>r.slice(0,i(e)).reduce((e,t)=>e+t.run.length,0),s=e=>o(e)+r[i(e)].run.length-1;a.set(s(`Stir`),e=>{n.area=e.contactArea(),n.droplet=e.s.droplet}),a.set(s(`Balance, not a stop`),e=>{n.round[0]=ut(e),n.purityFirst=dt(e)}),a.set(s(`Second round`),e=>n.round[1]=ut(e)),a.set(s(`Third round`),e=>{n.round[2]=ut(e),n.purityBefore=dt(e)}),a.set(s(`All at once`),e=>n.oneLarge=ut(e));let c=0;a.set(s(`Now clean it`),e=>c=e.s.vessel.org.product),a.set(s(`Impurities move, product stays`),e=>n.waterWashLoss=1-e.s.vessel.org.product/c),a.set(s(`The acid is out`),e=>n.co2=ft(e)),a.set(s(`Collect the product`),e=>{n.purityAfter=dt(e),n.yieldAfter=ut(e)});let l=o(`With the vent shut`);return t(r.flatMap(e=>e.run),(e,t)=>{if(t===l&&e.gauge>.2){let t=e.gauge*1.01325;t>n.peakBar&&(n.peakBar=t,n.force=pt(e))}a.get(t)?.(e)}),n}(t,(e,n)=>new Sb(t,e,void 0,n))),r=new Sb(t,n.flatMap(e=>e.run)),i=[],a=0;for(let e of n)i.push(r.spans[a].w0),a+=e.run.length;return{chem:t,scenes:n,starts:i,line:r,wall:0,playing:!0,scene:-1,answers:new Map}}setLessonSolvent(e){this.lesson=this.makeLesson(e),this.applyLesson(),this.showScene(),this.sinceUi=1}applyLesson(){let e=this.lesson;this.transport.setMarks(e.scenes.map((t,n)=>({at:e.starts[n],label:t.chapter,major:n===0||e.scenes[n-1].chapter!==t.chapter})),e.line.wall),e.scene=-1}sceneAt(e){let t=0;for(;t+1<this.lesson.starts.length&&e>=this.lesson.starts[t+1]-1e-6;)t++;return t}showScene(e=!1){let t=this.lesson,n=this.sceneAt(t.wall);if(n===t.scene&&!e)return;let r=n!==t.scene;t.scene=n;let i=t.scenes[n],a=[...new Set(t.scenes.map(e=>e.chapter))];this.lessonPanel.show(i,n,t.scenes.length,{n:a.indexOf(i.chapter)+1,of:a.length},t.answers,t.scenes),r&&(this.side.scrollTop=0,this.droplet?this.back=i.view:this.mode===`lesson`&&this.stage.explodeGoal===0&&this.stage.setView(i.view),this.syncTools())}answer(e,t){this.lesson.answers.set(e,t),this.lesson.playing=!0,this.showScene(!0),this.host.querySelector(`.option[aria-pressed="true"]`)?.focus()}stepLesson(e){let t=this.lesson;if(e>0&&t.scene===t.scenes.length-1){this.seek(0),t.answers.clear(),t.playing=!0;return}let n=Math.min(t.scenes.length-1,Math.max(0,t.scene+e));this.seek(t.starts[n]+.01),this.setDroplet(!1),t.playing=!0}jump(e){e===`droplet`?this.setDroplet(!0):e===`lab`?this.setMode(`lab`):(this.comparePanel.kind=e===`compare-goals`?`goals`:`portions`,this.comparePanel.draw(),this.compare=null,this.setMode(`compare`))}seek(e){this.mode===`compare`&&this.compare?this.compare.wall=Math.min(44,Math.max(0,e)):(this.lesson.wall=Math.min(this.lesson.line.wall,Math.max(0,e)),this.lesson.line.seekWall(this.lesson.wall),this.molecules.restart(),this.showScene(),this.sinceUi=1)}togglePlay(){this.mode===`lab`?this.lab.playing=!this.lab.playing:this.mode===`compare`&&this.compare?(this.compare.wall>=44&&(this.compare.wall=0),this.compare.playing=!this.compare.playing):(this.lesson.wall>=this.lesson.line.wall&&this.seek(0),this.lesson.playing=!this.lesson.playing),this.sinceUi=1}resetLab(e){let t=this.lab.speed;this.lab=new r8(e),this.lab.speed=t,this.molecules.restart(),this.sinceUi=1}labView(){let e=this.lab.sim.s;return this.stage.explodeGoal>0?`exploded`:this.lab.mistake?.id===`vent`&&!e.ventOpen?`lid`:e.valve>0||e.autoDrain?`drain`:e.feeds.some(t=>t.what in e.receivers)||this.lab.mistake?.id===`discard`?`whole`:e.rpmSet>0?`mixing`:e.feeds.length>0?`vessel`:this.stage.view===`exploded`?`whole`:this.stage.view===`dive`?`vessel`:this.stage.view}followLab(){this.pickedAt!==this.lab.at&&(this.pickedAt=null,this.stage.setView(this.labView())),this.syncTools()}testLayer(e){let t=this.lab.sim,n=e===`top`||e===`bottom`?t.s.vessel:t.s.receivers[e],r=w(n.aq),i=w(n.org);if(r+i<.01)return;let a=T(n.aq,t.chem,.997)>=T(n.org,t.chem,t.chem.solvent.density);{let n=e===`top`?a?i<.01:r>.01:e===`bottom`?a?r>.01:i<.01:r>i,o=t.chem.solvent.density>1,s=e===`top`?`top layer`:e===`bottom`?`bottom layer`:`this bottle`,c=n?`#a9cfd9`:`#f0dfae`;b6(`test-title`,`Drop test: ${s}`,Y(`div`,{class:`tube ${n?`joins`:o?`floats`:`falls`}`,role:`img`,"aria-label":n?`The drop spreads into the liquid and is gone.`:`The drop stays round and separate.`,html:`<svg viewBox="0 0 160 200"><path d="M50 14v138a30 30 0 0 0 60 0V14" fill="none" stroke="#475653" stroke-width="3"/><path d="M52 74h56v78a28 28 0 0 1-56 0z" fill="${c}"/><circle class="drop" cx="80" cy="40" r="8" fill="#1c7fa8"/></svg>`}),Y(`p`,{},Y(`b`,{},n?`This is the water layer. `:`This is the solvent layer. `),n?`The drop of water joined it and disappeared.`:`The drop of water stayed separate and ${o?`floated on top`:`sank to the bottom`}.`),Y(`p`,{class:`fine`},`Take a small sample first, then add one drop of water to it. Do this whenever you are not certain which layer you are holding.`))}}makeLabBar(){let e=Y(`button`,{class:`play`,onclick:()=>this.togglePlay()}),t=[1,5,20,60].map(e=>{let t=Y(`button`,{onclick:()=>{this.lab.speed=e,this.lab.playing=!0,this.sinceUi=1}},`${e}×`);return t.setAttribute(`aria-label`,`${e} times real speed`),this.labRefresh.push(()=>t.setAttribute(`aria-pressed`,String(this.lab.speed===e))),t}),n=Y(`button`,{onclick:()=>{this.lab.back(),this.sinceUi=1}},`Step back`),r=Y(`button`,{onclick:()=>this.resetLab(this.lab.sim.chem)},`Start over`),i=Y(`span`,{class:`time`});return this.labRefresh.push(()=>{e.dataset.state=this.lab.playing?`playing`:`paused`,e.setAttribute(`aria-label`,this.lab.playing?`Pause`:`Play`),n.disabled=!this.lab.canUndo,g6(i,`Process time ${y6(this.lab.sim.s.time)}`)}),Y(`div`,{class:`transport lab-bar`},e,Y(`div`,{class:`speeds`,role:`group`,"aria-label":`Speed`},...t),i,Y(`span`,{class:`grow`}),n,r)}loadCompare(){let e=this.comparePanel.kind,t=e===`portions`?function(e,t){let n=g.ethylAcetate();n.solutes.product.K=t;let r=e=>{let t={...n,stages:e,portion:3/e};return new Sb(t,_8(oe(t),44))};return{chem:n,left:r(1),right:r(e)}}(this.comparePanel.n,this.comparePanel.K):function(){let e={...g.ethylAcetate(),feedVolume:3},t=(t,n,r,i)=>new Sb(e,[{commands:[{type:`charge`,what:t,volume:3,rate:.2}],until:N,limit:60,wall:5},{commands:[{type:`charge`,what:n,volume:r,rate:r/14}],until:P(15),limit:60,wall:5},{commands:[{type:`stir`,rpm:300}],until:P(120),limit:130,wall:9},{commands:[{type:`stir`,rpm:0}],until:e=>ee(e)&&e.s.time>420,limit:3e3,wall:9},{commands:[{type:`receiver`,id:i},{type:`autoDrain`,mode:`boundary`}],until:te,limit:900,wall:7},{commands:[{type:`autoDrain`,mode:`rag`}],until:te,limit:900,wall:2},{commands:[{type:`receiver`,id:`organic`},{type:`autoDrain`,mode:`all`}],until:te,limit:900,wall:5},{commands:[],until:P(1),limit:2,wall:2}]);return{chem:e,left:t(`feed`,`solvent`,3,`aqueous`),right:t(`extract`,`water`,2,`wash`)}}(),n=this.compareScenes[e]??=new r3(this.stage.pipe,e);this.compare={kind:e,left:t.left,right:t.right,scene:n,wall:0,playing:!0},this.transport.setMarks([{at:0,label:``,major:!0},...Array.from({length:10},(e,t)=>({at:(t+1)*44/11,label:``,major:!1}))],44),this.stage.other={scene:n.scene,camera:n.camera},this.resize()}setMode(e){this.mode=e,this.host.dataset.mode=e;for(let t of[`lesson`,`lab`,`compare`])t===e?this.tabs[t].setAttribute(`aria-current`,`page`):this.tabs[t].removeAttribute(`aria-current`);this.side.replaceChildren(e===`lesson`?this.lessonPanel.element:e===`lab`?this.labPanel.element:this.comparePanel.element),this.side.scrollTop=0,this.transport.element.hidden=e===`lab`,this.labBar.hidden=e!==`lab`,this.comparePanel.overlay.hidden=e!==`compare`,this.toolbar.hidden=e===`compare`,e===`compare`?this.toggleParts(!1):this.parts.hover.hidden=!0,this.setDroplet(!1,!0),e===`compare`?this.loadCompare():(this.compare=null,this.stage.other=null,e===`lesson`?(this.applyLesson(),this.showScene()):this.stage.setView(this.labView())),this.syncTools(),this.sinceUi=1}setDroplet(e,t=!1){if(e===this.droplet)return;e&&this.stage.view!==`dive`&&(this.back=this.stage.view);let n=()=>{e!==this.droplet&&(this.droplet=e,this.drop.element.hidden=!e,this.toolbar.classList.toggle(`droplet-open`,e),this.placeCounters(),e&&this.mode===`lesson`?(this.resume=this.lesson.playing,this.lesson.playing=!1):!e&&this.resume&&(this.resume=!1,this.lesson.playing=!0),e?(this.molecules.restart(),this.stage.other={scene:this.molecules.scene,camera:this.molecules.camera}):this.mode!==`compare`&&(this.stage.other=null,this.stage.setView(this.back,!0)),this.syncTools(),this.resize())};t||this.stage.reducedMotion?n():(e&&(this.stage.setView(`dive`),this.toggleParts(!1),this.veil.style.background=this.molecules.tint(this.sim,this.shown)),setTimeout(()=>this.veil.classList.add(`on`),e?750:0),setTimeout(()=>{n(),this.veil.classList.remove(`on`)},e?1200:320))}placeCounters(){let e=this.stageBox.clientWidth<600,t=this.parts.card,n=this.mode===`lesson`?this.lessonPanel.element:this.side;e&&!t.hidden&&t.parentElement!==n?(n.prepend(t),this.side.scrollTop=0,this.host.dataset.panel=`controls`):(!e||t.hidden)&&t.parentElement!==this.stageBox&&this.stageBox.append(t);let r=this.droplet&&e,i=r?n:this.drop.element;this.drop.card.parentElement!==i&&(r?(n.prepend(this.drop.card),this.side.scrollTop=0,this.host.dataset.panel=`controls`):this.drop.element.append(this.drop.card))}look(e){this.setDroplet(!1),this.back=e,this.mode===`lab`&&(this.pickedAt=e===`whole`?null:this.lab.at),this.droplet||this.stage.setView(e),this.syncTools()}toggleParts(e=this.parts.tags.hidden){this.parts.tags.hidden=!e,e?this.stage.explodeGoal===0&&this.stage.setView(`whole`):this.parts.choose(null),this.syncTools()}toggleExplode(){let e=this.stage.explodeGoal===0;this.stage.explodeGoal=+!!e,this.stage.setView(e?`exploded`:`whole`),this.toggleParts(e)}syncTools(){let e=this.tools;e.parts.setAttribute(`aria-pressed`,String(!this.parts.tags.hidden)),e.explode.setAttribute(`aria-pressed`,String(this.stage.explodeGoal>0)),e.cut.setAttribute(`aria-pressed`,String(this.stage.cut)),e.droplet.setAttribute(`aria-pressed`,String(this.droplet));for(let[e,t]of this.viewButtons)t.setAttribute(`aria-pressed`,String(!this.droplet&&e===this.stage.view));this.viewSelect.value=v8.some(([e])=>e===this.stage.view)?this.stage.view:``}toggleColor(e){this.shown={...this.shown,[e]:!this.shown[e]},this.sinceUi=1}bindStage(e){let t=null,n=null,r=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]};e.addEventListener(`pointerdown`,i=>{t=r(i),this.parts.point(null,0,0),this.compare&&(n=t,e.setPointerCapture(i.pointerId))}),e.addEventListener(`pointerup`,e=>{let i=r(e);t&&!this.stage.other&&Math.hypot(i[0]-t[0],i[1]-t[1])<5&&this.parts.choose(this.stage.pick(...i)),t=n=null}),e.addEventListener(`pointercancel`,()=>{t=n=null});let i=0;e.addEventListener(`pointermove`,t=>{if(this.stage.other&&(e.style.cursor=this.compare?n?`grabbing`:`grab`:`default`),n&&this.compare){let i=r(t),a=3.8/e.clientHeight;this.compare.scene.nudge((n[0]-i[0])*a,(i[1]-n[1])*a),n=i}if(this.stage.other||t.pointerType!==`mouse`||t.buttons!==0||performance.now()-i<60)return;i=performance.now();let a=r(t),o=this.stage.pick(...a);this.parts.point(o===`hood`?null:o,...a),e.style.cursor=o&&o!==`hood`?`pointer`:`grab`}),e.addEventListener(`pointerleave`,()=>this.parts.point(null,0,0)),e.addEventListener(`keydown`,e=>{let t={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09],"+":[0,0,.88],"=":[0,0,.88],"-":[0,0,1.14]}[e.key];t&&(e.preventDefault(),this.compare?this.compare.scene.nudge(t[0],t[1]):this.stage.nudge(...t))})}markMore(){let e=this.side;e.style.setProperty(`--room`,`${e.clientHeight}px`),this.side.classList.toggle(`more`,this.mode===`lesson`&&e.scrollHeight-e.scrollTop-e.clientHeight>24)}resize(){this.stage.resize(),this.placeCounters();let e=this.stage.pipe.aspect;this.molecules.resize(e),this.compare?.scene.resize(e,this.stage.rig.vessel.uniforms.uSteps.value,this.stageBox.clientWidth<600),this.stage.other===null&&this.stage.refit()}loop=e=>{let t=Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e,this.frames++,this.frame(t),requestAnimationFrame(this.loop)};frame(e){let t=0,n=0;if(this.mode===`lab`)n=this.lab.rate,t=this.lab.advance(e),this.stage.view===`lid`&&this.lab.sim.gauge>.17&&!this.droplet&&(this.stage.setView(`accident`),this.syncTools());else if(this.mode===`lesson`){let r=this.lesson,i=this.sceneAt(r.wall),a=r.scenes[i],o=a.predict!==void 0&&!r.answers.has(a.predict.id);if(r.playing&&!o&&!document.querySelector(`dialog[open]`)){let i=r.line.timeAt(r.wall);r.wall=Math.min(r.line.wall,r.wall+e),r.wall>=r.line.wall&&(r.playing=!1),n=r.line.speedAt(r.wall),r.line.seekWall(r.wall),t=Math.max(0,r.line.timeAt(r.wall)-i),this.showScene();let a=r.scenes[r.scene].turn,o=r.starts[r.scene+1]??r.line.wall;a&&o-r.wall<a.before&&o-r.wall+e>=a.before&&!this.droplet&&this.stage.explodeGoal===0&&(this.stage.setView(a.view),this.syncTools())}}else if(this.compare){let n=this.compare;n.playing&&(n.wall=Math.min(44,n.wall+e),n.wall>=44&&(n.playing=!1));let r=n.left.sim.s.time;n.left.seekWall(n.wall),n.right.seekWall(n.wall),t=Math.max(0,Math.min(5,n.left.sim.s.time-r));let i=n.playing?e:0,a={product:!0,impurity:!1,acid:!1};n.scene.left.update(n.left.sim,i,t,a,this.stage.reducedMotion),n.scene.right.update(n.right.sim,i,t,n.kind===`goals`?{...a,impurity:!0}:a,this.stage.reducedMotion)}let r=this.mode===`lab`?this.lab.playing:this.mode===`lesson`?this.lesson.playing:this.compare?.playing??!1;this.droplet&&this.molecules.update(this.sim,r||this.mode===`lesson`?e:0,this.shown,this.stage.reducedMotion),this.stage.frame(this.sim,e,t,this.shown),this.parts.layout(this.stageBox.clientWidth,this.stageBox.clientHeight),this.layers.layout(this.sim,this.stage.other===null&&this.parts.tags.hidden&&this.stage.explode<.01,this.stageBox.clientWidth,this.stageBox.clientHeight),this.stage.moving&&(this.parts.hover.hidden=!0),this.sinceUi+=e,this.sinceUi>.1&&(this.sinceUi=0,this.updateUi(n)),this.compare&&this.comparePanel.update(this.compare.left,this.compare.right,this.compare.scene,e=>this.stage.project(e))}updateUi(e){if(this.markMore(),this.mode===`lab`){this.labPanel.update();for(let e of this.labRefresh)e()}else this.mode===`lesson`?this.transport.update(this.lesson.wall,this.lesson.playing,this.lesson.scenes[this.lesson.scene]?.title??``):this.compare&&this.transport.update(this.compare.wall,this.compare.playing,`Comparison`);this.mode!==`compare`&&this.data.update(this.sim,this.mode===`lab`?this.lab.history:this.lesson.line.historyNow()),this.droplet&&this.drop.update(this.sim,this.molecules.organicBelow,this.molecules.ringed);let t=this.sim.s.rpm>0||this.sim.s.feeds.length>0||this.sim.s.outflow>0||this.sim.s.dropSpeed>0||this.mode===`lab`;this.speedTag.hidden=this.mode===`compare`,g6(this.speedTag,e>1.05&&t?`Process time runs ${e>=10?Math.round(e):Number(e.toFixed(1))}× real speed${this.mode===`lab`&&e>this.lab.speed?` for this step`:``}`:this.mode===`lab`&&!this.lab.playing?`Paused`:this.mode===`lab`&&e===0?`The clock waits for your next move`:`Real speed`)}report(){let e=this.sim.layout(),t=this.sim.s;return{mode:this.mode,time:t.time,balance:this.sim.massBalanceError(),layout:e,chem:this.sim.chem.id,vessel:{aq:w(t.vessel.aq),org:w(t.vessel.org)},bottles:Object.fromEntries([`aqueous`,`organic`,`wash`,`rag`].map(e=>[e,w(t.receivers[e].aq)+w(t.receivers[e].org)])),state:{valve:t.valve,outflow:t.outflow,receiver:t.receiver,rpm:t.rpm,droplet:t.droplet,co2Rate:t.co2Rate},held:{vessel:structuredClone(t.vessel),receivers:structuredClone(t.receivers),bandHeavy:t.bandHeavy,bandLight:t.bandLight,popped:t.popped,reacted:t.reacted},drawn:this.stage.rig.report()}}},b8=document.querySelector(`#app`),x8=document.createElement(`canvas`).getContext(`webgl2`);x8?(x8.getExtension(`WEBGL_lose_context`)?.loseContext(),await Promise.all([`600 64px "Barlow Semi Condensed"`,`500 64px "Barlow Semi Condensed"`,`500 64px Barlow`].map(e=>document.fonts.load(e))),window.elf=new y8(b8)):b8.innerHTML=`<p class="no-gl">This model draws in 3D and needs WebGL 2. Turn on hardware acceleration in your browser settings, or open it in a current version of Chrome, Edge, Firefox or Safari.</p>`;