"""Trend hôm nay cho PG: chỉ giữ trend PG làm được ngay ở quầy (trainer chốt 02/01/2027: nhảy nhẹ hay nội dung đều được, nhưng phải áp dụng được).
Mỗi ngày:
1. python cong_cu/tim_y_tuong.py <file từ khoá> <file ra> 0.05 : quét TikTok qua Treg, khoảng 0,0003 USD một từ khoá. Luôn có nhóm từ khoá về nhân viên cửa hàng, PG, dân đi làm.
2. Chọn video mới trong 3 tuần. Hơn hết là một kiểu quay hay đoạn nhạc được nhiều kênh đi làm cùng dùng.
3. Lấy video bằng du_lieu/lam/thu_iphone/khung.js rồi XEM khung hình trước khi viết, không đoán qua tiêu đề.
4. Viết bằng lời của mình, chạy tao_du_lieu.py.
Bỏ nếu sai một câu: quay được ở quầy bằng một điện thoại, mặc đồng phục vẫn hợp? 1 đến 3 người? không chê khách, chê sếp, nói giá, chuyện buồn? nghệ sĩ không dính ồn ào?
Nguồn: CHỈ TikTok, cả nhạc, video và ảnh bìa. tt = tên kênh/mã video mẫu; thich = lượt thích lúc quét; nguoi = số người cần, kể cả người cầm máy nếu máy phải di chuyển; lam = đúng 3 bước. Không lấy video của PG cụ thể làm mẫu.
bia = ảnh vuông 240px trong anh/trend, cắt để không thấy mặt ai. nhac ghi đúng tên trên TikTok, không chắc thì để trống."""
import datetime,re,pathlib
NGAY='2027-01-02'
NHOM=[('nhay','Nhảy nhẹ'),('vui','Tình huống vui'),('chup','Chụp ảnh')]
def t(nhom,ten,nguoi,la,lam,tt,kenh,thich,bia,nhac='',y='',luu='',ngay=NGAY,han=10):return dict(nhom=nhom,ten=ten,nguoi=nguoi,la=la,lam=lam,tt=tt,kenh=kenh,thich=thich,bia=bia,nhac=nhac,y=y,luu=luu,ngay=ngay,den=str(datetime.date.fromisoformat(ngay)+datetime.timedelta(days=han)))
TIN=[
t('vui','Hỏi khách như lấy lời khai',1,'Mặt thật nghiêm, vừa hỏi vừa ghi, hoá ra chỉ là tư vấn.',['Dựng máy ngang ngực, ngồi cầm bút và sổ, không cười.','Hỏi một khách tưởng tượng: "Anh cho em xin họ tên. Hôm nay anh đến đây làm gì? Anh mua cho ai dùng?"','Gập sổ, vẫn nghiêm: "Cảm ơn anh đã hợp tác mua hàng."'],'quangtoiroine/7724241284843572486','Quang ĐMX Duy Vinh',171028,'hoi-tham',nhac='Fear, Mystery, Suspense, Beats by Lucky',luu='Khách là tưởng tượng, đừng dùng tên thật của ai. Đừng tự nhận là công an.'),
t('nhay','Dựa quầy theo nhạc sườn xám',2,'Dân đi làm diễn trend sườn xám bằng đồng phục.',['Đồng nghiệp cầm máy đi theo sau lưng bạn tiến về quầy.','Lia máy thật nhanh cho nhoè hình, rồi dừng lại.','Cảnh sau: bạn dựa lưng vào quầy, hai tay mở rộng, ngửa mặt, đặt hộp máy lên trán, lắc nhẹ theo nhạc.'],'banxevinfastne/7721588384728157448','Mây, Bán Xe Vinfast',14037,'dua-quay',nhac='Âm thanh gốc, Vỹ Nguyễn',luu='Dùng hộp rỗng, đừng dùng máy thật kẻo rơi.'),
t('chup','Ảnh động lúc chưa kịp tạo dáng',2,'Ảnh thì đẹp, đoạn động phía trước thì hớt hải.',['Bật ảnh động trong Camera. Đồng nghiệp giữ máy, đếm một, hai, ba.','Bạn chạy ào vào, suýt trượt, rồi đứng lại tạo dáng thật sang đúng lúc bấm.','Cho xem đoạn động trước, tấm ảnh đẹp sau. Chữ trên hình: "Ảnh động không biết giữ bí mật".'],'charlesahsu/7725110026729213214','Charles Hsu',2167960,'anh-dong',nhac='Âm thanh gốc, Charles Hsu',luu='Chọn chỗ sàn khô, xa tủ kính.'),
t('vui','Rất muốn giúp nhưng có hạn',3,'Nhân viên hứa giúp hết, khách toàn nhờ chuyện trên trời.',['Nhân viên chạy ra: "Anh cần gì cứ nói, em giúp được hết!"','Đồng nghiệp đóng khách: "Giúp anh mua nhà được không? Giúp người yêu cũ quay lại với anh được không?" Bạn lùi dần vào quầy.','Khách: "Thế chọn giúp anh cái điện thoại?" Bạn bật lại ngay: "Cái này thì em giúp được!"'],'hoanghaangels/7720959069439167796','Hoàng Hà Angels',16924,'giup-do'),
t('chup','Dáng nên và không nên khi mặc áo dài',2,'So hai dáng cạnh nhau, người xem lưu lại để chụp Tết.',['Chọn một góc có cây mai, cây đào hay đèn lồng ở cửa hàng.','Chụp đồng nghiệp hai tấm: một tấm đứng thẳng đơ, một tấm xoay nghiêng người, mắt nhìn xa.','Ghép hai tấm, chữ trên hình "Đừng" và "Nên". Làm ba cặp dáng là đủ một video.'],'leechieee/7725038437220322581','Chụp ảnh cùng Lê Chi',111147,'tao-dang',luu='Không có áo dài thì mặc đồng phục, cách làm vẫn vậy.'),
t('vui','Giơ giấy nói chuyện từ xa',3,'Hai bạn thân bị tách quầy, phải viết giấy gửi nhau.',['Hai bạn đứng hai quầy xa nhau, mỗi người vài tờ giấy viết chữ to. Người thứ ba cầm máy.','Bạn giơ "Trà sữa không?". Máy lia nhanh sang bạn kia giơ "Vị gì?". Lia qua lại hai, ba lượt.','Tờ cuối: "Ai trả tiền?". Lia sang, bạn kia đang cúi xuống lau tủ kính.'],'goodreviewservicecompany/7722698231926345012','Phòng bị Good',7594,'gio-giay',nhac='DaLat duky, DzungMay'),
t('nhay','Múa tay sườn xám',1,'Đứng yên một chỗ, chỉ múa tay, chưa tới 20 giây.',['Xem video mẫu, tập riêng phần tay năm, sáu lần.','Dựng máy lấy từ hông trở lên, đứng trước quầy, mặc đồng phục.','Chữ trên hình: "Người ta sườn xám, mình đồng phục".'],'dothuyquynh999/7721353967749434631','Quỳnh Moon',212732,'suon-xam',nhac='Nhạc sườn xám bản DJ (广西仔找老婆)'),
t('vui','Rỉ tai rồi đập tay',2,'Hai đồng nghiệp thì thầm, mặt tỉnh bơ, rồi đập tay nhau.',['Dựng máy trên quầy, hai bạn đứng cạnh nhau, mặt nghiêm.','Bạn rỉ tai, chữ hiện "Tan ca đi ăn lẩu không?". Người kia rỉ lại, chữ hiện "Tao đặt bàn rồi".','Cả hai quay lên nhìn máy, im một giây, rồi đập tay thật to.'],'saramin.vietnam/7720233669838834965','Saramin Vietnam',1964,'ri-tai',nhac='Nhật Tuấn Trinh, kính'),
t('nhay','Múa tay áo dài Tết',1,'Điệu mới đầu tháng 1, có hình tay chỉ từng động tác.',['Mở video mẫu, làm theo hình bàn tay hiện phía trên.','Đứng cạnh cây mai hoặc đồ trang trí Tết của cửa hàng.','Có đồng nghiệp thì đứng hai bên cùng múa, trông vui hơn hẳn.'],'badbie.official/7725855207271173383','Badbie',617,'ao-dai',nhac='Nhạc nền, Cô Thảo Quốc Phòng',han=21),
]
def du_lieu(Y):
    co={v['ma'] for v in Y};n={a for a,_ in NHOM};A=pathlib.Path(__file__).with_name('anh')/'trend'
    for x in TIN:
        s=' '.join(str(v) for v in x.values());assert x['nhom'] in n and not re.search(r'@|https?:|www\.',s),x
        assert not x['y'] or x['y'] in co,x
        assert re.fullmatch(r'[\w.]+/\d{19}',x['tt']) and x['kenh'] and x['thich']>0 and (A/(x['bia']+'.webp')).exists(),x
        assert x['ten'] and len(x['la'].split())<=14 and x['nguoi'] in(1,2,3) and len(x['lam'])==3 and all(5<len(b.split())<=34 for b in x['lam']),x
    assert len({x['ten'] for x in TIN})==len({x['tt'] for x in TIN})==len(TIN)
    return dict(tin=dict(ngay=NGAY,nhom=[dict(ma=a,ten=b) for a,b in NHOM],muc=TIN))
