/* Kho ý tưởng quay video. Gắn vào trang nào cũng được: KhoYTuong(thẻ, dữ liệu, {bam:true, ai:'chuỗi riêng của mỗi người',
   nv:'dáng nhân vật, xem nhan-vat.js', luu:{doc:hàm trả chỗ đã lưu, ghi:hàm(dữ liệu)}}). Không có luu thì chỉ nhớ khi trang còn mở.
   Không đọc gì ngoài dữ liệu được đưa vào, không gửi gì đi đâu. */
window.KhoYTuong=function(E,D,O){O=O||{};
var h=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var noiHtml=function(t){return h(t).replace(/\n/g,'<br>').replace(/\[[^\]]+\]/g,function(x){return'<mark>'+x+'</mark>'})};
var S={man:'dau',y:null,i:0,lan:0,dang:'',cuon:{}},q=function(s){return E.querySelector(s)};
var tim=function(ma){return D.y.filter(function(y){return y.ma===ma})[0]},giay=function(y){return y.canh.reduce(function(a,c){return a+c.giay},0)};
var tt=function(y){return(y.nguoi===1?'Một mình':'Hai người')+(y.mat?'':', không lộ mặt')+', quay '+(y.phut>=60?'hơn 1 tiếng':y.phut+' phút')};
/* ---- hình vẽ từng góc quay (khung dọc 9:16) ---- */
var may=function(x,y,w,c){var t=w*2.05;return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+t+'" rx="'+w*.14+'" fill="var(--may)"/><rect x="'+(x+w*.06)+'" y="'+(y+w*.06)+'" width="'+w*.88+'" height="'+(t-w*.12)+'" rx="'+w*.09+'" fill="'+(c||'#f4f8f5')+'"/>'};
var lung=function(x,y,w){var t=w*2.05;return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+t+'" rx="'+w*.15+'" fill="#7fb698"/><rect x="'+(x+w*.1)+'" y="'+(y+w*.1)+'" width="'+w*.42+'" height="'+w*.62+'" rx="'+w*.1+'" fill="#5d9a7a"/><circle cx="'+(x+w*.31)+'" cy="'+(y+w*.26)+'" r="'+w*.1+'" fill="var(--may)"/><circle cx="'+(x+w*.31)+'" cy="'+(y+w*.54)+'" r="'+w*.1+'" fill="var(--may)"/>'};
/* người trong hình là chính nhân vật pixel của bạn; khách và đồng nghiệp là dáng khác. (x,y) góc trên trái, k cỡ một ô */
var nguoi=function(x,y,k,khac){return'<g class="noi-len"><svg x="'+x+'" y="'+y+'" width="'+36*k+'" height="'+50*k+'" viewBox="0 0 36 50">'+pix(khac?NV.ve(khac,1):NV.ve(L.nv,changNay()))+'</svg></g>'},BAN2='Nmd_xom',KHACH='U0n_com';
var tay=function(x,y){return'<path class="bam" d="M'+x+' '+y+'c-3-2-7 1-5 5l9 17c3 7 8 13 10 70h34v-76c-8-10-20-8-27-9z" fill="var(--da)"/>'};
var nen='<rect width="90" height="160" fill="var(--tuong)"/>',quay='<rect y="118" width="90" height="42" fill="var(--san)"/>';
/* kệ máy sau lưng, dùng chung cho mọi cảnh ở quầy */
var ke=function(){if(coAnh())return'<image href="'+(O.goc||'')+'anh/quay/'+quayCua()[0]+'_nho.png" width="90" height="160" preserveAspectRatio="xMidYMid slice"/>';var r='<rect width="90" height="160" fill="#f1ebdd"/><rect width="90" height="12" fill="'+quayCua()[2]+'"/>',i,k;for(k=0;k<3;k++){r+='<rect x="0" y="'+(44+k*28)+'" width="90" height="3" fill="#cdbfa5"/>';for(i=0;i<6;i++)r+=(i+k)%3?'<rect x="'+(5+i*14)+'" y="'+(26+k*28)+'" width="9" height="18" rx="2" fill="#5d6b70"/><rect x="'+(6.500+i*14)+'" y="'+(28+k*28)+'" width="6" height="14" rx="1" fill="'+['#bcd8c8','#d9d3ea','#c9dde8'][i%3]+'"/>':'<rect x="'+(4+i*14)+'" y="'+(31+k*28)+'" width="11" height="13" fill="'+['#f0dcc4','#bcd8c8'][k%2]+'"/>'}return r};
/* mặt quầy ở gần: mép kính sáng, thân quầy, hai máy trưng bày */
var ban=function(y){var m=function(x,g){return'<path fill="#43505a" d="M'+x+' '+(y-16)+'h10v16h-10z"/><path fill="'+g+'" d="M'+(x+2)+' '+(y-14)+'h6v12h-6z"/>'};return'<path fill="#fff" d="M0 '+y+'h90v4H0z"/><path fill="#9cc4ae" d="M0 '+(y+4)+'h90v60H0z"/><path fill="#b9d8c6" d="M6 '+(y+10)+'h78v8H6z"/>'+m(4,'#b9c6f2')+m(76,'#bcd8c8')};
var V={mat:function(){return ke()+nguoi(5,46,2.2)+ban(128)},
tay:function(){return'<rect width="90" height="160" fill="var(--san)"/>'+may(20,22,46)+'<rect x="27" y="34" width="32" height="9" rx="4" fill="var(--nh)"/><rect x="27" y="50" width="14" height="14" rx="3" fill="#7fb698"/><rect x="45" y="50" width="14" height="14" rx="3" fill="var(--vang)"/><rect x="27" y="68" width="14" height="14" rx="3" fill="var(--nh)"/><rect x="45" y="68" width="14" height="14" rx="3" fill="#7fb698"/>'+tay(50,76)},
can:function(){return nen+'<g class="gan">'+lung(14,34,78)+'</g>'},
man:function(){return'<rect width="90" height="160" fill="var(--san)"/><g class="gan">'+may(9,30,72)+'<rect x="20" y="52" width="50" height="46" rx="5" fill="#a9d3e6"/><path d="M20 98V86l13-12 12 12 8-6 17 14v4z" fill="#4f9a70"/><rect x="20" y="108" width="50" height="7" rx="3" fill="#7fb698"/><rect x="20" y="121" width="32" height="7" rx="3" fill="var(--nh)"/></g>'},
vat:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><g class="gan"><path d="M14 84h62c0 20-12 34-31 34S14 104 14 84z" fill="#fff"/><ellipse cx="45" cy="84" rx="31" ry="9" fill="#d98a4e"/><circle cx="36" cy="82" r="4" fill="var(--vang)"/><circle cx="53" cy="85" r="4" fill="#4f9a70"/></g><path d="M35 62c-5-6 5-10 0-17M53 62c-5-6 5-10 0-17" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'},
ban:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><rect x="10" y="20" width="34" height="66" rx="3" fill="#fff"/><rect x="14" y="24" width="26" height="58" rx="2" fill="#eef2ef"/>'+lung(51,20,30)+'<path d="M18 108c0-10 20-10 20 0s-20 12-20 22 22 8 26 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="56" y="102" width="20" height="24" rx="4" fill="#fff"/>'},
hai:function(){return ke()+quay+may(8,48,34)+'<circle cx="25" cy="74" r="8" fill="var(--nh)"/>'+may(48,48,34)+'<circle cx="65" cy="74" r="8" fill="var(--vang)"/>'},
di:function(){return'<g class="lia"><svg x="-12" width="120" height="160" viewBox="0 0 90 160" preserveAspectRatio="none">'+ke()+'</svg><rect x="-12" y="118" width="120" height="42" fill="#dfd5c2"/><rect x="38" y="92" width="70" height="42" rx="2" fill="#9cc4ae"/><rect x="36" y="88" width="72" height="5" fill="#fff"/>'+lung(48,67,10)+lung(66,67,10)+'</g><path d="M14 142h50m-9-7 9 7-9 7" fill="none" stroke="#e2483d" stroke-width="4"/>'},
doi:function(){return ke()+nguoi(-5,58,1.5)+nguoi(42,62,1.5,BAN2)+ban(124)},
khach:function(){return ke()+nguoi(-4,40,1.5)+ban(104)+nguoi(38,70,1.9,KHACH)},
/* hình riêng cho cảnh không ở quầy: mâm cơm, tờ giấy, áo, ngoài đường, trong nhà */
mam:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><circle cx="45" cy="80" r="40" fill="#b9854f"/><circle cx="45" cy="80" r="36" fill="#cf9a62"/><circle cx="32" cy="66" r="12" fill="#fff"/><circle cx="32" cy="66" r="8" fill="#4f9a70"/><circle cx="59" cy="68" r="12" fill="#fff"/><circle cx="59" cy="68" r="8" fill="#d98a4e"/><circle cx="45" cy="95" r="14" fill="#fff"/><circle cx="45" cy="95" r="10" fill="#f6e7b0"/><path d="M68 92l9 22M73 90l9 22" stroke="#7a4a30" stroke-width="2" stroke-linecap="round"/>'},
giay:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><rect x="14" y="26" width="62" height="96" rx="3" fill="#fff"/><path d="M24 42h42M24 56h36M24 70h40M24 84h26" stroke="#7fb698" stroke-width="3" stroke-linecap="round"/><path d="M54 90l22 34" stroke="#12683c" stroke-width="5" stroke-linecap="round"/><path d="M62 112c8-6 18-2 28 8v40H66c-6-16-10-34-4-48z" fill="var(--da)"/>'},
ao:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><path d="M30 34l-22 16 8 22 10-5v62h38V67l10 5 8-22-22-16c-6 9-24 9-30 0z" fill="var(--x)"/>'+lung(36,72,19)},
duong:function(){return'<rect width="90" height="160" fill="#cfe5ef"/><circle cx="70" cy="28" r="9" fill="var(--vang)"/><rect y="92" width="90" height="68" fill="#7fb698"/><path d="M38 92h14l26 68H12z" fill="#e6d8c3"/><path d="M45 100v10M45 120v12M45 142v14" stroke="#fff" stroke-width="3"/><rect x="14" y="68" width="5" height="30" fill="#7a4a30"/><circle cx="16" cy="58" r="16" fill="#4f9a70"/><path d="M60 92V70l12-10 12 10v22z" fill="#fff"/><rect x="68" y="78" width="8" height="14" fill="#d98a4e"/>'},
dem:function(){return'<rect width="90" height="160" fill="#1b2a3f"/><g stroke="#ffd84d" stroke-width="2" stroke-linecap="round"><path d="M45 30v-14M45 46v14M37 38H23M53 38h14M39 32l-9-9M51 32l9-9M39 44l-9 9M51 44l9 9"/></g><path d="M0 118h14V98h16v20h10V88h20v30h12v-14h18v56H0z" fill="#0f1826"/><rect x="20" y="104" width="5" height="5" fill="#ffd84d"/><rect x="46" y="96" width="5" height="5" fill="#ffd84d"/><rect x="78" y="112" width="5" height="5" fill="#ffd84d"/>'},
nha:function(){return nen+'<rect y="120" width="90" height="40" fill="#e6d8c3"/><rect x="12" y="26" width="38" height="44" fill="#fff"/><rect x="16" y="30" width="30" height="36" fill="#a9d3e6"/><path d="M31 30v36M16 48h30" stroke="#fff" stroke-width="3"/><path d="M62 104h18l-3 20H65z" fill="#d98a4e"/><path d="M71 104V74M71 90c-10 0-12-8-12-12 8 0 12 5 12 12zM71 84c9 0 11-8 11-12-8 0-11 5-11 12z" stroke="#4f9a70" stroke-width="2" fill="#4f9a70"/>'},
dongho:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><path d="M-4 92c30-14 66-14 98 0v40c-32-12-68-12-98 0z" fill="var(--da)"/><g class="gan"><rect x="33" y="44" width="24" height="26" fill="#2b3560"/><rect x="33" y="116" width="24" height="34" fill="#2b3560"/><rect x="24" y="64" width="42" height="52" rx="10" fill="var(--may)"/><rect x="28" y="68" width="34" height="44" rx="7" fill="#101426"/><path d="M34 82h22M34 90h14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="101" r="5" fill="none" stroke="#5fd394" stroke-width="3"/></g>'},
tainghe:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><g class="gan"><path d="M20 76c0-14 10-22 25-22s25 8 25 22z" fill="#cdd5e6"/><rect x="17" y="76" width="56" height="44" rx="16" fill="#f4f6fb"/><circle cx="45" cy="98" r="2.5" fill="#1f9a5b"/><path d="M31 62a6 7 0 1 1 6 8v8h-5zM59 62a6 7 0 1 0-6 8v8h5z" fill="#fff" stroke="#9aa3b5" stroke-width="1.2"/></g>'},
bang:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><g class="gan"><rect x="6" y="44" width="78" height="58" rx="6" fill="var(--may)"/><rect x="10" y="48" width="70" height="50" rx="3" fill="#a9d3e6"/><rect x="45" y="48" width="35" height="50" fill="#f4f8f5"/><path d="M50 58h24M50 66h24M50 74h16" stroke="#7fb698" stroke-width="3" stroke-linecap="round"/><path d="M10 98V84l12-10 11 9 12-8v23z" fill="#4f9a70"/><path d="M30 102h30l8 14H22z" fill="#c9a06b"/></g>'},
ghep:function(){return nen+'<rect width="90" height="72" fill="#16211b"/><path d="M38 24v24l20-12z" fill="#fff"/><rect y="70" width="90" height="4" fill="#fff"/>'+nguoi(18,82,1.5)},
anh:function(){return'<rect width="90" height="160" fill="#16211b"/><rect x="9" y="30" width="72" height="96" fill="#fff"/><rect x="13" y="34" width="64" height="76" fill="#a9d3e6"/><circle cx="62" cy="50" r="7" fill="var(--vang)"/><path d="M13 110V88l18-18 16 17 11-9 19 19v13z" fill="#4f9a70"/>'}};
/* cảnh đồ vật dùng bản pixel dựng sẵn (cong_cu/ve_pixel.js); cảnh có người thì ghép nhân vật vào quầy */
var hinh=function(g,chu){var p=(D.pixel||{})[g];return'<svg viewBox="0 0 90 160" aria-hidden="true">'+(p?'<image href="'+p+'" width="90" height="160"/>':V[g]())+(chu?chuHinh(chu):'')+'</svg>'};
/* chữ trên hình: xuống dòng theo bề rộng, đặt ở vùng TikTok không che */
function chuHinh(s){var d=[''],i;s.split(' ').forEach(function(t){i=d.length-1;if((d[i]+' '+t).trim().length>12&&d[i])d.push(t);else d[i]=(d[i]+' '+t).trim()});
 return d.map(function(t,k){var y=14+k*13,w=Math.min(84,t.length*5.5+8);return'<rect x="'+(45-w/2)+'" y="'+(y-1)+'" width="'+w+'" height="13" fill="#fff"/><text x="45" y="'+(y+9)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#17201b">'+h(t)+'</text>'}).join('')}
/* ==== TRÒ CHƠI "XƯỞNG PHIM" ====
   Một video = một lần đóng máy: [nhờ AI] > quay từng cảnh > xem lại > dựng > [nhờ AI] > đăng. Xong thì cuộn phim thêm một khung và nhận thẻ.
   Quanh nhân vật là 7 kỹ năng (5 quay, dựng phim, AI). 5 mục của HO (ho.py) là mục tiêu, mỗi thẻ giúp một mục tiêu. Loại video quyết định tập thẻ nào (D.bo), mỗi video chỉ 1 thẻ dựng và 1 thẻ AI, từ dễ đến khó.
   Mở dần cho người mới: video 1 chỉ quay; từ video 2 thêm dựng; từ video 4 thêm AI. Không khoá, không phạt, không xếp hạng. */
var so=function(t){var n=7;String(t||'').split('').forEach(function(c){n=(n*31+c.charCodeAt(0))%99991});return n};
/* xếp xen kẽ theo một trường, để hôm sau khác hôm trước */
var xen=function(A,ma){var theo={},ra=[],i,m;A.forEach(function(y){(theo[y[ma]]=theo[y[ma]]||[]).push(y)});for(i=0;ra.length<A.length;i++)for(m in theo)if(theo[m][i])ra.push(theo[m][i]);return ra};
var ngay=new Date(),homISO=new Date(ngay-ngay.getTimezoneOffset()*6e4).toISOString().slice(0,10);
var CON=D.y.filter(function(y){return!y.den||y.den>=homISO}),NV=window.NhanVatPG;
/* trend trainer vừa quét (trend_ngay.py): mới trong 3 ngày, mới nhất đứng đầu */
var MOI=CON.filter(function(y){return y.ngay&&Date.parse(homISO)-Date.parse(y.ngay)<3*864e5}).sort(function(a,b){return a.ngay<b.ngay?1:-1}),laMoi=function(y){return MOI.indexOf(y)>=0};
var lay=function(A,m){return A.filter(function(x){return x.ma===m})[0]},tenLoai=function(m){return lay(D.loai,m)},nhomCua=function(l){return D.nhom.filter(function(g){return g.loai.indexOf(l)>=0})[0]};
var NHOM=[{ma:'quay',ten:'Quay',the:D.ky},{ma:'dung',ten:'Dựng',the:D.dung},{ma:'ai',ten:'Khả năng sử dụng AI',the:D.ai}];
var timThe=function(m){for(var i=0;i<3;i++){var t=lay(NHOM[i].the,m);if(t)return{t:t,n:NHOM[i]}}};
var coNoi=function(y){return y.canh.some(function(c){return c.noi})};
/* thẻ hợp với ý này: video không lời thì không có phụ đề và không nhờ AI viết lời */
var theHop=function(y,n){return D.bo[y.loai][n].filter(function(m){return coNoi(y)||!(m==='phu_de'||n==='ai'&&lay(D.ai,m).luc==='truoc')})};
/* ---- lộ trình riêng trong link ?lo=: chặng bắt đầu 1-3, mức dựng 0-2, kiểu bài hợp, kiểu bài nên thử, chữ cuối là kỹ năng HO làm mục tiêu. Không có thì như người mới ---- */
var KIEU={i:'iot',m:'meo',s:'san_pham',t:'trend',n:'nghi',k:'ke',b:'binh',q:'quen'},dungLo=function(s){return/^[1-3][0-2][mstnkbqi]{2}[tcgdn]?$/.test(s||'')?s:''};
/* ---- sổ nhớ: phim = các ý đã đóng máy theo thứ tự; the = số lần đã làm thẻ dựng, thẻ AI; do = ý đang dở ---- */
var L=(function(){var d=null,r,k,i;try{d=O.luu&&O.luu.doc()}catch(e){}d=d&&typeof d==='object'?d:{};
 r={ngay:d.ngay,lan:+d.lan||0,loai:typeof d.loai==='string'?d.loai:'',phim:[],the:{},do:[],cd:lay(D.chu_de,d.cd)?d.cd:'',xn:typeof d.xn==='string'?d.xn:'',ng:Array.isArray(d.ng)?d.ng.filter(function(x){return/^\d{4}-\d\d-\d\d$/.test(x)}).slice(-30):[],lo:dungLo(O.lo)||dungLo(d.lo),nv:NV.dung(d.nv),ch:/^[a-z]{2,8}$/.test(O.ch||d.ch||'')?O.ch||d.ch:''};if(!r.nv||r.nv===NV.dung('D0d'))r.nv=NV.dung(O.nv)||NV.dung('D0d');
 if(Array.isArray(d.phim))r.phim=d.phim.filter(tim).slice(-300);else if(d.xong&&typeof d.xong==='object')for(k in d.xong)if(tim(k))for(i=0;i<Math.min(20,+d.xong[k]||0);i++)r.phim.push(k);
 if(d.the&&typeof d.the==='object')for(k in d.the)if(timThe(k)&&d.the[k]>0)r.the[k]=Math.floor(d.the[k]);
 /* bản cũ ghi i = cảnh đang quay, chưa có bước dựng và nhờ AI */
 if(Array.isArray(d.do))r.do=d.do.map(function(x){return x&&x.b==null&&x.i>=-1?{ma:x.ma,b:x.i+1,d:'',a:''}:x}).filter(function(x){return x&&tim(x.ma)&&x.b>=0&&(!x.d||lay(D.dung,x.d))&&(!x.a||lay(D.ai,x.a))&&x.b<buoc(x).length}).slice(0,10);r.do.forEach(nangCap);
 /* bản cũ nhớ 1 trong 8 loại, nay gộp còn 3 thể loại */
 if(r.loai&&tenLoai(r.loai))r.loai=nhomCua(r.loai).ma;else if(r.loai&&!lay(D.nhom,r.loai)&&!timThe(r.loai.replace('the:','')))r.loai='';return r})(),BD=+L.lo[0]||1,MD=+(L.lo[1]||0),HOP=KIEU[L.lo[2]],THU=KIEU[L.lo[3]],MT=D.ho.filter(function(x){return x.chu===L.lo[4]})[0];
if(L.ngay===homISO){S.lan=L.lan;S.loai=L.loai}
var ghi=function(){L.ngay=homISO;L.lan=S.lan;L.loai=S.loai||'';try{if(O.luu)O.luu.ghi(L)}catch(e){}};
/* mở bằng link riêng thì nhớ luôn, lần sau vào trang không cần link */
if(O.lo||O.nv||O.ch)ghi();
var daXong=function(ma){return L.phim.indexOf(ma)>=0};
var soChang=function(i){return L.phim.filter(function(m){return tim(m).chang>=i}).length};
/* chặng đang tập: chặng đầu tiên chưa đủ số video; quay video khó hơn cũng tính cho chặng dễ */
var changNay=function(){for(var i=BD;i<D.chang.length;i++)if(soChang(i)<D.chang[i-1].can)return i;return D.chang.length};
var soThe=function(m){var t=timThe(m);return t.n.ma==='quay'?L.phim.filter(function(x){return tim(x).ky.indexOf(m)>=0}).length:L.the[m]||0};
/* ---- 5 mục tiêu của HO: mỗi lần tập một thẻ là cộng cho mục tiêu mà thẻ đó giúp. Nhịp đăng đếm video xong trong tuần (từ thứ Hai) ---- */
var hoCua=function(m){return D.ho.filter(function(x){return x.the.indexOf(m)>=0})[0]};
var dauTuan=(function(){var d=new Date(homISO+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10)})();
var diemHo=function(x){return x.ma==='nhip'?L.ng.filter(function(d){return d>=dauTuan}).length:x.the.reduce(function(a,m){return a+soThe(m)},0)+(x.ma==='chu_de'?L.phim.filter(function(m){return D.ho_chu_de.indexOf(tim(m).loai)>=0}).length:0)};
var nacHo=function(x){var n=diemHo(x);return x.ma==='nhip'?Math.min(3,n):n>=12?3:n>=5?2:n>=1?1:0},chuHo=function(x){var n=diemHo(x);return x.ma==='nhip'?Math.min(n,3)+' trên 3 tuần này':n?'Đã tập '+n+' lần':'Chưa tập'};
/* ---- mỗi tuần 3 video chia theo 3 thể loại. Chỉ tiêu lấy theo chặng lúc đầu tuần nên giữa tuần không đổi ---- */
var trongTuan=function(){var n=L.ng.filter(function(d){return d>=dauTuan}).length;return n?L.phim.slice(-n):[]};
var changDau=function(){var n=trongTuan().length,A=n?L.phim.slice(0,-n):L.phim;for(var i=BD;i<D.chang.length;i++)if(A.filter(function(m){return tim(m).chang>=i}).length<D.chang[i-1].can)return i;return D.chang.length};
/* chủ đề kênh có ít ý ở thể loại nào thì chuyển phần đó sang thể loại kia */
var chiTieu=function(k){var T=D.tuan[k-1].map(function(t){return{g:lay(D.nhom,t[0]),can:t[1]}});if(L.cd&&k>1)['meo','san_pham'].forEach(function(m,i){var x=T.filter(function(t){return t.g.ma===m})[0],kia=['san_pham','meo'][i],y;if(!x||CON.filter(function(v){return v.cd.indexOf(L.cd)>=0&&nhomCua(v.loai).ma===m}).length>2)return;y=T.filter(function(t){return t.g.ma===kia})[0];T.splice(T.indexOf(x),1);if(y)y.can+=x.can;else T.unshift({g:lay(D.nhom,kia),can:x.can})});return T};
var tuanNay=function(k){var A=trongTuan(),T=chiTieu(k||changDau());T.forEach(function(t){t.co=A.filter(function(m){return nhomCua(tim(m).loai)===t.g}).length});return T};
var duTuan=function(T){return T.every(function(t){return t.co>=t.can})};
/* thể loại cần quay tiếp; đủ tuần mà còn muốn quay thì chia theo chặng đang tập */
var nhomCan=function(){var gui=function(T){T.forEach(function(t){t.co+=L.do.filter(function(x){return x.g>=dauTuan&&nhomCua(tim(x.ma).loai)===t.g}).length});return T},T=gui(tuanNay());if(duTuan(T))T=gui(tuanNay(changNay()));return T.reduce(function(a,t){return(t.co+1)/t.can<(a.co+1)/a.can?t:a}).g};
var noiTuan=function(T){return T.map(function(t){return t.can+' '+thuong(t.g.ten)}).join(', ')};
/* ---- hình chỉ tay cho người mới: điện thoại thu nhỏ, vòng đỏ là chỗ bấm. Viết chung chung để app đổi giao diện vẫn hiểu ---- */
var HD=(function(){var R=function(x,y,w,c,g,r){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+c+'" fill="'+g+'"/>'},T=function(x,y,s,g,c){return'<text x="'+x+'" y="'+y+'" font-size="'+(c||7)+'" font-weight="700" text-anchor="middle" fill="'+g+'">'+s+'</text>'},
 B=function(x,y,r){return'<circle class="cham-day" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'},M=function(g){return R(19,2,52,92,'#26332c',7)+R(22,6,46,84,g,4)},nguoi2='<circle cx="45" cy="38" r="9" fill="#e9b894"/><path d="M29 66c0-13 7-18 16-18s16 5 16 18z" fill="#12683c"/>',O=function(a){return'<svg class="hd" viewBox="0 0 90 96" aria-hidden="true">'+a+'</svg>'};
 return{quay:O(M('#cfe0d6')+nguoi2+R(22,68,46,22,'#26332c')+'<circle cx="45" cy="79" r="8" fill="#fff"/><circle cx="45" cy="79" r="6" fill="#e2483d"/>'+B(45,79,11)),
 doc:O('<g transform="translate(-14 10) scale(.8)">'+M('#cfe0d6')+nguoi2+'</g>'+'<g transform="translate(54 34)">'+R(0,0,34,20,'#9aa59f',4)+R(3,3,28,14,'#e3e8e5',2)+'</g><path d="M62 62l18 18M80 62L62 80" stroke="#e2483d" stroke-width="4"/><path d="M36 78l6 7 11-14" fill="none" stroke="#12683c" stroke-width="4"/>'),
 kich:O(R(14,4,62,88,'#fff',3)+T(45,19,'Cảnh 1','#12683c',8)+R(22,26,46,4,'#43304f',1)+R(22,34,36,4,'#43304f',1)+T(45,54,'Cảnh 2','#12683c',8)+R(22,61,46,4,'#43304f',1)+R(22,69,40,4,'#43304f',1)+R(22,77,26,4,'#f08a2c',1)),
 gui:O('<path d="M8 30h28l8 9h38v44H8z" fill="#f4d57c"/><path d="M8 44h74v39H8z" fill="#ffe7a3"/><path d="M45 76V54M35 63l10-10 10 10" fill="none" stroke="#12683c" stroke-width="6"/>'),
 nhan:O('<path d="M8 30h28l8 9h38v44H8z" fill="#f4d57c"/><path d="M8 44h74v39H8z" fill="#ffe7a3"/><path d="M45 52v22M35 65l10 10 10-10" fill="none" stroke="#e2483d" stroke-width="6"/>'),
 doan:O([0,1,2].map(function(i){return R(5+i*28,24,24,42,'#7fb698',3)+'<path d="M'+(14+i*28)+' 36v12l9-6z" fill="#fff"/>'+T(17+i*28,82,i+1,'#43304f',11)}).join('')),
 ve:O(M('#dcebee')+R(26,70,38,13,'#f4d57c',2)+T(45,79.500,'Quay xong','#43304f',6)+R(26,14,24,4,'#8aa',2)+R(26,22,36,3,'#b5cfd6',1)+R(26,28,30,3,'#b5cfd6',1)+B(45,76.500,12)),
 moi:O(M('#f4f4f4')+R(26,12,38,26,'#26332c',4)+T(45,24,'+','#fff',12)+T(45,33,'Dự án mới','#fff',6)+R(26,46,17,20,'#ccd5d0',3)+R(47,46,17,20,'#ccd5d0',3)+B(45,25,15)),
 chon:O(M('#fff')+[0,1,2,3,4,5].map(function(i){var x=25+i%3*14,y=12+Math.floor(i/3)*22;return R(x,y,12,20,i<3?'#7fb698':'#dfe5e1',2)+(i<3?'<circle cx="'+(x+7)+'" cy="'+(y+6)+'" r="4.500" fill="#e2483d"/>'+T(x+7,y+8.300,i+1,'#fff',6.500):'')}).join('')+R(44,74,21,11,'#26332c',3)+T(54.500,81.800,'Thêm','#fff',6)+B(54.500,79.500,11)),
 cat:O(R(4,8,82,38,'#26332c',4)+'<path d="M39 18v18l15-9z" fill="#fff"/>'+R(4,58,82,22,'#d9c7b8',2)+R(18,58,54,22,'#7fb698')+R(14,56,6,26,'#43304f',2)+R(70,56,6,26,'#43304f',2)+'<path d="M5 91h7m-3-3 3 3-3 3M85 91h-7m3-3-3 3 3 3" stroke="#e2483d" stroke-width="2" fill="none"/>'+B(17,69,10)+B(73,69,10)),
 xuat:O(M('#26332c')+R(49,9,17,10,'#f4d57c',3)+T(57.500,16.300,'Xuất','#43304f',6)+R(26,24,38,40,'#7fb698',2)+R(25,72,40,8,'#5b6a62',2)+B(57.500,14,12)),
 cong:O(M('#fff')+R(25,10,40,60,'#dfe5e1',3)+R(36,75,18,11,'#26332c',4)+T(45,84,'+','#fff',11)+B(45,80.500,12)),
 tai:O(M('#cfe0d6')+R(22,66,46,24,'#26332c')+'<circle cx="45" cy="78" r="8" fill="#e2483d"/>'+R(26,72,11,12,'#7fb698',2)+'<path d="M27 82l4-5 5 5z" fill="#fff"/>'+R(54,72,11,12,'#7fb698',2)+'<path d="M55 82l4-5 5 5z" fill="#fff"/>'+B(31.500,78,9)+B(59.500,78,9)),
 dan:O(M('#fff')+R(25,11,40,32,'#fdf1cf',2)+R(28,15,32,3,'#43304f',1)+R(28,21,26,3,'#43304f',1)+R(28,27,30,3,'#2f7fb5',1)+R(28,33,20,3,'#2f7fb5',1)+R(25,50,40,3,'#dfe5e1')+R(25,58,40,3,'#dfe5e1')+B(45,27,18)),
 dang:O(M('#fff')+R(25,11,40,20,'#f1f1f1',2)+R(25,72,40,13,'#e2483d',3)+T(45,81,'Đăng','#fff',8)+B(45,78.500,13))}})();
var hd=function(A){return'<ol class="hds">'+A.map(function(a,i){return'<li>'+HD[a[0]]+'<span><b>'+a[1]+'</b>'+(a[2]?'<span class="mo">'+a[2]+'</span>':'')+'</span></li>'}).join('')+'</ol>'};
/* 4 chặng đường của mọi video, dùng cùng tên ở màn chào và trên đầu mỗi bước */
var PHAN=[['Kịch bản','kich'],['Quay','quay'],['Gửi','gui'],['Đăng','dang']],PHAN_CUA={nho:0,cach:1,canh:1,xem:1,gui:2,cho:2,ghep:2,dung:2,xuat:2,soat:3,dang:3};
/* ---- các bước của một video ---- */
/* PG quay rồi gửi, trainer ghép (trainer chốt 02/01/2027). tu = bạn nào muốn tự ghép thì đi đường cũ */
var phan=function(x){return PHAN.map(function(f,i){return i===2&&x&&x.tu?['Ghép','cat']:f})};
function buoc(x){var y=tim(x.ma),a=x.a&&lay(D.ai,x.a),B=[];if(a&&a.luc==='truoc')B.push({k:'ai',p:0});if(x.m)B.push({k:'cach'});if(!(x.v>2))B.push({k:'nho'});y.canh.forEach(function(c,i){B.push({k:'canh',i:i})});B.push({k:'xem'});
 if(!x.v){if(x.d)B.push({k:'dung'});if(a&&a.luc==='sau')B.push({k:'ai',p:3});B.push({k:'dang'});return B}
 if(x.v===4&&!x.tu){B.push({k:'gui'},{k:'cho'});if(a&&a.luc==='sau')B.push({k:'ai',p:3});B.push({k:'soat'},{k:'dang'});return B}
 B.push({k:'ghep'});if(x.d)B.push({k:'dung'});B.push({k:'xuat'});if(a&&a.luc==='sau')B.push({k:'ai',p:3});B.push({k:'soat'},{k:'dang'});return B}
/* bản lưu cũ chưa có bước ghép, xuất: giữ đúng chỗ đang làm */
function nangCap(x){if(x.v===4)return;var c=buoc(x)[x.b],cu=!x.v;x.v=4;if(!c)return;if(cu&&c.k==='dang')c={k:'ghep'};if(c.k==='nho')c={k:'canh',i:0};if(/ghep|dung|xuat|soat|dang/.test(c.k)||c.p===3)x.tu=1;buoc(x).some(function(b,i){if(b.k===c.k&&b.i===c.i){x.b=i;return true}})}
/* thẻ kế tiếp trong bộ: thẻ dễ nhất chưa làm đủ 2 lần, đủ hết thì lấy thẻ ít làm nhất */
/* bạn đã tự edit thì bắt đầu từ thẻ khó hơn */
var chonThe=function(A){if(MD===2&&A.length>1)A=A.slice(1).concat(A[0]);return A.filter(function(m){return soThe(m)<2})[0]||A.slice().sort(function(a,b){return soThe(a)-soThe(b)})[0]||''};
/* có mục tiêu thì chỉ tập thẻ của mục tiêu: trong bộ của loại video trước, rồi thẻ dùng được cho mọi video */
var theMT=function(y,n){var A=theHop(y,n);if(!MT)return A;var nhom=n==='dung'?D.dung:D.ai,B=A.filter(function(m){return MT.the.indexOf(m)>=0});
 if(!B.length)B=MT.chung.filter(function(m){return lay(nhom,m)&&(coNoi(y)||!(m==='phu_de'||n==='ai'&&lay(D.ai,m).luc==='truoc'))});return B.length?B:A};
function taoDo(y){var n=L.phim.length,ep=(S.loai||'').slice(0,4)==='the:'&&timThe(S.loai.slice(4)),x={ma:y.ma,v:4,m:n<3&&!MD?1:0,b:0,d:n>=1||MD?chonThe(theMT(y,'dung')):'',a:n>=3||MD===2?chonThe(theMT(y,'ai')):''};
 if(ep&&ep.n.ma==='dung'&&theHop(y,'dung').indexOf(ep.t.ma)>=0){x.d=ep.t.ma;x.tu=1}if(ep&&ep.n.ma==='ai'&&theHop(y,'ai').indexOf(ep.t.ma)>=0)x.a=ep.t.ma;return x}
var dangDo=function(ma){return lay(L.do,ma)},boDo=function(ma){L.do=L.do.filter(function(x){return x.ma!==ma})};
var nhoBuoc=function(){boDo(S.x.ma);if(S.x.b>0)L.do=[S.x].concat(L.do).slice(0,10);ghi()};
var canhXong=function(x){return buoc(x).slice(0,x.b).filter(function(b){return b.k==='canh'}).length};
var toiDau=function(x){var b=buoc(x)[x.b];return{canh:'Quay tiếp cảnh '+((b.i||0)+1),xem:'Xem lại cảnh',gui:'Gửi cảnh quay',cho:'Nhận video',ghep:'Ghép cảnh tiếp',dung:'Ghép cảnh tiếp',xuat:'Lưu video',ai:'Nhờ AI tiếp',soat:'Đăng video',dang:'Đăng video',cach:'Quay tiếp cảnh 1',nho:'Bắt đầu quay'}[b.k]};
var xongMay=function(x){var n=tim(x.ma).canh.length,c=canhXong(x);return dangCho(x)?'Đã gửi, trainer đang ghép':!c?'Chưa quay cảnh nào':c<n?'Đã quay '+c+' trên '+n+' cảnh':'Đã quay đủ '+n+' cảnh'};
/* đã gửi, đang chờ trainer ghép */
var dangCho=function(x){return buoc(x)[x.b].k==='cho'};
/* ---- mỗi ngày một nhiệm vụ, một video, theo thể loại tuần này còn thiếu. Ý đang dở không đưa lại, ý đã quay nhường chỗ cho ý chưa quay ---- */
var chuaQuay=function(A){var R=A.filter(function(y){return!dangDo(y.ma)}),B;if(!R.length)R=A;B=R.filter(function(y){return!daXong(y.ma)});return B.length?B:R};
var homNay=function(){
 if(S.loai){var t=S.loai.slice(0,4)==='the:'&&timThe(S.loai.slice(4)),T=xen(chuaQuay(CON.filter(function(y){return!t?nhomCua(y.loai).ma===S.loai:t.n.ma==='quay'?y.ky.indexOf(t.t.ma)>=0:theHop(y,t.n.ma).indexOf(t.t.ma)>=0})),'loai').sort(function(a,b){return laMoi(b)-laMoi(a)||a.chang-b.chang});return T[S.lan%T.length]}
 /* quen tay rồi thì trend mới quét được làm nhiệm vụ trước, bấm đổi thì sang ý khác */
 if(!S.lan&&L.phim.length>2){var nong=MOI.filter(function(y){return!daXong(y.ma)&&!dangDo(y.ma)})[0];if(nong)return nong}
 var k=changNay(),vao=L.phim.length<3&&!MD,g=nhomCan(),
 /* 3 video đầu chỉ đưa ý quay khoảng 10 phút */
 ranh=chuaQuay(CON.filter(function(y){return!vao||y.phut<=10})),A=ranh.filter(function(y){return nhomCua(y.loai)===g}),hep=function(f){var B=A.filter(f);if(B.length)A=B},seed=Math.floor(Date.parse(homISO)/864e5)+so(O.ai)+L.phim.length,B,j;
 /* đúng thể loại tuần này cần, rồi đúng chủ đề kênh, đúng chặng, đúng kiểu hợp với bạn */
 if(!A.length)A=ranh;if(L.cd&&k>1&&g.ma!=='doi')hep(function(y){return y.cd.indexOf(L.cd)>=0});
 if(A.some(function(y){return y.chang===k}))hep(function(y){return y.chang===k});else hep(function(y){return y.chang>k});
 [HOP,THU].some(function(l){var n=A.length;if(l)hep(function(y){return y.loai===l});return A.length<n});
 /* bấm đổi hết thể loại này thì sang ý khác trong chặng */
 B=ranh.filter(function(y){return y.chang===k&&A.indexOf(y)<0});A=xen(A,'loai');B=xen(B,'loai');j=S.lan%(A.length+B.length);
 return j<A.length?A[(seed+j)%A.length]:B[j-A.length]};
/* ---- mảnh ghép dùng chung ---- */
/* bảng ký tự màu (nhan_vat.py) thành hình pixel: mỗi màu một nét vẽ */
var pix=function(A){var theo={},m,ra='';A.forEach(function(r,y){for(var x=0,d;x<r.length;x=d){d=x+1;while(r[d]===r[x])d++;if(r[x]!=='.')theo[r[x]]=(theo[r[x]]||'')+'M'+x+' '+y+'h'+(d-x)+'v1H'+x+'z'}});for(m in theo)ra+='<path fill="'+NV.mau[m]+'" d="'+theo[m]+'"/>';return'<svg class="px" viewBox="0 0 '+A[0].length+' '+A.length+'" shape-rendering="crispEdges" aria-hidden="true">'+ra+'</svg>'};
var bt=function(m){return pix(D.bt[m])},nhanVat=function(){return pix(NV.ve(L.nv,changNay()))};
var ve1=function(t){return'<button class="ve" data-ve>‹ '+h(t)+'</button>'};
var nut=function(d,chu,lop){return'<button class="'+(lop||'chinh')+'" '+d+'>'+chu+'</button>'};
var net=function(d){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'};
var ICON={'':'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>',meo:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.700-1 1.300-1 2H9c0-.7-.3-1.300-1-2Z"/>',san_pham:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',iot:'<rect x="7" y="7" width="10" height="10" rx="2.500"/><path d="M9 7V3h6v4M9 17v4h6v-4M12 10v2.500l1.500 1"/>',trend:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',nghi:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/>',doi:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',ke:'<path d="M12 6c-2-1.700-5-2-8-2v14c3 0 6 .3 8 2 2-1.700 5-2 8-2V4c-3 0-6 .3-8 2Zm0 0v14"/>',binh:'<path d="M4 5h16v11h-9l-4 4v-4H4ZM8 9h8M8 12h5"/>',quen:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>'};
var thuong=function(t){return/^[A-Z]{2}/.test(t)?t:t.charAt(0).toLowerCase()+t.slice(1)};
var gon=function(y){return(y.nguoi!==1?'Hai người':y.mat?'Một mình':'Không lộ mặt')+', '+(y.phut>=60?'hơn 1 tiếng':y.phut+' phút')};
var thanh=function(a,b){return'<i class="tb"><i style="width:'+Math.min(100,Math.round(a/b*100))+'%"></i></i>'};
var cham=function(n){var m=n>=6?3:n>=3?2:n>=1?1:0;return'<i class="cham" aria-hidden="true">'+[1,2,3].map(function(i){return'<i class="'+(i<=m?'r':'')+'"></i>'}).join('')+'</i>'};
var nac=function(m){return cham(m>2?6:m>1?3:m)};
var muc=function(n){return n>=6?'Vững':n>=3?'Đã quen':n>=1?'Mới biết':'Chưa có'};
/* cuộn phim của chặng: mỗi video đã đóng máy là một khung, ô sáng là khung sắp quay */
var cuon=function(i,moi){i=i||changNay();var c=D.chang[i-1],A=L.phim.filter(function(m){return tim(m).chang>=i});A=A.slice(-c.can);
 for(var r='',k=0;k<c.can;k++){var y=A[k]&&tim(A[k]);r+=y?'<span class="kh'+(moi&&k===A.length-1?' moi':'')+' co">'+hinh(y.canh[0].ve||y.canh[0].goc).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')+'</span>':'<span class="kh '+(k===A.length?'toi':'')+'"></span>'}
 return{i:i,c:c,n:A.length,html:'<span class="cuon" aria-hidden="true">'+r+'</span>'}};
/* mỗi thể loại của tuần một ô, mỗi chấm vuông là một video, quay xong thì chấm sáng */
var oTuan=function(){var T=tuanNay(),n=T.reduce(function(a,t){return a+Math.min(t.co,t.can)},0);return{T:T,n:n,du:duTuan(T),html:'<span class="ot" aria-hidden="true">'+T.map(function(t){for(var r='',i=0;i<t.can;i++)r+='<u class="'+(i<t.co?'co':'')+'"></u>';return'<i class="'+(t.co>=t.can?'du':'')+'" style="flex-grow:'+t.can+'">'+h(t.g.ten)+r+'</i>'}).join('')+'</span>'}};
var dongTuan=function(){var x=oTuan();return'<button class="chang" data-di="tien-trinh"><span><b>'+(x.du?'Đủ video tuần này rồi':'Tuần này quay 3 video')+'</b><span class="mo">'+x.n+' trên 3 ›</span></span>'+x.html+'</button>'};
/* kỹ năng này thuộc nhóm nào và giúp mục tiêu nào */
var viSao=function(m){return{quay:'Quay',dung:'Dựng phim',ai:'Sử dụng AI'}[timThe(m).n.ma]+', giúp '+hoCua(m).ten};
var theNho=function(m,mo){var t=timThe(m);return'<button class="tn" data-di="the/'+m+'">'+bt(m)+'<span><b>'+h(t.t.ten)+'</b><span class="mo">'+(mo||muc(soThe(m)))+'</span></span>'+cham(soThe(m))+'</button>'};
/* ---- màn chính: nhân vật ở giữa, 7 kỹ năng tỏa ra xung quanh (trainer chốt 02/01/2027). 5 mục của HO là mục tiêu, nằm ở dòng trên. Vị trí tính theo phần trăm sân ---- */
var NUT=[['ke','Kể chuyện',50,11],['mat','Lên hình',14,25],['phoi','Quay chung',86,25],['noi','Nói rõ ý',14,54],['may','Cầm máy',86,54],['dung','Dựng phim',17,80],['ai','Khả năng<br>sử dụng AI',83,80]];
/* nối hai phía: mục tiêu này cần ô kỹ năng nào, kỹ năng này giúp mục tiêu nào */
var nutCua=function(x){return NUT.map(function(n){return n[0]}).filter(function(m){var g=lay(NHOM,m);return m===x.nen||(g?g.the.some(function(t){return x.the.indexOf(t.ma)>=0}):x.the.indexOf(m)>=0)})};
var giupHo=function(m){return D.ho.filter(function(x){return x.nen===m||x.the.indexOf(m)>=0})};
var coThe=function(n){return n.the.filter(function(t){return soThe(t.ma)}).length};
/* nền là quầy điện thoại, màu biển theo chuỗi PG đang đứng; không vẽ logo. Có ảnh thật ở anh/quay/<chuỗi>.jpg thì dùng ảnh. Ô vuông 90x100, neo ở đáy */
var QUAY=[['rieng','Shop riêng','#7fb698','#e3f0e8'],['tgdd','Thế Giới Di Động','#efd06a','#57503c'],['dmx','Điện Máy Xanh','#7fb0d8','#f4dc86'],['fpt','FPT Shop','#eba57c','#fff3e8'],['viettel','Viettel Store','#e0898d','#fff0ee'],['cps','CellphoneS','#dd8585','#fff'] ];
var quayCua=function(){return QUAY.filter(function(x){return x[0]===L.ch})[0]||QUAY[0]};
var coAnh=function(){return(D.anh_quay||[]).indexOf(quayCua()[0])>=0};
/* ba lớp cho có chiều sâu: ảnh quầy mờ ở xa, nhân vật nét ở giữa, mặt bàn ở gần */
var canhNen=function(){var u=quayCua();if(coAnh())return'<div class="canh-nen sau" aria-hidden="true"><img class="xa" src="'+(O.goc||'')+'anh/quay/'+u[0]+'.png" alt=""><i class="suong"></i><i class="ban"></i></div>';
 var o=function(x,y,w,c,g){return'<path fill="'+g+'" d="M'+x+' '+y+'h'+w+'v'+c+'h-'+w+'z"/>'},dt=function(x,y,g){return o(x,y,4,7,'#5d6b70')+o(x+1,y+1,2,5,g)},hop=function(x,y,g){return o(x,y,5,6,g)+o(x+1,y+1,3,1,'#ffffffaa')},r='',i,k,M=['#bcd8c8','#d9d3ea','#f0dcc4','#c9dde8'];
 r+=o(0,0,90,100,'#f3eee2');for(i=0;i<4;i++)r+=o(6+i*22,8,12,2,'#fff')+o(7+i*22,10,10,1,'#fbf3cf');
 r+=o(0,16,90,9,u[2])+o(0,25,90,1,'#00000018');for(i=0;i<6;i++)r+=o(5+i*15,19,8,3,u[3]);
 [[3,26],[61,26]].forEach(function(a){r+=o(a[0],31,a[1],39,'#e6dcc8')+o(a[0]+1,32,a[1]-2,37,'#fbf8f0');for(k=0;k<3;k++){for(i=0;i<4;i++)r+=k===1?dt(a[0]+2+i*6,35+k*12,M[i]):hop(a[0]+2+i*6,36+k*12,M[(i+k)%4]);r+=o(a[0]+1,42+k*12,a[1]-2,1,'#cdbfa5')}});
 r+=o(33,33,24,30,'#8fbfa3')+o(34,34,22,28,'#cfe5d6')+o(41,39,8,15,'#5d6b70')+o(42,40,6,13,'#a9d3c0')+o(37,57,16,2,'#8fbfa3');
 r+=o(0,70,90,30,'#dfd5c2');for(i=0;i<9;i++)r+=o(i*10+(i%2?0:5),76+(i%3)*8,5,1,'#d0c4ad');
 r+=o(0,70,90,1,'#cbbda3')+o(28,84,34,3,'#cdbfa6')+o(25,87,40,2,'#cdbfa6');
 [[0,25],[65,25]].forEach(function(a){r+=o(a[0],72,a[1],3,'#fff')+o(a[0],75,a[1],11,'#9cc4ae')+o(a[0],86,a[1],2,'#82ab95')+o(a[0]+3,78,a[1]-6,5,'#b9d8c6');for(i=0;i<3;i++)r+=o(a[0]+4+i*7,68,3,4,'#5d6b70')+o(a[0]+3+i*7,72,5,1,'#b7c2c0')});
 return'<div class="canh-nen sau" aria-hidden="true"><svg class="xa" viewBox="0 0 90 100" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">'+r+'</svg><i class="suong"></i><i class="ban"></i></div>'};
/* người mới: chưa thấy kỹ năng, mục tiêu. Chỉ biết 4 bước và một nút. Xong video đầu thì hiện 7 kỹ năng, xong 3 video thì hiện mục tiêu và chủ đề kênh */
var BUOC4=['kich','quay','gui','dang'];
function veNha(){var x=L.do.filter(function(z){return!dangCho(z)})[0],C=L.do.filter(dangCho)[0],G=lay(D.ho,S.sang)||(S.sang===undefined?MT:null),rong=L.phim.length<3,can=G&&!rong?nutCua(G):[],moi=!L.phim.length,N=NUT.map(function(n){var g=lay(NHOM,n[0]),k=g?coThe(g):soThe(n[0]);return{ma:n[0],ten:n[1],x:n[2],y:n[3],k:k,mt:can.indexOf(n[0])>=0,nen:!!G&&!rong&&G.nen===n[0],di:(g?'nhom/':'the/')+n[0],mo:g?k+' trên '+g.the.length:''}});
 return'<h1 class="an" tabindex="-1">Xưởng phim của bạn</h1>'+dongTuan()+(rong?'':'<div class="nam" role="group" aria-label="5 mục tiêu của kênh, chạm để xem cần kỹ năng nào">'+D.ho.map(function(g){return'<button data-sang="'+g.ma+'" aria-pressed="'+(g===G)+'">'+bt(g.ma)+'<b>'+h(g.ten)+'</b>'+nac(nacHo(g))+'</button>'}).join('')+'</div>'+(G?'<button class="dich" data-di="ho/'+G.ma+'"><span>Cách đạt</span><b>'+h(G.ten)+'</b></button>':''))+'<div class="san'+(rong?' rong':G?' mot-dich':'')+(x||C||L.xn===homISO?' them':'')+'">'+canhNen()+'<svg class="day-noi" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+N.map(function(n){return'<path class="'+(n.mt?'can':n.k?'r':'')+'" vector-effect="non-scaling-stroke" d="M50 56L'+n.x+' '+n.y+'"/>'}).join('')+'</svg>'
 +'<button class="nv" data-di="nhan-vat" aria-label="Chỉnh nhân vật">'+nhanVat()+'<b>'+h(NV.danh[changNay()-1])+'</b>'+(moi?'<span>Chạm để chỉnh</span>':'')+'</button>'
 +N.map(function(n){return'<button class="kn'+(n.k?' r':'')+(n.mt?' mt':'')+'" style="left:'+n.x+'%;top:'+n.y+'%" data-di="'+n.di+'"><i>'+bt(n.ma)+'</i>'+(n.nen?'<u>Nên tập</u>':'')+'<b>'+n.ten+'</b>'+(n.mo?'<span>'+n.mo+'</span>':cham(n.k))+'</button>'}).join('')+'</div>'
 +'<div class="day">'+(x?'<p>Đang quay dở: '+h(tim(x.ma).ten)+'</p><div class="doi">'+nut('data-di="chon"','Khác','phu')+nut('data-di="'+x.ma+'/quay"',toiDau(x))+'</div>':C?'<p>Trainer đang ghép: '+h(tim(C.ma).ten)+'</p><div class="doi">'+nut('data-di="'+C.ma+'/quay"','Nhận','phu')+nut('data-di="chon"',L.xn===homISO?'Quay thêm một video':'Làm video hôm nay')+'</div>':L.xn===homISO?'<p>Xong hôm nay rồi, mai có video mới.</p>'+nut('data-di="chon"','Quay thêm một video'):nut('data-di="chon"',moi?'Làm video đầu tiên':'Làm video hôm nay'))+'</div>'}
/* ---- chỉnh nhân vật: bấm là thấy đổi ngay ---- */
function veTao(){var x=NV.tach(L.nv);return ve1('Nhân vật')+'<h1 tabindex="-1">Nhân vật của bạn</h1><div class="mung dinh quay-nen">'+canhNen()+nhanVat()+'</div><h2>Nhân vật là</h2><div class="nvc" role="group" aria-label="Nhân vật là">'+['Nữ','Nam'].map(function(t,i){return'<button data-nv="7'+i+'" aria-pressed="'+(NV.nam(L.nv)===!!i)+'">'+t+'</button>'}).join('')+'</div>'+'<h2>Bạn đứng quầy nào?</h2><div class="nvc" role="group" aria-label="Quầy">'+QUAY.map(function(q){return'<button data-ch="'+q[0]+'" aria-pressed="'+(q===quayCua())+'">'+q[1]+'</button>'}).join('')+'</div>'+NV.chon.map(function(c,i){return'<h2>'+c[0]+'</h2><div class="nvc" role="group" aria-label="'+c[0]+'">'+Object.keys(c[1]).filter(function(k){return NV.hop(NV.nam(L.nv),i,k)||(i<6?x.mot[i]===k:x.them.indexOf(k)>=0)}).map(function(k){return'<button data-nv="'+i+k+'" aria-pressed="'+(i<6?x.mot[i]===k:x.them.indexOf(k)>=0)+'">'+c[1][k]+'</button>'}).join('')+'</div>'}).join('')+'<div class="day">'+nut('data-dau','Xong')+'</div>'}
var veLoai=function(){return'<div class="loai" role="group" aria-label="Loại video">'+[{ma:'',ten:'Gợi ý'}].concat(D.nhom).map(function(l){return'<button data-loai="'+l.ma+'" aria-pressed="'+((S.loai||'')===l.ma)+'">'+net(ICON[l.ma])+'<span>'+h(l.ten)+'</span>'+(l.ma==='doi'&&MOI.length?'<u>Mới</u>':'')+'</button>'}).join('')+'</div>'};
/* ảnh thật nên chụp cho ý này; có người khác trong hình thì kèm câu xin phép để chép */
var XIN='Em xin phép chụp chung một tấm và đăng lên kênh TikTok của em được không ạ?';
var anhThat=function(y){return'<ul class="anh">'+y.anh.map(function(a){return'<li>'+h(a.ten)+(a.xin?' <u>Xin phép trước</u>':'')+'</li>'}).join('')+'</ul>'+(y.anh.some(function(a){return a.xin})?'<p class="mo">Câu xin phép: "'+XIN+'"</p>':'')};
/* từng cảnh: hình, làm gì, nói gì */
var kichBan=function(y){return'<ol class="kb">'+y.canh.map(function(c,i){return'<li>'+hinh(c.ve||c.goc)+'<div><b>Cảnh '+(i+1)+'</b><span class="mo">'+h(c.lam)+'</span><p>'+(c.noi?noiHtml(c.noi):'Không cần nói')+'</p></div></li>'}).join('')+'</ol>'};
var bonHinh=function(){return'<ol class="bon">'+PHAN.map(function(f,i){return'<li class="'+(i?'':'nay')+'">'+HD[BUOC4[i]]+'<b>'+(i+1)+'. '+f[0]+'</b></li>'}).join('')+'</ol>'};
/* ---- một trang cho một video: 4 bước, từng cảnh kèm lời, bấm là quay. chon = video hôm nay, đổi được ---- */
function trang(y,chon,dau){var z=dangDo(y.ma),x=z||taoDo(y);return ve1(chon?'Nhân vật':'Video hôm nay')+'<div class="y" data-di="'+y.ma+'">'+(dau?'<p class="tren-ten">'+dau+'</p>':'')+'<h1 tabindex="-1">'+h(y.ten)+'</h1><p class="mo duoi">'+(z?xongMay(z):h(nhomCua(y.loai).ten)+', '+thuong(gon(y)))+'</p></div>'+bonHinh()+kichBan(y)
 +(coNoi(y)?'<button class="phu ai" data-chep="giong">Nhờ AI sửa lời giống bạn nói</button>':'')
 +'<details class="them"><summary>Xem thêm</summary><p>'+h(y.nho)+'</p><h2>Ảnh thật nên chụp</h2>'+anhThat(y)+(L.phim.length?'<h2>Kỹ năng bạn sẽ tập</h2>'+y.ky.concat(x.tu&&x.d||[],x.a||[]).map(function(m){return theNho(m,viSao(m))}).join(''):'')+'<button class="xem" data-di="'+y.ma+'/canh">Cách đặt máy từng cảnh</button>'+(z?'<button class="xem" data-tudau>Quay lại từ đầu</button>':'')+'</details>'
 +(chon?'<h2>Thích kiểu khác?</h2>'+veLoai()+'<div class="day"><div class="doi"><button class="phu" data-khac>Đổi video</button>'+nut('data-di="'+y.ma+'/quay"',z?toiDau(z):'Bắt đầu quay')+'</div></div>':nutQuay(y))}
function veDau(){var t=(S.loai||'').slice(0,4)==='the:'&&timThe(S.loai.slice(4)),y=S.y=homNay();
 return trang(y,1,t?'Tập: '+h(t.t.ten):laMoi(y)?'Trend mới':L.xn===homISO?'Hôm nay xong rồi, đây là video thêm':L.lo?'Video hôm nay, chọn riêng cho bạn':'Video hôm nay')}
function veY(){return trang(S.y)}
var nutQuay=function(y){var z=dangDo(y.ma);return'<div class="day">'+nut('data-di="'+y.ma+'/quay"',z?toiDau(z):'Bắt đầu quay')+'</div>'};
/* kịch bản đầy đủ: từng cảnh ghi rõ làm gì, đặt máy sao, nói gì; lời liền mạch và chữ đăng bài nằm trong mục mở ra */
var lienMach=function(y){return y.canh.map(function(c){return c.noi}).filter(Boolean).concat(y.hoi).join('\n\n')};
var chuDang=function(y){return y.ten+'. '+y.hoi+' '+(D.hashtag||[]).map(function(t){return'#'+t}).join(' ')};
function veCanh(){var y=S.y;return ve1(y.ten)+'<h1 tabindex="-1">Kịch bản</h1><p class="mo duoi">'+y.canh.length+' cảnh, khoảng '+giay(y)+' giây</p>'
 +(/\[/.test(lienMach(y))?'<p class="nho"><mark>[Chữ tô vàng]</mark> là chỗ bạn thay bằng chuyện của mình.</p>':'')
 +'<ol class="canh">'+y.canh.map(function(c,i){return'<li><h2>Cảnh '+(i+1)+', '+c.giay+' giây</h2><div class="hc">'+hinh(c.ve||c.goc,c.chu)+'<dl><dt>Làm gì</dt><dd>'+h(c.lam)+'</dd><dt>Đặt máy</dt><dd>'+h(D.goc[c.goc].dat)+'</dd></dl></div><div class="noi">'+(c.noi?'<span class="mo">Bạn nói</span><p>'+noiHtml(c.noi)+'</p>':'<span class="mo">Cảnh này không cần nói</span>')+'</div></li>'}).join('')+'</ol>'
 +(coNoi(y)?'<details><summary>Lời thoại liền một mạch</summary><p class="mach">'+noiHtml(lienMach(y))+'</p><button class="phu" data-chep="mach">Chép lời thoại</button></details>':'')
 +'<details><summary>Chữ khi đăng bài</summary><p class="mach">'+h(chuDang(y))+'</p><button class="phu" data-chep="dang">Chép chữ đăng bài</button></details>'+nutQuay(y)}
/* câu lệnh AI: bối cảnh + lời của video + việc cần nhờ, chép một lần là đủ */
var lenhAI=function(y,a){return'Mình là nhân viên bán điện thoại OPPO, tự quay video TikTok. Video dài khoảng '+giay(y)+' giây, tên là "'+y.ten+'".\n\n'+(coNoi(y)?'Lời hiện tại:\n'+y.canh.map(function(c,i){return'Cảnh '+(i+1)+' ('+c.lam+'): '+(c.noi||'không nói')}).join('\n'):'Video không có lời, chỉ có hình: '+y.canh.map(function(c){return c.lam}).join(' '))+'\n\nViệc cần làm: '+a.viec+'\n\n'+D.ai_chung};
var linkVideo=function(t){return t.video?'<a class="phu" href="'+h(t.video)+'" target="_blank" rel="noopener">Xem video hướng dẫn</a>':''};
var cachLam=function(t,n){return n==='ai'?'<ol class="dan"><li>Bấm nút chép câu lệnh bên dưới.</li><li>Mở Gemini hoặc ChatGPT, dán vào rồi gửi'+(t.ma==='gop_y'?', kèm video (dưới 5 phút)':'')+'.</li><li>Đọc lại, sửa theo ý mình. AI có thể nói sai.'+(t.luc==='truoc'?' Có lời mới thì quay theo lời mới, trang này vẫn hiện lời cũ.':'')+'</li></ol>':'<ol class="dan">'+t.buoc.map(function(b){return'<li>'+h(b)+'</li>'}).join('')+'</ol>'};
/* ---- làm từng bước, mỗi màn một việc ---- */
function veQuay(){var x=S.x,y=tim(x.ma),n=y.canh.length,B=buoc(x),b=B[x.b],c=y.canh[b.i],dau,than,toi,bo='',t;
 if(b.k==='cach'){dau='Quay bằng máy của bạn';toi='Xem cảnh 1';than='<p class="cau c2">Quay bằng Camera có sẵn trong điện thoại</p>'+hd([['doc','Cầm điện thoại thẳng đứng','Đừng xoay ngang.'],['quay','Mở Camera, chọn Video, bấm nút đỏ','Bấm lần nữa để dừng.'],['doan','Mỗi cảnh quay một đoạn riêng','Video này có '+n+' cảnh, vậy là '+n+' đoạn.'],['ve','Quay xong một cảnh thì mở lại trang này','Bấm nút vàng để xem cảnh tiếp theo.']])}
 else if(b.k==='canh'){dau='Cảnh '+(b.i+1)+' trên '+n;toi='Đã quay xong cảnh '+(b.i+1);than=(x.m?'<p class="nhac">Đọc xong thì mở Camera quay cảnh này, rồi quay lại đây.</p>':'')+'<div class="tren">'+hinh(c.ve||c.goc,c.chu)+'<div><h3>'+h(c.lam)+'</h3><p class="mo">'+h(D.goc[c.goc].dat)+'</p></div></div>'+(c.noi?'<div><p class="mo">Bạn nói, khoảng '+c.giay+' giây</p><p class="cau'+(c.noi.length>150?' c3':c.noi.length>70?' c2':'')+'">'+noiHtml(c.noi)+'</p></div>':'<p class="cau">Không cần nói, quay '+c.giay+' giây</p>')}
 else if(b.k==='xem'){dau='Xem lại';toi=x.tu?'Ổn rồi, đi ghép':'Ổn rồi, đi gửi';than='<p class="cau">Quay đủ '+n+' cảnh rồi!</p><p>Mở thư viện ảnh, xem lại '+n+' đoạn vừa quay. Nhìn có rõ không? Nghe có rõ từng chữ không? Đoạn nào chưa rõ thì quay lại ngay.</p><p><b>Ảnh thật đã chụp chưa?</b> Chụp luôn lúc còn ở đây, khỏi phải tạo ảnh.</p>'+anhThat(y)}
 else if(b.k==='gui'){dau='Gửi '+n+' cảnh cho trainer';toi='Đã gửi xong';bo='<button class="bo" data-tu>Mình muốn tự ghép</button>';than='<p class="cau c2">Bạn không cần ghép. Trainer ghép giúp bạn.</p>'+hd([['gui','Mở app OPPO Thanh Bình, vào TikTok, bấm Video Raw'],['cong','Bấm dấu +, chọn Tải tệp lên'],['chon','Chọn đủ '+n+' đoạn vừa quay, kèm ảnh thật','Gửi nguyên bản, đừng cắt, đừng thêm nhạc.']])}
 else if(b.k==='cho'){dau='Chờ trainer ghép';toi='Đã nhận video';than='<p class="cau c2">Xong phần của bạn rồi! Giờ chờ trainer ghép.</p>'+hd([['nhan','Khi có video, mở app, vào TikTok, bấm Video Edited','Tìm video của bạn rồi tải về máy.'],['ve','Tải xong thì quay lại đây, bấm Đã nhận video']])+'<button class="phu" data-dau>Về nhân vật, lát nữa xem</button>'}
 else if(b.k==='ghep'){bo='<button class="bo" data-tu>Gửi trainer ghép giúp</button>';dau='Ghép '+n+' cảnh lại';toi='Ghép xong';than='<p class="cau c2">Mở app CapCut</p>'+(x.m?'<p class="mo">Chưa có thì tải miễn phí trên App Store hoặc CH Play.</p>':'')+hd([['moi','Bấm Dự án mới'],['chon','Chọn '+n+' đoạn vừa quay, rồi bấm Thêm','Chạm đúng thứ tự: cảnh 1 trước, cảnh '+n+' sau cùng.'],['cat','Chạm vào từng đoạn, kéo hai đầu vào','Bỏ lúc chưa nói và lúc đã nói xong.']])}
 else if(b.k==='xuat'){dau='Lưu video về máy';toi='Đã lưu về máy';than=hd([['xuat','Vẫn trong CapCut, bấm Xuất ở góc trên','Chờ chạy xong, đừng thoát ra.']])+'<p>Video hoàn chỉnh sẽ nằm trong thư viện ảnh. Mở ra xem một lượt từ đầu đến cuối.</p>'}
 else if(b.k==='soat'){dau='Kiểm tra trước khi đăng';toi='Đúng hết rồi';than='<p class="cau c2">Video có đủ những điều này không?</p><ul class="dan">'+D.truoc_dang.map(function(t){return'<li>'+h(t)+'</li>'}).join('')+'</ul>'}
 else if(b.k==='dang'){dau='Đăng lên TikTok';toi='Đã đăng video';than='<div class="chep"><p class="mo">Chữ đăng kèm video</p><p>'+h(chuDang(y))+'</p>'+nut('data-chep="dang"','Chép chữ này','phu')+'</div>'+hd([['cong','Mở TikTok, bấm dấu +'],['tai','Bấm ô ảnh cạnh nút quay, chọn video vừa lưu'],['dan','Bấm Tiếp, rồi dán chữ vừa chép','Bấm giữ vào ô chữ, chọn Dán.'],['dang','Bấm Đăng']])}
 else{t=lay(b.k==='ai'?D.ai:D.dung,b.k==='ai'?x.a:x.d);dau=b.k==='ai'?'Nhờ AI một việc':'Thêm một mẹo';toi=b.k==='ai'?'Đã nhờ AI':'Làm xong';bo='<button class="bo" data-bo>Bỏ qua bước này</button>';
  than='<div><p class="cau c2">'+h(t.ten)+'</p><p class="mo">'+h(t.mo)+'</p></div>'+cachLam(t,b.k)+linkVideo(t)+(b.k==='ai'?nut('data-chep="ai"','Chép câu lệnh','phu')+'<p class="mo">Đừng dán tên, số điện thoại hay ảnh của khách.</p>':'')}
 return'<div class="quay" role="dialog" aria-modal="true" aria-label="Làm từng bước" tabindex="-1"><div class="dau"><span>'+dau+'</span><button data-ve>Đóng</button></div><ol class="phan">'+phan(x).map(function(f,k){var o=b.k==='ai'?b.p:PHAN_CUA[b.k];return'<li class="'+(k<o?'xong':k===o?'nay':'')+'"'+(k===o?' aria-current="step"':'')+'>'+(k<o?'✓':k+1)+' '+f[0]+'</li>'}).join('')+'</ol><div class="vach">'+B.map(function(_,k){return'<i class="'+(k<=x.b?'r':'')+'"></i>'}).join('')+'</div><div class="than">'+than+bo+'</div><div class="nut"><button class="phu" data-lui '+(x.b?'':'hidden')+'>Lùi</button><button class="chinh" '+(b.k==='dang'?'data-xong':'data-toi')+' style="'+(x.b?'':'grid-column:1/-1')+'">'+toi+'</button></div></div>'}
/* ---- đóng máy: cuộn phim thêm khung, thẻ vừa nhận ---- */
function veDong(){var T=S.them,i=T.chang,c=D.chang[i-1],ke=D.chang[i],tinh=tim(T.ma).chang>=i,x=cuon(i,tinh),het=tinh&&soChang(i)===c.can,con=c.can-soChang(i),W=oTuan();
 return'<h1 tabindex="-1">'+(het?'Xong chặng '+i+'!':L.phim.length===1?'Xong video đầu tiên!':'Xong một video!')+'</h1><p class="mo duoi">'+(het?(ke?'Chặng kế: '+h(ke.ten)+'. '+h(ke.mo)+'.':'Bạn đã đi hết cả '+D.chang.length+' chặng. Kiểu nào đang được xem nhiều thì quay tiếp 4 video kiểu đó, rồi thử 1 kiểu mới.'):'Đây là video thứ '+L.phim.length+' của bạn. '+(!tinh?'Video này thuộc chặng trước nên cuộn phim giữ nguyên.':con>0?(W.du?'Đủ 3 video tuần này rồi, giỏi quá!':'Tuần này còn '+noiTuan(W.T.filter(function(t){return t.co<t.can}).map(function(t){return{g:t.g,can:t.can-t.co}}))+'.'):''))+'</p><div class="mung"><i class="hao"></i>'+nhanVat()+'</div>'+(het&&ke?'<p class="len">Nhân vật có thêm '+h(NV.doMoi[i])+'</p>':'')+'<div class="to">'+x.html+'</div><h2>Kỹ năng vừa tăng</h2><div class="nhan">'+T.the.map(function(t){return theNho(t,viSao(t))}).join('')+'</div><div class="day">'+nut('data-dau','Về nhân vật')+'</div>'}
/* ---- tiến trình: tuần này cần gì > từng video đang ở bước nào > đi xa hơn ---- */
var bonBuoc=function(x){var b=x&&buoc(x)[x.b],o=!x?4:b.k==='ai'?b.p:PHAN_CUA[b.k];return'<span class="phan">'+phan(x).map(function(f,i){return'<span class="'+(i<o?'xong':i===o?'nay':'')+'">'+(i<o?'✓ ':'')+f[0]+'</span>'}).join('')+'</span>'};
function veTien(){var W=oTuan(),i=changDau(),A=trongTuan(),n=A.length,X=L.phim.slice(-Math.max(n,3)).reverse(),cu=L.phim.length-X.length,co=function(m){return W.T.filter(function(t){return t.g===m})[0]||{can:0,co:A.filter(function(v){return nhomCua(tim(v).loai)===m}).length}};
 return ve1('Nhân vật')+'<h1 tabindex="-1">Tiến trình</h1><p class="mo duoi">'+(W.du?'Đủ 3 video tuần này rồi. Còn hứng thì quay thêm.':'Mỗi tuần 3 video là đủ. Chạm một thể loại để quay.')+'</p>'
 +D.nhom.map(function(g){var t=co(g);return'<button class="nhom tl" data-nhom="'+g.ma+'">'+net(ICON[g.ma])+'<span><span class="dk"><b>'+h(g.ten)+'</b><span>'+(t.can?t.co+' trên '+t.can+' video':t.co?'Làm thêm '+t.co:'Tuần này chưa cần')+'</span></span>'+(t.can?thanh(t.co,t.can):'')+'<span class="mo">'+h(g.mo)+'</span></span></button>'}).join('')
 +'<h2>Từng video</h2>'+(L.do.length||X.length?'<div class="tv">'+L.do.map(function(z){return'<button data-di="'+z.ma+'/quay"><span class="dk"><b>'+h(tim(z.ma).ten)+'</b><span>Làm tiếp ›</span></span>'+bonBuoc(z)+'</button>'}).join('')+X.map(function(m,j){return'<div><span class="dk"><b>'+h(tim(m).ten)+'</b><span>'+(j<n?'Tuần này':'Trước đó')+'</span></span>'+bonBuoc()+'</div>'}).join('')+'</div>'+(cu>0?'<p class="mo cach">Và '+cu+' video trước đó.</p>':''):'<p class="mo">Chưa có video nào. Bắt đầu quay là video hiện ở đây.</p>')
 +'<h2>Đi xa hơn</h2><button class="xem" data-di="xuong"><span>Hành trình<span class="mo">Chặng '+changNay()+': '+h(D.chang[changNay()-1].ten)+'</span></span></button>'+(L.phim.length<3?'':'<button class="xem" data-di="chu-de"><span>Chủ đề kênh<span class="mo">'+(L.cd?h(lay(D.chu_de,L.cd).ten):'Chưa chọn')+'</span></span></button><button class="xem" data-di="muc-tieu"><span>5 mục tiêu của kênh</span></button>')}
/* ---- xưởng phim: tổng quan 3 nhóm thẻ > một nhóm > một thẻ ---- */
function veXuong(){var i=changNay();return ve1('Tiến trình')+'<h1 tabindex="-1">Hành trình</h1><p class="mo duoi">'+(L.phim.length?'Đã đóng máy '+L.phim.length+' video.':'Quay video đầu tiên để nhận kỹ năng.')+'</p>'
 +NHOM.map(function(n){var co=coThe(n);return'<button class="nhom" data-di="nhom/'+n.ma+'">'+bt(n.ma==='quay'?'may':n.ma)+'<span><span class="dk"><b>'+n.ten+'</b><span>'+co+' trên '+n.the.length+' kỹ năng</span></span>'+thanh(co,n.the.length)+'</span></button>'}).join('')
 +'<h2>Đường tới chuyên gia</h2><ol class="ch">'+D.chang.map(function(c,j){var n=Math.min(soChang(j+1),c.can);return'<li class="'+(j+1===i?'nay':'')+'"><b>'+h(c.ten)+'</b><span class="mo">'+h(c.mo)+'</span><span class="mo">Mỗi tuần: '+h(noiTuan(chiTieu(j+1)))+'</span><span class="sl">'+(j+1<BD?'Bạn đã biết':n>=c.can?'Xong':n+' trên '+c.can)+'</span></li>'}).join('')+'</ol>'}
function veNhom(){var n=S.n;return ve1('Quay lại')+'<h1 tabindex="-1">'+({quay:'Kỹ năng quay',dung:'Dựng phim',ai:'Khả năng sử dụng AI'}[n.ma])+'</h1><p class="mo duoi">Làm 1 lần là biết, 3 lần là quen, 6 lần là vững.</p>'+'<div class="luoi">'+n.the.map(function(t){return theNho(t.ma,muc(soThe(t.ma))+', giúp '+hoCua(t.ma).ten)}).join('')+'</div>'
 +(n.ma==='ai'?'<p class="nho cach">Nhờ AI viết chữ thì thường không cần gắn nhãn. Hình hoặc giọng do AI tạo mà trông như thật thì phải bật "Nội dung do AI tạo" khi đăng TikTok.</p>':'')}
/* ---- chủ đề kênh: chọn một, giữ ít nhất 20 video ---- */
var bio=function(c){return'Mình là [tên], tư vấn OPPO tại [tên shop]. '+c.bio};
function veChuDe(){var c=lay(D.chu_de,L.cd);return ve1('Tiến trình')+'<h1 tabindex="-1">Chủ đề kênh</h1><p class="mo duoi">Chọn một chủ đề khách ở quầy hay hỏi bạn, rồi giữ ít nhất 20 video. Người lạ vào kênh sẽ biết ngay bạn giỏi gì.</p>'+D.chu_de.map(function(x){return'<button class="cd" data-cd="'+x.ma+'" aria-pressed="'+(x===c)+'"><b>'+h(x.ten)+'</b><span>'+h(x.cho)+'</span></button>'}).join('')
 +(c?'<h2>Câu giới thiệu trên trang cá nhân</h2><p class="nho">'+noiHtml(bio(c))+'</p><button class="phu" data-chep="bio">Chép câu này</button><p class="mo cach">Từ chặng 2, video mẹo và sản phẩm được chọn theo chủ đề này. Video đời thường vẫn là chuyện của bạn.</p>':'')+'<div class="day">'+nut('data-ve','Xong')+'</div>'}
/* ---- 5 mục tiêu theo cách chấm của HO ---- */
function veMucTieu(){return ve1('Tiến trình')+'<h1 tabindex="-1">Mục tiêu cho kênh</h1><p class="mo duoi">Tập kỹ năng để đạt 5 điều này.</p>'+D.ho.map(function(x){return'<button class="nhom" data-di="ho/'+x.ma+'">'+bt(x.ma)+'<span><span class="dk"><b>'+h(x.ten)+'</b><span>'+chuHo(x)+'</span></span>'+thanh(diemHo(x),x.ma==='nhip'?3:12)+'</span></button>'}).join('')}
/* một mục tiêu HO: nghĩa là gì, làm gì để tốt hơn, các mẹo để tập. HO nhìn số liệu kênh, còn ở đây chỉ đếm số lần tập */
function veHo(){var x=S.n,n=x.ma==='nhip';return ve1('Quay lại')+'<div class="huy">'+bt(x.ma)+'</div><h1 tabindex="-1">'+h(x.ten)+'</h1><p class="mo duoi">'+h(x.mo)+'</p><p class="dk md">'+nac(nacHo(x))+'<span>'+chuHo(x)+(x===MT?', mục tiêu của bạn':'')+'</span></p><p class="nho">'+h(x.lam)+'</p><p class="mo">Công ty nhìn vào: '+h(x.do_)+'.</p><h2>Kỹ năng nên tập</h2><div class="luoi">'+(x.nen!=='dung'&&x.the.indexOf(x.nen)<0?[x.nen]:[]).concat(x.the).map(function(m){return theNho(m,viSao(m).split(',')[0]+', '+muc(soThe(m)).toLowerCase())}).join('')+'</div><div class="day">'+(n?nut('data-di="chon"','Làm video hôm nay'):nut('data-tap="'+chonThe(x.the)+'"','Chọn video để tập'))+'</div>'}
var loaiCua=function(m,n){return D.loai.filter(function(l){return n==='quay'?CON.filter(function(y){return y.loai===l.ma&&y.ky.indexOf(m)>=0}).length>2:D.bo[l.ma][n].indexOf(m)>=0}).map(function(l){return nhomCua(l.ma).ten}).filter(function(t,i,A){return A.indexOf(t)===i})};
function veThe(){var t=S.t.t,n=S.t.n,k=soThe(t.ma);return ve1('Quay lại')+'<div class="huy">'+bt(t.ma)+'</div><h1 tabindex="-1">'+h(t.ten)+'</h1><p class="mo duoi">'+h(t.mo)+'</p><p class="dk md">'+cham(k)+'<span>'+muc(k)+(k?', đã làm '+k+' lần':'')+'</span></p><h2>Giúp kênh đạt</h2><div class="giup">'+giupHo(t.ma).map(function(x){return'<button data-di="ho/'+x.ma+'">'+bt(x.ma)+'<span><b>'+h(x.ten)+'</b><span class="mo">'+h(x.mo)+'</span></span></button>'}).join('')+'</div>'
 +(n.ma==='quay'?'':cachLam(t,n.ma).replace('Bấm nút chép câu lệnh bên dưới','Chọn video để tập. Tới bước Nhờ AI, bấm Chép câu lệnh'))+linkVideo(t)+'<p class="cach"><span class="mo">Tập bằng video: </span>'+h(loaiCua(t.ma,n.ma).join(', '))+'</p>'+'<div class="day">'+nut('data-tap="'+t.ma+'"','Chọn video để tập')+'</div>'}
var MAN={nha:veNha,dau:veDau,y:veY,canh:veCanh,quay:veQuay,dong:veDong,xuong:veXuong,tien:veTien,nhom:veNhom,ho:veHo,dich:veMucTieu,cd:veChuDe,the:veThe,tao:veTao};
function ve(){E.classList.add('kyt');E.innerHTML=MAN[S.man]();document.documentElement.style.overflow=S.man==='quay'?'hidden':''}
function bao(t){var b=document.createElement('div');b.className='bao';b.setAttribute('role','status');b.textContent=t;E.appendChild(b);setTimeout(function(){b.remove()},1800)}
function chep(t){var cu=function(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();bao(ok?S.dan||'Đã chép':'Máy không cho chép. Bấm giữ vào chữ để chép.')};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){bao('Đã chép')},cu);else cu()}
/* mở một màn theo đường dẫn: '' màn chính | nhan-vat | chon | mã ý | mã ý/canh | mã ý/quay | tien-trinh | xuong | nhom/<nhóm> | muc-tieu | chu-de | ho/<mục tiêu> | the/<thẻ> | dong-may. Lạ thì về nhân vật */
function mo(d,dauTien){var p=d.split('/'),y=tim(p[0]),t;S.cuon[S.dang]=scrollY;
 if(y){S.y=y;S.man=p[1]==='canh'||p[1]==='quay'?p[1]:'y';if(S.man==='quay'){S.x=dangDo(y.ma)||taoDo(y)}}
 else if(p[0]==='ho'&&lay(D.ho,p[1])){S.n=lay(D.ho,p[1]);S.man='ho'}else if(p[0]==='the'&&(t=timThe(p[1]))){S.t=t;S.man='the'}
 else if(p[0]==='nhom'&&lay(NHOM,p[1])){S.n=lay(NHOM,p[1]);S.man='nhom'}else if(p[0]==='muc-tieu')S.man='dich';else if(p[0]==='chu-de')S.man='cd';else if(p[0]==='tien-trinh')S.man='tien';else if(p[0]==='xuong'||p[0]==='ky-nang')S.man='xuong';else if(p[0]==='dong-may'&&S.them)S.man='dong';else if(p[0]==='chon')S.man='dau';else if(p[0]==='nhan-vat')S.man='tao';else{d='';S.man='nha'}
 S.dang=d;ve();scrollTo(0,S.man==='ho'||S.man==='nhom'?S.cuon[d]||0:0);if(!dauTien){var x=q('.quay')||q('h1');if(x)x.focus({preventScroll:true})}}
var cha=function(){return S.man==='canh'||S.man==='quay'?S.y.ma:S.man==='y'?'chon':S.man==='the'&&S.t.n.ma!=='quay'?'nhom/'+S.t.n.ma:S.man==='ho'?'muc-tieu':S.man==='xuong'||S.man==='cd'||S.man==='dich'?'tien-trinh':S.man==='nhom'?'xuong':''},link=function(d){return d?'#'+d:location.pathname+location.search};
function toi(d){if(O.bam)history.pushState({kyt:S.dang},'',link(d));mo(d)}
function thay(d){if(O.bam)history.replaceState(null,'',link(d));mo(d)}
/* nút ‹: về đúng màn vừa rời nếu có, không thì về màn cha */
function len(){var t=O.bam&&history.state;if(t&&typeof t.kyt==='string'&&(S.man==='the'||S.man==='nhom'||S.man==='ho'||S.man==='y'||t.kyt===cha()))history.back();else thay(cha())}
function dongMay(){var x=S.x,y=tim(x.ma),c=changNay();boDo(x.ma);L.phim.push(x.ma);if(!x.g)L.xn=homISO;L.ng=L.ng.concat(homISO).slice(-30);if(x.kd)L.the[x.d]=(L.the[x.d]||0)+1;if(x.ka)L.the[x.a]=(L.the[x.a]||0)+1;S.lan=0;if((S.loai||'').slice(0,4)==='the:')S.loai='';ghi();S.them={ma:x.ma,chang:c,the:y.ky.concat(x.kd?x.d:[],x.ka?x.a:[])};thay('dong-may')}
function buocToi(bo){var k=buoc(S.x)[S.x.b].k;if(k==='dung')S.x.kd=bo?0:1;if(k==='ai')S.x.ka=bo?0:1;if(k==='gui'){S.x.g=homISO;L.xn=homISO;S.lan=0}S.x.b++;nhoBuoc();ve();q('.quay').focus({preventScroll:true})}
E.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!E.contains(b))return;var d=b.dataset;
 if('di'in d)toi(d.di);else if('ch'in d){L.ch=d.ch;ghi();ve();q('[data-ch="'+d.ch+'"]').focus({preventScroll:true})}else if('nv'in d){L.nv=d.nv[0]==='7'?NV.gioi(L.nv,d.nv[1]==='1'):NV.doi(L.nv,+d.nv[0],d.nv[1]);ghi();ve();q('[data-nv="'+d.nv+'"]').focus({preventScroll:true})}
 else if('tudau'in d){boDo(S.y.ma);ghi();toi(S.y.ma+'/quay')}else if('xong'in d)dongMay();else if('dau'in d)thay('');
 else if('tap'in d){S.loai='the:'+d.tap;S.lan=0;ghi();toi('chon')}
 else if('cd'in d){L.cd=L.cd===d.cd?'':d.cd;S.loai='';S.lan=0;ghi();ve();q('[data-cd="'+d.cd+'"]').focus({preventScroll:true})}
 else if('nhom'in d){S.loai=d.nhom;S.lan=0;ghi();toi('chon')}
 else if('loai'in d){S.loai=d.loai;S.lan=0;ghi();ve();scrollTo(0,0);q('h1').focus({preventScroll:true})}
 else if('khac'in d){S.lan++;ghi();ve();q('[data-khac]').focus({preventScroll:true})}else if('sang'in d){S.sang=d.sang===(S.sang===undefined&&MT?MT.ma:S.sang)?'':d.sang;ve();q('[data-sang="'+d.sang+'"]').focus({preventScroll:true})}else if('ve'in d)len();
 else if('chep'in d){S.dan=d.chep==='giong'?'Đã chép. Dán vào Gemini hoặc ChatGPT':'';chep(d.chep==='bio'?bio(lay(D.chu_de,L.cd)):d.chep==='dang'?chuDang(S.y):d.chep==='giong'?lenhAI(S.y,lay(D.ai,'giong_minh')):d.chep==='ai'?lenhAI(S.y,lay(D.ai,S.x.a)):lienMach(S.y))}
 else if('tu'in d){S.x.tu=S.x.tu?0:1;nhoBuoc();ve();q('.quay').focus({preventScroll:true})}else if('toi'in d)buocToi();else if('bo'in d)buocToi(1);else if('lui'in d){S.x.b--;nhoBuoc();ve();q('.quay').focus({preventScroll:true})}});
E.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.man==='quay')len()});
if(O.bam)addEventListener('popstate',function(){mo(location.hash.slice(1))});
mo(O.bam?location.hash.slice(1):'',1)};
