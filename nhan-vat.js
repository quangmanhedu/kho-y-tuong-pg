/* Nhân vật pixel tự vẽ. NhanVatPG.ve(dáng, bậc) trả bảng ký tự màu.
   dáng = tóc (D dài, B ngang vai, P buộc đuôi ngựa, U búi, T tết, N ngắn, V vuốt dựng) + mái (m có mái, 0 rẽ) + màu (d đen, n nâu, o nâu đỏ, b bạch kim) + phụ kiện (k kính, r kính râm, h mũ nồi, j mũ lưỡi trai, l nón lá, w nơ).
   Chỉ tả vẻ ngoài của nhân vật, không chứa tên hay mã người. bậc 1-4: mỗi chặng thêm một món đồ. */
window.NhanVatPG={
mau:{k:'#101426',w:'#ffffff',s:'#f6c9a0',d:'#dd9c72',b:'#f5a3a8',x:'#1f9a5b',v:'#12683c',l:'#5fd394',n:'#2b3560',m:'#1b2244',g:'#ffd84d',o:'#e09a1f',r:'#e2483d',q:'#a82a2c',t:'#3b2a2a',u:'#6b4a3a',y:'#c9d4ee',c:'#8fe3ff',p:'#232a3d',A:'#2c2430',B:'#55434f',C:'#6a4029',E:'#9c6640',F:'#8f3f22',G:'#cb6c3f',H:'#bfc3d2',I:'#f1f2f8',K:'#ecd9a0',L:'#c9ab62',M:'#4f6bd6'},
danh:['Tập sự','Diễn viên','Người kể chuyện','Đạo diễn'],doMoi:['','tai nghe thu âm','áo choàng đỏ','vương miện vàng'],
chon:[['Tóc',{D:'Dài',B:'Ngang vai',P:'Đuôi ngựa',U:'Búi',T:'Tết',N:'Ngắn',V:'Vuốt dựng'}],['Mái',{m:'Có mái','0':'Rẽ mái'}],['Màu tóc',{d:'Đen',n:'Nâu',o:'Nâu đỏ',b:'Bạch kim'}],['Thêm',{k:'Kính',r:'Kính râm',h:'Mũ nồi',j:'Mũ lưỡi trai',l:'Nón lá',w:'Nơ'}]],
dung:function(s){return/^[DBPUTNV][m0][dnob][krhjlw]*$/.test(s||'')?s:''},
ve:function(dang,bac){var W=36,H=50,G=[],toc=dang[0],mai=dang[1]==='m',mt={d:'AB',n:'CE',o:'FG',b:'HI'}[dang[2]],T=mt[0],U=mt[1],co=function(c){return dang.indexOf(c,3)>0},i,j;
 for(j=0;j<H;j++){G.push([]);for(i=0;i<W;i++)G[j].push('.')}
 /* R vẽ đối xứng hai bên, r chỉ vẽ một chỗ */
 var r=function(x,y,w,h,c){for(var b=y+3;b<y+3+h;b++)for(var a=x;a<x+w;a++)if(a>=0&&a<W&&b>=0&&b<H)G[b][a]=c},R=function(x,y,w,h,c){r(x,y,w,h,c);r(W-x-w,y,w,h,c)};
 if(bac>=3){R(8,27,10,14,'r');R(7,31,3,11,'r');R(6,36,3,6,'r');R(8,30,1,12,'q');R(11,30,1,12,'q');R(6,41,3,1,'q')}
 if(toc==='D'){R(7,12,4,19,T);R(6,15,2,14,T);R(8,16,1,13,U)}
 if(toc==='B'){R(7,12,4,13,T);R(8,25,3,1,T);R(7,16,1,7,U)}
 if(toc==='P'){r(3,10,6,4,T);r(2,13,5,12,T);r(3,25,3,3,T);r(3,14,1,10,U);r(7,11,2,3,'g')}
 if(toc==='U'){R(14,0,4,5,T);R(15,1,2,2,U);R(14,5,4,1,'g')}
 R(13,37,4,5,'n');R(13,37,1,5,'m');R(16,37,1,5,'m');R(12,42,5,2,'w');R(12,43,5,1,'y');
 R(12,27,6,10,'x');R(12,27,1,10,'v');R(12,35,6,2,'v');R(12,36,6,1,'m');R(14,26,4,2,'w');R(16,27,2,2,'s');R(17,29,1,5,'l');r(20,30,3,2,'g');
 r(9,27,3,5,'x');r(9,27,1,5,'v');r(9,32,3,4,'s');r(9,35,3,1,'d');
 r(24,27,3,4,'x');r(26,28,3,3,'x');r(24,30,4,1,'v');r(28,25,3,5,'s');r(28,29,3,1,'d');r(28,15,6,11,'p');r(29,16,4,8,'c');r(29,16,2,3,'w');r(31,24,1,1,'y');r(28,24,1,3,'s');r(33,23,1,3,'s');
 R(10,11,8,14,'s');R(9,14,1,8,'s');R(11,25,7,1,'d');R(8,17,1,4,'s');R(8,20,1,1,'d');
 R(12,17,3,5,'k');R(12,17,1,1,'s');R(13,18,1,2,'w');R(12,15,3,1,T);R(10,22,2,1,'b');R(16,23,2,1,'q');R(15,22,1,1,'q');
 R(10,6,8,5,T);R(9,8,2,7,T);R(12,5,6,1,T);R(8,10,1,7,T);R(11,7,5,1,U);R(10,8,2,1,U);
 if(toc==='V'){[[9,4],[12,2],[16,1],[20,2],[24,3]].forEach(function(a){r(a[0],a[1],3,6,T);r(a[0]+1,a[1]-1,1,1,T);r(a[0]+1,a[1]+1,1,3,U)})}
 if(toc==='N'||toc==='V'){if(mai){R(10,11,8,2,T);r(12,13,2,1,T);r(18,13,3,1,T)}else{R(11,11,3,1,T);r(17,11,5,2,T);r(20,13,2,1,T)}}
 else{R(9,14,1,toc==='D'||toc==='B'?7:3,T);if(mai){R(10,11,8,3,T);R(10,14,2,2,T);r(15,13,1,1,'s');r(21,13,1,1,'s')}else{R(10,11,4,1,T);R(10,12,3,2,T);R(14,11,2,1,T)}}
 if(toc==='T'){[0,1,2,3].forEach(function(k){r(8,23+k*3,4,3,T);r(9,24+k*3,2,1,U)});r(8,35,4,1,'r');r(9,36,2,2,T)}
 if(co('k')){R(11,16,5,1,'M');R(11,16,1,6,'M');R(15,16,1,6,'M');R(11,22,5,1,'M');R(16,18,2,1,'M')}
 if(co('r')){R(11,16,5,5,'k');R(16,17,2,1,'k');R(12,17,1,2,'y');R(9,17,2,1,'k')}
 if(bac<4){if(co('h')){R(9,4,9,5,'q');R(8,6,2,4,'q');R(12,2,6,2,'q');R(11,5,4,1,'r');r(17,0,2,2,'q')}
  if(co('j')){R(10,3,8,6,'y');R(9,5,2,4,'y');R(16,4,2,3,'x');R(9,9,9,2,'n');R(8,10,3,1,'n')}
  if(co('l'))for(i=0;i<9;i++){R(17-i*2,1+i,1+i*2,1,i%3===2?'L':'K')}}
 if(co('w')){r(22,5,3,4,'b');r(27,5,3,4,'b');r(25,6,2,2,'r')}
 if(bac>=2){R(7,15,2,6,'g');R(7,20,2,1,'o');if(!co('l')||bac>3){R(8,9,1,6,'y');R(9,7,1,2,'y')}R(8,21,1,2,'p');r(27,22,1,1,'.');r(9,23,4,1,'p');r(13,23,1,1,'r')}
 if(bac>=3){R(11,27,3,2,'r');R(17,28,1,2,'g')}
 if(bac>=4){if(toc==='U')R(14,0,4,4,'.');R(11,4,7,3,'g');R(11,2,2,2,'g');R(15,1,3,3,'g');R(11,6,7,1,'o');R(17,4,1,2,'r');R(13,5,1,1,'w')}
 /* viền đen rồi viền trắng như nhãn dán */
 ['k','w'].forEach(function(c){G=G.map(function(d,b){return d.map(function(o,a){return o==='.'&&[[1,0],[-1,0],[0,1],[0,-1]].some(function(n){var e=G[b+n[1]];e=e&&e[a+n[0]];return e&&e!=='.'})?c:o})})});
 return G.map(function(d){return d.join('')})}};
