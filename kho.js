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
var nguoi=function(x,y,k,ao,toc){return'<g transform="translate('+x+' '+y+') scale('+k+')"><path d="M-27 74C-27 40-16 28 0 28S27 40 27 74Z" fill="'+ao+'"/><rect x="-5" y="14" width="10" height="18" fill="var(--da)"/><ellipse cx="0" cy="4" rx="13" ry="16" fill="var(--da)"/><path d="M-14 4C-16-18 16-18 14 4 10-4 2-7-4-7-9-6-12-2-14 4Z" fill="'+toc+'"/><path d="M-4 11q4 4 8 0" stroke="#7a4a30" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-5" cy="4" r="1.3" fill="#33231b"/><circle cx="5" cy="4" r="1.3" fill="#33231b"/></g>'};
var tay=function(x,y){return'<path class="bam" d="M'+x+' '+y+'c-3-2-7 1-5 5l9 17c3 7 8 13 10 70h34v-76c-8-10-20-8-27-9z" fill="var(--da)"/>'};
var nen='<rect width="90" height="160" fill="var(--tuong)"/>',quay='<rect y="118" width="90" height="42" fill="var(--san)"/>';
var V={mat:function(){return nen+'<rect x="8" y="26" width="26" height="4" fill="var(--san)"/><rect x="12" y="14" width="6" height="12" fill="#7fb698"/><rect x="21" y="14" width="6" height="12" fill="#fff"/>'+nguoi(45,62,1.25,'var(--x)','#2b211c')+lung(60,92,15)},
tay:function(){return'<rect width="90" height="160" fill="var(--san)"/>'+may(20,22,46)+'<rect x="27" y="34" width="32" height="9" rx="4" fill="var(--nh)"/><rect x="27" y="50" width="14" height="14" rx="3" fill="#7fb698"/><rect x="45" y="50" width="14" height="14" rx="3" fill="var(--vang)"/><rect x="27" y="68" width="14" height="14" rx="3" fill="var(--nh)"/><rect x="45" y="68" width="14" height="14" rx="3" fill="#7fb698"/>'+tay(50,76)},
can:function(){return nen+'<g class="gan">'+lung(14,34,78)+'</g>'},
man:function(){return'<rect width="90" height="160" fill="var(--san)"/><g class="gan">'+may(9,30,72)+'<rect x="20" y="52" width="50" height="46" rx="5" fill="#a9d3e6"/><path d="M20 98V86l13-12 12 12 8-6 17 14v4z" fill="#4f9a70"/><rect x="20" y="108" width="50" height="7" rx="3" fill="#7fb698"/><rect x="20" y="121" width="32" height="7" rx="3" fill="var(--nh)"/></g>'},
vat:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><g class="gan"><path d="M14 84h62c0 20-12 34-31 34S14 104 14 84z" fill="#fff"/><ellipse cx="45" cy="84" rx="31" ry="9" fill="#d98a4e"/><circle cx="36" cy="82" r="4" fill="var(--vang)"/><circle cx="53" cy="85" r="4" fill="#4f9a70"/></g><path d="M35 62c-5-6 5-10 0-17M53 62c-5-6 5-10 0-17" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'},
ban:function(){return'<rect width="90" height="160" fill="#e6d8c3"/><rect x="10" y="20" width="34" height="66" rx="3" fill="#fff"/><rect x="14" y="24" width="26" height="58" rx="2" fill="#eef2ef"/>'+lung(51,20,30)+'<path d="M18 108c0-10 20-10 20 0s-20 12-20 22 22 8 26 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="56" y="102" width="20" height="24" rx="4" fill="#fff"/>'},
hai:function(){return nen+quay+may(8,48,34)+'<circle cx="25" cy="74" r="8" fill="var(--nh)"/>'+may(48,48,34)+'<circle cx="65" cy="74" r="8" fill="var(--vang)"/>'},
di:function(){return'<g class="lia"><rect x="-12" width="120" height="160" fill="var(--tuong)"/><rect x="-12" y="120" width="120" height="40" fill="var(--san)"/><rect x="4" y="34" width="34" height="86" fill="#fff"/><rect x="8" y="39" width="26" height="81" fill="#bcd8e4"/><circle cx="30" cy="84" r="1.8" fill="var(--may)"/><rect x="48" y="88" width="52" height="36" rx="3" fill="var(--x)"/>'+lung(54,66,10)+lung(70,66,10)+lung(86,66,10)+'<rect x="48" y="36" width="44" height="12" rx="2" fill="var(--vang)"/></g>'},
doi:function(){return nen+nguoi(21,62,.92,'var(--x)','#2b211c')+nguoi(69,68,.92,'#c77b4a','#4a3224')+'<rect y="124" width="90" height="36" fill="var(--san)"/>'+may(39,106,11)},
khach:function(){return nen+nguoi(45,48,.95,'var(--x)','#2b211c')+'<rect y="104" width="90" height="56" fill="var(--xd)"/><rect y="100" width="90" height="7" fill="#fff"/>'+lung(12,82,9)+lung(70,82,9)+'<path d="M6 160c0-14 6-22 13-22s11 8 11 22zM60 160c0-14 4-22 11-22s13 8 13 22z" fill="var(--da)"/>'},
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
ghep:function(){return nen+'<rect width="90" height="72" fill="#16211b"/><path d="M38 24v24l20-12z" fill="#fff"/><rect y="70" width="90" height="4" fill="#fff"/>'+nguoi(45,98,1.05,'var(--x)','#2b211c')},
anh:function(){return'<rect width="90" height="160" fill="#16211b"/><rect x="9" y="30" width="72" height="96" fill="#fff"/><rect x="13" y="34" width="64" height="76" fill="#a9d3e6"/><circle cx="62" cy="50" r="7" fill="var(--vang)"/><path d="M13 110V88l18-18 16 17 11-9 19 19v13z" fill="#4f9a70"/>'}};
var hinh=function(g,chu){return'<svg viewBox="0 0 90 160" aria-hidden="true">'+V[g]()+(chu?chuHinh(chu):'')+'</svg>'};
/* chữ trên hình: xuống dòng theo bề rộng, đặt ở vùng TikTok không che */
function chuHinh(s){var d=[''],i;s.split(' ').forEach(function(t){i=d.length-1;if((d[i]+' '+t).trim().length>12&&d[i])d.push(t);else d[i]=(d[i]+' '+t).trim()});
 return d.map(function(t,k){var y=14+k*13,w=Math.min(84,t.length*5.5+8);return'<rect x="'+(45-w/2)+'" y="'+(y-1)+'" width="'+w+'" height="13" fill="#fff"/><text x="45" y="'+(y+9)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#17201b">'+h(t)+'</text>'}).join('')}
var phim=function(y){return'<div class="phim">'+y.canh.slice(0,5).map(function(c){return hinh(c.ve||c.goc)}).join('')+'</div>'};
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
var lay=function(A,m){return A.filter(function(x){return x.ma===m})[0]},tenLoai=function(m){return lay(D.loai,m)};
var NHOM=[{ma:'quay',ten:'Quay',the:D.ky},{ma:'dung',ten:'Dựng',the:D.dung},{ma:'ai',ten:'Khả năng sử dụng AI',the:D.ai}];
var timThe=function(m){for(var i=0;i<3;i++){var t=lay(NHOM[i].the,m);if(t)return{t:t,n:NHOM[i]}}};
var coNoi=function(y){return y.canh.some(function(c){return c.noi})};
/* thẻ hợp với ý này: video không lời thì không có phụ đề và không nhờ AI viết lời */
var theHop=function(y,n){return D.bo[y.loai][n].filter(function(m){return coNoi(y)||!(m==='phu_de'||n==='ai'&&lay(D.ai,m).luc==='truoc')})};
/* ---- lộ trình riêng trong link ?lo=: chặng bắt đầu 1-3, mức dựng 0-2, kiểu bài hợp, kiểu bài nên thử, chữ cuối là kỹ năng HO làm mục tiêu. Không có thì như người mới ---- */
var KIEU={i:'iot',m:'meo',s:'san_pham',t:'trend',n:'nghi',k:'ke',b:'binh',q:'quen'},dungLo=function(s){return/^[1-3][0-2][mstnkbqi]{2}[tcgdn]?$/.test(s||'')?s:''};
/* ---- sổ nhớ: phim = các ý đã đóng máy theo thứ tự; the = số lần đã làm thẻ dựng, thẻ AI; do = ý đang dở ---- */
var L=(function(){var d=null,r,k,i;try{d=O.luu&&O.luu.doc()}catch(e){}d=d&&typeof d==='object'?d:{};
 r={ngay:d.ngay,lan:+d.lan||0,loai:typeof d.loai==='string'?d.loai:'',phim:[],the:{},do:[],cd:lay(D.chu_de,d.cd)?d.cd:'',xn:typeof d.xn==='string'?d.xn:'',ng:Array.isArray(d.ng)?d.ng.filter(function(x){return/^\d{4}-\d\d-\d\d$/.test(x)}).slice(-30):[],lo:dungLo(O.lo)||dungLo(d.lo),nv:NV.dung(d.nv)};if(!r.nv||r.nv===NV.dung('D0d'))r.nv=NV.dung(O.nv)||NV.dung('D0d');
 if(Array.isArray(d.phim))r.phim=d.phim.filter(tim).slice(-300);else if(d.xong&&typeof d.xong==='object')for(k in d.xong)if(tim(k))for(i=0;i<Math.min(20,+d.xong[k]||0);i++)r.phim.push(k);
 if(d.the&&typeof d.the==='object')for(k in d.the)if(timThe(k)&&d.the[k]>0)r.the[k]=Math.floor(d.the[k]);
 /* bản cũ ghi i = cảnh đang quay, chưa có bước dựng và nhờ AI */
 if(Array.isArray(d.do))r.do=d.do.map(function(x){return x&&x.b==null&&x.i>=-1?{ma:x.ma,b:x.i+1,d:'',a:''}:x}).filter(function(x){return x&&tim(x.ma)&&x.b>=0&&(!x.d||lay(D.dung,x.d))&&(!x.a||lay(D.ai,x.a))&&x.b<buoc(x).length}).slice(0,5);
 if(r.loai&&!tenLoai(r.loai)&&!timThe(r.loai.replace('the:','')))r.loai='';return r})(),BD=+L.lo[0]||1,MD=+(L.lo[1]||0),HOP=KIEU[L.lo[2]],THU=KIEU[L.lo[3]],MT=D.ho.filter(function(x){return x.chu===L.lo[4]})[0];
if(L.ngay===homISO){S.lan=L.lan;S.loai=L.loai}
var ghi=function(){L.ngay=homISO;L.lan=S.lan;L.loai=S.loai||'';try{if(O.luu)O.luu.ghi(L)}catch(e){}};
/* mở bằng link riêng thì nhớ luôn, lần sau vào trang không cần link */
if(O.lo||O.nv)ghi();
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
/* ---- các bước của một video ---- */
function buoc(x){var y=tim(x.ma),a=x.a&&lay(D.ai,x.a),B=[];if(a&&a.luc==='truoc')B.push({k:'ai'});B.push({k:'nho'});y.canh.forEach(function(c,i){B.push({k:'canh',i:i})});B.push({k:'xem'});if(x.d)B.push({k:'dung'});if(a&&a.luc==='sau')B.push({k:'ai'});B.push({k:'dang'});return B}
/* thẻ kế tiếp trong bộ: thẻ dễ nhất chưa làm đủ 2 lần, đủ hết thì lấy thẻ ít làm nhất */
/* bạn đã tự edit thì bắt đầu từ thẻ khó hơn */
var chonThe=function(A){if(MD===2&&A.length>1)A=A.slice(1).concat(A[0]);return A.filter(function(m){return soThe(m)<2})[0]||A.slice().sort(function(a,b){return soThe(a)-soThe(b)})[0]||''};
/* có mục tiêu thì chỉ tập thẻ của mục tiêu: trong bộ của loại video trước, rồi thẻ dùng được cho mọi video */
var theMT=function(y,n){var A=theHop(y,n);if(!MT)return A;var nhom=n==='dung'?D.dung:D.ai,B=A.filter(function(m){return MT.the.indexOf(m)>=0});
 if(!B.length)B=MT.chung.filter(function(m){return lay(nhom,m)&&(coNoi(y)||!(m==='phu_de'||n==='ai'&&lay(D.ai,m).luc==='truoc'))});return B.length?B:A};
function taoDo(y){var n=L.phim.length,ep=(S.loai||'').slice(0,4)==='the:'&&timThe(S.loai.slice(4)),x={ma:y.ma,b:0,d:n>=1||MD?chonThe(theMT(y,'dung')):'',a:n>=3||MD===2?chonThe(theMT(y,'ai')):''};
 if(ep&&ep.n.ma==='dung'&&theHop(y,'dung').indexOf(ep.t.ma)>=0)x.d=ep.t.ma;if(ep&&ep.n.ma==='ai'&&theHop(y,'ai').indexOf(ep.t.ma)>=0)x.a=ep.t.ma;return x}
var dangDo=function(ma){return lay(L.do,ma)},boDo=function(ma){L.do=L.do.filter(function(x){return x.ma!==ma})};
var nhoBuoc=function(){boDo(S.x.ma);if(S.x.b>0)L.do=[S.x].concat(L.do).slice(0,5);ghi()};
var canhXong=function(x){return buoc(x).slice(0,x.b).filter(function(b){return b.k==='canh'}).length};
var toiDau=function(x){var b=buoc(x)[x.b];return{canh:'Quay tiếp cảnh '+((b.i||0)+1),xem:'Xem lại cảnh',dung:'Dựng tiếp',ai:'Nhờ AI tiếp',dang:'Đăng bài',nho:'Bắt đầu quay'}[b.k]};
var xongMay=function(x){var n=tim(x.ma).canh.length,c=canhXong(x);return!c?'Chưa quay cảnh nào':c<n?'Đã quay '+c+' trên '+n+' cảnh':'Đã quay đủ '+n+' cảnh'};
/* ---- mỗi ngày một nhiệm vụ, một video, lấy trong chặng đang tập. Đã chọn chủ đề kênh thì từ chặng 2 theo quy tắc 8/2:
   cứ 5 video thì 4 video đúng chủ đề, 1 video về con người bạn. Chưa chọn mà có lộ trình riêng thì xen kiểu hợp và kiểu nên thử.
   Ý đang dở không đưa lại, ý đã quay nhường chỗ cho ý chưa quay ---- */
var chuaQuay=function(A){var R=A.filter(function(y){return!dangDo(y.ma)}),B;if(!R.length)R=A;B=R.filter(function(y){return!daXong(y.ma)});return B.length?B:R};
var homNay=function(){var n=L.phim.length+S.lan,le=n%2,p=Math.floor(n/2);
 if(S.loai){var t=S.loai.slice(0,4)==='the:'&&timThe(S.loai.slice(4)),T=xen(chuaQuay(CON.filter(function(y){return!t?y.loai===S.loai:t.n.ma==='quay'?y.ky.indexOf(t.t.ma)>=0:theHop(y,t.n.ma).indexOf(t.t.ma)>=0})),t?'loai':'kieu').sort(function(a,b){return laMoi(b)-laMoi(a)||a.chang-b.chang});return T[S.lan%T.length]}
 /* quen tay rồi thì trend mới quét được làm nhiệm vụ trước, bấm đổi thì sang ý khác */
 if(!S.lan&&L.phim.length>2){var nong=MOI.filter(function(y){return!daXong(y.ma)&&!dangDo(y.ma)})[0];if(nong)return nong}
 var k=changNay(),ranh=chuaQuay(CON),vao=L.phim.length<3&&!MD,
 /* 3 video đầu chỉ đưa ý quay khoảng 10 phút. Hết ý trong chặng thì lấy ý chặng khác */
 P=function(k){var M=ranh.filter(function(y){return y.chang===k&&(!vao||y.phut<=10)});return xen(M.length?M:ranh,'loai')},
 X=P(k),loc=function(X,f){return X.filter(f)},R=[],q=n;
 if(L.cd&&k>1){var ng=n%5===4,dung=function(y){return ng?LA_MINH.indexOf(y.loai)>=0:y.cd.indexOf(L.cd)>=0};R=loc(ng?ranh:X,dung);if(!R.length)R=loc(ranh,dung);q=ng?Math.floor(n/5):n-Math.floor(n/5)}
 /* lộ trình riêng: lượt đầu đúng kiểu, bấm đổi tiếp thì xen ý chung */
 else if(HOP&&p%2===0){var kieu=le?THU:HOP;R=loc(X,function(y){return y.loai===kieu});if(!R.length)R=loc(ranh,function(y){return y.loai===kieu&&(!vao||y.phut<=10)});q=Math.floor(p/2)}
 else if(HOP)q=p+le;
 if(R.length)X=R;return X[(Math.floor(Date.parse(homISO)/864e5)+so(O.ai)+q)%X.length]};
/* loại nói về con người bạn, dùng cho 2 phần trong quy tắc 8/2 */
var LA_MINH=['quen','nghi','ke'];
/* ---- mảnh ghép dùng chung ---- */
/* bảng ký tự màu (nhan_vat.py) thành hình pixel: mỗi màu một nét vẽ */
var pix=function(A){var theo={},m,ra='';A.forEach(function(r,y){for(var x=0,d;x<r.length;x=d){d=x+1;while(r[d]===r[x])d++;if(r[x]!=='.')theo[r[x]]=(theo[r[x]]||'')+'M'+x+' '+y+'h'+(d-x)+'v1H'+x+'z'}});for(m in theo)ra+='<path fill="'+NV.mau[m]+'" d="'+theo[m]+'"/>';return'<svg class="px" viewBox="0 0 '+A[0].length+' '+A.length+'" shape-rendering="crispEdges" aria-hidden="true">'+ra+'</svg>'};
var bt=function(m){return pix(D.bt[m])},nhanVat=function(){return pix(NV.ve(L.nv,changNay()))};
var ve1=function(t){return'<button class="ve" data-ve>‹ '+h(t)+'</button>'};
var nut=function(d,chu,lop){return'<button class="'+(lop||'chinh')+'" '+d+'>'+chu+'</button>'};
var net=function(d){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'};
var ICON={'':'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>',meo:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.700-1 1.300-1 2H9c0-.7-.3-1.300-1-2Z"/>',san_pham:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',iot:'<rect x="7" y="7" width="10" height="10" rx="2.500"/><path d="M9 7V3h6v4M9 17v4h6v-4M12 10v2.500l1.500 1"/>',trend:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',nghi:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/>',ke:'<path d="M12 6c-2-1.700-5-2-8-2v14c3 0 6 .3 8 2 2-1.700 5-2 8-2V4c-3 0-6 .3-8 2Zm0 0v14"/>',binh:'<path d="M4 5h16v11h-9l-4 4v-4H4ZM8 9h8M8 12h5"/>',quen:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>'};
var thuong=function(t){return/^[A-Z]{2}/.test(t)?t:t.charAt(0).toLowerCase()+t.slice(1)};
var gon=function(y){return(y.nguoi!==1?'Hai người':y.mat?'Một mình':'Không lộ mặt')+', '+(y.phut>=60?'hơn 1 tiếng':y.phut+' phút')};
var thanh=function(a,b){return'<i class="tb"><i style="width:'+Math.min(100,Math.round(a/b*100))+'%"></i></i>'};
var cham=function(n){var m=n>=6?3:n>=3?2:n>=1?1:0;return'<i class="cham" aria-hidden="true">'+[1,2,3].map(function(i){return'<i class="'+(i<=m?'r':'')+'"></i>'}).join('')+'</i>'};
var nac=function(m){return cham(m>2?6:m>1?3:m)};
var muc=function(n){return n>=6?'Vững':n>=3?'Đã quen':n>=1?'Mới biết':'Chưa có'};
/* cuộn phim của chặng: mỗi video đã đóng máy là một khung, ô sáng là khung sắp quay */
var cuon=function(i,moi){i=i||changNay();var c=D.chang[i-1],A=L.phim.filter(function(m){return tim(m).chang>=i});A=A.slice(-c.can);
 for(var r='',k=0;k<c.can;k++){var y=A[k]&&tim(A[k]);r+=y?'<span class="kh'+(moi&&k===A.length-1?' moi':'')+'">'+hinh(y.canh[0].ve||y.canh[0].goc).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')+'</span>':'<span class="kh '+(k===A.length?'toi':'')+'"></span>'}
 return{i:i,c:c,n:A.length,html:'<span class="cuon" aria-hidden="true">'+r+'</span>'}};
var dongChang=function(){var x=cuon();return'<button class="chang" data-di="xuong"><span><b>Chặng '+x.i+': '+h(x.c.ten)+'</b><span class="mo">'+(x.n>=x.c.can?'Đủ '+x.c.can+' video':x.n+' trên '+x.c.can)+'</span></span>'+x.html+'</button>'};
/* kỹ năng này thuộc nhóm nào và giúp mục tiêu nào */
var viSao=function(m){return{quay:'Quay',dung:'Dựng phim',ai:'Sử dụng AI'}[timThe(m).n.ma]+', giúp '+hoCua(m).ten};
var theNho=function(m,mo){var t=timThe(m);return'<button class="tn" data-di="the/'+m+'">'+bt(m)+'<span><b>'+h(t.t.ten)+'</b><span class="mo">'+(mo||muc(soThe(m)))+'</span></span>'+cham(soThe(m))+'</button>'};
/* ---- màn chính: nhân vật ở giữa, 7 kỹ năng tỏa ra xung quanh (trainer chốt 02/01/2027). 5 mục của HO là mục tiêu, nằm ở dòng trên. Vị trí tính theo phần trăm sân ---- */
var NUT=[['ke','Kể chuyện',50,11],['mat','Lên hình',14,25],['phoi','Quay chung',86,25],['noi','Nói rõ ý',14,54],['may','Cầm máy',86,54],['dung','Dựng phim',17,80],['ai','Khả năng<br>sử dụng AI',83,80]];
/* nối hai phía: mục tiêu này cần ô kỹ năng nào, kỹ năng này giúp mục tiêu nào */
var nutCua=function(x){return NUT.map(function(n){return n[0]}).filter(function(m){var g=lay(NHOM,m);return m===x.nen||(g?g.the.some(function(t){return x.the.indexOf(t.ma)>=0}):x.the.indexOf(m)>=0)})};
var giupHo=function(m){return D.ho.filter(function(x){return x.nen===m||x.the.indexOf(m)>=0})};
var coThe=function(n){return n.the.filter(function(t){return soThe(t.ma)}).length};
/* nền pixel: trời, mây, cửa hàng, bãi cỏ, hoa. Tọa độ ô vuông 90x100, neo ở đáy */
var canhNen=function(){var o=function(x,y,w,c,g){return'<path fill="'+g+'" d="M'+x+' '+y+'h'+w+'v'+c+'h-'+w+'z"/>'},may=function(x,y){return o(x+3,y,7,2,'#fff')+o(x,y+2,14,3,'#fff')+o(x+1,y+5,12,1,'#d9f1ff')},r='',i;
 r+=o(0,0,90,100,'#bdeaff')+'<g class="may">'+may(4,36)+may(70,34)+may(30,3)+'</g>';
 for(i=0;i<9;i++)r+=o(i*10,62-[3,5,6,4,2,3,5,6,4][i],10,20,'#a6e3b4');
 r+=o(8,52,20,16,'#fff3d6')+o(8,49,20,4,'#ff8fa8');for(i=0;i<5;i++)r+=o(8+i*4,49,2,4,'#fff');r+=o(11,56,6,6,'#8fe3ff')+o(20,56,5,12,'#b9774f');
 r+=o(66,50,16,18,'#ffe0c2')+o(64,47,20,4,'#1f9a5b')+o(69,54,4,4,'#8fe3ff')+o(76,54,4,4,'#8fe3ff')+o(72,60,5,8,'#b9774f');
 r+=o(0,67,90,33,'#9adf7f')+o(0,67,90,1,'#c4f2a6')+o(30,74,30,3,'#7fc968')+o(26,76,38,3,'#7fc968');
 [[5,74,'#ff9fb6'],[22,93,'#fff'],[80,73,'#ffd84d'],[36,96,'#ff9fb6'],[56,90,'#ffd84d'],[68,97,'#fff'],[4,95,'#ffd84d'],[86,92,'#ff9fb6']].forEach(function(a){r+=o(a[0],a[1]-1,1,3,a[2])+o(a[0]-1,a[1],3,1,a[2])+o(a[0],a[1],1,1,'#f0a21e')+o(a[0],a[1]+2,1,2,'#4f9a50')});
 return'<svg class="canh-nen" viewBox="0 0 90 100" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" aria-hidden="true">'+r+'</svg>'};
function veNha(){var x=L.do[0],G=lay(D.ho,S.sang)||(S.sang===undefined?MT:null),can=G?nutCua(G):[],moi=!L.phim.length,N=NUT.map(function(n){var g=lay(NHOM,n[0]),k=g?coThe(g):soThe(n[0]);return{ma:n[0],ten:n[1],x:n[2],y:n[3],k:k,mt:can.indexOf(n[0])>=0,nen:!!G&&G.nen===n[0],di:(g?'nhom/':'the/')+n[0],mo:g?k+' trên '+g.the.length:''}});
 return'<h1 class="an" tabindex="-1">Xưởng phim của bạn</h1>'+dongChang()+'<div class="nam" role="group" aria-label="5 mục tiêu của kênh, chạm để xem cần kỹ năng nào">'+D.ho.map(function(g){return'<button data-sang="'+g.ma+'" aria-pressed="'+(g===G)+'">'+bt(g.ma)+'<b>'+h(g.ten)+'</b>'+nac(nacHo(g))+'</button>'}).join('')+'</div><div class="hai-dich"><button class="dich" data-di="'+(G?'ho/'+G.ma:'muc-tieu')+'"><span>'+(G?'Cách đạt':'Xem cả')+'</span><b>'+(G?h(G.ten):'5 mục tiêu')+'</b></button><button class="dich" data-di="chu-de"><span>Chủ đề kênh</span><b>'+(L.cd?h(lay(D.chu_de,L.cd).ten):'Chọn ngay')+'</b></button></div><div class="san">'+canhNen()+'<svg class="day-noi" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+N.map(function(n){return'<path class="'+(n.mt?'can':n.k?'r':'')+'" vector-effect="non-scaling-stroke" d="M50 56L'+n.x+' '+n.y+'"/>'}).join('')+'</svg>'
 +'<button class="nv" data-di="nhan-vat" aria-label="Chỉnh nhân vật">'+nhanVat()+'<b>'+h(NV.danh[changNay()-1])+'</b>'+(moi?'<span>Chạm để chỉnh</span>':'')+'</button>'
 +N.map(function(n){return'<button class="kn'+(n.k?' r':'')+(n.mt?' mt':'')+'" style="left:'+n.x+'%;top:'+n.y+'%" data-di="'+n.di+'"><i>'+bt(n.ma)+'</i>'+(n.nen?'<u>Nên tập</u>':'')+'<b>'+n.ten+'</b>'+(n.mo?'<span>'+n.mo+'</span>':cham(n.k))+'</button>'}).join('')+'</div>'
 +'<div class="day">'+(x?'<p>Đang quay dở: '+h(tim(x.ma).ten)+'</p><div class="doi">'+nut('data-di="chon"','Khác','phu')+nut('data-di="'+x.ma+'/quay"',toiDau(x))+'</div>':L.xn===homISO?'<p>Xong hôm nay rồi, mai có video mới.</p>'+nut('data-di="chon"','Quay thêm một video'):nut('data-di="chon"','Nhận nhiệm vụ hôm nay'))+'</div>'}
/* ---- chỉnh nhân vật: bấm là thấy đổi ngay ---- */
function veTao(){var x=NV.tach(L.nv);return ve1('Nhân vật')+'<h1 tabindex="-1">Nhân vật của bạn</h1><div class="mung dinh"><i class="hao"></i>'+nhanVat()+'</div>'+NV.chon.map(function(c,i){return'<h2>'+c[0]+'</h2><div class="nvc" role="group" aria-label="'+c[0]+'">'+Object.keys(c[1]).map(function(k){return'<button data-nv="'+i+k+'" aria-pressed="'+(i<6?x.mot[i]===k:x.them.indexOf(k)>=0)+'">'+c[1][k]+'</button>'}).join('')+'</div>'}).join('')+'<div class="day">'+nut('data-dau','Xong')+'</div>'}
/* ---- chọn nhiệm vụ: loại video và 2 ý ---- */
var the=function(y,mo,n,d,lop){return'<button class="y'+(lop||'')+'" data-di="'+d+'">'+hinh(y.canh[0].ve||y.canh[0].goc)+'<span><b>'+h(y.ten)+'</b><span class="mo">'+mo+'</span><span class="di">'+n+'</span></span></button>'};
var veLoai=function(){return'<div class="loai" role="group" aria-label="Loại video">'+[{ma:'',ten:'Gợi ý'}].concat(D.loai).map(function(l){return'<button data-loai="'+l.ma+'" aria-pressed="'+((S.loai||'')===l.ma)+'">'+net(ICON[l.ma])+'<span>'+h(l.ten)+'</span>'+(l.ma==='trend'&&MOI.length?'<u>Mới</u>':'')+'</button>'}).join('')+'</div>'
 /* chỉ nói thẻ kế tiếp của loại này, đủ danh sách thì xem ở Xưởng phim */
 +(D.bo[S.loai]?'<p class="bo">Tập dựng: <b>'+h(thuong(lay(D.dung,chonThe(D.bo[S.loai].dung)).ten))+'</b><br>Sử dụng AI: <b>'+h(thuong(lay(D.ai,chonThe(D.bo[S.loai].ai)).ten))+'</b></p>':'')};
function veDau(){var t=(S.loai||'').slice(0,4)==='the:'&&timThe(S.loai.slice(4)),c=changNay(),y=homNay(),roi=L.xn===homISO;
 return ve1('Nhân vật')+'<h1 tabindex="-1">'+(t?'Tập: '+h(t.t.ten):roi?'Xong nhiệm vụ hôm nay!':'Nhiệm vụ hôm nay')+'</h1><p class="mo duoi">'+(t?'Video này tập được kỹ năng đó.':roi?'Mai có video mới. Còn hứng thì quay thêm video này.':MT?'Chọn riêng cho bạn. Mục tiêu: '+h(MT.ten)+'.':L.lo?'Hôm nay quay một video này, chọn riêng cho bạn.':'Hôm nay quay một video này thôi.')+'</p><div class="hai">'
 +the(y,(laMoi(y)?'<em>Trend mới</em>':S.loai?'':'<em>'+(L.cd&&c>1?(y.cd.indexOf(L.cd)>=0?'Đúng chủ đề kênh':'Cho người xem biết bạn là ai'):HOP===y.loai?'Hợp với bạn':THU===y.loai?'Kiểu mới, thử xem':h(D.chang[y.chang-1].ten))+'</em>')+gon(y),'Quay video này',y.ma,' mot')+'</div><button class="khac" data-khac>Đổi video khác</button>'
 +'<h2>Thích kiểu khác?</h2>'+veLoai()
 +(L.do[0]?'<h2>Đang quay dở</h2>'+L.do.map(function(z){return'<button class="xem" data-di="'+z.ma+'"><span>'+h(tim(z.ma).ten)+'<span class="mo">'+xongMay(z)+'</span></span></button>'}).join(''):'')}
/* ảnh thật nên chụp cho ý này; có người khác trong hình thì kèm câu xin phép để chép */
var XIN='Em xin phép chụp chung một tấm và đăng lên kênh TikTok của em được không ạ?';
var anhThat=function(y){return'<ul class="anh">'+y.anh.map(function(a){return'<li>'+h(a.ten)+(a.xin?' <u>Xin phép trước</u>':'')+'</li>'}).join('')+'</ul>'+(y.anh.some(function(a){return a.xin})?'<p class="mo">Câu xin phép: "'+XIN+'"</p>':'')};
/* ---- xem qua một ý: quay gì và nhận được thẻ nào ---- */
function veY(){var y=S.y,c=y.canh[0].noi,z=dangDo(y.ma),x=z||taoDo(y);return ve1('Nhiệm vụ')+'<h1 tabindex="-1">'+h(y.ten)+'</h1><p class="mo duoi">'+(z?xongMay(z):tt(y))+'</p>'+phim(y)
 +(c?'<p class="mo cach">Câu mở đầu</p><p class="mo-dau">'+noiHtml(c)+'</p>':'<p class="mo-dau cach">Video này không cần nói</p>')
 +'<button class="xem" data-di="'+y.ma+'/canh">Đọc kịch bản đầy đủ</button>'+(z?'<button class="xem" data-tudau>Quay lại từ đầu</button>':'')
 +'<h2>Ảnh thật nên chụp</h2>'+anhThat(y)+'<h2>Phần thưởng kỹ năng</h2>'+y.ky.concat(x.d||[],x.a||[]).map(function(m){return theNho(m,viSao(m))}).join('')+nutQuay(y)}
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
 if(b.k==='nho'){dau='Trước khi quay';toi='Quay cảnh 1';than='<p class="cau c2">'+h(y.nho)+'</p><div><p class="mo">Ảnh thật nên chụp để chèn vào video</p>'+anhThat(y)+'</div>'}
 else if(b.k==='canh'){dau='Cảnh '+(b.i+1)+' trên '+n;toi=b.i<n-1?'Quay xong, cảnh tiếp':'Quay xong cảnh cuối';than='<div class="tren">'+hinh(c.ve||c.goc,c.chu)+'<div><h3>'+h(c.lam)+'</h3><p class="mo">'+h(D.goc[c.goc].dat)+'</p></div></div>'+(c.noi?'<div><p class="mo">Bạn nói, khoảng '+c.giay+' giây</p><p class="cau'+(c.noi.length>150?' c3':c.noi.length>70?' c2':'')+'">'+noiHtml(c.noi)+'</p></div>':'<p class="cau">Không cần nói, quay '+c.giay+' giây</p>')}
 else if(b.k==='xem'){dau='Xem lại';toi='Ổn rồi';than='<p class="cau">Quay đủ '+n+' cảnh rồi!</p><p>Xem hai lượt. Lượt một tắt tiếng, nhìn hình vẫn hiểu. Lượt hai nhắm mắt, nghe vẫn rõ từng chữ. Chưa ổn thì quay lại ngay.</p><p><b>Ảnh thật đã chụp chưa?</b> Chụp luôn lúc còn ở đây, khỏi phải tạo ảnh.</p>'}
 else if(b.k==='dang'){dau='Trước khi đăng';toi='Đăng rồi, đóng máy';than='<div><p class="mo">Hỏi người xem một câu</p><p class="cau nho2">'+h(y.hoi)+'</p></div><ul class="dan">'+D.truoc_dang.map(function(t){return'<li>'+h(t)+'</li>'}).join('')+'</ul>'+nut('data-chep="dang"','Chép chữ đăng bài','phu')}
 else{t=lay(b.k==='ai'?D.ai:D.dung,b.k==='ai'?x.a:x.d);dau=b.k==='ai'?'Nhờ AI một việc':'Dựng trong CapCut';toi=b.k==='ai'?'Đã nhờ AI':'Dựng xong';bo='<button class="bo" data-bo>Bỏ qua bước này</button>';
  than='<div><p class="cau c2">'+h(t.ten)+'</p><p class="mo">'+h(t.mo)+'</p></div>'+cachLam(t,b.k)+linkVideo(t)+(b.k==='ai'?nut('data-chep="ai"','Chép câu lệnh','phu')+'<p class="mo">Đừng dán tên, số điện thoại hay ảnh của khách.</p>':'')}
 return'<div class="quay" role="dialog" aria-modal="true" aria-label="Làm từng bước" tabindex="-1"><div class="dau"><span>'+dau+'</span><button data-ve>Đóng</button></div><div class="vach">'+B.map(function(_,k){return'<i class="'+(k<=x.b?'r':'')+'"></i>'}).join('')+'</div><div class="than">'+than+bo+'</div><div class="nut"><button class="phu" data-lui '+(x.b?'':'hidden')+'>Lùi</button><button class="chinh" '+(b.k==='dang'?'data-xong':'data-toi')+' style="'+(x.b?'':'grid-column:1/-1')+'">'+toi+'</button></div></div>'}
/* ---- đóng máy: cuộn phim thêm khung, thẻ vừa nhận ---- */
function veDong(){var T=S.them,i=T.chang,c=D.chang[i-1],ke=D.chang[i],tinh=tim(T.ma).chang>=i,x=cuon(i,tinh),het=tinh&&soChang(i)===c.can,con=c.can-soChang(i);
 return'<h1 tabindex="-1">'+(het?'Xong chặng '+i+'!':'Đóng máy!')+'</h1><p class="mo duoi">'+(het?(ke?'Chặng kế: '+h(ke.ten)+'. '+h(ke.mo)+'.':'Bạn đã đi hết cả '+D.chang.length+' chặng. Kiểu nào đang được xem nhiều thì quay tiếp 4 video kiểu đó, rồi thử 1 kiểu mới.'):'Đây là video thứ '+L.phim.length+' của bạn. '+(!tinh?'Video này thuộc chặng trước nên cuộn phim giữ nguyên.':con>0?'Còn '+con+' video nữa là xong chặng này.':''))+'</p><div class="mung"><i class="hao"></i>'+nhanVat()+'</div>'+(het&&ke?'<p class="len">Nhân vật có thêm '+h(NV.doMoi[i])+'</p>':'')+'<div class="to">'+x.html+'</div><h2>Kỹ năng vừa tăng</h2><div class="nhan">'+T.the.map(function(t){return theNho(t,viSao(t))}).join('')+'</div><div class="day">'+nut('data-dau','Về nhân vật')+'</div>'}
/* ---- xưởng phim: tổng quan 3 nhóm thẻ > một nhóm > một thẻ ---- */
function veXuong(){var i=changNay();return ve1('Nhân vật')+'<h1 tabindex="-1">Hành trình</h1><p class="mo duoi">'+(L.phim.length?'Đã đóng máy '+L.phim.length+' video.':'Quay video đầu tiên để nhận kỹ năng.')+'</p>'
 +NHOM.map(function(n){var co=coThe(n);return'<button class="nhom" data-di="nhom/'+n.ma+'">'+bt(n.ma==='quay'?'may':n.ma)+'<span><span class="dk"><b>'+n.ten+'</b><span>'+co+' trên '+n.the.length+' kỹ năng</span></span>'+thanh(co,n.the.length)+'</span></button>'}).join('')
 +'<h2>Đường tới chuyên gia</h2><ol class="ch">'+D.chang.map(function(c,j){var n=Math.min(soChang(j+1),c.can);return'<li class="'+(j+1===i?'nay':'')+'"><b>'+h(c.ten)+'</b><span class="mo">'+h(c.mo)+'</span><span class="sl">'+(j+1<BD?'Bạn đã biết':n>=c.can?'Xong':n+' trên '+c.can)+'</span></li>'}).join('')+'</ol>'}
function veNhom(){var n=S.n;return ve1('Quay lại')+'<h1 tabindex="-1">'+({quay:'Kỹ năng quay',dung:'Dựng phim',ai:'Khả năng sử dụng AI'}[n.ma])+'</h1><p class="mo duoi">Làm 1 lần là biết, 3 lần là quen, 6 lần là vững.</p>'+'<div class="luoi">'+n.the.map(function(t){return theNho(t.ma,muc(soThe(t.ma))+', giúp '+hoCua(t.ma).ten)}).join('')+'</div>'
 +(n.ma==='ai'?'<p class="nho cach">Nhờ AI viết chữ thì thường không cần gắn nhãn. Hình hoặc giọng do AI tạo mà trông như thật thì phải bật "Nội dung do AI tạo" khi đăng TikTok.</p>':'')}
/* ---- chủ đề kênh: chọn một, giữ ít nhất 20 video ---- */
var bio=function(c){return'Mình là [tên], tư vấn OPPO tại [tên shop]. '+c.bio};
function veChuDe(){var c=lay(D.chu_de,L.cd);return ve1('Nhân vật')+'<h1 tabindex="-1">Chủ đề kênh</h1><p class="mo duoi">Chọn một chủ đề khách ở quầy hay hỏi bạn, rồi giữ ít nhất 20 video. Người lạ vào kênh sẽ biết ngay bạn giỏi gì.</p>'+D.chu_de.map(function(x){return'<button class="cd" data-cd="'+x.ma+'" aria-pressed="'+(x===c)+'"><b>'+h(x.ten)+'</b><span>'+h(x.cho)+'</span></button>'}).join('')
 +(c?'<h2>Câu giới thiệu trên trang cá nhân</h2><p class="nho">'+noiHtml(bio(c))+'</p><button class="phu" data-chep="bio">Chép câu này</button><p class="mo cach">Từ chặng 2, cứ 5 nhiệm vụ thì 4 video đúng chủ đề này, 1 video về con người bạn.</p>':'')+'<div class="day">'+nut('data-dau','Xong')+'</div>'}
/* ---- 5 mục tiêu theo cách chấm của HO ---- */
function veMucTieu(){return ve1('Nhân vật')+'<h1 tabindex="-1">Mục tiêu cho kênh</h1><p class="mo duoi">Tập kỹ năng để đạt 5 điều này.</p>'+D.ho.map(function(x){return'<button class="nhom" data-di="ho/'+x.ma+'">'+bt(x.ma)+'<span><span class="dk"><b>'+h(x.ten)+'</b><span>'+chuHo(x)+'</span></span>'+thanh(diemHo(x),x.ma==='nhip'?3:12)+'</span></button>'}).join('')}
/* một mục tiêu HO: nghĩa là gì, làm gì để tốt hơn, các mẹo để tập. HO nhìn số liệu kênh, còn ở đây chỉ đếm số lần tập */
function veHo(){var x=S.n,n=x.ma==='nhip';return ve1('Quay lại')+'<div class="huy">'+bt(x.ma)+'</div><h1 tabindex="-1">'+h(x.ten)+'</h1><p class="mo duoi">'+h(x.mo)+'</p><p class="dk md">'+nac(nacHo(x))+'<span>'+chuHo(x)+(x===MT?', mục tiêu của bạn':'')+'</span></p><p class="nho">'+h(x.lam)+'</p><p class="mo">Công ty nhìn vào: '+h(x.do_)+'.</p><h2>Kỹ năng nên tập</h2><div class="luoi">'+(x.nen!=='dung'&&x.the.indexOf(x.nen)<0?[x.nen]:[]).concat(x.the).map(function(m){return theNho(m,viSao(m).split(',')[0]+', '+muc(soThe(m)).toLowerCase())}).join('')+'</div><div class="day">'+(n?nut('data-di="chon"','Nhận nhiệm vụ hôm nay'):nut('data-tap="'+chonThe(x.the)+'"','Chọn video để tập'))+'</div>'}
var loaiCua=function(m,n){return D.loai.filter(function(l){return n==='quay'?CON.filter(function(y){return y.loai===l.ma&&y.ky.indexOf(m)>=0}).length>2:D.bo[l.ma][n].indexOf(m)>=0}).map(function(l){return l.ten})};
function veThe(){var t=S.t.t,n=S.t.n,k=soThe(t.ma);return ve1('Quay lại')+'<div class="huy">'+bt(t.ma)+'</div><h1 tabindex="-1">'+h(t.ten)+'</h1><p class="mo duoi">'+h(t.mo)+'</p><p class="dk md">'+cham(k)+'<span>'+muc(k)+(k?', đã làm '+k+' lần':'')+'</span></p><h2>Giúp kênh đạt</h2><div class="giup">'+giupHo(t.ma).map(function(x){return'<button data-di="ho/'+x.ma+'">'+bt(x.ma)+'<span><b>'+h(x.ten)+'</b><span class="mo">'+h(x.mo)+'</span></span></button>'}).join('')+'</div>'
 +(n.ma==='quay'?'':cachLam(t,n.ma).replace('Bấm nút chép câu lệnh bên dưới','Chọn video để tập. Tới bước Nhờ AI, bấm Chép câu lệnh'))+linkVideo(t)+'<p class="cach"><span class="mo">Tập bằng loại video: </span>'+h(loaiCua(t.ma,n.ma).join(', '))+'</p>'+'<div class="day">'+nut('data-tap="'+t.ma+'"','Chọn video để tập')+'</div>'}
var MAN={nha:veNha,dau:veDau,y:veY,canh:veCanh,quay:veQuay,dong:veDong,xuong:veXuong,nhom:veNhom,ho:veHo,dich:veMucTieu,cd:veChuDe,the:veThe,tao:veTao};
function ve(){E.classList.add('kyt');E.innerHTML=MAN[S.man]();document.documentElement.style.overflow=S.man==='quay'?'hidden':''}
function bao(t){var b=document.createElement('div');b.className='bao';b.setAttribute('role','status');b.textContent=t;E.appendChild(b);setTimeout(function(){b.remove()},1800)}
function chep(t){var cu=function(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();bao(ok?'Đã chép':'Máy không cho chép. Bấm giữ vào chữ để chép.')};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){bao('Đã chép')},cu);else cu()}
/* mở một màn theo đường dẫn: '' màn chính | nhan-vat | chon | mã ý | mã ý/canh | mã ý/quay | xuong | nhom/<nhóm> | muc-tieu | chu-de | ho/<mục tiêu> | the/<thẻ> | dong-may. Lạ thì về nhân vật */
function mo(d,dauTien){var p=d.split('/'),y=tim(p[0]),t;S.cuon[S.dang]=scrollY;
 if(y){S.y=y;S.man=p[1]==='canh'||p[1]==='quay'?p[1]:'y';if(S.man==='quay'){S.x=dangDo(y.ma)||taoDo(y)}}
 else if(p[0]==='ho'&&lay(D.ho,p[1])){S.n=lay(D.ho,p[1]);S.man='ho'}else if(p[0]==='the'&&(t=timThe(p[1]))){S.t=t;S.man='the'}
 else if(p[0]==='nhom'&&lay(NHOM,p[1])){S.n=lay(NHOM,p[1]);S.man='nhom'}else if(p[0]==='muc-tieu')S.man='dich';else if(p[0]==='chu-de')S.man='cd';else if(p[0]==='xuong'||p[0]==='ky-nang')S.man='xuong';else if(p[0]==='dong-may'&&S.them)S.man='dong';else if(p[0]==='chon')S.man='dau';else if(p[0]==='nhan-vat')S.man='tao';else{d='';S.man='nha'}
 S.dang=d;ve();scrollTo(0,S.man==='ho'||S.man==='nhom'?S.cuon[d]||0:0);if(!dauTien){var x=q('.quay')||q('h1');if(x)x.focus({preventScroll:true})}}
var cha=function(){return S.man==='canh'||S.man==='quay'?S.y.ma:S.man==='y'?'chon':S.man==='the'&&S.t.n.ma!=='quay'?'nhom/'+S.t.n.ma:S.man==='ho'?'muc-tieu':''},link=function(d){return d?'#'+d:location.pathname+location.search};
function toi(d){if(O.bam)history.pushState({kyt:S.dang},'',link(d));mo(d)}
function thay(d){if(O.bam)history.replaceState(null,'',link(d));mo(d)}
/* nút ‹: về đúng màn vừa rời nếu có, không thì về màn cha */
function len(){var t=O.bam&&history.state;if(t&&typeof t.kyt==='string'&&(S.man==='the'||S.man==='nhom'||S.man==='ho'||S.man==='y'||t.kyt===cha()))history.back();else thay(cha())}
function dongMay(){var x=S.x,y=tim(x.ma),c=changNay();boDo(x.ma);L.phim.push(x.ma);L.xn=homISO;L.ng=L.ng.concat(homISO).slice(-30);if(x.kd)L.the[x.d]=(L.the[x.d]||0)+1;if(x.ka)L.the[x.a]=(L.the[x.a]||0)+1;S.lan=0;if((S.loai||'').slice(0,4)==='the:')S.loai='';ghi();S.them={ma:x.ma,chang:c,the:y.ky.concat(x.kd?x.d:[],x.ka?x.a:[])};thay('dong-may')}
function buocToi(bo){var k=buoc(S.x)[S.x.b].k;if(k==='dung')S.x.kd=bo?0:1;if(k==='ai')S.x.ka=bo?0:1;S.x.b++;nhoBuoc();ve();q('.quay').focus({preventScroll:true})}
E.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!E.contains(b))return;var d=b.dataset;
 if('di'in d)toi(d.di);else if('nv'in d){L.nv=NV.doi(L.nv,+d.nv[0],d.nv[1]);ghi();ve();q('[data-nv="'+d.nv+'"]').focus({preventScroll:true})}
 else if('tudau'in d){boDo(S.y.ma);ghi();toi(S.y.ma+'/quay')}else if('xong'in d)dongMay();else if('dau'in d)thay('');
 else if('tap'in d){S.loai='the:'+d.tap;S.lan=0;ghi();toi('chon')}
 else if('cd'in d){L.cd=L.cd===d.cd?'':d.cd;S.loai='';S.lan=0;ghi();ve();q('[data-cd="'+d.cd+'"]').focus({preventScroll:true})}
 else if('loai'in d){S.loai=d.loai;S.lan=0;ghi();ve();scrollTo(0,0);q('h1').focus({preventScroll:true})}
 else if('khac'in d){S.lan++;ghi();ve();q('[data-khac]').focus({preventScroll:true})}else if('sang'in d){S.sang=d.sang===(S.sang===undefined&&MT?MT.ma:S.sang)?'':d.sang;ve();q('[data-sang="'+d.sang+'"]').focus({preventScroll:true})}else if('ve'in d)len();
 else if('chep'in d)chep(d.chep==='bio'?bio(lay(D.chu_de,L.cd)):d.chep==='dang'?chuDang(S.y):d.chep==='ai'?lenhAI(S.y,lay(D.ai,S.x.a)):lienMach(S.y));
 else if('toi'in d)buocToi();else if('bo'in d)buocToi(1);else if('lui'in d){S.x.b--;nhoBuoc();ve();q('.quay').focus({preventScroll:true})}});
E.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.man==='quay')len()});
if(O.bam)addEventListener('popstate',function(){mo(location.hash.slice(1))});
mo(O.bam?location.hash.slice(1):'',1)};
