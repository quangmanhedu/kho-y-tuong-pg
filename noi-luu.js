/* Nhớ tiến trình theo từng người. App mở trang bằng link …/#ma=<mã>; phần sau dấu # không gửi lên máy chủ web, đọc xong là xoá khỏi thanh địa chỉ.
   Mỗi mã một ngăn riêng trên máy. LINK trống thì chỉ nhớ trên máy này; điền link Apps Script (kết thúc bằng /exec) thì đổi máy vẫn còn. */
var NoiLuu=(function(){
var LINK='https://script.google.com/macros/s/AKfycbxWn_tRRGnYhkOhYN7ploeygESIf5NX5ZOAe0kB2II3yAtCNCOoBNJrElpynqqGFxoc/exec';
/* gộp hai bản: video đã xong thì lấy đủ cả hai, số lần tập lấy bên nhiều hơn, còn lại theo bản mới hơn. Máy chủ dùng đúng hàm này */
function gop(a,b){if(!a)return b;if(!b)return a;var moi=(a.luc||0)>=(b.luc||0)?a:b,cu=moi===a?b:a,ra={},k,
 cap=function(x){var p=x.phim||[],n=x.ng||[];return p.map(function(m,i){return{m:m,g:n[n.length-p.length+i]||''}})},A=cap(moi),B=cap(cu),dung=[];for(k in moi)ra[k]=moi[k];
 /* cùng ý, cùng ngày là một video. Video cũ có thể đã mất ngày (chỉ nhớ 30 ngày gần nhất) nên so lượt hai bỏ qua ngày trống */
 [0,1].forEach(function(l){B=B.filter(function(b){for(var i=0;i<A.length;i++)if(!dung[i]&&A[i].m===b.m&&(A[i].g===b.g||l&&(!A[i].g||!b.g))){dung[i]=1;A[i].g=A[i].g||b.g;return false}return true})});A=A.concat(B);
 A=A.map(function(x,i){return{x:x,i:i}}).sort(function(p,q){return p.x.g<q.x.g?-1:p.x.g>q.x.g?1:p.i-q.i}).map(function(p){return p.x}).slice(-300);
 ra.phim=A.map(function(x){return x.m});ra.ng=A.map(function(x){return x.g}).filter(Boolean).slice(-30);
 ra.the={};[cu.the||{},moi.the||{}].forEach(function(t){for(var m in t)ra.the[m]=Math.max(ra.the[m]||0,+t[m]||0)});return ra}
function mo(xong){var kho=null,ma='',m=(location.hash.match(/^#ma=([0-9A-Za-z]{4,16})$/)||[])[1],xa=null,hen=0,doi=false;
 try{kho=localStorage;if(m)kho.kyt_ma=m;ma=kho.kyt_ma||''}catch(e){ma=m||''}
 if(m)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}
 ma=ma.toUpperCase();var ngan=ma?'kyt_luu_'+ma:'kyt_luu',tam=null;
 var doc=function(){try{return JSON.parse(kho[ngan]||'null')}catch(e){return tam}},cat=function(x){tam=x;try{kho[ngan]=JSON.stringify(x)}catch(e){}};
 /* lần đầu vào bằng mã: phần đã làm trước đó trên máy này chuyển cho người đó, không để người sau nhận nhầm */
 try{if(ma&&!kho[ngan]&&kho.kyt_luu){kho[ngan]=kho.kyt_luu;kho.removeItem('kyt_luu')}}catch(e){}
 var gui=function(){if(!doi||!LINK||!ma)return;doi=false;clearTimeout(hen);var t=JSON.stringify({ma:ma,d:doc()});
  if(document.visibilityState==='hidden'&&navigator.sendBeacon&&navigator.sendBeacon(LINK,t))return;
  fetch(LINK,{method:'POST',mode:'no-cors',keepalive:t.length<6e4,body:t}).catch(function(){doi=true})};
 var ghi=function(x){x=JSON.parse(JSON.stringify(x));x.luc=Date.now();if(xa)x=gop(x,xa);cat(x);doi=true;clearTimeout(hen);hen=setTimeout(gui,1500)};
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')gui()});addEventListener('online',function(){doi=true;gui()});
 var luu={doc:doc,ghi:ghi},dem=function(x){return((x&&x.phim)||[]).length},bam=false,vao=false,vaoNgay=function(){if(!vao){vao=true;xong(luu)}};
 addEventListener('click',function(){bam=true},true);
 if(!LINK||!ma)return vaoNgay();
 var cho=setTimeout(vaoNgay,doc()?0:4000);
 fetch(LINK+'?ma='+encodeURIComponent(ma)).then(function(r){return r.json()}).then(function(r){
  if(!r||!r.ok)return;var day=doc(),truoc=JSON.stringify(day);xa=r.d;var g=gop(day,xa);if(!g)return;cat(g);if(dem(g)>dem(xa)){doi=true;gui()}
  /* máy khác đã làm thêm: trang vừa mở, chưa bấm gì thì mở lại cho đúng */
  if(vao&&!bam&&JSON.stringify(g)!==truoc&&(dem(g)!==dem(day)||(g.luc||0)>((day||{}).luc||0)))location.reload()
 }).catch(function(){}).then(function(){clearTimeout(cho);vaoNgay()})}
return{mo:mo,gop:gop}})();
if(typeof module!=='undefined')module.exports=NoiLuu;
