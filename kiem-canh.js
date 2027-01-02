/* PG chọn các đoạn vừa quay, máy của PG tự xem sáng, tiếng, chiều quay. Video không rời khỏi máy.
   Ngưỡng lấy từ 53 video gốc PG đã gửi tháng 12: sáng 101 đến 155, tiếng phần lớn -30 đến -12 dB; đặt thấp hơn khoảng đó để không báo nhầm. Đổi cách đo thì phải đo lại ngưỡng. */
var KiemCanh=(function(){
var TOI=75,LECH_SANG=30,NHO=-34,LECH_TIENG=10,NANG=180e6;
var giua=function(A){A=A.slice().sort(function(a,b){return a-b});var n=A.length;return n?n%2?A[(n-1)/2]:(A[n/2-1]+A[n/2])/2:0};
/* nhận xét từng đoạn; so với mức giữa của cả bộ. co = bài có lời nói */
function xet(D,co){var s=giua(D.filter(function(d){return d.sang!=null}).map(function(d){return d.sang})),T=D.filter(function(d){return d.tieng!=null&&d.tieng>-70}),t=giua(T.map(function(d){return d.tieng}));
 return D.map(function(d){var L=[];if(d.loi)return['Máy không mở được đoạn này, bạn tự xem lại nhé'];if(d.ngang)L.push('Đang quay ngang, cầm dọc máy rồi quay lại');
  if(d.sang!=null){if(d.sang<TOI)L.push('Tối quá, đứng gần đèn hoặc cửa hơn');else if(D.length>2&&Math.abs(d.sang-s)>LECH_SANG)L.push(d.sang<s?'Tối hơn hẳn các đoạn kia':'Sáng hơn hẳn các đoạn kia')}
  if(co&&d.tieng!=null){if(d.tieng<=-70)L.push('Không có tiếng. Cảnh không cần nói thì bỏ qua');else if(d.tieng<NHO)L.push('Tiếng nhỏ quá, để máy gần hơn và nói to lên');else if(T.length>2&&Math.abs(d.tieng-t)>LECH_TIENG)L.push(d.tieng<t?'Tiếng nhỏ hơn hẳn các đoạn kia':'Tiếng to hơn hẳn các đoạn kia')}
  return L})}
function doHinh(f){return new Promise(function(xong){var v=document.createElement('video'),u=URL.createObjectURL(f),S=[],k=0,M=[.2,.5,.8],c=document.createElement('canvas'),het=false,hen;c.width=36;c.height=64;
 var ra=function(x){if(het)return;het=true;clearTimeout(hen);URL.revokeObjectURL(u);v.removeAttribute('src');xong(x)};hen=setTimeout(function(){ra(S.length?{sang:S.reduce(function(a,b){return a+b})/S.length,ngang:v.videoWidth>v.videoHeight}:{loi:1})},9000);
 var toi=function(){v.currentTime=Math.max(.01,(isFinite(v.duration)?v.duration:1)*M[k])};
 v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=function(){ra({loi:1})};v.onloadeddata=function(){v.onloadeddata=null;toi()};
 v.onseeked=function(){try{var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0,36,64);var d=x.getImageData(0,0,36,64).data,t=0;for(var i=0;i<d.length;i+=4)t+=d[i]*.299+d[i+1]*.587+d[i+2]*.114;S.push(t/(d.length/4))}catch(e){return ra({loi:1})}
  if(++k<M.length)toi();else ra({sang:S.reduce(function(a,b){return a+b})/S.length,ngang:v.videoWidth>v.videoHeight})};v.src=u;v.load()})}
function doTieng(f){var A=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!A||f.size>NANG)return Promise.resolve(null);
 return f.arrayBuffer().then(function(b){var x=new A(1,16000,16000);return new Promise(function(ok,hong){var p=x.decodeAudioData(b,ok,hong);if(p&&p.catch)p.catch(hong)})}).then(function(b){var d=b.getChannelData(0),n=Math.round(b.sampleRate*.05),Q=[],i,j,t;for(i=0;i+n<=Math.min(d.length,b.sampleRate*30);i+=n){t=0;for(j=i;j<i+n;j++)t+=d[j]*d[j];Q.push(Math.sqrt(t/n))}if(!Q.length)return-99;Q.sort(function(a,b){return a-b});return 20*Math.log(Q[Math.min(Q.length-1,Math.floor(Q.length*.9))]+1e-9)/Math.LN10}).catch(function(){return null})}
/* làm lần lượt từng đoạn cho nhẹ máy */
function kiem(F,co,bao){var D=[],i=0;F=[].slice.call(F).sort(function(a,b){return a.lastModified-b.lastModified});var tiep=function(){if(i>=F.length)return Promise.resolve({D:D,L:xet(D,co)});bao&&bao(i+1,F.length);var f=F[i++];return doHinh(f).then(function(h){return(co?doTieng(f):Promise.resolve(null)).then(function(t){h.tieng=t;D.push(h);return tiep()})})};return tiep()}
return{kiem:kiem,xet:xet}})();
if(typeof module!=='undefined')module.exports=KiemCanh;
