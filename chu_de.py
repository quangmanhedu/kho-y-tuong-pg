"""Chặng năng lực và chủ đề kênh, khung trainer gửi 02/01/2027: 4 giai đoạn, 20 video, mỗi kênh một chủ đề, quy tắc 8/2.
Chỉ học khung, lời thoại là của kho này."""
CHANG=[dict(ten='Dám xuất hiện',mo='Cho người lạ biết bạn là ai, làm gì',can=5),dict(ten='Tạo giá trị',mo='Mỗi video giúp người xem làm được một việc',can=5),dict(ten='Xây niềm tin',mo='Nói thật, thử thật, tư vấn đúng nhu cầu',can=5),dict(ten='Kết nối và mời ghé quầy',mo='Trò chuyện với người xem, mời họ ra thử máy',can=5)]
THEO_LOAI=dict(quen=1,nghi=1,meo=2,iot=2,san_pham=3,binh=3,ke=3,trend=4)
# ý nằm ở chặng khác với loại của nó
RIENG={'hoi-gi-cung-duoc':4,'bay-ngay-bay-meo':4,'cam-on-moc-nho':4,'tra-loi-binh-luan':4,'dong-nghiep-ke':4,'khen-video-dong-nghiep':4,'may-cho-me':4,'dh-chi-xem-gio':3,'dh-hop-voi-ai':3,'iot-khach-hay-hoi':3,'tn-cho-on':3,'tn-goi-khong-nghe':4,'iot-doan-do':4,'iot-trong-tui':1,'dh-buoc-chan':1,'ghe-thu-may':4,'ba-cau-tra-loi-nhanh':4,'ban-chon-minh-quay':4,'nhin-lai-hai-muoi':4,'minh-giup-duoc-gi':1}
# mã, tên, dành cho ai, câu giới thiệu trên trang cá nhân
CD=[('chup','Chụp ảnh đẹp','Người thích chụp mà ảnh chưa ưng','Mình chỉ cách chụp đẹp bằng điện thoại, ai cũng làm được.'),
('bo_me','Máy cho bố mẹ, gia đình','Con cái đi xa, người lớn mới dùng điện thoại','Mình giúp bố mẹ và cả nhà dùng điện thoại dễ hơn.'),
('meo','Mẹo dùng máy mỗi ngày','Người dùng máy mà chưa biết hết tính năng','Mỗi video một mẹo nhỏ, xem xong làm được ngay.'),
('chon','Chọn máy đúng nhu cầu','Người sắp mua, sắp đổi máy','Mình giúp bạn chọn máy đúng việc cần, không mua thừa.'),
('iot','Đồng hồ, tai nghe, đồ IoT','Người thích đồ công nghệ nhỏ gọn','Mình dùng thử đồng hồ, tai nghe rồi kể thật cho bạn.')]
Y=dict(
chup='tim-anh mot-canh-ba-goc goc-gan-shop trua-va-toi chup-dem-truoc-cua nguoc-sang chup-nhom-hen-gio chup-thu-cung ba-tam-anh-tet tam-anh-xau-nhat ba-loi-bo-cuc lat-nguoc-may hoa-thap ao-dai-tet chup-phao-hoa doan-anh-may-nao cham-anh-dong-nghiep kieu-chup-dang-hot tn-chup-anh dh-chup-tu-xa bao-nhieu-anh ban-hang-online',
bo_me='chu-to-cho-ba-me may-cho-ba-me-tet may-cho-me goi-ve-cho-me di-hoc-xa pad-cho-con pad-ba-viec tin-nhan-la cho-muon-may thu-tieng-loa chuyen-du-lieu ba-tam-anh-tet dh-hop-voi-ai tim-anh chep-chu goi-giua-cho dh-nghe-goi',
chon='ban-hang-online di-hoc-xa dung-voi-doi-may khong-hop-voi-ai khong-ai-cung-can hai-mau mau-nao-hop-do may-cu-may-moi goi-giua-cho mot-gio-phim thu-tieng-loa danh-gia-cu-va-moi iot-khach-hay-hoi dh-hop-voi-ai dh-chi-xem-gio ghe-thu-may may-cho-me bao-nhieu-gb chuyen-du-lieu',
meo='lam-tuong bao-nhieu-gb meo-tren-mang-that-khong may-uot-bo-gao tin-nhan-la bay-ngay-bay-meo hoi-gi-cung-duoc ba-cau-tra-loi-nhanh tra-loi-binh-luan tn-ba-kieu-cham tn-hai-may tn-ket-noi-lan-dau sac-nguoc dh-mat-anh dung-voi-doi-may',
iot='')
Y={k:set(v.split()) for k,v in Y.items()}
def them(y):
    y('ghe-thu-may','kenh','Ghé quầy mình năm phút thử được gì?',1,1,15,[
    ('mat',5,'Đứng trước cửa shop.','Chưa mua cũng cứ ghé. Năm phút ở quầy mình là bạn thử được ba thứ.','5 phút thử 3 thứ'),
    ('tay',5,'Đưa máy chụp thử một tấm.','Một, chụp thử đúng thứ bạn hay chụp, rồi phóng to ra xem.','1. Chụp thử'),
    ('can',5,'Cầm máy một tay, nhét thử túi.','Hai, cầm một tay, bỏ thử vào túi xem có vừa không.','2. Cầm thử'),
    ('tay',5,'Chỉnh cỡ chữ, mở loa.','Ba, chỉnh chữ, nghe loa, xem mắt với tai mình có chịu không.','3. Nhìn, nghe thử'),
    ('mat',6,'Cười, chỉ tay vào trong.','Mình ở [tên shop], [giờ làm của bạn]. Nhắn trước một câu, mình để sẵn máy cho.','Nhắn mình nhé')],
    'Bạn muốn thử điều gì đầu tiên?','Chỉ nói shop và ca làm của bạn. Không nói giá, khuyến mãi khi chưa hỏi Sale.')
    y('ba-cau-tra-loi-nhanh','kenh','Ba câu hỏi, mỗi câu trả lời năm giây',1,1,10,[
    ('mat',4,'Giơ ba ngón tay.','Ba câu mình được hỏi nhiều nhất tuần này. Mỗi câu trả lời năm giây thôi.','3 câu, 15 giây'),
    ('mat',6,'Giơ một ngón.','Câu một: [câu khách hỏi]. Trả lời: [một câu ngắn].','Câu 1'),
    ('mat',6,'Giơ hai ngón.','Câu hai: [câu khách hỏi]. Trả lời: [một câu ngắn].','Câu 2'),
    ('mat',6,'Giơ ba ngón.','Câu ba: [câu khách hỏi]. Trả lời: [một câu ngắn].','Câu 3')],
    'Câu thứ tư là của bạn, bạn hỏi gì?','Chỉ chọn câu bạn trả lời chắc. Câu về giá thì mời nhắn tin.')
    y('ban-chon-minh-quay','kenh','Bạn chọn đi, mai mình quay',1,1,10,[
    ('mat',5,'Giơ hai tờ giấy úp.','Mai quay gì mình để bạn chọn. Có hai ý ở đây.','Bạn chọn'),
    ('mat',5,'Lật tờ thứ nhất.','Số một: [ý thứ nhất].','Số 1'),
    ('mat',5,'Lật tờ thứ hai.','Số hai: [ý thứ hai].','Số 2'),
    ('mat',5,'Chỉ xuống dưới.','Bình luận số một hay số hai. Bên nào đông hơn thì mai mình quay bên đó.','1 hay 2?')],
    'Bạn chọn số một hay số hai?','Hỏi rồi thì quay thật, đăng đúng hẹn. Lấy hai ý trong kho này cũng được.')
    y('nhin-lai-hai-muoi','kenh','Quay nhiều rồi, mình học được gì?',1,1,15,[
    ('mat',5,'Mở kênh của bạn trên điện thoại.','Mình vừa xem lại tất cả video đã quay. Có ba điều muốn kể.','Nhìn lại'),
    ('ghep',6,'Ghép video đầu tiên của bạn, bạn nói phía dưới.','Đây là video đầu tiên. Nói như đọc bài, mắt thì nhìn đi đâu.','Video đầu tiên'),
    ('ghep',6,'Ghép video bạn thích nhất.','Còn đây là video được nhiều bạn xem nhất. Hoá ra mọi người thích nhất lúc mình [điều bạn rút ra].','Video được thích nhất'),
    ('mat',6,'Nhìn ống kính.','Cảm ơn bạn đã xem từ lúc mình còn run. Chặng tới, bạn muốn mình làm gì nữa?','Cảm ơn bạn')],
    'Bạn biết mình từ video nào?','Chỉ dùng video của chính bạn. Nói đúng số liệu đang có trên kênh.')
    y('minh-giup-duoc-gi','kenh','Theo dõi mình thì được giúp việc gì?',1,1,10,[
    ('mat',5,'Đứng ở quầy, vẫy tay.','Mình bán điện thoại, nhưng kênh này không phải để bán.','Không phải để bán'),
    ('mat',6,'Nói chủ đề kênh của bạn.','Mình làm kênh này để nói về [chủ đề kênh của bạn], cho [nhóm người bạn muốn giúp].','Kênh này nói về…'),
    ('tay',5,'Cho xem một việc bạn hay chỉ khách.','Ví dụ như cái này, ngày nào cũng có người hỏi mình.','Ví dụ'),
    ('mat',5,'Cười.','Bạn vướng gì cứ hỏi, mình quay video trả lời.','Cứ hỏi mình')],
    'Bạn đang vướng gì với chiếc điện thoại?','Chọn chủ đề kênh trước rồi hãy quay video này. Quay xong thì ghim lên đầu trang.')
ANH='''
ghe-thu-may: Bạn đứng trước cửa shop|Góc quầy để khách thử máy|Bạn cầm Reno17 đưa về phía ống kính
ba-cau-tra-loi-nhanh: Ba mẩu giấy ghi câu hỏi, do bạn tự viết|Bạn ở quầy
ban-chon-minh-quay: Hai tờ giấy ghi hai ý|Bạn cầm hai tờ giấy
nhin-lai-hai-muoi: Ảnh chụp từ video đầu tiên của bạn|Màn hình trang kênh của bạn
minh-giup-duoc-gi: Bạn ở quầy, tay cầm Reno17|Một việc bạn hay chỉ cho khách trên máy mẫu
'''
MA=['ghe-thu-may','ba-cau-tra-loi-nhanh','ban-chon-minh-quay','nhin-lai-hai-muoi','minh-giup-duoc-gi']
def gan(V):
    ma={v['ma'] for v in V};la=set().union(*Y.values())|set(RIENG);assert la<=ma,la-ma
    for v in V:
        v['chang']=RIENG.get(v['ma']) or THEO_LOAI[v['loai']]
        v['cd']=[m for m,*_ in CD if v['ma'] in Y[m] or m=='iot'==v['loai'] or m=='meo'==v['loai'] and v['ma'] not in Y['chup']]
# tên ngắn cho màn chính, phải vừa nửa bề ngang điện thoại nhỏ
NGAN=dict(chup='Chụp ảnh đẹp',bo_me='Máy cho bố mẹ',meo='Mẹo mỗi ngày',chon='Chọn đúng máy',iot='Đồ IoT')
# 3 thể loại PG nhìn thấy, gộp từ 8 loại bên trong. mã, tên, nói cho dễ hiểu, các loại bên trong
NHOM=[('meo','Mẹo hay','Một mẹo dùng máy, xem xong làm được ngay',['meo']),
('san_pham','Sản phẩm','Điện thoại, đồng hồ, tai nghe: thử thật, nói thật',['san_pham','binh','iot']),
('doi','Đời thường','Bạn là ai, chuyện ở quầy, tính cả trend vui',['quen','nghi','ke','trend'])]
# màn chọn kiểu có 4 ô: Trend vui đứng riêng (trainer chốt 02/01/2027), nhưng chỉ tiêu tuần vẫn tính vào Đời thường
CHON=NHOM[:2]+[('doi','Đời thường','Bạn là ai, chuyện ở quầy',['quen','nghi','ke']),('trend_vui','Trend vui','Trò nhiều người đang làm, quay theo kiểu của bạn',['trend'])]
# mỗi tuần 3 video, chia theo chặng; viết trước là quay trước. Chặng 2 đến 4 cộng lại khoảng 2 phần 10 là đời thường
TUAN=[[('doi',2),('meo',1)],[('meo',2),('san_pham',1)],[('san_pham',2),('doi',1)],[('doi',1),('san_pham',1),('meo',1)]]
assert all(sum(n for _,n in t)==3 for t in TUAN) and len(TUAN)==len(CHANG) and sorted(sum((n[3] for n in NHOM),[]))==sorted(THEO_LOAI)
def du_lieu():return dict(nhom=[dict(ma=a,ten=b,mo=c,loai=d) for a,b,c,d in NHOM],chon=[dict(ma=a,ten=b,mo=c,loai=d) for a,b,c,d in CHON],tuan=TUAN,chang=CHANG,chu_de=[dict(ma=a,ten=b,ngan=NGAN[a],cho=c,bio=d) for a,b,c,d in CD])
