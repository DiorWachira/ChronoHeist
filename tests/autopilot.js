// Autopilot regression: scripted winning runs through all twelve stages. See README > Testing.
(()=>{const h=__heist;const T=window.T={log:[],maxdet:0};
T.st=(l)=>{const s=h.state;T.log.push(l+': '+s.mode+(s.reason?'('+s.reason+')':'')+' T='+s.Tc.toFixed(2)+' pos='+s.p.x.toFixed(1)+','+s.p.z.toFixed(1)+' y='+s.p.y.toFixed(1)+' det='+s.p.det.toFixed(2)+' has='+s.p.has+' ks='+s.p.ks+' pm='+s.p.pm+' rv='+s.p.rv+' lk='+s.p.lk+' ld='+s.p.ld.toFixed(1)+' e='+s.echoes+' foc='+s.p.foc.toFixed(2)+' dr='+s.p.dr.map(v=>v.toFixed(2)));};
T.go=(x,z,o)=>{o=o||{};for(let i=0;i<4000;i++){const s=h.state,p=s.p,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<0.15||s.mode!=='play')return;T.maxdet=Math.max(T.maxdet,p.det);h.run(dx/d,dz/d,1,Object.assign({},o,{jump:o.jumpIf?o.jumpIf(s):false}));}};
T.path=(pts,o)=>{for(const q of pts){if(h.state.mode!=='play')return;if(typeof q==='number')T.wait(q,o);else T.go(q[0],q[1],o);}};
T.wait=(t,o)=>{o=o||{};while(h.state.Tc<t&&h.state.mode==='play'){const s=h.state;T.maxdet=Math.max(T.maxdet,s.p.det);h.run(0,0,1,{jump:o.jumpIf?o.jumpIf(s):false});}};
T.out=()=>{const r=T.log.join('\n')+'\nmaxdet '+T.maxdet.toFixed(2);T.log=[];T.maxdet=0;return r;};
// jump when a lethal threat is about to reach the spot ahead
T.tj=(s)=>{const p=s.p;if(p.air)return false;for(const k of [0.12,0.22,0.32]){if(h.threat(p.x+p.vx*k,p.z+p.vz*k,s.Tc+k)>0)return true;}return false;};
// world cell centre -> world metres
T.w=(c)=>(c+0.5)*2;
T.s1=()=>{const {go,wait,st}=T;h.stage(0);go(5,10.8);wait(6.0);go(21,10.8);go(21,7.4);go(22.2,6.1);go(16,5);wait(17.6);go(21,7.6);wait(18.95);go(21,10.6);go(26.6,10.8);go(27,13.2);h.run(0,1,26,{jump:1});go(27,16.6);st('S1 end rate='+h.rate());};
T.s2=()=>{const {go,wait,st}=T;const nj=(s)=>{const p=s.p,r=Math.hypot(p.x-21,p.z-14);if(p.air||r>12.6)return false;const g=(t,x,z)=>{const a=2*Math.PI*(t%24)/12;return (x-21)*Math.cos(a)-(z-14)*Math.sin(a);};const g1=g(s.Tc,p.x,p.z),g2=g(s.Tc+0.3,p.x+p.vx*0.3,p.z+p.vz*0.3);return Math.sign(g1)!==Math.sign(g2)||Math.abs(g2)<0.45;};
 h.stage(1);go(5,5.4,{jumpIf:nj});h.anchor();go(34.5,10.5,{sprint:true,jumpIf:nj});go(33.3,5.3,{sprint:true,jumpIf:nj});h.anchor();go(19,10.8,{jumpIf:nj});wait(6.5,{jumpIf:nj});go(21,10.6,{jumpIf:nj});go(21,7.3,{jumpIf:nj});go(21,6.1);go(21,10.8,{jumpIf:nj});go(31,14.2,{jumpIf:nj});st('S2 end rate='+h.rate());};
T.s3=()=>{const {go,wait,st}=T;h.stage(2);go(11.7,5);h.run(1,0,48,{jump:1});wait(3.75);go(19,5);h.run(0,0,10);h.anchor();go(11.6,13);wait(5.75);go(13,13);wait(8.45);h.run(1,0,8);h.run(1,0,50,{jump:1});wait(12.75);go(27.2,13);go(31,10.8);go(31,7.2);go(32.2,6.0);go(31,7.2);go(31,10.8);go(31,14.2);st('S3 end rate='+h.rate());};
T.air=(slow)=>{for(let i=0;i<120&&h.state.p.x<20.3&&h.state.mode==='play';i++)h.run(1,0,1,{sprint:true,slow:!!slow,dash:i===0&&!slow});};
T.s4=()=>{const {go,wait,st,tj}=T;h.stage(3);go(9.9,7);wait(6.39);T.air(true);go(26,3.5,{sprint:true});h.anchor();go(9.9,7);wait(6.39);T.air(true);go(26,7,{jumpIf:tj});wait(9.55,{jumpIf:tj});go(31,7,{sprint:true,jumpIf:tj});go(35.5,7,{sprint:true,jumpIf:tj});go(38,7,{jumpIf:tj});go(39,10.4,{jumpIf:tj});h.run(0,0,60);st('S4 end rate='+h.rate());};
T.s5=()=>{const {go,wait,st}=T;h.stage(4);go(5,17);h.anchor();go(8.2,12);wait(3.0);let need=((6-h.state.phi)%12+12)%12/2;h.rewind(need);wait(3.7);go(30.6,12,{sprint:true});go(33,17,{sprint:true});h.anchor();go(8.2,12);wait(3.0);need=((6-h.state.phi)%12+12)%12/2;if(need>3)wait(need+0.2);h.rewind(need);wait(3.7);go(30.6,12,{sprint:true});go(35,10.8,{sprint:true});wait(8.6);go(35,7.3);go(35,6.2);wait(16.3);go(35,10.8);go(37,18.4,{sprint:true});st('S5 end rate='+h.rate());};
T.s6=()=>{const {go,wait,st}=T;h.stage(5);
 go(2.8,24);go(2.8,9);go(2.6,3.2);wait(15.6);go(4.3,4.4);h.run(0,0,6);h.anchor();
 go(35,25.5,{sprint:true});wait(6.3);go(38.5,16);wait(9.15);go(38.5,12.5);go(39.4,9);go(39.4,3.2);wait(15.6);go(37.7,4.4);h.run(0,0,6);h.anchor();
 go(21,25.6);wait(16.05);go(21,23.2);wait(17.75);go(21,21);wait(20.85);go(21,17.2);go(21,16.1);go(21,17.7);h.run(0,1,48,{jump:1});wait(23.42);go(21,22.6);go(37,25,{sprint:true});st('S6 end rate='+h.rate());};
T.old=()=>{T.s1();T.s2();T.s3();T.s4();T.s5();T.s6();return T.out().split('\n').filter(l=>/end|maxdet/.test(l)).join('\n');};
})();
// cautious autopilot: walk toward each waypoint, but hold still when the next half second ahead is unsafe
(()=>{const h=__heist,T=window.T;
T.safeAt=(x,z,t0,dur)=>{for(let k=0;k<=dur+1e-6;k+=0.1){if(h.threat(x,z,t0+k)>0)return false;}return true;};
T.sgo=(x,z,o)=>{o=o||{};const sp=o.sprint?6.8:4.3;let waited=0;
  for(let i=0;i<6000;i++){const s=h.state,p=s.p,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<0.15||s.mode!=='play')return true;
    T.maxdet=Math.max(T.maxdet,p.det);const ux=dx/d,uz=dz/d,la=o.look||0.6;
    let ok=true;for(let k=0.1;k<=la+1e-6;k+=0.1){const q=Math.min(d,sp*k);if(h.threat(p.x+ux*q,p.z+uz*q,s.Tc+k)>0){ok=false;break;}}
    const here=h.threat(p.x,p.z,s.Tc+0.1)===0;
    if(ok||!here){h.run(ux,uz,1,Object.assign({},o,{jump:o.jumpIf?o.jumpIf(s):false}));waited=0;}else{h.run(0,0,1);if(++waited>60*30)return false;}}
  return false;};
T.spath=(pts,o)=>{for(const q of pts){if(h.state.mode!=='play')return;if(typeof q==='number')T.wait(q,o);else T.sgo(q[0],q[1],o);}};
})();
(()=>{const h=__heist,T=window.T,{wait,st,tj}=T;
T.s7=()=>{h.stage(6);T.spath([[3,7],[3,11],[3,7],[13,3],[15,5],[27,5],[33,3],[39,3],[33,5],[33,9],[33,15],[37,17],[39,19],[35,13],[35,11],[39,11],[35,11],[35,15],[33,19],[23,19],[21,17],[13,17],[11,19],[3,19]],{look:1.6});st('S7 end rate='+h.rate());};
T.s8=()=>{h.stage(7);T.go(5,9);h.anchor();T.go(11,5);wait(2.9);T.go(31,5);T.spath([[35,5],[37,7]],{look:1});T.spath([[33,11],[30,11],[12,11],[7,11],[5,13]]);st('S8 end rate='+h.rate());};
T.s9=()=>{h.stage(8);T.path([[7,5],[23,5],[17,9],[15,13],[27,9],[33,9],[37,5],[33,9],[27,9],[17,9],[7,11],[5,11]],{sprint:true,jumpIf:tj});st('S9 end rate='+h.rate());};
T.s10=()=>{h.stage(9);T.spath([[3,19],[3,9.2]],{look:1.2});h.anchor();T.spath([[39,19],[39,9.2]],{look:1.2});h.anchor();T.path([[19,19],[19,13.2]]);h.run(0,-1,45,{jump:1});T.path([[21,8.6],[21,5],[21,3.3],[21,8.6],[19,9.2]]);h.run(0,1,45,{jump:1});T.path([[19,15],[19,19]]);st('S10 end rate='+h.rate());};
T.s11=()=>{h.stage(10);T.path([[9,20.6],[5,19],[3,13],[5,7],[11,4],[19,3],[27,4],[33,7],[35,13],[33,19],[29,20.2],[29,23],[17,23],[25,23]],{jumpIf:tj,sprint:true});st('S11 end rate='+h.rate());};
T.s12=()=>{const J={jumpIf:tj};h.stage(11);T.path([[3,11],[5,9],[5,5],[33,5],[43,3]],J);const t1=h.state.Tc;h.anchor();T.path([[3,19],[7,19],[37,19],[43,19]],J);const t2=h.state.Tc;h.anchor();
 T.path([[3,19],[7,19],[21,19],[37,19],[37,17],[39,13],[39,9],[39,5],[23,5],[21,7]],J);wait(Math.max(t1,t2)+0.5,J);T.path([[21,9],[21,11],[21,7]],J);T.path([[33,5],[39,5],[39,9],[41,13]],{sprint:true,jumpIf:tj});st('S12 end rate='+h.rate());};
T.all=()=>{T.s1();T.s2();T.s3();T.s4();T.s5();T.s6();T.s7();T.s8();T.s9();T.s10();T.s11();T.s12();return T.out().split('\n').filter(l=>/end|maxdet/.test(l)).join('\n');};
})();
