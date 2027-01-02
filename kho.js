/* Kho ý tưởng quay video. Gắn vào trang nào cũng được: KhoYTuong(thẻ, dữ liệu, {bam:true, ai:'chuỗi riêng của mỗi người',
   luu:{doc:hàm trả chỗ đã lưu, ghi:hàm(dữ liệu)}}). Không có luu thì chỉ nhớ khi trang còn mở.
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
ghep:function(){return nen+'<rect width="90" height="72" fill="#16211b"/><path d="M38 24v24l20-12z" fill="#fff"/><rect y="70" width="90" height="4" fill="#fff"/>'+nguoi(45,98,1.05,'var(--x)','#2b211c')},
anh:function(){return'<rect width="90" height="160" fill="#16211b"/><rect x="9" y="30" width="72" height="96" fill="#fff"/><rect x="13" y="34" width="64" height="76" fill="#a9d3e6"/><circle cx="62" cy="50" r="7" fill="var(--vang)"/><path d="M13 110V88l18-18 16 17 11-9 19 19v13z" fill="#4f9a70"/>'}};
var hinh=function(g,chu){return'<svg viewBox="0 0 90 160" aria-hidden="true">'+V[g]()+(chu?chuHinh(chu):'')+'</svg>'};
/* chữ trên hình: xuống dòng theo bề rộng, đặt ở vùng TikTok không che */
function chuHinh(s){var d=[''],i;s.split(' ').forEach(function(t){i=d.length-1;if((d[i]+' '+t).trim().length>12&&d[i])d.push(t);else d[i]=(d[i]+' '+t).trim()});
 return d.map(function(t,k){var y=14+k*13,w=Math.min(84,t.length*5.5+8);return'<rect x="'+(45-w/2)+'" y="'+(y-1)+'" width="'+w+'" height="13" fill="#fff"/><text x="45" y="'+(y+9)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#17201b">'+h(t)+'</text>'}).join('')}
var phim=function(y){return'<div class="phim">'+y.canh.slice(0,5).map(function(c){return hinh(c.ve||c.goc)}).join('')+'</div>'};
/* ---- chọn sẵn 2 ý, từ dễ đến khó ----
   Ý 1 vừa sức (đúng chặng đang tập), ý 2 khó hơn một chút (chặng kế). Không khoá gì: bấm loại hoặc kỹ năng nào cũng quay được.
   Ý đã quay xong thì nhường chỗ cho ý chưa quay. Mỗi người bắt đầu ở một chỗ khác nhau để không đăng trùng ý. */
var so=function(t){var n=7;String(t||'').split('').forEach(function(c){n=(n*31+c.charCodeAt(0))%99991});return n};
/* xếp xen kẽ các loại, trong loại lại xen kẽ kiểu, để hôm sau khác hôm trước */
var xen=function(L,ma){var theo={},ra=[],i,m;L.forEach(function(y){(theo[y[ma]]=theo[y[ma]]||[]).push(y)});for(i=0;ra.length<L.length;i++)for(m in theo)if(theo[m][i])ra.push(theo[m][i]);return ra};
var ngay=new Date(),homISO=new Date(ngay-ngay.getTimezoneOffset()*6e4).toISOString().slice(0,10);
var CON=D.y.filter(function(y){return!y.den||y.den>=homISO});
var tenLoai=function(m){return D.loai.filter(function(l){return l.ma===m})[0]},tenKy=function(m){return D.ky.filter(function(l){return'ky:'+l.ma===m||l.ma===m})[0]};
var soXong=function(f){return CON0.reduce(function(t,y){return t+(f(y)?L.xong[y.ma]||0:0)},0)},CON0=D.y;
var soChang=function(i){return soXong(function(y){return y.chang>=i})},soKy=function(k){return soXong(function(y){return y.ky.indexOf(k)>=0})};
/* chặng đang tập: chặng đầu tiên chưa đủ số video; quay video khó hơn cũng được tính cho chặng dễ */
var changNay=function(){for(var i=1;i<D.chang.length;i++)if(soChang(i)<D.chang[i-1].can)return i;return D.chang.length};
var chuaQuay=function(A){var B=A.filter(function(y){return!L.xong[y.ma]});return B.length>1?B:A};
var homNay=function(){var d=Math.floor(Date.parse(homISO)/864e5)+so(O.ai)+S.lan;
 if(S.loai){var ky=S.loai.slice(0,3)==='ky:'&&S.loai.slice(3),T=xen(chuaQuay(CON.filter(function(y){return ky?y.ky.indexOf(ky)>=0:y.loai===S.loai})),ky?'loai':'kieu').sort(function(a,b){return a.chang-b.chang});
  var n=T.length,c=Math.ceil(n/2),i=S.lan%c;return[T[2*i],T[(2*i+1)%n]]}
 var k=changNay(),moi=CON.filter(function(y){return!L.xong[y.ma]}),
 /* 3 video đầu chỉ đưa ý quay dưới 10 phút. Hết ý chưa quay trong chặng thì lấy ý chưa quay ở chặng khác, hết sạch mới lặp lại */
 moiVao=soXong(function(){return 1})<3,P=function(k){var M=moi.filter(function(y){return y.chang===k&&(!moiVao||y.phut<=10)});return xen(M.length>1?M:moi.length>1?moi:CON.filter(function(y){return y.chang===k}),'loai')},A=P(k),B=k<D.chang.length?P(k+1):P(k-1),b=B[d%B.length],i=d;
 while(A[i%A.length].loai===b.loai&&i<d+A.length)i++;while(A[i%A.length]===b)i++;return[A[i%A.length],b]};
/* ---- nhớ ý đang quay dở: L.do=[{ma,i}] mới nhất đứng đầu, L.ngay/L.lan giữ cặp ý đã đổi trong ngày ---- */
var L=(function(){var d=null;try{d=O.luu&&O.luu.doc()}catch(e){}d=d&&typeof d==='object'?d:{};
 return{ngay:d.ngay,loai:d.loai&&(tenLoai(d.loai)||tenKy(d.loai))?d.loai:'',xong:(function(x){var r={};if(x&&typeof x==='object')for(var k in x)if(tim(k)&&x[k]>0)r[k]=Math.min(99,Math.floor(x[k]));return r})(d.xong),lan:+d.lan||0,do:(Array.isArray(d.do)?d.do:[]).filter(function(x){var y=x&&tim(x.ma);return y&&x.i>=0&&x.i<=y.canh.length}).slice(0,5)}})();
if(L.ngay===homISO){S.lan=L.lan;S.loai=L.loai}
var ghi=function(){L.ngay=homISO;L.lan=S.lan;L.loai=S.loai||'';try{if(O.luu)O.luu.ghi(L)}catch(e){}};
var dangDo=function(ma){return L.do.filter(function(x){return x.ma===ma})[0]};
var boDo=function(ma){L.do=L.do.filter(function(x){return x.ma!==ma})};
var nhoCanh=function(){boDo(S.y.ma);if(S.i>=0)L.do=[{ma:S.y.ma,i:Math.min(S.i,S.y.canh.length)}].concat(L.do).slice(0,5);ghi()};
var toiDau=function(x){var n=tim(x.ma).canh.length;return x.i<n?'Quay tiếp cảnh '+(x.i+1):'Xem lại rồi đăng'};
var xongMay=function(x){var n=tim(x.ma).canh.length;return x.i<n?'Đã quay '+x.i+' trên '+n+' cảnh':'Đã quay đủ '+n+' cảnh'};
/* ---- các màn: ý đang dở (nếu có) hoặc 2 ý hôm nay > xem qua > quay từng cảnh. Đường dẫn: '' | mã ý | mã ý/canh | mã ý/quay ---- */
var ve1=function(t){return'<button class="ve" data-ve>‹ '+h(t)+'</button>'};
var the=function(y,mo,nut,d,lop){return'<button class="y'+(lop||'')+'" data-di="'+d+'">'+hinh(y.canh[0].ve||y.canh[0].goc)+'<span><b>'+h(y.ten)+'</b><span class="mo">'+mo+'</span><span class="di">'+nut+'</span></span></button>'};
/* hàng phân loại: bấm loại nào thì hai ý bên dưới đổi theo loại đó */
var gon=function(y){return(y.nguoi!==1?'Hai người':y.mat?'Một mình':'Không lộ mặt')+', '+(y.phut>=60?'hơn 1 tiếng':y.phut+' phút')};
var tap=function(y){return'Tập: '+y.ky.map(function(k){return tenKy(k).ten.toLowerCase()}).join(', ')};
var thanh=function(a,b){return'<i class="tb"><i style="width:'+Math.min(100,Math.round(a/b*100))+'%"></i></i>'};
/* một dòng tiến độ ở trang đầu, chạm vào thì mở màn kỹ năng */
var dongChang=function(){var i=changNay(),c=D.chang[i-1],n=Math.min(soChang(i),c.can);return'<button class="chang" data-di="ky-nang"><span><b>Chặng '+i+': '+h(c.ten)+'</b><span class="mo">'+(n>=c.can?'Đã đủ '+c.can+' video, cứ quay tiếp':n+' trên '+c.can+' video')+'</span></span>'+thanh(n,c.can)+'</button>'};
var MUC=[[0,'Chưa tập'],[1,'Mới tập'],[4,'Đã quen'],[10,'Vững']],muc=function(n){return MUC.filter(function(m){return n>=m[0]}).pop()[1]};
function veKy(){var T=S.them||[],i=changNay();return(T.length?'<h1 tabindex="-1">Xong một video</h1><p class="mo duoi">Bạn vừa tập thêm:</p>':ve1('Hôm nay quay gì')+'<h1 tabindex="-1">Kỹ năng của bạn</h1><p class="mo duoi">Chạm vào kỹ năng muốn tập, trang sẽ chọn video phù hợp.</p>')
 +'<ul class="ky">'+D.ky.filter(function(k){return!T.length||T.indexOf(k.ma)>=0}).map(function(k){var n=soKy(k.ma),dem={},lo;CON.forEach(function(y){if(y.ky.indexOf(k.ma)>=0)dem[y.loai]=(dem[y.loai]||0)+1});lo=Object.keys(dem).sort(function(a,b){return dem[b]-dem[a]}).slice(0,3).map(function(m){return tenLoai(m).ten});
  return'<li><button data-loai="ky:'+k.ma+'" class="'+(T.indexOf(k.ma)>=0?'moi':'')+'"><span class="dk"><b>'+h(k.ten)+'</b><span>'+muc(n)+(n?', '+n+' video':'')+'</span></span>'+thanh(n,10)+'<span class="mo">Tập bằng: '+h(lo.join(', '))+'</span></button></li>'}).join('')+'</ul>'
 +(T.length?dongChang():'<h2>Đi từ dễ đến khó</h2><ol class="ch">'+D.chang.map(function(c,j){var n=Math.min(soChang(j+1),c.can);return'<li class="'+(j+1===i?'nay':'')+'"><b>'+h(c.ten)+'</b><span class="mo">'+h(c.mo)+'</span><span class="sl">'+(n>=c.can?'Xong':n+' trên '+c.can)+'</span></li>'}).join('')+'</ol>')
 +(T.length?'<div class="day"><button class="chinh" data-dau>Về trang đầu</button></div>':'')}
var net=function(d){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'};
var ICON={'':'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18"/>',meo:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.7.700-1 1.300-1 2H9c0-.7-.3-1.300-1-2Z"/>',san_pham:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',trend:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',nghi:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/>',ke:'<path d="M12 6c-2-1.700-5-2-8-2v14c3 0 6 .3 8 2 2-1.700 5-2 8-2V4c-3 0-6 .3-8 2Zm0 0v14"/>',binh:'<path d="M4 5h16v11h-9l-4 4v-4H4ZM8 9h8M8 12h5"/>',quen:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>'};
var veLoai=function(){return'<div class="loai" role="group" aria-label="Loại video">'+[{ma:'',ten:'Gợi ý'}].concat(D.loai).map(function(l){return'<button data-loai="'+l.ma+'" aria-pressed="'+((S.loai||'')===l.ma)+'">'+net(ICON[l.ma])+'<span>'+h(l.ten)+'</span></button>'}).join('')+'</div>'};
function veDau(){var x=L.do[0];
 if(x&&!S.khac)return'<h1 tabindex="-1">Bạn đang quay dở</h1><div class="hai">'+the(tim(x.ma),xongMay(x),toiDau(x),x.ma+'/quay',' dang')+'</div><button class="khac" data-ykhac>Quay ý khác</button>';
 return'<h1 tabindex="-1">'+(tenKy(S.loai||'')?'Tập: '+h(tenKy(S.loai).ten.toLowerCase()):'Hôm nay quay gì?')+'</h1>'+dongChang()+veLoai()+'<div class="hai">'+homNay().map(function(y,i){var z=dangDo(y.ma);return the(y,z?xongMay(z):(S.loai?'':'<em>'+(y.chang>changNay()?'Khó hơn một chút':i&&y.chang<changNay()?'Nhẹ nhàng hơn':'Vừa sức')+'</em>')+gon(y)+'<br>'+h(tap(y)),z?toiDau(z):'Quay ý này',y.ma+(z?'/quay':''))}).join('')+'</div><button class="khac" data-khac>Đổi hai ý khác</button>'
 +(x?'<h2>Đang quay dở</h2>'+L.do.map(function(z){return'<button class="xem" data-di="'+z.ma+'"><span>'+h(tim(z.ma).ten)+'<span class="mo">'+xongMay(z)+'</span></span></button>'}).join(''):'')}
function veY(){var y=S.y,n=y.canh.length,c=y.canh[0].noi,z=dangDo(y.ma);return ve1('Hôm nay quay gì')+'<h1 tabindex="-1">'+h(y.ten)+'</h1><p class="mo duoi">'+(z?xongMay(z):tt(y))+'.<br>'+h(tap(y))+'.</p>'+phim(y)
 +(c?'<p class="mo cach">Câu mở đầu</p><p class="mo-dau">'+noiHtml(c)+'</p>':'<p class="mo-dau cach">Video này không cần nói</p>')
 +'<button class="xem" data-di="'+y.ma+'/canh">Đọc kịch bản đầy đủ</button>'
 +(z?'<button class="xem" data-tudau>Quay lại từ đầu</button>':'')+nutQuay(y)}
var nutQuay=function(y){var z=dangDo(y.ma);return'<div class="day"><button class="chinh" data-di="'+y.ma+'/quay">'+(z?toiDau(z):'Bắt đầu quay')+'</button></div>'};
/* kịch bản đầy đủ: từng cảnh ghi rõ làm gì, đặt máy sao, nói gì; lời liền mạch và chữ đăng bài nằm trong mục mở ra */
var lienMach=function(y){return y.canh.map(function(c){return c.noi}).filter(Boolean).concat(y.hoi).join('\n\n')};
var chuDang=function(y){return y.ten+'. '+y.hoi+' '+(D.hashtag||[]).map(function(t){return'#'+t}).join(' ')};
function veCanh(){var y=S.y,coNoi=y.canh.some(function(c){return c.noi});return ve1(y.ten)+'<h1 tabindex="-1">Kịch bản</h1><p class="mo duoi">'+y.canh.length+' cảnh, khoảng '+giay(y)+' giây</p>'
 +(/\[/.test(lienMach(y))?'<p class="nho"><mark>[Chữ tô vàng]</mark> là chỗ bạn thay bằng chuyện của mình.</p>':'')
 +'<ol class="canh">'+y.canh.map(function(c,i){return'<li><h2>Cảnh '+(i+1)+', '+c.giay+' giây</h2><div class="hc">'+hinh(c.ve||c.goc,c.chu)+'<dl><dt>Làm gì</dt><dd>'+h(c.lam)+'</dd><dt>Đặt máy</dt><dd>'+h(D.goc[c.goc].dat)+'</dd></dl></div><div class="noi">'+(c.noi?'<span class="mo">Bạn nói</span><p>'+noiHtml(c.noi)+'</p>':'<span class="mo">Cảnh này không cần nói</span>')+'</div></li>'}).join('')+'</ol>'
 +(coNoi?'<details><summary>Lời thoại liền một mạch</summary><p class="mach">'+noiHtml(lienMach(y))+'</p><button class="phu" data-chep="mach">Chép lời thoại</button></details>':'')
 +'<details><summary>Chữ khi đăng bài</summary><p class="mach">'+h(chuDang(y))+'</p><button class="phu" data-chep="dang">Chép chữ đăng bài</button></details>'+nutQuay(y)}
/* lúc quay: nhớ điều cần tránh, từng cảnh, xem lại, rồi mới tới việc đăng */
function veQuay(){var y=S.y,n=y.canh.length,i=S.i,c=y.canh[i],dau,than,toi;
 if(i<0){dau='Trước khi quay';toi='Quay cảnh 1';than='<p class="cau">'+h(y.nho)+'</p>'}
 else if(i<n){dau='Cảnh '+(i+1)+' trên '+n;toi=i<n-1?'Quay xong, cảnh tiếp':'Quay xong cảnh cuối';than='<div class="tren">'+hinh(c.ve||c.goc,c.chu)+'<div><h3>'+h(c.lam)+'</h3><p class="mo">'+h(D.goc[c.goc].dat)+'</p></div></div>'+(c.noi?'<div><p class="mo">Bạn nói, khoảng '+c.giay+' giây</p><p class="cau'+(c.noi.length>150?' c3':c.noi.length>70?' c2':'')+'">'+noiHtml(c.noi)+'</p></div>':'<p class="cau">Không cần nói, quay '+c.giay+' giây</p>')}
 else if(i===n){dau='Xem lại';toi='Ổn rồi, xem cách đăng';than='<p class="cau">Quay đủ '+n+' cảnh rồi!</p><p>Mở từng cảnh xem hình có rõ, tiếng có nghe được không. Cảnh nào chưa ổn thì quay lại ngay.</p>'}
 else{dau='Trước khi đăng';toi='Xong';than='<div><p class="mo">Hỏi người xem một câu</p><p class="cau nho2">'+h(y.hoi)+'</p></div><ul class="dan">'+D.truoc_dang.map(function(t){return'<li>'+h(t)+'</li>'}).join('')+'</ul><button class="phu" data-chep="dang">Chép chữ đăng bài</button>'}
 return'<div class="quay" role="dialog" aria-modal="true" aria-label="Quay từng cảnh" tabindex="-1"><div class="dau"><span>'+dau+'</span><button data-ve>Đóng</button></div><div class="vach">'+y.canh.map(function(_,k){return'<i class="'+(k<=i?'r':'')+'"></i>'}).join('')+'</div><div class="than">'+than+'</div><div class="nut"><button class="phu" data-lui '+(i<0?'hidden':'')+'>Lùi</button><button class="chinh" '+(i>n?'data-xong':'data-toi')+' style="'+(i<0?'grid-column:1/-1':'')+'">'+toi+'</button></div></div>'}
var MAN={ky:veKy,dau:veDau,y:veY,canh:veCanh,quay:veQuay};
function ve(){E.classList.add('kyt');E.innerHTML=MAN[S.man]();document.documentElement.style.overflow=S.man==='quay'?'hidden':''}
function bao(t){var b=document.createElement('div');b.className='bao';b.setAttribute('role','status');b.textContent=t;E.appendChild(b);setTimeout(function(){b.remove()},1800)}
function chep(t){var cu=function(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();bao(ok?'Đã chép':'Máy không cho chép. Bấm giữ vào chữ để chép.')};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){bao('Đã chép')},cu);else cu()}
/* mở một màn theo đường dẫn; đường dẫn lạ thì về màn đầu */
function mo(d,dauTien){var p=d.split('/'),y=tim(p[0]);S.cuon[S.dang]=scrollY;
 if(y){S.y=y;S.man=p[1]==='canh'||p[1]==='quay'?p[1]:'y';if(S.man==='quay'){var z=dangDo(y.ma);S.i=z?z.i:-1;S.khac=0}}else if(p[0]==='ky-nang')S.man='ky';else{d='';S.man='dau'}if(S.man!=='ky')S.them=0;
 S.dang=d;ve();scrollTo(0,S.man==='dau'?S.cuon[d]||0:0);if(!dauTien){var x=q('.quay')||q('h1');if(x)x.focus({preventScroll:true})}}
var cha=function(){return S.man==='canh'||S.man==='quay'?S.y.ma:''},link=function(d){return d?'#'+d:location.pathname+location.search};
function toi(d){if(O.bam)history.pushState({kyt:S.dang},'',link(d));mo(d)}
function len(){var d=cha(),t=O.bam&&history.state;if(t&&t.kyt===d)history.back();else{if(O.bam)history.replaceState(null,'',link(d));mo(d)}}
/* quay xong: cộng vào kỹ năng, mở màn kỹ năng để thấy thanh vừa dài ra; nút quay lại của máy không mở lại màn quay */
function xongVideo(){var y=S.y;boDo(y.ma);L.xong[y.ma]=(L.xong[y.ma]||0)+1;S.khac=0;S.lan=0;ghi();S.them=y.ky.slice();if(O.bam)history.replaceState(null,'',link('ky-nang'));mo('ky-nang')}
function veTrangDau(){S.khac=1;if(O.bam)history.replaceState(null,'',link(''));mo('')}
E.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!E.contains(b))return;var d=b.dataset;
 if('di'in d)toi(d.di);else if('ykhac'in d){S.khac=1;ve();scrollTo(0,0);q('h1').focus({preventScroll:true})}
 else if('tudau'in d){boDo(S.y.ma);ghi();toi(S.y.ma+'/quay')}else if('xong'in d)xongVideo();else if('dau'in d){S.khac=0;veTrangDau();S.khac=0}else if('loai'in d){S.loai=d.loai;S.lan=0;ghi();if(S.man==='ky'){S.them=0;S.khac=1;if(O.bam)history.replaceState(null,'',link(''));mo('');S.khac=1}else{ve();q('[data-loai="'+d.loai+'"]').focus({preventScroll:true})}}
 else if('khac'in d){S.lan++;ghi();ve();q('[data-khac]').focus({preventScroll:true})}else if('ve'in d)len();else if('chep'in d)chep(d.chep==='dang'?chuDang(S.y):lienMach(S.y));
 else if('toi'in d||'lui'in d){S.i+='toi'in d?1:-1;nhoCanh();ve();q('.quay').focus({preventScroll:true})}});
E.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.man==='quay')len()});
if(O.bam)addEventListener('popstate',function(){mo(location.hash.slice(1))});
mo(O.bam?location.hash.slice(1):'',1)};
