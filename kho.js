/* Kho ý tưởng quay video. Gắn vào trang nào cũng được: KhoYTuong(thẻ, dữ liệu, {bam:true, ai:'chuỗi riêng của mỗi người'}).
   Không đọc gì ngoài dữ liệu được đưa vào, không gửi gì đi đâu. */
window.KhoYTuong=function(E,D,O){O=O||{};
var h=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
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
ghep:function(){return nen+'<rect width="90" height="72" fill="#16211b"/><path d="M38 24v24l20-12z" fill="#fff"/><rect y="70" width="90" height="4" fill="#fff"/>'+nguoi(45,98,1.05,'var(--x)','#2b211c')},
anh:function(){return'<rect width="90" height="160" fill="#16211b"/><rect x="9" y="30" width="72" height="96" fill="#fff"/><rect x="13" y="34" width="64" height="76" fill="#a9d3e6"/><circle cx="62" cy="50" r="7" fill="var(--vang)"/><path d="M13 110V88l18-18 16 17 11-9 19 19v13z" fill="#4f9a70"/>'}};
var hinh=function(g,chu){return'<svg viewBox="0 0 90 160" aria-hidden="true">'+V[g]()+(chu?chuHinh(chu):'')+'</svg>'};
/* chữ trên hình: xuống dòng theo bề rộng, đặt ở vùng TikTok không che */
function chuHinh(s){var d=[''],i;s.split(' ').forEach(function(t){i=d.length-1;if((d[i]+' '+t).trim().length>12&&d[i])d.push(t);else d[i]=(d[i]+' '+t).trim()});
 return d.map(function(t,k){var y=14+k*13,w=Math.min(84,t.length*5.5+8);return'<rect x="'+(45-w/2)+'" y="'+(y-1)+'" width="'+w+'" height="13" fill="#fff"/><text x="45" y="'+(y+9)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#17201b">'+h(t)+'</text>'}).join('')}
var phim=function(y){return'<div class="phim">'+y.canh.slice(0,5).map(function(c){return hinh(c.goc)}).join('')+'</div>'};
/* ---- chọn sẵn 2 ý cho hôm nay ----
   Ý 1 dễ nhất: quay một mình, không lộ mặt. Ý 2: có mặt hoặc quay cùng đồng nghiệp.
   Mỗi người bắt đầu ở một chỗ khác nhau để cả khu vực không đăng trùng ý; mỗi ngày sang ý kế tiếp. */
var so=function(t){var n=7;String(t||'').split('').forEach(function(c){n=(n*31+c.charCodeAt(0))%99991});return n};
var NHOM=[D.y.filter(function(y){return y.nguoi===1&&!y.mat}),D.y.filter(function(y){return y.nguoi!==1||y.mat})];
/* xếp xen kẽ 4 nhóm nội dung, trong nhóm lại xen kẽ kiểu, để hôm sau khác hôm trước */
var xen=function(L,ma){var theo={},ra=[],i,m;L.forEach(function(y){(theo[y[ma]]=theo[y[ma]]||[]).push(y)});for(i=0;ra.length<L.length;i++)for(m in theo)if(theo[m][i])ra.push(theo[m][i]);return ra};
var ngay=new Date(),homISO=new Date(ngay-ngay.getTimezoneOffset()*6e4).toISOString().slice(0,10);
NHOM=NHOM.map(function(L){return xen(xen(L.filter(function(y){return!y.den||y.den>=homISO}),'kieu'),'nhom')});
/* hai ý luôn khác nhóm nội dung: ý 2 đi lần lượt, trùng nhóm thì ý 1 nhường sang ý dễ kế tiếp */
var homNay=function(){var d=Math.floor(Date.parse(homISO)/864e5)+so(O.ai)+S.lan,L=NHOM[0],b=NHOM[1][d%NHOM[1].length],i=d;while(L[i%L.length].nhom===b.nhom&&i<d+L.length)i++;return[L[i%L.length],b]};
/* ---- các màn: 2 ý hôm nay > xem qua > quay từng cảnh. Đường dẫn: '' | mã ý | mã ý/canh | mã ý/quay ---- */
var ve1=function(t){return'<button class="ve" data-ve>‹ '+h(t)+'</button>'};
function veDau(){return'<h1 tabindex="-1">Hôm nay quay gì?</h1><div class="hai">'+homNay().map(function(y){return'<button class="y" data-di="'+y.ma+'">'+hinh(y.canh[0].goc)+'<span><b>'+h(y.ten)+'</b><span class="mo">'+tt(y)+'</span><span class="di">Quay ý này</span></span></button>'}).join('')+'</div><button class="khac" data-khac>Đổi hai ý khác</button>'}
function veY(){var y=S.y,n=y.canh.length,c=y.canh[0].noi;return ve1('Hôm nay quay gì')+'<h1 tabindex="-1">'+h(y.ten)+'</h1><p class="mo duoi">'+tt(y)+'</p>'+phim(y)
 +(c?'<p class="mo cach">Câu mở đầu</p><p class="mo-dau">'+h(c)+'</p>':'<p class="mo-dau cach">Video này không cần nói</p>')
 +'<button class="xem" data-di="'+y.ma+'/canh">Xem trước '+n+' cảnh</button>'
 +'<div class="day"><button class="chinh" data-di="'+y.ma+'/quay">Bắt đầu quay</button></div>'}
function veCanh(){var y=S.y;return ve1(y.ten)+'<h1 tabindex="-1">'+y.canh.length+' cảnh, khoảng '+giay(y)+' giây</h1><ol class="canh">'+y.canh.map(function(c,i){return'<li>'+hinh(c.goc,c.chu)+'<div><b>Cảnh '+(i+1)+'</b><p>'+h(c.lam)+'</p>'+(c.noi?'<p class="noi"><span class="mo">Nói: </span>'+h(c.noi)+'</p>':'')+'</div></li>'}).join('')+'</ol><button class="phu" data-chep>Chép cả lời thoại</button><div class="day"><button class="chinh" data-di="'+y.ma+'/quay">Bắt đầu quay</button></div>'}
/* lúc quay: nhớ điều cần tránh, từng cảnh, xem lại, rồi mới tới việc đăng */
function veQuay(){var y=S.y,n=y.canh.length,i=S.i,c=y.canh[i],dau,than,toi;
 if(i<0){dau='Trước khi quay';toi='Quay cảnh 1';than='<p class="cau">'+h(y.nho)+'</p>'}
 else if(i<n){dau='Cảnh '+(i+1)+' trên '+n;toi=i<n-1?'Quay xong, cảnh tiếp':'Quay xong cảnh cuối';than='<div class="tren">'+hinh(c.goc,c.chu)+'<div><h3>'+h(c.lam)+'</h3><p class="mo">'+h(D.goc[c.goc].dat)+'</p></div></div>'+(c.noi?'<div><p class="mo">Bạn nói, khoảng '+c.giay+' giây</p><p class="cau">'+h(c.noi)+'</p></div>':'<p class="cau">Không cần nói, quay '+c.giay+' giây</p>')}
 else if(i===n){dau='Xem lại';toi='Ổn rồi, xem cách đăng';than='<p class="cau">Quay đủ '+n+' cảnh rồi!</p><p>Mở từng cảnh xem hình có rõ, tiếng có nghe được không. Cảnh nào chưa ổn thì quay lại ngay.</p>'}
 else{dau='Trước khi đăng';toi='Xong';than='<div><p class="mo">Hỏi người xem một câu</p><p class="cau nho2">'+h(y.hoi)+'</p></div><ul class="dan">'+D.truoc_dang.map(function(t){return'<li>'+h(t)+'</li>'}).join('')+'</ul>'}
 return'<div class="quay" role="dialog" aria-modal="true" aria-label="Quay từng cảnh" tabindex="-1"><div class="dau"><span>'+dau+'</span><button data-ve>Đóng</button></div><div class="vach">'+y.canh.map(function(_,k){return'<i class="'+(k<=i?'r':'')+'"></i>'}).join('')+'</div><div class="than">'+than+'</div><div class="nut"><button class="phu" data-lui '+(i<0?'hidden':'')+'>Lùi</button><button class="chinh" '+(i>n?'data-ve':'data-toi')+' style="'+(i<0?'grid-column:1/-1':'')+'">'+toi+'</button></div></div>'}
var MAN={dau:veDau,y:veY,canh:veCanh,quay:veQuay};
function ve(){E.classList.add('kyt');E.innerHTML=MAN[S.man]();document.documentElement.style.overflow=S.man==='quay'?'hidden':''}
function bao(t){var b=document.createElement('div');b.className='bao';b.setAttribute('role','status');b.textContent=t;E.appendChild(b);setTimeout(function(){b.remove()},1800)}
function chep(t){var cu=function(){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();bao(ok?'Đã chép':'Máy không cho chép. Bấm giữ vào chữ để chép.')};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){bao('Đã chép')},cu);else cu()}
var loi=function(y){return y.ten+'\n\n'+y.canh.map(function(c,i){return'Cảnh '+(i+1)+': '+c.lam+(c.noi?'\nNói: '+c.noi:'')}).join('\n\n')+'\n\nHỏi người xem: '+y.hoi};
/* mở một màn theo đường dẫn; đường dẫn lạ thì về màn đầu */
function mo(d,dauTien){var p=d.split('/'),y=tim(p[0]);S.cuon[S.dang]=scrollY;
 if(y){S.y=y;S.man=p[1]==='canh'||p[1]==='quay'?p[1]:'y';if(S.man==='quay')S.i=-1}else{d='';S.man='dau'}
 S.dang=d;ve();scrollTo(0,S.man==='dau'?S.cuon[d]||0:0);if(!dauTien){var x=q('.quay')||q('h1');if(x)x.focus({preventScroll:true})}}
var cha=function(){return S.man==='canh'||S.man==='quay'?S.y.ma:''},link=function(d){return d?'#'+d:location.pathname+location.search};
function toi(d){if(O.bam)history.pushState({kyt:S.dang},'',link(d));mo(d)}
function len(){var d=cha(),t=O.bam&&history.state;if(t&&t.kyt===d)history.back();else{if(O.bam)history.replaceState(null,'',link(d));mo(d)}}
E.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!E.contains(b))return;var d=b.dataset;
 if('di'in d)toi(d.di);else if('khac'in d){S.lan++;ve();q('[data-khac]').focus({preventScroll:true})}else if('ve'in d)len();else if('chep'in d)chep(loi(S.y));
 else if('toi'in d||'lui'in d){S.i+='toi'in d?1:-1;ve();q('.quay').focus({preventScroll:true})}});
E.addEventListener('keydown',function(e){if(e.key==='Escape'&&S.man==='quay')len()});
if(O.bam)addEventListener('popstate',function(){mo(location.hash.slice(1))});
mo(O.bam?location.hash.slice(1):'',1)};
