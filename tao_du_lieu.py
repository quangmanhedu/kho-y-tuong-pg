"""Nơi sửa ý tưởng. Chạy file này để ra data/y-tuong.json. Mỗi cảnh: góc | giây | làm gì | nói gì | chữ trên hình."""
import json,pathlib
GOC={ # tên góc, chỗ đặt máy
'mat':('Bạn nói, nhìn ống kính','Dựng máy ngang mắt, cách bạn khoảng một sải tay.'),
'tay':('Tay bấm trên máy','Giơ máy quay cao hơn tay, chúi xuống. Hạ sáng màn hình máy mẫu cho khỏi loá.'),
'can':('Quay thật gần','Đưa máy quay lại gần, chạm màn hình để lấy nét, giữ yên.'),
'man':('Quay gần màn hình','Đưa máy quay lại gần màn hình, hạ độ sáng cho khỏi loá, giữ yên.'),
'vat':('Quay gần món đồ','Đưa máy quay lại gần, chạm vào món đồ để lấy nét, giữ yên.'),
'ban':('Nhìn thẳng từ trên xuống','Giữ máy quay song song mặt bàn. Dọn bàn trống trước.'),
'hai':('Hai máy cạnh nhau','Đặt hai máy ngang nhau, cùng độ sáng. Máy quay ở chính giữa.'),
'di':('Lia máy quanh chỗ làm','Cầm hai tay, đi chậm một hướng. Mỗi cảnh chỉ đi vài bước.'),
'doi':('Hai người nói chuyện','Dựng máy bên cạnh, thấy cả hai người từ hông trở lên.'),
'khach':('Nhìn từ mắt của khách','Cầm máy quay trước ngực như người đang đứng ở quầy.'),
'ghep':('Bạn và video gốc cùng màn hình','Dùng Duet trong TikTok hoặc quay riêng, trainer ghép giúp. Mặt bạn phải thấy rõ.'),
'anh':('Ảnh hoặc video vừa chụp','Lấy đúng ảnh gốc trong máy, không chỉnh lại bằng app khác.')}
K=[('meo','Mẹo dùng máy','Chỉ một việc nhỏ, làm theo được ngay'),('so_sanh','So sánh','Đặt hai thứ cạnh nhau cho người xem chọn'),('top','Top 3','Đếm ba điều, mỗi điều một cảnh'),('thu','Thử thật','Thử trước ống kính, ra sao nói vậy'),('mo_hop','Mở hộp','Mở máy mới, khoe phụ kiện'),('tu_van','Tư vấn','Trả lời câu khách hay hỏi'),('ngay','Một ngày','Chuyện thường ngày ở shop'),('chuyen','Diễn vui','Đóng cảnh ngắn với đồng nghiệp'),('hoi','Phỏng vấn','Hỏi nhiều người cùng một câu'),('kenh','Giới thiệu kênh','Để người xem biết bạn là ai'),('ke','Kể chuyện','Chuyện đời, chuyện nghề của bạn'),('binh','Bình phẩm','Nói ý của bạn về điều đang được xem nhiều'),('sp','Nói về sản phẩm','Cho xem máy làm được gì')]
Y=[]
# 4 nhóm: kenh giới thiệu kênh, doi_song đời sống kể chuyện, binh bình phẩm, san_pham nói về sản phẩm
NHOM=dict(meo='san_pham',so_sanh='san_pham',top='san_pham',thu='san_pham',mo_hop='san_pham',tu_van='san_pham',ngay='doi_song',chuyen='doi_song',hoi='doi_song',kenh='kenh',ke='doi_song',binh='binh',sp='san_pham')
NGOAI={'bon-kieu-khach':'doi_song','goc-gan-shop':'doi_song','bao-nhieu-anh':'doi_song','may-cho-me':'san_pham'}
def y(ma,kieu,ten,nguoi,mat,phut,canh,hoi,nho,den=''):
    Y.append(dict(ma=ma,kieu=kieu,ten=ten,nguoi=nguoi,mat=mat,phut=phut,canh=[dict(zip(('goc','giay','lam','noi','chu'),c)) for c in canh],hoi=hoi,nho=nho,nhom=NGOAI.get(ma) or NHOM[kieu],**({'den':den} if den else {})))
y('tim-anh','meo','Tìm lại tấm ảnh cũ',1,0,10,[
('tay',4,'Kéo thư viện ảnh thật nhanh, kéo mãi không tới.','Tìm một tấm ảnh năm ngoái mà kéo mỏi cả tay?','Tìm ảnh cũ?'),
('tay',8,'Mở ô tìm kiếm trong thư viện, gõ một từ, ví dụ "biển".','Mở ô tìm kiếm, gõ đúng thứ có trong ảnh.','Gõ "biển"'),
('tay',6,'Chỉ vào các ảnh vừa hiện ra.','Ảnh có biển hiện ra hết, khỏi kéo.',''),
('man',5,'Chạm mở đúng tấm ảnh cần tìm.','Lưu lại, lần sau cần thì làm theo nhé.','Lưu lại nhé')],
'Tấm ảnh cũ nhất trong máy bạn chụp gì?','Dùng ảnh mẫu, không mở thư viện ảnh riêng của bạn hay của khách.')
y('chep-chu','meo','Lấy chữ từ tờ giấy, khỏi gõ lại',1,0,10,[
('tay',4,'Một tay cầm tờ giấy dài, một tay gõ từng chữ.','Có tờ giấy dài thế này mà ngồi gõ lại à?','Đừng gõ lại'),
('tay',8,'Đưa máy lên tờ giấy, bật chức năng lấy chữ trong ảnh.','Đưa máy lên, chọn lấy chữ.','Bước 1'),
('tay',7,'Chọn đoạn chữ, chép, rồi dán vào ghi chú.','Chọn đoạn cần, chép, rồi dán.','Bước 2'),
('man',4,'Quay gần đoạn chữ đã dán.','Xong, nhớ đọc lại một lượt.','')],
'Bạn hay phải gõ lại thứ gì nhất?','Dùng công thức nấu ăn hoặc bài thơ. Không dùng hoá đơn, giấy tờ.')
y('don-man-hinh','meo','Dọn màn hình chính trong 30 giây',1,0,10,[
('man',4,'Quay gần một màn hình đầy biểu tượng lộn xộn.','Màn hình bạn có giống thế này không?','Trước'),
('tay',7,'Kéo các app cùng loại vào một thư mục.','Gom app cùng loại vào một chỗ.','1. Gom lại'),
('tay',6,'Gỡ một app không dùng khỏi màn hình.','App không dùng thì gỡ ra.','2. Gỡ bớt'),
('hai',5,'Đặt hai máy cạnh nhau: máy chưa dọn và máy đã dọn.','Nhìn mà nhẹ cả người.','Sau')],
'Màn hình bạn đang có mấy trang app?','Dùng máy mẫu, tắt thông báo trước khi quay.')
y('mot-canh-ba-goc','so_sanh','Một ly nước, ba cách cầm máy',1,0,15,[
('di',4,'Quay ly nước đặt trên bàn, nhìn bình thường.','Ly nước này chụp sao cho đẹp?','Cùng một ly nước'),
('anh',4,'Cho hiện tấm chụp từ trên đầu xuống.','Chụp từ trên xuống.','Cách 1'),
('anh',4,'Cho hiện tấm chụp ngang tầm ly.','Hạ máy ngang ly.','Cách 2'),
('anh',4,'Cho hiện tấm chụp thấp, có cửa sổ phía sau.','Hạ thấp nữa, để ánh sáng ở phía sau.','Cách 3'),
('hai',5,'Để hai tấm bạn thích nhất cạnh nhau.','Cùng ly nước, khác mỗi chỗ cầm máy.','')],
'Bạn chọn cách 1, 2 hay 3?','Chụp cả ba tấm cùng một máy, cùng một lúc trong ngày.')
y('may-cu-may-moi','so_sanh','Máy cũ của mình và máy trên quầy',1,1,20,[
('mat',5,'Hai tay cầm hai máy, giơ ngang ngực.','Máy mình dùng mấy năm nay, đặt cạnh máy mới.','Cũ và mới'),
('hai',7,'Mở cùng một tấm ảnh trên hai máy.','Cùng một tấm ảnh, nhìn trên hai màn hình.','Màn hình'),
('hai',7,'Cùng mở một app trên hai máy.','Mở cùng một app, mình để hình tự nói.','Mở app'),
('mat',7,'Hạ máy xuống, nói thật.','Máy cũ vẫn dùng tốt thì cứ dùng. Thấy bất tiện hằng ngày hãy đổi.','')],
'Máy bạn đang dùng được mấy năm rồi?','So máy OPPO với máy OPPO. Không chê hãng khác.')
y('hai-mau','so_sanh','Hai màu, hai kiểu người',1,0,10,[
('hai',4,'Hai máy cùng loại, khác màu, đặt cạnh nhau.','Hai màu này, mỗi màu một tính cách.','Bạn là màu nào?'),
('can',6,'Nghiêng chậm máy thứ nhất cho bắt sáng.','Màu này hợp người thích nhẹ nhàng, dễ phối đồ.','Nhẹ nhàng'),
('can',6,'Nghiêng chậm máy thứ hai.','Còn màu này, lấy ra là có người hỏi.','Nổi bật'),
('hai',4,'Đẩy hai máy lại gần ống kính.','Chọn nhanh, không nghĩ.','Trái hay phải?')],
'Bạn chọn bên trái hay bên phải?','Lau sạch dấu tay trước khi quay.')
y('hao-pin','top','3 thói quen làm máy nhanh hết pin',1,1,15,[
('mat',4,'Cầm máy, làm mặt ngạc nhiên.','Chiều nào máy cũng hết pin? Coi chừng ba thói quen này.','3 thói quen'),
('tay',6,'Kéo độ sáng màn hình lên hết cỡ, rồi kéo xuống.','Một, để màn hình sáng hết cỡ cả ngày.','1'),
('tay',6,'Mở phần quyền vị trí, chỉ vào một app.','Hai, cho app nào cũng xem vị trí.','2'),
('di',6,'Quay chỗ nắng gắt ngoài cửa shop.','Ba, để máy nóng ngoài nắng.','3'),
('mat',5,'Nhìn ống kính.','Sửa một thứ trước, mai xem có khác không.','')],
'Bạn dính mấy thói quen?','Không hứa máy dùng được thêm bao nhiêu giờ.')
y('bon-kieu-khach','top','3 kiểu khách mình gặp mỗi ngày',1,1,20,[
('mat',4,'Đứng ở quầy, cười.','Làm ở đây, ngày nào mình cũng gặp ba kiểu khách.','3 kiểu khách'),
('khach',6,'Bạn tự đóng khách: đi vòng quanh, tay chắp sau lưng.','Kiểu một: dạ em chỉ xem thôi.','Chỉ xem thôi'),
('khach',6,'Bạn đóng khách thứ hai: chụp thử liên tục.','Kiểu hai: chụp thử năm chục tấm.','Thợ chụp thử'),
('khach',6,'Bạn đóng khách thứ ba: hỏi dồn.','Kiểu ba: hỏi hộ đứa bạn.','Hỏi hộ bạn'),
('mat',4,'Trở lại là bạn.','Kiểu nào mình cũng quý.','')],
'Bạn là kiểu nào?','Đùa nhẹ, tự đóng vai. Không nhại khách thật.')
y('goc-gan-shop','top','3 góc chụp đẹp gần shop mình',1,0,30,[
('di',4,'Đi bộ ra một chỗ quen gần shop.','Gần shop mình có ba góc chụp đẹp lắm.','3 góc gần shop'),
('di',4,'Quay góc thứ nhất.','Góc này chụp buổi sáng.','1'),
('anh',3,'Hiện ảnh vừa chụp ở đó.','','Ảnh chụp ở đây'),
('di',4,'Quay góc thứ hai.','Góc này hợp lúc chiều.','2'),
('anh',3,'Hiện ảnh vừa chụp ở đó.','','Ảnh chụp ở đây'),
('di',4,'Quay góc thứ ba.','Còn góc này ít ai để ý.','3'),
('anh',4,'Hiện ảnh vừa chụp ở đó.','Ghé chụp thử rồi khoe mình nhé.','')],
'Chỗ bạn ở có góc nào đẹp nữa?','Nói tên chỗ thật cho người ở đây dễ tìm. Tránh quay rõ mặt người lạ.')
y('trua-va-toi','thu','Một món ăn, chụp trưa và chụp tối',1,0,20,[
('vat',4,'Quay gần món ăn đang nóng.','Cùng một món, chụp trưa với chụp tối khác nhau thế nào?','Trưa và tối'),
('anh',5,'Hiện ảnh chụp buổi trưa.','Đây là buổi trưa, sát cửa sổ.','12 giờ trưa'),
('anh',5,'Hiện ảnh chụp buổi tối.','Còn đây là buổi tối, chỉ có đèn quán.','7 giờ tối'),
('vat',6,'Quay gần chỗ khác nhau rõ nhất.','Nhìn chỗ này là thấy rõ nhất.','')],
'Bạn thích tấm trưa hay tấm tối?','Cùng món, cùng góc, cùng máy. Tấm nào xấu cũng cứ để, người xem tin hơn.')
y('goi-giua-cho','thu','Gọi điện giữa chỗ ồn có nghe rõ không?',2,1,20,[
('mat',5,'Đứng ở chỗ ồn, nói to.','Ồn thế này mà gọi điện, bên kia nghe được không?','Thử luôn'),
('di',4,'Lia một vòng cho thấy chỗ đó ồn thật.','','Ồn thế này'),
('doi',8,'Gọi cho đồng nghiệp đứng trong shop.','Alo, nghe em nói rõ không?','Đang gọi'),
('mat',7,'Đồng nghiệp kể lại đúng những gì nghe được.','Nghe được câu đầu, câu sau hơi nhỏ.','Nghe sao nói vậy')],
'Chỗ bạn làm có ồn không?','Nghe sao nói vậy. Lời ở cảnh cuối chỉ là ví dụ, hãy nói kết quả thật.')
y('mot-gio-phim','thu','Xem phim một tiếng, hết bao nhiêu pin?',1,0,75,[
('man',4,'Quay gần số pin lúc bắt đầu.','Mình xem phim đúng một tiếng, xem hết bao nhiêu pin.','Bắt đầu'),
('tay',5,'Cho thấy độ sáng màn hình và âm lượng đang để.','Độ sáng với âm lượng mình để như thế này.','Cách thử'),
('di',4,'Quay đồng hồ chạy, hoặc ghép vài cảnh chờ.','Một tiếng sau.','1 tiếng sau'),
('man',6,'Quay gần số pin lúc kết thúc.','Còn lại từng này. Máy bạn có thể khác, tuỳ cách dùng.','Kết quả')],
'Bạn muốn mình thử gì tiếp?','Chỉ nói kết quả của máy vừa thử, không nói thay cho mọi máy.')
y('mo-hop-im-lang','mo_hop','Mở hộp, không nói một lời',1,0,15,[
('ban',3,'Đặt hộp vào giữa bàn.','','Nghe thử nhé'),
('ban',4,'Kéo nắp hộp thật chậm.','',''),
('ban',4,'Nhấc máy ra, đặt xuống nhẹ.','',''),
('can',4,'Bóc miếng dán từ từ.','',''),
('can',4,'Xoay mặt lưng cho bắt sáng.','','')],
'Tiếng nào nghe đã nhất?','Chọn chỗ thật yên. Để máy quay gần tay thì tiếng mới rõ.')
y('trong-hop-co-gi','mo_hop','Trong hộp có gì, xếp ra cho xem',1,0,10,[
('ban',4,'Hộp đóng, đặt giữa bàn.','Mua máy này về, trong hộp có gì?','Trong hộp có gì?'),
('ban',10,'Lấy từng món ra, xếp ngay ngắn, gọi tên từng món.','Máy đây. Rồi tới dây sạc đây…','Tên từng món'),
('ban',5,'Giữ yên khi mọi thứ đã xếp đủ.','Đủ hết ở đây, về nhà cứ kiểm lại như thế này.','Đủ rồi')],
'Món nào bạn hay làm mất nhất?','Đọc đúng món có trong hộp bạn đang mở. Hộp khác có thể khác.')
y('len-do-cho-may','mo_hop','Máy mới lên đồ',1,0,15,[
('ban',4,'Xếp máy, ốp, miếng dán lên bàn.','Máy mới về, lên đồ cho em nó thôi.','Lên đồ'),
('can',6,'Lau màn hình, dán từ từ, đẩy hết bọt.','Lau kỹ một chút là không có bọt.','Dán màn hình'),
('can',5,'Ướm hai kiểu ốp, rồi lắp một cái.','Ốp này hay ốp kia?','Chọn ốp'),
('can',5,'Xoay máy đã xong cho xem.','Xong, ra đường được rồi.','')],
'Bạn để máy trần hay dùng ốp?','Quay máy của bạn hoặc máy mẫu. Máy của khách thì phải xin phép.')
y('ban-hang-online','tu_van','Bán hàng online thì cần gì ở điện thoại?',1,1,15,[
('mat',5,'Nhìn ống kính.','Bạn bán hàng online? Xem ba thứ này trước khi chọn máy.','Bán online'),
('vat',6,'Chụp gần một món đồ nhỏ.','Một, chụp gần có rõ chất vải, rõ chữ không.','1. Chụp gần'),
('tay',6,'Mở phần bộ nhớ, chỉ vào chỗ trống.','Hai, còn chỗ chứa ảnh với video không.','2. Chỗ chứa'),
('tay',6,'Cầm máy bằng một tay, nhắn thử một câu.','Ba, cầm cả ngày có mỏi tay không.','3. Cầm vừa tay'),
('mat',5,'Cười.','Ra shop cầm thử rồi hẵng quyết.','')],
'Bạn đang bán món gì?','Nói cách chọn, chưa cần nói tên máy hay giá.')
y('di-hoc-xa','tu_van','Con đi học xa, chọn điện thoại sao cho hợp?',1,1,15,[
('mat',5,'Nói như đang nói với ba mẹ.','Con sắp đi học xa, ba mẹ khoan hỏi máy nào xịn nhất.','Con đi học xa'),
('mat',7,'Giơ một ngón tay.','Hỏi con dùng vào việc gì trước: học, chụp ảnh hay chơi game.','1. Dùng làm gì'),
('tay',7,'Cho thấy máy mẫu đang mở bài học.','Để con tự cầm thử, tự mở thử.','2. Cho con thử'),
('mat',6,'Nhìn ống kính.','Hai câu đó xong mới tính tới tiền.','')],
'Hồi đi học bạn dùng máy gì?','Không quay học sinh, trẻ em. Không nói giá.')
y('dung-voi-doi-may','tu_van','Khoan đổi máy, thử ba việc này đã',1,1,15,[
('mat',5,'Đặt tay lên máy như ngăn lại.','Mình bán điện thoại mà mình khuyên: khoan đổi máy.','Khoan đổi máy'),
('tay',6,'Tắt máy rồi mở lại.','Một, tắt hẳn rồi mở lại.','1. Mở lại máy'),
('tay',6,'Mở phần bộ nhớ, xoá thử một app không dùng.','Hai, xoá bớt app không đụng tới.','2. Xoá bớt'),
('tay',6,'Mở phần cập nhật phần mềm.','Ba, xem có bản cập nhật nào chưa.','3. Cập nhật'),
('mat',5,'Cười.','Vẫn chậm thì ghé mình xem giúp.','')],
'Máy bạn đang bị chậm chỗ nào?','Nói thật lòng. Nhắc người xem lưu dữ liệu quan trọng trước khi xoá.')
y('truoc-gio-mo-cua','ngay','Mười phút trước giờ mở cửa',1,0,15,[
('di',4,'Quay cửa shop lúc chưa mở.','Mười phút nữa mở cửa.','Còn 10 phút'),
('di',4,'Bật đèn, đèn sáng dần.','','Bật đèn'),
('can',4,'Lau từng máy trưng bày.','Máy nào cũng phải sạch dấu tay.','Lau máy'),
('di',4,'Chỉnh lại kệ cho thẳng.','','Xếp kệ'),
('khach',5,'Cửa mở, bạn đứng chào.','Mời bạn vào.','Mở cửa')],
'Sáng nay bạn bắt đầu làm lúc mấy giờ?','Không quay kho, phiếu, bảng giá nội bộ.')
y('nghi-trua','ngay','Giờ nghỉ trưa của người bán điện thoại',1,1,15,[
('mat',4,'Ngồi xuống, thở ra một cái.','Người bán điện thoại nghỉ trưa làm gì?','Nghỉ trưa'),
('vat',4,'Quay gần hộp cơm.','Hôm nay ăn món này.','Ăn gì'),
('di',4,'Quay con đường hoặc quán quen cạnh shop.','Ăn xong đi một vòng.','Đi đâu'),
('mat',6,'Kể một chuyện vui sáng nay, không nêu tên ai.','Sáng nay có chuyện vui lắm.','Chuyện sáng nay')],
'Trưa nay bạn ăn gì?','Quay đúng giờ nghỉ, khi shop cho phép.')
y('ngay-mua','ngay','Ngày mưa ở quầy',2,1,15,[
('di',4,'Quay mưa ngoài cửa kính.','Mưa thế này chắc không ai ghé.','Mưa rồi'),
('di',4,'Quay gần giọt nước trên kính.','',''),
('can',5,'Lau lại máy trưng bày, chậm rãi.','Rảnh thì lau máy.','Lau máy'),
('khach',6,'Cửa mở, bạn cầm khăn giấy đưa ra.','Ơ, có khách. Bạn lau tay cho khô đã.','Có khách')],
'Trời chỗ bạn hôm nay sao?','Cảnh cuối nhờ đồng nghiệp đứng vai khách.')
y('biet-roi','chuyen','Khách cái gì cũng biết rồi',2,1,20,[
('doi',5,'Bạn vừa mở miệng, khách đã giơ tay chặn.','Dạ máy này… – Biết rồi, biết rồi.','Khách biết rồi'),
('doi',6,'Khách tự cầm máy, bấm lung tung.','Để tôi tự làm, cái này dễ.','Để tôi'),
('tay',5,'Tay khách bấm mãi không ra chỗ cần tìm.','Ơ… nó đâu rồi nhỉ?','Ơ?'),
('doi',7,'Khách đẩy máy lại, nói nhỏ. Bạn cười, chỉ cho một lần.','Thôi, bạn chỉ tôi đi.','')],
'Bạn có quen ai giống thế này không?','Khách là đồng nghiệp đóng. Kết phải vui, không làm khách quê.')
y('mot-tieng','chuyen','Em mới vào làm được một tiếng',2,1,20,[
('doi',5,'Khách hỏi, bạn đứng thẳng người, hơi run.','Dạ em mới vào làm được một tiếng.','Ngày đầu đi làm'),
('doi',6,'Khách hỏi chuyện dễ, bạn lúng túng nhìn quanh.','Dạ nhà vệ sinh… em cũng đang tìm.','Chưa biết'),
('doi',7,'Khách hỏi cách chụp ảnh, bạn nói trôi chảy, chỉ từng bước.','Cái này thì em biết! Bạn mở lên, chạm vào đây.','Cái này em biết'),
('mat',4,'Nhìn ống kính, thở phào.','May quá, hỏi trúng tủ.','Trúng tủ')],
'Ngày đầu đi làm của bạn ra sao?','Cảnh 3 chọn đúng một mẹo bạn làm thật thạo.')
y('chi-xem-thoi','chuyen','"Em chỉ ghé xem thôi"',2,1,20,[
('khach',4,'Khách bước vào, xua tay.','Em chỉ ghé xem thôi nhé.','Chỉ xem thôi'),
('doi',5,'Khách cầm máy chụp thử một tấm.','Chụp thử một tấm thôi.','Một tấm'),
('doi',5,'Khách chụp tấm thứ mười, tạo đủ dáng.','Tấm này nữa, chụp lại hộ em.','Tấm thứ 10'),
('khach',6,'Trời tối, khách vẫn còn đó. Bạn rót ly nước đưa ra.','Dạ em cứ xem, bọn chị đóng cửa lúc chín giờ.','')],
'Bạn từng "chỉ xem thôi" bao lâu?','Câu cuối sửa theo giờ đóng cửa thật của shop.')
y('bao-nhieu-anh','hoi','Trong máy bạn có bao nhiêu tấm ảnh?',2,1,15,[
('mat',4,'Cầm máy như cầm micro.','Đố bạn, máy của mấy người ở đây có bao nhiêu tấm ảnh?','Bao nhiêu ảnh?'),
('doi',6,'Hỏi người thứ nhất, cho đoán trước rồi mở máy xem.','Bạn đoán đi. Mấy tấm?','Người 1'),
('doi',6,'Hỏi người thứ hai.','Chụp gì mà nhiều thế?','Người 2'),
('mat',5,'Mở máy của chính bạn, che lại rồi cười.','Còn máy mình thì… thôi khỏi xem.','')],
'Máy bạn có bao nhiêu tấm?','Chỉ quay con số, không quay ảnh riêng. Hỏi ý từng người trước.')
y('may-cho-me','hoi','Mua máy cho mẹ, bạn để ý điều gì?',2,1,15,[
('mat',4,'Nhìn ống kính.','Mình hỏi mọi người ở shop: mua máy cho mẹ thì để ý gì?','Máy cho mẹ'),
('doi',6,'Người thứ nhất trả lời một câu.','Mẹ mình cần chữ to.','Chữ to'),
('doi',6,'Người thứ hai trả lời một câu.','Loa phải to, mẹ hay để máy xa.','Loa to'),
('mat',6,'Bạn trả lời câu của mình.','Còn mình thì xem mẹ cầm có vừa tay không.','Vừa tay')],
'Mẹ bạn đang dùng máy gì?','Lời ở đây là ví dụ. Để mỗi người nói đúng chuyện nhà mình.')
y('mot-tu','hoi','Tả nghề này bằng một từ',2,1,10,[
('mat',4,'Nhìn ống kính.','Tả nghề bán điện thoại bằng đúng một từ.','Một từ thôi'),
('doi',4,'Người thứ nhất nghĩ rồi nói.','Một từ thôi nhé.','Người 1'),
('doi',4,'Người thứ hai nói ngay, không nghĩ.','Nhanh lên, không được nghĩ!','Người 2'),
('mat',6,'Bạn nói từ của mình và vì sao.','Từ của mình là "chờ", vì ngày nào cũng có người mình chờ quay lại.','')],
'Nghề của bạn là từ gì?','Giữ lại tiếng cười và lúc ngập ngừng, xem vui hơn.')
from y_moi import them
them(y)
import iot;NHOM['iot']='san_pham';K.append(('iot','Đồ IoT','Đồng hồ, tai nghe, máy tính bảng, sạc'));iot.them(y)
import chu_de;chu_de.them(y)
import trend_ngay;trend_ngay.them(y)
TRUOC_DANG=['Nói đúng những gì máy làm được. Chưa chắc thì thử lại.','Không nói giá, quà, khuyến mãi khi chưa hỏi Sale.','Khách có trong ảnh, video thì phải đồng ý trước. Không lộ số điện thoại, giấy tờ, không quay trẻ em.','Dùng ảnh thật bạn tự chụp, không dùng ảnh AI hay ảnh trên mạng. Không chê hãng khác.']
# 7 loại hiện ở trang đầu. Loại mặc định theo kiểu, ý nào khác thì ghi ở RIENG
LOAI=[('meo','Mẹo'),('san_pham','Sản phẩm'),('iot','Đồ IoT'),('trend','Trend vui'),('nghi','Nghỉ ngơi'),('ke','Kể chuyện'),('binh','Bình phẩm'),('quen','Làm quen')]
THEO_KIEU=dict(iot='iot',meo='meo',so_sanh='san_pham',top='meo',thu='san_pham',mo_hop='san_pham',tu_van='san_pham',ngay='nghi',chuyen='trend',hoi='trend',kenh='quen',ke='ke',binh='binh',sp='meo')
RIENG=dict({m:'san_pham' for m in 'mau-nao-hop-do khong-hop-voi-ai thu-tieng-loa may-cho-ba-me-tet may-cho-me'.split()},
 **{m:'meo' for m in 'mot-canh-ba-goc trua-va-toi'.split()},
 **{m:'trend' for m in 'bon-kieu-khach quay-lai-trend kieu-chup-dang-hot phim-va-doi-that pin-con-bao-nhieu muoi-nam-truoc muoi-hai-dieu'.split()},
 **{m:'nghi' for m in 'goc-gan-shop ngay-nghi bua-com-nha mot-vong-cho dong-cua chuan-bi-tet don-quay-don-tet tu-que-minh'.split()})
assert set(RIENG)<={v['ma'] for v in Y},set(RIENG)-{v['ma'] for v in Y}
for v in Y:v['loai']=RIENG.get(v['ma']) or THEO_KIEU[v['kieu']]
# 5 kỹ năng và 4 chặng từ dễ đến khó; tự tính theo cảnh quay, mỗi ý tập tối đa 2 kỹ năng
KY=[('phoi','Quay cùng người khác','Canh nhịp, đối đáp tự nhiên'),('ke','Kể chuyện','Có mở đầu, có đoạn đáng nhớ'),('mat','Lên hình','Nhìn ống kính, nói tự nhiên'),('noi','Nói rõ ý','Lời ngắn, tiếng nghe rõ'),('may','Cầm máy','Hình rõ, không rung, đúng góc')]
def ky_nang(v):
    C=v['canh'];co=any(c['noi'] for c in C) ;k=[]
    if v['nguoi']==2:k.append('phoi')
    if co and (v['loai']=='ke' or v['loai']=='nghi' and len(C)>3 or v['ma'] in KE_THEM):k.append('ke')
    if sum(c['goc'] in('mat','ghep') for c in C)>=2:k.append('mat')
    if co and v['loai'] in('meo','san_pham','binh','iot'):k.append('noi')
    if sum(c['goc'] not in('mat','ghep','doi','khach') for c in C)*2>=len(C):k.append('may')
    return (k or ['mat'])[:2]
KE_THEM='vi-sao-lam-kenh ngay-dau-va-nay muoi-nam-truoc xem-lai-video-dau canh-hong danh-gia-cu-va-moi'.split()
# hình vẽ riêng cho cảnh không ở quầy: ý -> {góc: hình}
VE={'bua-com-nha':{'ban':'mam'},'muoi-hai-dieu':{'ban':'giay'},'mau-nao-hop-do':{'ban':'ao'},'goc-gan-shop':{'di':'duong'},'mot-vong-cho':{'di':'duong'},'duong-toi-shop':{'di':'duong'},'chuan-bi-tet':{'di':'nha'},'ngay-nghi':{'di':'nha'},'chup-phao-hoa':{'di':'dem'}}
VE.update(iot.VE)
for v in Y:
    for c in v['canh']:
        h=VE.get(v['ma'],{}).get(c['goc'])
        if h:c['ve']=h
from loi import loi,LAM
import the,bieu_tuong,ho
import math
# ảnh thật nên chụp; ý nào chưa viết (trend mới) thì dùng câu chung
from anh import anh
ANH=anh({v['ma'] for v in Y});CHUA=[v['ma'] for v in Y if v['ma'] not in ANH and v['ma'] not in trend_ngay.NGAY];assert not CHUA,CHUA
for v in Y:v['anh']=ANH.get(v['ma'],[dict(ten='Bạn đứng ở quầy, tay cầm Reno17')])
for v in Y:
    if v['ma'] in trend_ngay.NGAY:v['ngay']=trend_ngay.NGAY[v['ma']]
LOI=loi();LOI.update({v['ma']:['=']*len(v['canh']) for v in Y if v['ma'] not in LOI and('ngay' in v or v['ma'] in iot.MA+chu_de.MA)});assert set(LOI)=={v['ma'] for v in Y},set(LOI)^{v['ma'] for v in Y}
for v in Y:
    assert len(LOI[v['ma']])==len(v['canh']),(v['ma'],len(LOI[v['ma']]),len(v['canh']))
    for c,t in zip(v['canh'],LOI[v['ma']]):
        if t!='=':c['noi']=t
import mo_dau;mo_dau.gan(Y);mo_dau.kiem(Y)
for v in Y:
    for c in v['canh']:
        c['giay']=max(c['giay'],math.ceil(len(c['noi'].split())/3.5)+1)
for l in LAM.strip().splitlines():
    m,i,viec=l.strip().split('|');next(v for v in Y if v['ma']==m)['canh'][int(i)]['lam']=viec
# hình riêng cho từng cảnh, để hình đúng với thứ đang nói: ý -> {cảnh: hình}
HINH={'ban-hang-online':{1:'mon',2:'bonho',3:'nhan',4:'mon'},'dung-voi-doi-may':{2:'bonho'},'bao-nhieu-gb':{1:'bonho'},'don-dung-luong':{0:'bonho',1:'bonho'},
 'chu-to-cho-ba-me':{0:'nhan',2:'nhan'},'tin-nhan-la':{0:'nhan'},'ngay-nghi':{0:'coc',3:'nhan'},'thu-tieng-loa':{0:'nhan'},'goc-quay-cua-minh':{2:'coc'},
 'mot-canh-ba-goc':{0:'ly'},'hoa-thap':{0:'hoa',1:'chup'},'don-quay-don-tet':{2:'hoa'},'chup-thu-cung':{0:'meo',1:'chup'},'chuan-bi-tet':{1:'mon'},
 'nguoc-sang':{1:'chup'},'chup-nhom-hen-gio':{1:'chup'},'chup-dem-truoc-cua':{1:'chup'},'ao-dai-tet':{1:'chup'},'lat-nguoc-may':{1:'chup'},'tn-chup-anh':{1:'chup'},'ghe-thu-may':{1:'chup'},'bay-ngay-bay-meo':{1:'chup'}}
for v in Y:
    for i,x in HINH.get(v['ma'],{}).items():v['canh'][i]['ve']=x
assert set(HINH)<={v['ma'] for v in Y}
for v in Y:v['ky']=ky_nang(v)
import trend_hom_nay,goi_y_loi;goi_y_loi.gan(Y)
chu_de.gan(Y)
for v in Y:
    assert v['kieu'] in {k[0] for k in K} and all(c['goc'] in GOC for c in v['canh']),v['ma']
    v['mat']=int(any(c['goc'] in('mat','doi','khach','ghep') for c in v['canh']))   # tự tính: có cảnh thấy mặt hay không
    assert v['nguoi']==2 or not any(c['goc']=='doi' for c in v['canh']),v['ma']
assert len({v['ma'] for v in Y}|{k[0] for k in K})==len(Y)+len(K)   # mã ý và mã kiểu dùng chung trong link
D=dict(ban='2027-01-01',goc={k:dict(ten=a,dat=b) for k,(a,b) in GOC.items()},kieu=[dict(ma=a,ten=b,mo=c) for a,b,c in K],**the.du_lieu(),**ho.du_lieu([x[0] for x in KY]+[x[0] for x in the.DUNG+the.AI]),bt=bieu_tuong.du_lieu(),truoc_dang=TRUOC_DANG,hashtag=['OPPOThanhHóa'],**trend_hom_nay.du_lieu(Y),loai=[dict(ma=a,ten=b) for a,b in LOAI],ky=[dict(ma=a,ten=b,mo=c) for a,b,c in reversed(KY)],**chu_de.du_lieu(),pixel=json.load(open('canh_pixel.json',encoding='utf8')),anh_quay=sorted(f[:-4] for f in __import__('os').listdir('anh/quay') if f.endswith('.png') and not f.endswith('_nho.png')) if __import__('os').path.isdir('anh/quay') else [],y=Y)
pathlib.Path(__file__).with_name('data').joinpath('y-tuong.json').write_text(json.dumps(D,ensure_ascii=False,indent=1),encoding='utf8')
print(len(Y),'ý,',sum(len(v['canh']) for v in Y),'cảnh;',{b:sum(v['kieu']==a for v in Y) for a,b,_ in K})
for v in Y:
    s=sum(c['giay'] for c in v['canh'])
    for c in v['canh']:
        n=len(c['noi'].split())
        if n/c['giay']>4.2: print('nói quá nhanh:',v['ma'],n,'chữ trong',c['giay'],'giây')
print({b:(sum(v['loai']==a for v in Y),'dễ',sum(v['loai']==a and v['nguoi']==1 and not v['mat'] for v in Y)) for a,b in LOAI})
G=sorted(sum(c['giay'] for c in v['canh']) for v in Y);print('dài video: ngắn nhất',G[0],'giữa',G[len(G)//2],'dài nhất',G[-1],'giây')
print('chặng',[sum(v['chang']==i for v in Y) for i in(1,2,3,4)],'kỹ năng',{b:sum(a in v['ky'] for v in Y) for a,b,_ in KY})
# đổi số bản sau mỗi lần sửa css/js để điện thoại không giữ bản cũ
import re,hashlib
G=pathlib.Path(__file__).parent;ban=hashlib.md5(b''.join((G/x).read_bytes() for x in('kho.css','kho.js','nhan-vat.js','noi-luu.js','kiem-canh.js','nop-video.js'))).hexdigest()[:8]
I=G/'index.html';I.write_text(re.sub(r'\?v=\w+','?v='+ban,I.read_text(encoding='utf8')),encoding='utf8')
