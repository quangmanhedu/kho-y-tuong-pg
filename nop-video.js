/* Gửi một video từ điện thoại vào Drive. Máy gửi thẳng cho Google; script ở cong_cu/nop_video/Nop.gs chỉ mở chỗ và đặt tên.
   Rớt mạng thì hỏi Drive đã nhận tới đâu rồi gửi tiếp. Gửi thẳng hai lần không nhích thì đi đường vòng qua script. */
var NopVideo=(function(){
var MAU=4*1024*1024,DUNG=30000,LOI={khong_video:'Đây không phải video, bạn chọn lại nhé',nang:'Video nặng quá 500 MB, bạn quay ngắn hơn nhé',het_luot:'Hôm nay đã gửi đủ 40 video thử',chua_bat:'Drive chưa cho phép. Trong Apps Script, thêm dịch vụ Drive API rồi triển khai lại',thieu:'Drive nhận thiếu, bạn gửi lại nhé',doc:'Máy không mở được video này, bạn chọn lại nhé',mang:'Mạng yếu quá, bấm Gửi lại để gửi tiếp',script:'Nơi nhận đang lỗi, lát nữa gửi lại nhé'};
var cho=function(ms){return new Promise(function(r){setTimeout(r,ms)})},hong=function(m){var e=new Error(m);e.ma=m;return e};
var coMang=function(){return navigator.onLine===false?new Promise(function(r){addEventListener('online',r,{once:true})}):Promise.resolve()};
function goi(link,x,lan){return coMang().then(function(){return fetch(link,{method:'POST',body:JSON.stringify(x)})}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){if((lan||0)>=5)throw hong('mang');return cho(1500*((lan||0)+1)).then(function(){return goi(link,x,(lan||0)+1)})})}
/* gửi thẳng từ chỗ tu đến hết. Trả true nếu Google báo xong; false thì người gọi tự hỏi lại */
/* Gửi tiếp từ giữa thì phải đọc đoạn đó vào bộ nhớ trước: đưa thẳng f.slice(tu) thì WebKit (đo 02/01/2027) gửi nhầm từ đầu file, đúng độ dài mà sai nội dung */
var NHO=64*1024*1024;
function thang(u,f,tu,bao){if(!tu)return day(u,f,f,0,bao);return f.slice(tu,tu+NHO).arrayBuffer().catch(function(){throw hong('doc')}).then(function(b){return day(u,f,b,tu,bao)})}
function day(u,f,b,tu,bao){var het=tu+(b.byteLength===undefined?b.size:b.byteLength);return new Promise(function(r){var x=new XMLHttpRequest(),hen,im=function(){clearTimeout(hen);hen=setTimeout(function(){x.abort()},DUNG)},ra=function(v){clearTimeout(hen);r(v)};x.open('PUT',u);x.setRequestHeader('Content-Type','application/octet-stream');x.setRequestHeader('Content-Range','bytes '+tu+'-'+(het-1)+'/'+f.size);
 x.upload.onprogress=function(e){im();bao(tu+e.loaded)};x.upload.onload=function(){clearTimeout(hen);hen=setTimeout(function(){x.abort()},90000)};x.onload=function(){ra(x.status===200||x.status===201)};x.onerror=x.onabort=function(){ra(false)};im();x.send(b)})}
function mauB64(f,tu){return new Promise(function(r,h){var d=new FileReader();d.onload=function(){r(String(d.result).split(',')[1]||'')};d.onerror=function(){h(hong('doc'))};d.readAsDataURL(f.slice(tu,tu+MAU))})}
/* nhớ chỗ đang gửi dở: tải lại trang, chọn đúng video cũ thì gửi tiếp. Nhận ra video cũ theo nội dung đầu và cuối file, vì điện thoại có thể đổi tên, đổi giờ của cùng một video */
var dau256=function(f){var k=262144,v=f.size>2*k?new Blob([f.slice(0,k),f.slice(f.size-k)]):f;return new Response(v).arrayBuffer().then(function(b){return crypto.subtle.digest('SHA-256',b)}).then(function(b){return'kyt_nop_'+f.size+'_'+[].slice.call(new Uint8Array(b),0,12).map(function(x){return(x+256).toString(16).slice(1)}).join('')}).catch(function(){throw hong('doc')})};
var doc=function(k){try{return JSON.parse(localStorage[k]||'null')}catch(e){return null}},cat=function(k,v){try{if(v)localStorage[k]=JSON.stringify(v);else localStorage.removeItem(k)}catch(e){}};
function gui(f,o){var P,K='',nhan=0,t0=Date.now(),truot=0,duong='thẳng',noi=0,bao=function(n){o.bao&&o.bao(Math.min(f.size,n),f.size)};
 var mo=function(){return goi(o.link,{v:'xin',ten:f.name,co:f.size,loai:f.type,canh:o.canh+1,bai:o.bai,ma:o.ma}).then(function(r){if(!r.ok)throw hong(r.loi);P={id:r.id,u:r.u,ten:r.ten};nhan=0;cat(K,P)})};
 var xong=function(){cat(K,null);bao(f.size);return{ten:P.ten,co:f.size,giay:Math.max(1,Math.round((Date.now()-t0)/1000)),duong:duong,noi:noi}};
 var hoi=function(){return goi(o.link,{v:'hoi',id:P.id})};
 /* gửi có nối lại hoặc đi đường vòng thì so dấu vân tay với bản trên Drive; lệch thì gửi lại từ đầu một lần */
 var soat=function(r){if(!noi&&duong==='thẳng'||f.size>150*1048576)return r;return Promise.all([f.arrayBuffer().then(function(b){return crypto.subtle.digest('SHA-256',b)}),hoi()]).then(function(k){var a=[].map.call(new Uint8Array(k[0]),function(x){return(x+256).toString(16).slice(1)}).join('');if(!k[1].sha||k[1].sha===a)return r;cat(K,null);if(o.da)throw hong('thieu');o.da=1;noi=0;duong='thẳng';return mo().then(tiep).then(soat)},function(){return r})};
 var tiep=function(){
  if(duong==='vòng')return mauB64(f,nhan).then(function(b){return goi(o.link,{v:'chuyen',id:P.id,tu:nhan,b:b})}).then(function(r){if(r.ok&&r.xong)return xong();if(!r.ok||r.nhan<=nhan){if(++truot>4)throw hong(r.loi||'mang');return cho(1500).then(hoi).then(function(q){if(!q.ok)throw hong(q.loi);if(q.xong)return xong();nhan=q.nhan;return tiep()})}truot=0;nhan=r.nhan;bao(nhan);return tiep()});
  return coMang().then(function(){return thang(P.u,f,nhan,bao)}).then(function(du){if(du)return xong();return cho(1000).then(hoi).then(function(r){if(!r.ok)throw hong(r.loi);if(r.xong)return xong();if(r.nhan>nhan){truot=0;noi++}else if(++truot>=2){duong='vòng';truot=0}nhan=r.nhan;bao(nhan);return tiep()})})};
 var dau=function(){P=doc(K);if(!P)return mo().then(tiep);return hoi().then(function(r){if(r.xong)return xong();if(!r.ok)return mo().then(tiep);nhan=r.nhan;if(nhan)noi++;bao(nhan);return tiep()})};
 return dau256(f).then(function(k){K=k;return dau()}).then(function(r){return soat(r)}).catch(function(e){if(e.ma!=='het_han')throw e;cat(K,null);return mo().then(tiep)}).catch(function(e){if(e.ma!=='mang')cat(K,null);throw new Error(LOI[e.ma]||LOI.script)})}
/* ---- mỗi cảnh một ô: chọn xong là máy tự xem sáng, tiếng rồi tự gửi, lần lượt từng đoạn. Trạng thái một ô: {tt:'cho'|'gui'|'ok'|'loi', p:phần trăm, chu:lỗi, nhac:câu nhờ quay lại, ct:chi tiết kỹ thuật} ----
   Link nhận video: trang cài Nop.gs mở trang này kèm #nop=<mã>, trang nhớ lại trên máy đó. Đây là cách cho lúc thử; khi mở cho PG thì ghi cứng link vào LINK và bỏ #nop, để không ai gửi link giả hứng video của PG. */
var LINK='';
function moQuanLy(mau,giaLap){var id='',ma='',kho=null,thu=false;try{kho=localStorage;ma=kho.kyt_ma||''}catch(e){}
 var h=location.hash.match(/^#nop=([\w-]{20,120})$/);if(h){try{kho.kyt_nop=h[1]}catch(e){}id=h[1];try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 if(!id)try{id=kho.kyt_nop||''}catch(e){}
 var link=LINK||(id?window.LINK_THU||'https://script.google.com/macros/s/'+id+'/exec':'');thu=!LINK&&!!id&&!mau;if(!link&&!mau)return null;
 var NGAN='kyt_gui_'+ma,O={},hang=Promise.resolve(),xem=Promise.resolve(),chay=0,nghe=function(){},khoa=null,luot=0;
 /* chỉ nhớ các cảnh đã gửi xong; đoạn đang gửi dở thì chọn lại đúng video là gửi tiếp */
 if(!mau)try{var cu=JSON.parse(kho[NGAN]||'{}');for(var b in cu)for(var c in cu[b])(O[b]=O[b]||{})[c]={tt:'ok',p:100,lan:1}}catch(e){}
 var cat=function(){if(mau)return;var r={};for(var b in O)for(var c in O[b])if(O[b][c].tt==='ok')(r[b]=r[b]||{})[c]=1;try{kho[NGAN]=JSON.stringify(r)}catch(e){}};
 var sang=function(){if(chay&&!khoa&&navigator.wakeLock&&document.visibilityState==='visible')navigator.wakeLock.request('screen').then(function(k){khoa=k;k.addEventListener('release',function(){khoa=null})}).catch(function(){});if(!chay&&khoa)khoa.release()};
 document.addEventListener('visibilitychange',sang);addEventListener('beforeunload',function(e){if(chay&&!mau){e.preventDefault();e.returnValue=''}});
 var giaGui=function(f,o){return new Promise(function(r){var n=0,t=setInterval(function(){o.bao(n+=10,100);if(n>=100){clearInterval(t);r({co:f.size,giay:3,duong:'thẳng',ten:'mau'})}},giaLap||250)})};
 var gui1=function(bai,i){var x=O[bai][i],f=x.f,lan=x.luot,con=function(){return O[bai]&&O[bai][i]===x&&x.luot===lan};chay++;sang();
  hang=hang.then(function(){if(!con())return;x.tt='gui';nghe(bai,i,1);return(mau?giaGui:gui)(f,{link:link,canh:i,bai:bai,ma:ma,bao:function(n,N){var p=Math.floor(n*100/N);if(con()&&p!==x.p){x.p=p;nghe(bai,i)}}}).then(function(r){if(!con())return;x.tt='ok';x.p=100;x.f=null;x.ten=r.ten;x.ct=[x.net,(r.co/1048576).toFixed(1).replace('.',',')+' MB',r.giay+' giây, đường '+r.duong+(r.noi?', nối lại '+r.noi+' lần':'')].filter(Boolean).join(', ');cat()},function(e){if(con()){x.tt='loi';x.chu=e.message}})}).then(function(){chay--;sang();nghe(bai,i,1)})};
 var net=function(f){return new Promise(function(r){var v=document.createElement('video'),u=URL.createObjectURL(f),ra=function(t){URL.revokeObjectURL(u);r(t)};setTimeout(function(){ra('')},8000);v.preload='metadata';v.onloadedmetadata=function(){ra(v.videoWidth+' x '+v.videoHeight)};v.onerror=function(){ra('')};v.src=u})};
 return{thu:thu,nghe:function(f){nghe=f},dang:function(){return chay>0},o:function(bai,i){return O[bai]&&O[bai][i]||null},
  them:function(bai,i,f,co){var cu=(O[bai]=O[bai]||{})[i],x=O[bai][i]={tt:'cho',p:0,f:f,luot:++luot,lan:cu?(cu.lan||1)+1:1,nhac:''};cat();gui1(bai,i);if(mau||typeof KiemCanh==='undefined')return;
   /* chỉ nhờ quay lại khi hỏng rõ, và mỗi cảnh một lần */
   xem=xem.then(function(){if(O[bai]&&O[bai][i]===x)return net(f).then(function(t){x.net=t;return KiemCanh.kiem([f],co)}).then(function(r){var l=r.D[0].loi?[]:r.L[0];if(x.lan<2&&l.length&&O[bai]&&O[bai][i]===x){x.nhac=l[0].replace('. Cảnh không cần nói thì bỏ qua','');nghe(bai,i,2)}}).catch(function(){})})},
  guiLai:function(bai,i){var x=O[bai][i];if(x&&x.f){x.tt='cho';gui1(bai,i);nghe(bai,i,1)}},giu:function(bai,i){if(O[bai]&&O[bai][i])O[bai][i].nhac=''},xoa:function(bai){delete O[bai];cat()}}}
return{gui:gui,mo:moQuanLy}})();
