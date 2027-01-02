/* Nhân vật pixel tự vẽ. NhanVatPG.ve(dáng, bậc) trả bảng ký tự màu.
   dáng = tóc (D dài, B ngang vai, P buộc đuôi ngựa, U búi, T tết, N ngắn, V vuốt dựng, C cắt cao) + mái (m có mái, 0 rẽ) + màu (d đen, n nâu, o nâu đỏ, b bạch kim) + phụ kiện (k kính, r kính râm, h mũ nồi, j mũ lưỡi trai, l nón lá, w nơ)
   + _ áo (x xanh, e đen, w trắng, p hồng, b xanh dương, n nâu, c kem, r đỏ, g xám) + mắt (o tròn, c cười híp, l mi dài) + miệng (m mỉm, h cười tươi, u chúm) + nét riêng (q tóc xoăn, a rẽ lệch, t bông tai, z dây chuyền, f hoa cài, y là nam). Ví dụ Dmdk_elmt.
   Chỉ tả vẻ ngoài của nhân vật, không chứa tên hay mã người. bậc 1-4: mỗi chặng thêm một món đồ. */
window.NhanVatPG={
mau:{k:'#101426',w:'#ffffff',s:'#f6c9a0',d:'#dd9c72',b:'#f5a3a8',x:'#1f9a5b',v:'#12683c',l:'#5fd394',n:'#2b3560',m:'#1b2244',g:'#ffd84d',o:'#e09a1f',r:'#e2483d',q:'#a82a2c',t:'#3b2a2a',u:'#6b4a3a',y:'#c9d4ee',c:'#8fe3ff',p:'#232a3d',A:'#2c2430',B:'#55434f',C:'#6a4029',E:'#9c6640',F:'#8f3f22',G:'#cb6c3f',H:'#bfc3d2',I:'#f1f2f8',K:'#ecd9a0',L:'#c9ab62',M:'#4f6bd6','1':'#343a4d','2':'#1f2433','3':'#525a72','4':'#f3f5fb','5':'#c5cee2','6':'#ffffff','7':'#ff9fb6','8':'#d9718d','9':'#ffc4d2','a':'#6fb4f2','e':'#3f83c4','f':'#a5d4ff','h':'#96644a','i':'#6b4331','j':'#b98566','D':'#f3dfb8','J':'#cdb283','N':'#fff1d4','O':'#d9473d','P':'#a12d2b','Q':'#f27a6b','R':'#9aa3b5','S':'#6c7589','T':'#c3cad8'},
ao:{x:'xvl',e:'123',w:'456',p:'789',b:'aef',n:'hij',c:'DJN',r:'OPQ',g:'RST'},
danh:['Tập sự','Người chỉ mẹo','Tư vấn viên','Chuyên gia'],doMoi:['','tai nghe thu âm','áo choàng đỏ','vương miện vàng'],
chon:[['Tóc',{D:'Dài',B:'Ngang vai',P:'Đuôi ngựa',U:'Búi',T:'Tết',N:'Ngắn',V:'Vuốt dựng',C:'Cắt cao'}],['Mái',{m:'Có mái',0:'Rẽ mái'}],['Màu tóc',{d:'Đen',n:'Nâu',o:'Nâu đỏ',b:'Bạch kim'}],['Áo',{x:'Xanh lá',e:'Đen',w:'Trắng',p:'Hồng',b:'Xanh dương',n:'Nâu',c:'Kem',r:'Đỏ',g:'Xám'}],['Mắt',{o:'Tròn',c:'Cười híp',l:'Mi dài'}],['Miệng',{m:'Mỉm',h:'Cười tươi',u:'Chúm'}],['Thêm',{k:'Kính',r:'Kính râm',h:'Mũ nồi',j:'Mũ lưỡi trai',l:'Nón lá',w:'Nơ',f:'Hoa cài',q:'Tóc xoăn',a:'Rẽ lệch',t:'Bông tai',z:'Dây chuyền'}]],
/* dáng hợp lệ viết đủ hai phần, sai thì trả chuỗi rỗng */
dung:function(s){var m=/^([DBPUTNVC][m0][dnob][krhjlw]*)(_[xewpbncrg][ocl][mhu][qatzfy]*)?$/.exec(s||'');return m?m[1]+(m[2]||'_xom'):''},
/* nam hay nữ: chỉ đổi nét vẽ và các kiểu đưa ra chọn. Đổi qua lại thì bỏ kiểu không có bên kia */
nam:function(s){return this.tach(s).them.indexOf('y')>=0},
hop:function(nam,hang,k){return nam?hang===0?'NVC'.indexOf(k)>=0:hang===4?k!=='l':hang===5?k!=='u':hang!==6||'hwf'.indexOf(k)<0:hang!==0||k!=='C'},
gioi:function(s,nam){var x=this.tach(s),t=this;if(nam===this.nam(s))return this.dung(s);x.mot.forEach(function(k,i){if(!t.hop(nam,i,k))x.mot[i]=['D','0','d','x','o','m'][i]});if(nam&&!this.hop(1,0,x.mot[0]))x.mot[0]='N';
 var them=x.them.replace('y','').split('').filter(function(k){return t.hop(nam,6,k)}).join(''),loc=function(n){return them.split('').filter(function(c){return n.indexOf(c)>=0}).join('')};return x.mot.slice(0,3).join('')+loc('krhjlw')+'_'+x.mot.slice(3).join('')+loc('qatzf')+(nam?'y':'')},
/* 6 mục chọn một, mục cuối chọn nhiều */
tach:function(s){var p=(this.dung(s)||'D0d_xom').split('_');return{mot:(p[0].slice(0,3)+p[1].slice(0,3)).split(''),them:p[0].slice(3)+p[1].slice(3)}},
doi:function(s,hang,k){var x=this.tach(s);if(hang<6)x.mot[hang]=k;else if(x.them.indexOf(k)>=0)x.them=x.them.replace(k,'');else{['kr','hjl'].forEach(function(n){if(n.indexOf(k)>=0)x.them=x.them.replace(new RegExp('['+n+']','g'),'')});x.them+=k}
 var loc=function(n){return x.them.split('').filter(function(c){return n.indexOf(c)>=0}).join('')};return x.mot.slice(0,3).join('')+loc('krhjlw')+'_'+x.mot.slice(3).join('')+loc('qatzfy')},
ve:function(dang,bac){dang=this.dung(dang)||'D0d_xom';var W=36,H=50,G=[],toc=dang[0],mai=dang[1]==='m',mt={d:'AB',n:'CE',o:'FG',b:'HI'}[dang[2]],T=mt[0],U=mt[1],D=this.tach(dang),co=function(c){return D.them.indexOf(c)>=0},a=this.ao[D.mot[3]],a1=a[0],a2=a[1],a3=a[2],co1=/[wc]/.test(D.mot[3])?'y':'w',i,j;
 for(j=0;j<H;j++){G.push([]);for(i=0;i<W;i++)G[j].push('.')}
 /* R vẽ đối xứng hai bên, r chỉ vẽ một chỗ */
 var r=function(x,y,w,h,c){for(var b=y+3;b<y+3+h;b++)for(var a=x;a<x+w;a++)if(a>=0&&a<W&&b>=0&&b<H)G[b][a]=c},R=function(x,y,w,h,c){r(x,y,w,h,c);r(W-x-w,y,w,h,c)};
 if(bac>=3){R(8,27,10,14,'r');R(7,31,3,11,'r');R(6,36,3,6,'r');R(8,30,1,12,'q');R(11,30,1,12,'q');R(6,41,3,1,'q')}
 if(toc==='D'){R(7,12,4,19,T);R(6,15,2,14,T);R(8,16,1,13,U)}
 if(toc==='B'){R(7,12,4,13,T);R(8,25,3,1,T);R(7,16,1,7,U)}
 if(toc==='P'){r(3,10,6,4,T);r(2,13,5,12,T);r(3,25,3,3,T);r(3,14,1,10,U);r(7,11,2,3,'g')}
 if(toc==='U'){R(14,0,4,5,T);R(15,1,2,2,U);R(14,5,4,1,'g')}
 R(13,37,4,5,'n');R(13,37,1,5,'m');R(16,37,1,5,'m');R(12,42,5,2,'w');R(12,43,5,1,'y');
 R(12,27,6,10,a1);R(12,27,1,10,a2);R(12,35,6,2,a2);R(12,36,6,1,'m');R(14,26,4,2,co1);R(16,27,2,2,'s');R(17,29,1,5,a3);r(20,30,3,2,'g');
 r(9,27,3,5,a1);r(9,27,1,5,a2);r(9,32,3,4,'s');r(9,35,3,1,'d');
 r(24,27,3,4,a1);r(26,28,3,3,a1);r(24,30,4,1,a2);r(28,25,3,5,'s');r(28,29,3,1,'d');r(28,15,6,11,'p');r(29,16,4,8,'c');r(29,16,2,3,'w');r(31,24,1,1,'y');r(28,24,1,3,'s');r(33,23,1,3,'s');
 R(10,11,8,14,'s');R(9,14,1,8,'s');R(11,25,7,1,'d');R(8,17,1,4,'s');R(8,20,1,1,'d');
 if(D.mot[4]==='c'){R(12,18,3,1,'k');R(11,19,1,2,'k');R(15,19,1,2,'k')}else{R(12,17,3,5,'k');R(12,17,1,1,'s');R(13,18,1,2,'w');if(D.mot[4]==='l'){R(11,16,4,1,'k');R(10,17,1,1,'k');R(10,19,1,1,'k')}}R(12,D.mot[4]==='l'?14:15,3,1,T);if(co('y')){R(11,14,4,1,T);R(11,27,1,8,a1);R(11,27,1,2,a2)}else R(10,22,2,1,'b');if(D.mot[5]==='h'){R(15,21,3,1,'q');R(15,22,3,1,'w');R(16,23,2,1,'q')}else if(D.mot[5]==='u'){R(17,22,1,2,'r')}else{var mm=co('y')?'h':'q';R(16,23,2,1,mm);R(15,22,1,1,mm)}
 R(10,6,8,5,T);R(9,8,2,7,T);R(12,5,6,1,T);R(8,10,1,7,T);R(11,7,5,1,U);R(10,8,2,1,U);
 if(toc==='V'){[[9,4],[12,2],[16,1],[20,2],[24,3]].forEach(function(a){r(a[0],a[1],3,6,T);r(a[0]+1,a[1]-1,1,1,T);r(a[0]+1,a[1]+1,1,3,U)})}
 if(toc==='C'){R(8,9,1,8,'.');R(9,8,2,7,U);R(10,9,1,3,T);R(10,4,8,3,T);R(11,3,7,1,T);R(12,5,4,1,U)}
 if(toc==='N'||toc==='V'||toc==='C'){if(mai){R(10,11,8,2,T);r(12,13,2,1,T);r(18,13,3,1,T)}else{R(11,11,3,1,T);r(17,11,5,2,T);r(20,13,2,1,T)}}
 else{R(9,14,1,toc==='D'||toc==='B'?7:3,T);if(mai){R(10,11,8,3,T);R(10,14,2,2,T);r(15,13,1,1,'s');r(21,13,1,1,'s')}else if(co('a')){r(10,11,13,1,T);r(10,12,10,1,T);r(10,13,6,1,T);r(10,14,3,1,T);r(24,11,2,2,T)}else{R(10,11,4,1,T);R(10,12,3,2,T);R(14,11,2,1,T)}}
 if(co('q')){if(toc==='D'||toc==='B')for(i=0;i<(toc==='D'?4:2);i++){R(5,14+i*4,2,2,T);R(6,15+i*4,1,2,U)}R(13,5,1,1,U);R(15,8,1,1,U);R(11,10,1,1,U)}
 if(toc==='T'){[0,1,2,3].forEach(function(k){r(8,23+k*3,4,3,T);r(9,24+k*3,2,1,U)});r(8,35,4,1,'r');r(9,36,2,2,T)}
 if(co('k')){R(11,16,5,1,'M');R(11,16,1,6,'M');R(15,16,1,6,'M');R(11,22,5,1,'M');R(16,18,2,1,'M')}
 if(co('r')){R(11,16,5,5,'k');R(16,17,2,1,'k');R(12,17,1,2,'y');R(9,17,2,1,'k')}
 if(co('t')){R(8,22,1,1,'g');R(8,23,1,1,'w')}if(co('z')){R(15,27,1,1,'g');R(16,28,2,1,'g');r(17,29,2,1,'w')}
 if(bac<4){if(co('h')){R(9,4,9,5,'q');R(8,6,2,4,'q');R(12,2,6,2,'q');R(11,5,4,1,'r');r(17,0,2,2,'q')}
  if(co('j')){R(10,3,8,6,'y');R(9,5,2,4,'y');R(16,4,2,3,'x');R(9,9,9,2,'n');R(8,10,3,1,'n')}
  if(co('l'))for(i=0;i<9;i++){R(17-i*2,1+i,1+i*2,1,i%3===2?'L':'K')}}
 if(co('w')){r(22,5,3,4,'b');r(27,5,3,4,'b');r(25,6,2,2,'r')}
 if(co('f')){r(9,6,5,3,'b');r(10,5,3,5,'b');r(11,7,1,1,'g');r(14,5,2,2,'w');r(8,9,2,2,'w')}
 if(bac>=2){R(7,15,2,6,'g');R(7,20,2,1,'o');if(!co('l')||bac>3){R(8,9,1,6,'y');R(9,7,1,2,'y')}R(8,21,1,2,'p');r(27,22,1,1,'.');r(9,23,4,1,'p');r(13,23,1,1,'r')}
 if(bac>=3){R(11,27,3,2,'r');R(17,28,1,2,'g')}
 if(bac>=4){if(toc==='U')R(14,0,4,4,'.');R(11,4,7,3,'g');R(11,2,2,2,'g');R(15,1,3,3,'g');R(11,6,7,1,'o');R(17,4,1,2,'r');R(13,5,1,1,'w')}
 /* viền đen rồi viền trắng như nhãn dán */
 ['k','w'].forEach(function(c){G=G.map(function(d,b){return d.map(function(o,a){return o==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(function(n){var e=G[b+n[1]];e=e&&e[a+n[0]];return e&&e!=='.'})?c:o})})});
 return G.map(function(d){return d.join('')})}};
