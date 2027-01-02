/* Gửi một video từ điện thoại vào Drive. Máy gửi thẳng cho Google; script ở cong_cu/nop_video/Nop.gs chỉ mở chỗ và đặt tên.
   Rớt mạng thì hỏi Drive đã nhận tới đâu rồi gửi tiếp. Gửi thẳng hai lần không nhích thì đi đường vòng qua script. */
var NopVideo=(function(){
var MAU=4*1024*1024,DUNG=30000,LOI={khong_video:'Đây không phải video, bạn chọn lại nhé',nang:'Video nặng quá 500 MB, bạn quay ngắn hơn nhé',het_luot:'Hôm nay đã gửi đủ 40 video thử',chua_bat:'Drive chưa cho phép. Trong Apps Script, thêm dịch vụ Drive API rồi triển khai lại',thieu:'Drive nhận thiếu, bạn gửi lại nhé',doc:'Máy không mở được video này, bạn chọn lại nhé',mang:'Mạng yếu quá, bấm Gửi lại để gửi tiếp',script:'Nơi nhận đang lỗi, lát nữa gửi lại nhé'};
var cho=function(ms){return new Promise(function(r){setTimeout(r,ms)})},hong=function(m){var e=new Error(m);e.ma=m;return e};
var coMang=function(){return navigator.onLine===false?new Promise(function(r){addEventListener('online',r,{once:true})}):Promise.resolve()};
function goi(link,x,lan){return coMang().then(function(){return fetch(link,{method:'POST',body:JSON.stringify(x)})}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){if((lan||0)>=5)throw hong('mang');return cho(1500*((lan||0)+1)).then(function(){return goi(link,x,(lan||0)+1)})})}
/* gửi thẳng từ chỗ tu đến hết. Trả true nếu Google báo xong; false thì người gọi tự hỏi lại */
function thang(u,f,tu,bao){return new Promise(function(r){var x=new XMLHttpRequest(),hen,im=function(){clearTimeout(hen);hen=setTimeout(function(){x.abort()},DUNG)},ra=function(v){clearTimeout(hen);r(v)};x.open('PUT',u);x.setRequestHeader('Content-Type','application/octet-stream');x.setRequestHeader('Content-Range','bytes '+tu+'-'+(f.size-1)+'/'+f.size);
 x.upload.onprogress=function(e){im();bao(tu+e.loaded)};x.upload.onload=function(){clearTimeout(hen);hen=setTimeout(function(){x.abort()},90000)};x.onload=function(){ra(x.status===200||x.status===201)};x.onerror=x.onabort=function(){ra(false)};im();x.send(tu?f.slice(tu):f)})}
function mauB64(f,tu){return new Promise(function(r,h){var d=new FileReader();d.onload=function(){r(String(d.result).split(',')[1]||'')};d.onerror=function(){h(hong('doc'))};d.readAsDataURL(f.slice(tu,tu+MAU))})}
/* nhớ chỗ đang gửi dở: tải lại trang, chọn đúng video cũ thì gửi tiếp. Nhận ra video cũ theo nội dung đầu và cuối file, vì điện thoại có thể đổi tên, đổi giờ của cùng một video */
var dau256=function(f){var k=262144,v=f.size>2*k?new Blob([f.slice(0,k),f.slice(f.size-k)]):f;return new Response(v).arrayBuffer().then(function(b){return crypto.subtle.digest('SHA-256',b)}).then(function(b){return'kyt_nop_'+f.size+'_'+[].slice.call(new Uint8Array(b),0,12).map(function(x){return(x+256).toString(16).slice(1)}).join('')}).catch(function(){throw hong('doc')})};
var doc=function(k){try{return JSON.parse(localStorage[k]||'null')}catch(e){return null}},cat=function(k,v){try{if(v)localStorage[k]=JSON.stringify(v);else localStorage.removeItem(k)}catch(e){}};
function gui(f,o){var P,K='',nhan=0,t0=Date.now(),truot=0,duong='thẳng',noi=0,bao=function(n){o.bao&&o.bao(Math.min(f.size,n),f.size)};
 var mo=function(){return goi(o.link,{v:'xin',ten:f.name,co:f.size,loai:f.type,canh:o.canh}).then(function(r){if(!r.ok)throw hong(r.loi);P={id:r.id,u:r.u,ten:r.ten};nhan=0;cat(K,P)})};
 var xong=function(){cat(K,null);bao(f.size);return{ten:P.ten,co:f.size,giay:Math.max(1,Math.round((Date.now()-t0)/1000)),duong:duong,noi:noi}};
 var hoi=function(){return goi(o.link,{v:'hoi',id:P.id})};
 var tiep=function(){
  if(duong==='vòng')return mauB64(f,nhan).then(function(b){return goi(o.link,{v:'chuyen',id:P.id,tu:nhan,b:b})}).then(function(r){if(r.ok&&r.xong)return xong();if(!r.ok||r.nhan<=nhan){if(++truot>4)throw hong(r.loi||'mang');return cho(1500).then(hoi).then(function(q){if(!q.ok)throw hong(q.loi);if(q.xong)return xong();nhan=q.nhan;return tiep()})}truot=0;nhan=r.nhan;bao(nhan);return tiep()});
  return coMang().then(function(){return thang(P.u,f,nhan,bao)}).then(function(du){if(du)return xong();return cho(1000).then(hoi).then(function(r){if(!r.ok)throw hong(r.loi);if(r.xong)return xong();if(r.nhan>nhan){truot=0;noi++}else if(++truot>=2){duong='vòng';truot=0}nhan=r.nhan;bao(nhan);return tiep()})})};
 var dau=function(){P=doc(K);if(!P)return mo().then(tiep);return hoi().then(function(r){if(r.xong)return xong();if(!r.ok)return mo().then(tiep);nhan=r.nhan;if(nhan)noi++;bao(nhan);return tiep()})};
 return dau256(f).then(function(k){K=k;return dau()}).catch(function(e){if(e.ma!=='het_han')throw e;cat(K,null);return mo().then(tiep)}).catch(function(e){if(e.ma!=='mang')cat(K,null);throw new Error(LOI[e.ma]||LOI.script)})}
return{gui:gui}})();
