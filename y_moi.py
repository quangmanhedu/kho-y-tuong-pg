"""Bốn nhóm ý thêm ngày 02/01/2027. Cùng cách viết với tao_du_lieu.py. Ý có hạn thì thêm den='YYYY-MM-DD' (sau ngày đó tự ẩn)."""
def them(y):
    TET='2027-02-20'
    # ---------- GIỚI THIỆU KÊNH ----------
    y('minh-la-ai','kenh','Mình là ai, nói trong 20 giây',1,1,10,[
    ('mat',4,'Đứng ở quầy, vẫy tay.','Chào bạn, mình bán điện thoại ở đây.','Chào bạn'),
    ('mat',5,'Nói tên gọi ở nhà và tên khu vực.','Cứ gọi mình là… Mình ở…, đi làm gần nhà.','Mình là…'),
    ('mat',6,'Nói một điều bạn thích ngoài công việc.','Ngoài giờ làm mình mê nấu ăn, mà nấu hay cháy.','Ngoài giờ làm')],
    'Bạn đang xem video này từ đâu?','Chỉ nói tên gọi và khu vực. Không nói số điện thoại, địa chỉ nhà.')
    y('kenh-co-gi','kenh','Kênh này có gì cho bạn?',1,1,15,[
    ('mat',4,'Nhìn ống kính.','Xem kênh mình thì bạn được gì? Ba thứ.','Kênh này có gì'),
    ('tay',5,'Bấm một mẹo nhỏ trên máy.','Một, mẹo dùng máy, làm theo được ngay.','1. Mẹo'),
    ('di',5,'Lia quanh quầy.','Hai, chuyện vui ở quầy, ngày nào cũng có.','2. Chuyện ở quầy'),
    ('mat',6,'Chỉ xuống phần bình luận.','Ba, bạn hỏi gì mình quay video trả lời.','3. Hỏi đáp')],
    'Bạn muốn xem mục nào trước?','Chỉ hứa những thứ bạn làm được đều.')
    y('vi-sao-lam-kenh','kenh','Vì sao mình bắt đầu quay video',1,1,10,[
    ('mat',5,'Ngồi, nói chậm.','Mình từng rất ngại máy quay. Giờ vẫn ngại.','Vẫn còn ngại'),
    ('mat',7,'Kể lý do thật của bạn.','Nhưng có hôm khách bảo: nhờ em chỉ mà cô gọi được cho con.','Vì một câu nói'),
    ('mat',5,'Cười.','Nên mình quay, để chỉ được nhiều người hơn.','')],
    'Có việc gì bạn ngại mà vẫn làm không?','Lời ở cảnh 2 là ví dụ. Hãy kể lý do thật của bạn.')
    y('duong-toi-shop','kenh','Đường tới chỗ mình làm',1,0,15,[
    ('di',4,'Quay từ một chỗ ai ở đây cũng biết.','Từ chỗ này tới quầy mình mất mấy phút?','Bắt đầu từ đây'),
    ('di',5,'Quay vài bước đường, cây, hàng quán quen.','Đi qua hàng nước này.','Đi thẳng'),
    ('di',4,'Quay biển hiệu shop.','Tới rồi đây.','Tới rồi'),
    ('khach',5,'Mở cửa, đi vào tới quầy.','Vào đây là gặp mình.','Gặp mình ở đây')],
    'Nhà bạn cách đây bao xa?','Đi bộ mà quay. Không vừa chạy xe vừa quay.')
    y('hai-that-mot-dua','kenh','Hai điều thật, một điều đùa',1,1,10,[
    ('mat',4,'Giơ ba ngón tay.','Ba điều về mình, có một điều mình bịa.','Đoán xem'),
    ('mat',4,'Giơ một ngón.','Một, mình từng làm rơi máy của chính mình ba lần.','1'),
    ('mat',4,'Giơ hai ngón.','Hai, mình biết gói bánh chưng.','2'),
    ('mat',4,'Giơ ba ngón.','Ba, mình chưa bao giờ đi muộn.','3'),
    ('mat',4,'Nhún vai, cười.','Đáp án mình để ở bình luận.','Điều nào bịa?')],
    'Bạn đoán điều nào là bịa?','Thay bằng chuyện của bạn. Đăng xong nhớ vào bình luận trả lời.')
    y('goc-quay-cua-minh','kenh','Một vòng quầy của mình',1,0,10,[
    ('di',4,'Lia chậm từ trái sang phải.','Đây là chỗ mình đứng cả ngày.','Quầy của mình'),
    ('can',5,'Quay gần chiếc máy khách hay cầm nhất.','Máy này khách cầm thử nhiều nhất.','Hay được cầm nhất'),
    ('vat',5,'Quay cốc nước hoặc món đồ riêng của bạn.','Còn cái cốc này, không có nó mình không làm nổi.','Vật bất ly thân'),
    ('khach',4,'Quay lại từ phía khách đứng.','Bạn đứng ở đây, mình đứng bên kia.','')],
    'Chỗ làm của bạn có món gì không thể thiếu?','Tránh quay giấy tờ, màn hình máy tính, kho.')
    y('ngay-dau-va-nay','kenh','Mình ngày đầu đi làm và bây giờ',1,1,15,[
    ('mat',5,'Diễn lại ngày đầu: đứng cứng, nói nhỏ.','Dạ… em chào… anh chị.','Ngày đầu'),
    ('mat',5,'Diễn bây giờ: thoải mái, tươi.','Chào cô, hôm nay cô cần em giúp gì ạ?','Bây giờ'),
    ('mat',7,'Nói thật một điều đã học được.','Khác nhau mỗi chỗ: giờ mình nghe khách trước, nói sau.','Điều mình học được')],
    'Ngày đầu đi làm bạn run cỡ nào?','Tự đùa mình thôi, không đùa đồng nghiệp mới.')
    y('bay-ngay-bay-meo','kenh','Mình hứa: 7 ngày, 7 mẹo',1,1,10,[
    ('mat',5,'Giơ bảy ngón tay.','Từ hôm nay, bảy ngày, mỗi ngày mình chỉ một mẹo.','7 ngày, 7 mẹo'),
    ('tay',7,'Làm luôn mẹo đầu tiên, việc bạn thạo nhất.','Ngày một: chạm vào mặt người rồi hãy bấm chụp.','Ngày 1'),
    ('mat',5,'Chỉ vào ống kính.','Mai bạn quay lại xem ngày hai nhé.','Hẹn ngày mai')],
    'Bạn muốn ngày hai là mẹo gì?','Đã hứa thì đăng đủ. Chưa chắc thì hứa ba ngày.')
    y('hoi-gi-cung-duoc','kenh','Hỏi mình gì cũng được',1,1,10,[
    ('mat',5,'Đặt tay lên bàn, nghiêng người lại gần.','Chuyện điện thoại, bạn ngại hỏi ở cửa hàng thì hỏi mình.','Hỏi đi, đừng ngại'),
    ('mat',6,'Kể một câu khách từng ngại hỏi.','Có cô hỏi nhỏ: tắt tiếng chụp ảnh ở đâu con?','Câu này hay gặp'),
    ('tay',7,'Làm cho xem câu trả lời.','Ở ngay trong phần cài đặt máy ảnh.','Ở đây')],
    'Câu bạn ngại hỏi nhất là gì?','Thử trước trên máy mẫu. Mỗi máy để chỗ hơi khác nhau.')
    y('dong-nghiep-ke','kenh','Đồng nghiệp nói gì về mình?',2,1,15,[
    ('mat',4,'Nói nhỏ với ống kính.','Mình đi hỏi xem đồng nghiệp nghĩ gì về mình.','Hỏi thử'),
    ('doi',6,'Hỏi người thứ nhất, để họ nói tự nhiên.','Nói thật đi, em là người thế nào?','Người 1'),
    ('doi',6,'Hỏi người thứ hai.','Tật xấu của em là gì?','Người 2'),
    ('mat',4,'Quay lại, làm mặt dỗi rồi cười.','Lần sau mình không hỏi nữa.','')],
    'Đồng nghiệp hay nói gì về bạn?','Hỏi ý trước khi quay. Ai không thích lên hình thì chỉ thu tiếng.')
    y('canh-hong','kenh','Những cảnh quay hỏng của mình',1,1,15,[
    ('mat',4,'Nhìn ống kính.','Một video mười lăm giây, mình quay hỏng cỡ này.','Hậu trường'),
    ('mat',4,'Ghép cảnh hỏng thứ nhất: nói nhịu.','','Hỏng lần 1'),
    ('mat',4,'Ghép cảnh hỏng thứ hai: cười không dừng.','','Hỏng lần 5'),
    ('mat',5,'Nói một câu thật.','Quay hỏng thì quay lại, có ai phạt đâu.','Lần thứ 12')],
    'Bạn từng quay hỏng bao nhiêu lần?','Giữ lại cảnh hỏng khi quay video khác, đừng xoá.')
    y('cam-on-moc-nho','kenh','Cảm ơn những người đầu tiên',1,1,10,[
    ('man',4,'Quay gần số người theo dõi của kênh.','Con số này nhỏ, mà mình vui cả ngày.','Cảm ơn bạn'),
    ('mat',6,'Nhìn ống kính.','Từng này người mà đứng trong shop thì chật cứng rồi.','Chật cả shop'),
    ('mat',5,'Hứa một điều nhỏ.','Mai mình quay theo ý của bạn bình luận đầu tiên.','')],
    'Bạn muốn mình quay gì tiếp?','Che tin nhắn riêng khi quay màn hình. Đã hứa thì làm.')
    # ---------- ĐỜI SỐNG, KỂ CHUYỆN ----------
    y('khach-nho-nhat','ke','Người khách mình nhớ nhất',1,1,15,[
    ('mat',5,'Ngồi, nói như kể cho bạn thân.','Có một người khách, mình chỉ gặp một lần mà nhớ mãi.','Khách mình nhớ nhất'),
    ('di',6,'Quay chỗ người khách đó từng đứng.','Hôm đó bác đứng đúng chỗ này, cầm cái máy cũ.','Bác đứng ở đây'),
    ('mat',8,'Kể đoạn quan trọng nhất.','Bác không mua máy. Bác nhờ mình lấy lại ảnh của bà.','Bác nhờ một việc'),
    ('mat',6,'Dừng một nhịp rồi nói.','Từ hôm đó, ai nhờ gì về ảnh mình cũng cố.','')],
    'Bạn có gặp ai một lần mà nhớ mãi không?','Lời là ví dụ, hãy kể chuyện thật của bạn. Khách đồng ý thì mới đăng ảnh chung. Chưa hỏi được thì đừng nêu tên hay tả rõ người đó.')
    y('may-dau-tien-ban','ke','Lần đầu mình bán được một chiếc máy',1,1,10,[
    ('mat',5,'Cười khi nhớ lại.','Chiếc máy đầu tiên mình bán được, tay mình run hơn tay khách.','Chiếc đầu tiên'),
    ('mat',7,'Kể lúc đó đã lúng túng thế nào.','Mình nói liền một hơi, khách chưa kịp hỏi câu nào.','Nói một hơi'),
    ('mat',7,'Kể khách đã làm gì.','Cô ấy cười: từ từ thôi, cô mua mà.','Cô mua mà')],
    'Lần đầu bạn làm được việc gì mà run?','Kể đúng chuyện của bạn. Không nói giá, không nêu tên khách.')
    y('may-dau-tien-dung','ke','Chiếc điện thoại đầu tiên của mình',1,1,10,[
    ('mat',5,'Nhìn ống kính.','Điện thoại đầu tiên của bạn là máy gì? Mình nhớ rõ lắm.','Máy đầu tiên'),
    ('mat',7,'Dùng tay tả: nhỏ cỡ nào, bấm ra sao.','Nhỏ bằng này, phím mòn hết số, pin thì cả tuần.','Nhỏ bằng này'),
    ('mat',7,'Kể ai đã cho hoặc bạn mua bằng tiền gì.','Anh mình dùng chán rồi cho, mà mình quý như vàng.','Quý như vàng')],
    'Máy đầu tiên của bạn là máy gì?','Không chê máy cũ hay hãng nào. Chỉ kể kỷ niệm.')
    y('muoi-nam-truoc','ke','Mình của 10 năm trước hỏi mình bây giờ',1,1,15,[
    ('mat',5,'Đứng bên trái, đóng vai bạn ngày xưa.','Này, mười năm nữa mình làm nghề gì đấy?','Mình ngày xưa'),
    ('mat',5,'Đứng bên phải, đóng vai bây giờ.','Bán điện thoại. Mà vui lắm.','Mình bây giờ'),
    ('mat',5,'Đổi sang bên trái.','Thế đã hết ngại nói trước đông người chưa?','Hết ngại chưa?'),
    ('mat',5,'Đổi sang bên phải, chỉ vào ống kính.','Chưa. Nhưng đang nói cho bao nhiêu người nghe đây.','')],
    'Bạn muốn hỏi mình của 10 năm trước điều gì?','Đổi áo hoặc đổi chỗ đứng để phân biệt hai vai.')
    y('goi-ve-cho-me','ke','Chỉ mẹ dùng điện thoại qua cuộc gọi',1,1,10,[
    ('mat',5,'Áp máy vào tai.','Mẹ ơi, mẹ bấm vào cái hình màu xanh.','Chỉ mẹ dùng máy'),
    ('mat',5,'Mặt ngơ ra.','Không mẹ ơi, màu xanh kia cơ.','Xanh nào?'),
    ('mat',5,'Hít một hơi, cười.','Thôi để cuối tuần con về con làm cho.','Cuối tuần con về'),
    ('mat',5,'Nhìn ống kính.','Hồi bé mẹ dạy mình cầm đũa, cũng mất cả tháng.','')],
    'Bạn hay phải chỉ ba mẹ việc gì nhất?','Tự diễn một mình, không cần gọi thật. Không cười cợt người lớn tuổi.')
    y('bua-com-nha','ke','Bữa cơm nhà hôm nay',1,0,15,[
    ('ban',4,'Quay mâm cơm từ trên xuống.','Cơm nhà mình hôm nay có gì?','Cơm nhà'),
    ('vat',4,'Quay gần món chính, còn bốc khói.','Món này mẹ làm từ sáng.','Món của mẹ'),
    ('vat',4,'Quay gần món bạn thích nhất.','Còn món này mình ăn hết phần em.','Món ruột'),
    ('ban',5,'Quay lại mâm cơm lúc đã ăn xong.','Xong. Giờ tới lượt ai rửa bát?','Ai rửa bát?')],
    'Nhà bạn hôm nay ăn gì?','Đừng quay mặt người nhà khi chưa hỏi.')
    y('mot-vong-cho','ke','Một vòng chợ quê mình',1,0,20,[
    ('di',4,'Quay cổng chợ buổi sáng.','Chợ quê mình, sáu giờ sáng đã đông.','Chợ quê'),
    ('vat',4,'Quay gần một món chỉ ở đây có.','Món này nơi khác ít thấy.','Đặc sản'),
    ('vat',4,'Quay gần quà sáng của bạn.','Còn đây là bữa sáng của mình.','Quà sáng'),
    ('di',5,'Đi ra, quay lại nhìn chợ.','Đi chợ xong mới đi làm.','Rồi đi làm')],
    'Chợ chỗ bạn có món gì ngon?','Xin phép người bán trước khi quay gần. Tránh quay rõ mặt người khác.')
    y('tu-que-minh','ke','Một từ chỉ người quê mình hiểu',1,1,10,[
    ('mat',4,'Nói từ đó thật rõ.','Đố bạn từ này nghĩa là gì?','Đố bạn'),
    ('mat',5,'Dùng từ đó trong một câu.','Ở quê mình ngày nào cũng nói.','Ví dụ này'),
    ('mat',5,'Kể lần người nơi khác nghe không hiểu.','Có khách nơi khác nghe xong đứng hình luôn.','Đứng hình'),
    ('mat',5,'Giải nghĩa.','Nghĩa là thế này, dễ mà.','Nghĩa là…')],
    'Quê bạn gọi cái này là gì?','Chọn từ vui, không chọn từ tục. Không nhại giọng vùng khác.')
    y('ngay-nghi','ke','Ngày nghỉ của người bán hàng',1,0,20,[
    ('vat',4,'Quay cốc cà phê hoặc ly trà buổi sáng.','Hôm nay mình nghỉ.','Ngày nghỉ'),
    ('di',4,'Quay việc nhà đang làm dở.','Nghỉ là để làm việc nhà.','Thực tế'),
    ('di',4,'Quay chỗ bạn ra ngoài chiều nay.','Chiều mới được đi một vòng.','Chiều'),
    ('man',5,'Quay màn hình có tin nhắn hỏi việc (tự soạn).','Nghỉ mà vẫn có người hỏi máy.','Vẫn có người hỏi')],
    'Ngày nghỉ bạn làm gì?','Tin nhắn trong hình phải là tự soạn, không dùng tin thật của khách.')
    y('dong-cua','ke','Lúc tắt đèn đóng cửa',1,0,10,[
    ('di',4,'Quay shop lúc vắng khách cuối.','Chín giờ tối, khách cuối vừa về.','Cuối ngày'),
    ('can',4,'Cất hoặc lau chiếc máy cuối.','','Dọn quầy'),
    ('di',4,'Tắt từng dãy đèn.','','Tắt đèn'),
    ('di',6,'Quay con đường về nhà.','Hôm nay chỉ bán được ít, nhưng cười được nhiều.','Về thôi')],
    'Mấy giờ bạn mới tan làm?','Sửa giờ theo shop mình. Không quay ổ khoá, két, chỗ cất hàng.')
    y('ba-dieu-hoc-duoc','ke','3 điều khách dạy mình',1,1,15,[
    ('mat',4,'Giơ ba ngón tay.','Đi bán hàng mà mình lại được khách dạy ba điều.','3 điều'),
    ('mat',5,'Giơ một ngón.','Một, người ta hỏi nhiều là vì người ta lo.','1. Đừng vội'),
    ('mat',5,'Giơ hai ngón.','Hai, nói không biết cũng được, rồi đi hỏi.','2. Nói thật'),
    ('mat',5,'Giơ ba ngón.','Ba, người chưa mua hôm nay vẫn cần lời chào.','3. Chào cho ấm')],
    'Công việc dạy bạn điều gì?','Thay bằng điều bạn nghiệm ra thật.')
    y('chuan-bi-tet','ke','Nhà mình sắp Tết',1,0,20,[
    ('di',4,'Quay một góc nhà đang dọn.','Sắp Tết, nhà mình bắt đầu từ góc này.','Sắp Tết'),
    ('vat',4,'Quay gần đồ vừa mua về.','Năm nay mua sớm cho rẻ.','Sắm Tết'),
    ('vat',4,'Quay gần lá dong, mứt, hoa hoặc món nhà làm.','Món này năm nào cũng phải có.','Năm nào cũng có'),
    ('di',5,'Quay góc nhà đã dọn xong.','Gọn rồi. Còn mỗi lòng người là chưa dọn.','Xong một góc')],
    'Nhà bạn chuẩn bị Tết tới đâu rồi?','Không quay giấy tờ, két, khoá cửa nhà.',den='2027-02-06')
    # ---------- REUP VÀ BÌNH PHẨM: luôn có mặt và lời của PG ----------
    y('clip-cong-ty-loi-minh','binh','Clip của công ty, mình nói theo lời mình',1,1,15,[
    ('mat',5,'Mở đầu bằng mặt bạn, chưa chiếu clip.','Clip này đẹp, nhưng có một chỗ mình muốn nói thêm.','Xem chỗ này'),
    ('ghep',7,'Đặt clip công ty phía trên, bạn nói phía dưới.','Để ý đoạn này, ngoài quầy mình cũng thử rồi.','Đoạn này'),
    ('tay',7,'Làm lại đúng việc đó trên máy mẫu.','Đây, mình làm lại cho bạn xem.','Thử tại quầy'),
    ('mat',5,'Nói ý của bạn.','Mình thích nhất chỗ này, còn bạn?','')],
    'Bạn thích đoạn nào nhất?','Chỉ dùng clip công ty gửi. Đăng nguyên clip, không có bạn, sẽ bị coi là reup.')
    y('meo-tren-mang-that-khong','binh','Mẹo trên mạng, thử xem có thật không',1,1,15,[
    ('mat',5,'Nhìn ống kính, hơi nghi ngờ.','Mẹo này trên mạng nhiều người xem lắm. Có thật không?','Thật không?'),
    ('mat',5,'Kể lại mẹo đó bằng lời của bạn.','Họ bảo làm thế này là ảnh sẽ nét hơn.','Họ bảo thế này'),
    ('tay',8,'Làm theo từng bước trên máy mẫu.','Thử luôn nhé.','Đang thử'),
    ('mat',5,'Nói kết quả thật.','Kết quả là… đúng một nửa.','Đúng hay sai?')],
    'Bạn muốn mình thử mẹo nào tiếp?','Kể lại bằng lời, không cần chiếu video người khác. Không thử mẹo có lửa, nước, tháo máy.')
    y('may-uot-bo-gao','binh','Máy ướt bỏ vào thùng gạo: nên không?',1,1,10,[
    ('mat',5,'Cầm một nắm gạo.','Máy rơi xuống nước, nhiều người bỏ ngay vào thùng gạo.','Bỏ vào gạo?'),
    ('mat',6,'Lắc đầu, để gạo xuống.','Đừng nhé. Bụi gạo có thể lọt vào trong máy.','Đừng nhé'),
    ('tay',8,'Dùng máy mẫu khô: tắt nguồn, lau bằng khăn.','Tắt máy, lau khô, đừng cắm sạc.','Tắt, lau, chưa sạc'),
    ('mat',5,'Nhìn ống kính.','Rồi mang đi kiểm tra càng sớm càng tốt.','Mang đi kiểm tra')],
    'Bạn từng làm rơi máy xuống nước chưa?','Dùng máy khô để diễn, không làm ướt máy thật. Không hứa máy sẽ cứu được.')
    y('tra-loi-binh-luan','binh','Trả lời một bình luận',1,1,10,[
    ('mat',5,'Đọc to bình luận. Dùng nút trả lời bằng video của TikTok.','Có bạn hỏi mình câu này hay quá.','Bạn ấy hỏi'),
    ('tay',8,'Trả lời bằng cách làm cho xem.','Câu trả lời ở ngay đây.','Trả lời'),
    ('mat',5,'Nhìn ống kính.','Còn câu nào nữa thì để lại cho mình.','Hỏi tiếp đi')],
    'Bạn còn thắc mắc gì không?','Chưa có bình luận thì lấy câu khách hay hỏi ở quầy. Không đôi co với người chê.')
    y('xem-lai-video-dau','binh','Xem lại video đầu tiên của chính mình',1,1,10,[
    ('mat',4,'Cầm máy, che mắt.','Hôm nay mình dám xem lại video đầu tiên.','Can đảm lên'),
    ('ghep',7,'Chiếu video cũ của bạn phía trên, bạn xem phía dưới.','Trời ơi, sao mình nói nhanh thế?','Video đầu tiên'),
    ('mat',6,'Chỉ ra một chỗ dở, một chỗ hay.','Dở là nói nhanh. Hay là mình đã dám đăng.','Dở một, hay một')],
    'Video đầu tiên của bạn là gì?','Chỉ dùng video của chính bạn.')
    y('khen-video-dong-nghiep','binh','Video của đồng nghiệp, mình khen một điểm',1,1,10,[
    ('mat',4,'Nhìn ống kính.','Bạn này cùng nghề với mình, xem mà phục.','Phục bạn này'),
    ('ghep',8,'Mở Duet với video đó, chỉ vào đoạn hay.','Chỗ này này, tay giữ máy không rung tí nào.','Chỗ này hay'),
    ('mat',6,'Nói bạn sẽ học điều gì.','Mai mình thử làm theo, xem có được thế không.','Mai mình thử')],
    'Bạn thấy video này hay ở đâu?','Hỏi đồng nghiệp trước và gắn tên kênh của bạn ấy.')
    y('kieu-chup-dang-hot','binh','Kiểu chụp đang hot, ngoài đời có đẹp không?',1,1,15,[
    ('mat',5,'Tả kiểu chụp đó bằng lời.','Dạo này ai cũng chụp kiểu này. Mình thử xem.','Đang hot'),
    ('di',5,'Quay lúc bạn loay hoay tìm chỗ đứng.','Chọn được chỗ đứng là toát mồ hôi.','Hậu trường'),
    ('anh',5,'Hiện tấm ảnh bạn vừa chụp.','Đây, ảnh của mình.','Kết quả'),
    ('mat',5,'Chấm điểm thật.','Mình cho bảy điểm. Trừ ba điểm vì nắng.','7 điểm')],
    'Bạn chấm ảnh này mấy điểm?','Chụp mới, không lấy ảnh của người khác để so.')
    y('cham-anh-dong-nghiep','binh','Chấm ảnh đồng nghiệp chụp',2,1,15,[
    ('mat',4,'Ngồi nghiêm như giám khảo.','Hôm nay mình làm giám khảo. Nghiêm khắc nhé.','Giám khảo'),
    ('anh',5,'Hiện ảnh thứ nhất.','Tấm này cắt mất chân. Sáu điểm.','Ảnh 1'),
    ('anh',5,'Hiện ảnh thứ hai.','Tấm này ánh sáng đẹp. Chín điểm.','Ảnh 2'),
    ('doi',6,'Đồng nghiệp phản đối, đưa ảnh bạn chụp ra.','Thế ảnh của chị thì mấy điểm?','Bị chấm lại')],
    'Bạn cho tấm nào điểm cao hơn?','Dùng ảnh đồ vật, phong cảnh. Ảnh có người thì phải hỏi.')
    y('phim-va-doi-that','binh','Nghe điện thoại: trên phim và ngoài đời',1,1,10,[
    ('mat',5,'Diễn kiểu phim: nhấc máy, nhìn xa xăm.','Alo. Tôi biết rồi. Cúp máy đi.','Trên phim'),
    ('mat',6,'Diễn ngoài đời: nói to, đi vòng quanh.','Alo? Nghe không? Alo? Để em ra ngoài xem nào.','Ngoài đời'),
    ('mat',5,'Diễn tiếp: chào mãi chưa cúp được.','Vâng ạ, vâng, vâng, thế nhé, vâng.','Chào 5 phút')],
    'Bạn chào mấy lần mới cúp máy?','Tự diễn, không ghép cảnh phim thật.')
    y('quay-lai-trend','binh','Trend đang nổi, bản ở quầy điện thoại',1,1,15,[
    ('mat',4,'Nói tên trend bằng một câu.','Trend này mà đem vào quầy điện thoại thì sao?','Bản ở quầy'),
    ('mat',8,'Làm trend đó, đổi lời thành chuyện của quầy.','Lúc khách bảo: em cứ nói, chị nghe đây.','Khách bảo…'),
    ('mat',5,'Phá lên cười hoặc làm mặt tỉnh.','Nghề này không thiếu chuyện để diễn.','')],
    'Trend nào bạn muốn mình làm tiếp?','Chỉ mượn cách làm, tự quay cảnh của mình. Bỏ qua trend nguy hiểm hoặc chê bai ai.')
    y('khong-ai-cung-can','binh','Nói ngược: không phải ai cũng cần máy mới',1,1,10,[
    ('mat',5,'Nói thẳng.','Trên mạng ai cũng giục đổi máy. Mình thì nghĩ khác.','Mình nghĩ khác'),
    ('mat',7,'Giơ ngón tay đếm.','Pin còn đủ ngày, ảnh còn ưng, máy chưa giật: cứ dùng tiếp.','Cứ dùng tiếp'),
    ('mat',7,'Nói khi nào thì nên đổi.','Còn ngày nào cũng bực vì nó, thì đi xem máy mới.','Khi nào nên đổi')],
    'Máy bạn còn ổn hay đang bực?','Không chê máy hãng nào.')
    y('doan-anh-may-nao','binh','Đoán xem tấm nào chụp bằng máy nào',1,0,15,[
    ('hai',4,'Để hai máy OPPO cạnh nhau.','Hai máy này, cùng chụp một chỗ. Đoán nhé.','Đoán nhé'),
    ('anh',5,'Hiện ảnh thứ nhất.','Đây là tấm A.','Tấm A'),
    ('anh',5,'Hiện ảnh thứ hai.','Còn đây là tấm B.','Tấm B'),
    ('hai',5,'Chỉ vào từng máy, chưa nói đáp án.','Đáp án mình để ở bình luận.','A hay B?')],
    'Tấm A là máy bên trái hay bên phải?','Dùng hai máy OPPO. Đăng xong nhớ trả lời ở bình luận.')
    y('danh-gia-cu-va-moi','binh','Mình từng nghĩ sai về điện thoại',1,1,10,[
    ('mat',5,'Cười ngượng.','Trước khi đi bán, mình nghĩ sai hai điều.','Mình từng sai'),
    ('mat',7,'Nói điều thứ nhất.','Một, tưởng nhiều camera là ảnh đẹp. Hoá ra ánh sáng quan trọng hơn.','1. Nhiều camera?'),
    ('mat',7,'Nói điều thứ hai.','Hai, tưởng khách cần máy xịn nhất. Hoá ra cần máy hợp nhất.','2. Xịn nhất?')],
    'Bạn từng nghĩ sai điều gì về điện thoại?','Nói ý của mình, không khẳng định thay hãng.')
    # ---------- NÓI VỀ SẢN PHẨM ----------
    y('chup-dem-truoc-cua','sp','Chụp đêm ngay trước cửa shop',1,0,15,[
    ('di',4,'Quay con đường buổi tối.','Trời tối thế này, chụp có ra gì không?','Tối thế này'),
    ('tay',6,'Mở chụp đêm, giữ yên tay.','Bật chụp đêm, bấm xong giữ yên một lúc.','Giữ yên'),
    ('anh',5,'Hiện ảnh vừa chụp.','Đây, chưa chỉnh gì cả.','Chưa chỉnh'),
    ('can',5,'Phóng to một chỗ trong ảnh.','Phóng to biển hiệu xem còn đọc được không.','Phóng to')],
    'Bạn hay chụp buổi tối ở đâu?','Ảnh ra sao để vậy. Chỉ nói về tấm vừa chụp.')
    y('nguoc-sang','sp','Đứng ngược nắng, mặt có tối không?',2,1,15,[
    ('doi',5,'Nhờ đồng nghiệp đứng quay lưng ra cửa sáng.','Đứng ngược nắng mà chụp thì mặt hay tối lắm.','Ngược nắng'),
    ('tay',6,'Chạm vào mặt trên màn hình rồi bấm chụp.','Chạm vào mặt trước, rồi hãy bấm.','Chạm vào mặt'),
    ('anh',5,'Hiện tấm chưa chạm và tấm đã chạm.','Trái là chưa chạm, phải là đã chạm.','Trước và sau'),
    ('mat',4,'Nhìn ống kính.','Một cái chạm thôi.','')],
    'Ảnh ngược nắng của bạn ra sao?','Hỏi ý đồng nghiệp trước khi đăng ảnh có mặt họ.')
    y('chu-to-cho-ba-me','sp','Chỉnh chữ to cho ba mẹ',1,0,10,[
    ('man',4,'Quay gần tin nhắn chữ nhỏ.','Ba mẹ hay đưa máy ra xa để đọc đúng không?','Chữ nhỏ quá'),
    ('tay',8,'Mở cài đặt màn hình, kéo cỡ chữ to lên.','Vào cài đặt, phần màn hình, kéo cỡ chữ lên.','Kéo cỡ chữ'),
    ('man',5,'Quay lại đúng tin nhắn đó, chữ đã to.','Cùng tin nhắn đó, giờ khỏi đeo kính.','Dễ đọc rồi')],
    'Ba mẹ bạn để cỡ chữ nào?','Dùng tin nhắn tự soạn. Tên mục có thể khác tuỳ máy.')
    y('chuyen-du-lieu','sp','Đổi máy mới, ảnh cũ có mất không?',1,0,15,[
    ('hai',5,'Máy cũ và máy mới cạnh nhau.','Khách hay lo nhất: đổi máy thì ảnh cũ có mất không?','Có mất không?'),
    ('tay',7,'Mở phần chuyển dữ liệu trên máy mới.','Mở phần chuyển dữ liệu trên cả hai máy.','Mở trên hai máy'),
    ('tay',6,'Chỉ vào các mục được chọn.','Chọn ảnh, danh bạ, tin nhắn cần mang theo.','Chọn thứ cần'),
    ('hai',6,'Hai máy cùng hiện một tấm ảnh.','Xong thì kiểm tra đủ rồi mới xoá máy cũ.','Kiểm tra đã')],
    'Bạn sợ mất gì nhất khi đổi máy?','Dùng hai máy mẫu. Không quay danh bạ, tin nhắn thật.')
    y('mau-nao-hop-do','sp','Máy màu nào hợp với áo bạn?',1,0,15,[
    ('can',4,'Quay mặt lưng máy bắt sáng.','Chọn màu máy, thử đặt lên áo trước đã.','Thử với áo'),
    ('ban',5,'Đặt máy lên áo sáng màu.','Áo sáng thì nhìn nhẹ nhàng.','Áo sáng'),
    ('ban',5,'Đặt máy lên áo tối màu.','Áo tối thì máy nổi hẳn lên.','Áo tối'),
    ('ban',5,'Đặt máy lên vải bò.','Còn quần bò thì hợp gần hết.','Vải bò')],
    'Bạn hay mặc màu gì?','Lau sạch mặt lưng. Gọi đúng tên màu ghi trên hộp.')
    y('chia-doi-man-hinh','sp','Vừa xem video vừa nhắn tin',1,0,10,[
    ('man',4,'Quay video đang phát.','Đang xem dở mà có tin nhắn, bạn làm thế nào?','Đang xem dở'),
    ('tay',8,'Mở chia đôi màn hình, làm chậm.','Chia đôi màn hình: trên xem, dưới nhắn.','Chia đôi'),
    ('man',5,'Quay gần hai nửa màn hình cùng chạy.','Khỏi bỏ dở cái nào.','Cả hai cùng lúc')],
    'Bạn hay làm hai việc gì cùng lúc?','Thử trước vì mỗi máy mở một kiểu. Dùng video của chính bạn.')
    y('chup-nhom-hen-gio','sp','Chụp cả nhóm mà không thiếu ai',2,1,15,[
    ('doi',5,'Hai người đứng, một người luôn phải cầm máy.','Chụp nhóm lúc nào cũng thiếu đúng người chụp.','Thiếu một người'),
    ('tay',7,'Bật hẹn giờ trong máy ảnh, dựng máy lên.','Dựng máy, bật hẹn giờ, chọn mười giây.','Hẹn giờ'),
    ('doi',5,'Chạy vào đứng, tạo dáng.','Chạy vào, còn kịp chỉnh tóc.','Chạy!'),
    ('anh',5,'Hiện tấm ảnh đủ người.','Đủ mặt rồi nhé.','Đủ người')],
    'Nhóm bạn ai hay phải cầm máy?','Dựng máy chỗ chắc, không để sát mép bàn.')
    y('chup-thu-cung','sp','Chụp con vật không chịu đứng yên',1,0,15,[
    ('vat',4,'Quay con mèo hoặc con chó đang chạy.','Nó có bao giờ chịu đứng yên đâu.','Không chịu yên'),
    ('tay',6,'Giữ nút chụp để máy chụp liên tục.','Giữ nút chụp, máy chụp liền nhiều tấm.','Chụp liên tục'),
    ('anh',5,'Hiện tấm đẹp nhất.','Rồi chọn lấy một tấm.','Chọn một tấm')],
    'Nhà bạn nuôi con gì?','Không ép, không doạ con vật. Thử trước xem máy giữ nút nào.')
    y('khong-hop-voi-ai','sp','Máy này không hợp với ai?',1,1,10,[
    ('mat',5,'Cầm máy lên.','Ai cũng nói máy hợp với ai. Mình nói ngược lại.','Không hợp với ai?'),
    ('mat',7,'Nói thật một kiểu người không hợp.','Bạn nào thích máy thật nhỏ, cầm lọt tay, thì cầm thử đã.','Thích máy nhỏ'),
    ('tay',6,'Cho thấy tay cầm máy, ngón cái với tới đâu.','Đây, tay mình với tới chỗ này.','Với tới đây'),
    ('mat',5,'Nhìn ống kính.','Hợp hay không, cầm năm phút là biết.','')],
    'Bạn thích máy to hay máy nhỏ?','Nói về sở thích, không nói xấu máy. Dùng đúng máy đang cầm.')
    y('thu-tieng-loa','sp','Loa này nghe tin nhắn thoại có rõ không?',1,0,10,[
    ('man',4,'Quay gần một tin nhắn thoại tự gửi.','Mẹ gửi tin nhắn thoại, đứng xa có nghe rõ không?','Nghe rõ không?'),
    ('tay',5,'Bấm nghe khi máy ở ngay trên bàn.','Ngay cạnh thì thế này.','Ngay cạnh'),
    ('di',6,'Để máy trên bàn, lùi ra vài bước.','Còn lùi ra vài bước thì thế này.','Lùi vài bước')],
    'Bạn hay nghe tin nhắn thoại hay gõ chữ?','Tin thoại phải do bạn tự thu. Nghe sao nói vậy.')
    y('ba-tam-anh-tet','sp','3 kiểu ảnh gia đình ngày Tết',2,1,20,[
    ('mat',4,'Nhìn ống kính.','Ảnh Tết năm nào cũng đứng một hàng. Đổi kiểu đi.','Đổi kiểu đi'),
    ('doi',5,'Hai người ngồi, diễn cảnh gói bánh hoặc rót trà.','Một, đang làm gì đó, đừng nhìn máy.','1. Đang làm việc'),
    ('doi',5,'Người đứng, người ngồi, cao thấp khác nhau.','Hai, người ngồi người đứng.','2. Cao thấp'),
    ('doi',5,'Cùng đi về phía máy, vừa đi vừa cười.','Ba, cùng đi về phía máy.','3. Cùng đi')],
    'Nhà bạn hay chụp kiểu nào?','Nhờ đồng nghiệp đóng vai. Không quay trẻ em.',den=TET)
    y('may-cho-ba-me-tet','sp','Tết này mua máy cho ba mẹ, để ý gì?',1,1,15,[
    ('mat',5,'Nhìn ống kính.','Tết mua máy biếu ba mẹ, đừng chỉ nhìn cái hộp đẹp.','Biếu ba mẹ'),
    ('tay',6,'Chỉnh cỡ chữ to lên.','Một, chỉnh chữ to sẵn.','1. Chữ to sẵn'),
    ('tay',6,'Đưa số người nhà (số giả) ra màn hình chính.','Hai, để số con cái ra màn hình chính.','2. Số con cái'),
    ('mat',6,'Cười.','Ba, ngồi chỉ ba mẹ một buổi. Cái này quý nhất.','3. Ngồi chỉ')],
    'Ba mẹ bạn thích món quà gì nhất?','Dùng số giả. Không nói giá, quà khi chưa hỏi Sale.',den='2027-02-06')
    y('tam-anh-xau-nhat','sp','Cứu một tấm ảnh bị nghiêng',1,0,10,[
    ('anh',4,'Hiện một tấm bị nghiêng, thừa nhiều chỗ.','Tấm này nghiêng quá, xoá thì tiếc.','Tiếc quá'),
    ('tay',8,'Mở chỉnh sửa ảnh, xoay thẳng rồi cắt bớt.','Mở chỉnh sửa, xoay cho thẳng, cắt bớt chỗ thừa.','Xoay, cắt'),
    ('anh',5,'Hiện tấm ảnh đã sửa.','Giờ thì đăng được rồi.','Cứu được rồi')],
    'Bạn có tấm nào tiếc mà chưa xoá?','Dùng ảnh bạn tự chụp, không có mặt người lạ.')
    y('cam-bang-mot-tay','sp','Một tay cầm máy, một tay xách đồ',1,0,10,[
    ('di',4,'Một tay xách túi, một tay cầm máy.','Đi chợ về, chỉ còn một tay bấm máy.','Còn một tay'),
    ('tay',7,'Bật chế độ một tay, màn hình thu nhỏ xuống.','Bật chế độ một tay, màn hình tự thu xuống.','Chế độ một tay'),
    ('tay',5,'Ngón cái bấm tới góc trên.','Ngón cái với tới hết.','Với tới rồi')],
    'Bạn hay bấm máy tay trái hay tay phải?','Thử trước trên máy mẫu xem bật ở đâu. Không bấm máy khi đang chạy xe.')
    # ---------- RÚT TỪ VIDEO ĐANG ĐƯỢC XEM NHIỀU (Treg, 02/01/2027): chỉ mượn dạng, lời và cảnh viết mới ----------
    y('chao-nguoi-la','kenh','Xin chào, những người lạ',1,1,10,[
    ('mat',5,'Ngồi yên, nhìn ống kính, nói chậm.','Chào bạn, người lạ. Đây là một trong những video đầu của mình.','Chào người lạ'),
    ('di',5,'Quay quầy lúc vắng.','Mình đứng ở quầy này, ngày nào cũng nói chuyện với người lạ.','Quầy của mình'),
    ('mat',6,'Cười nhẹ.','Nên nếu bạn ở lại tới đây, thì mình quen nhau rồi nhé.','Mình quen nhau rồi')],
    'Bạn tên gì, đang ở đâu?','Nói chậm, không cần diễn. Nhớ trả lời từng bình luận đầu tiên.')
    y('ngay-mot','kenh','Ngày 1 tập làm video',1,1,10,[
    ('mat',5,'Cầm máy tự quay.','Ngày một. Mình tập làm video trong ba mươi ngày.','Ngày 1'),
    ('di',6,'Quay chỗ bạn hay đứng quay.','Trường quay là góc này, đèn là đèn của shop.','Trường quay'),
    ('mat',6,'Nói điều bạn mong.','Ba mươi ngày nữa xem mình bớt run chưa.','Hẹn ngày 30')],
    'Bạn muốn tập việc gì trong 30 ngày?','Ngày sau đánh số tiếp. Bỏ một ngày thì quay tiếp, không cần làm lại.')
    y('het-ngai','kenh','Mình hết ngại quay bằng cách này',1,1,15,[
    ('mat',5,'Lấy tay che mặt rồi bỏ ra.','Ngại lên hình? Mình cũng vậy. Mình làm ba việc này.','Ngại lên hình?'),
    ('tay',5,'Quay gần tay đang làm việc.','Một, quay tay trước, chưa cần quay mặt.','1. Quay tay trước'),
    ('mat',5,'Nói với ống kính như nói với bạn.','Hai, tưởng tượng đang gọi cho đứa bạn thân.','2. Như gọi cho bạn'),
    ('mat',5,'Cười.','Ba, quay năm lần, lấy lần thứ năm.','3. Lấy lần thứ 5')],
    'Bạn ngại nhất là giọng hay mặt?','Nói cách bạn đã làm thật. Có thể đổi ba việc này.')
    y('quen-kich-ban','chuyen','Thuộc lời rồi, gặp khách thật là quên',2,1,15,[
    ('mat',5,'Tập trước gương, nói trôi chảy.','Dạ em chào chị, chị cần tìm máy thế nào ạ?','Lúc tập'),
    ('doi',5,'Khách vào, hỏi ngay một câu lạ.','Em ơi, máy này mẹ chị dùng có khó không?','Khách hỏi thật'),
    ('mat',4,'Đứng hình, mắt nhìn lên trời.','…','Quên sạch'),
    ('doi',7,'Bỏ lời đã học, hỏi lại tự nhiên.','Mẹ chị hay dùng để làm gì nhất ạ?','Hỏi lại là xong')],
    'Bạn từng quên sạch lời lúc nào?','Khách do đồng nghiệp đóng.')
    y('phoi-hop-nhip','chuyen','Cả quầy phối hợp nhịp nhàng',2,1,15,[
    ('doi',4,'Người một đặt máy xuống bàn, đúng nhịp.','','Nhịp 1'),
    ('doi',4,'Người hai lau máy, xoay lại.','','Nhịp 2'),
    ('doi',4,'Người một lắp ốp, đẩy sang.','','Nhịp 3'),
    ('mat',5,'Cả hai nhìn ống kính, gật đầu cùng lúc.','Làm với nhau lâu, khỏi cần nói.','Khỏi cần nói')],
    'Chỗ làm bạn ai ăn ý nhất?','Tập không quay hai lần trước. Dùng máy mẫu, nhẹ tay.')
    y('ban-du-trend','chuyen','Khách ơi chờ em, em đang đu trend',2,1,15,[
    ('mat',4,'Đang tạo dáng quay trend giữa quầy.','Một, hai, ba…','Đang quay'),
    ('doi',5,'Khách bước vào, đứng nhìn.','Em ơi… em đang làm gì đấy?','Khách vào'),
    ('doi',5,'Bạn đứng nghiêm ngay lập tức.','Dạ em chào chị, em tập thể dục ạ.','Tập thể dục'),
    ('doi',5,'Khách đứng vào quay cùng.','Thế cho chị tập với.','Quay cùng luôn')],
    'Shop bạn có hay đu trend cùng nhau không?','Chỉ quay khi vắng khách. Khách do đồng nghiệp đóng.')
    y('khach-quen-dan-ban','ke','Khách cũ dẫn bạn tới',1,1,10,[
    ('mat',5,'Nói như khoe với mẹ.','Hôm nay có chuyện vui: khách cũ dẫn thêm bạn tới.','Chuyện vui'),
    ('mat',7,'Kể câu khách đã nói.','Bác bảo bạn: cứ vào đây, con bé này chỉ kỹ lắm.','Chỉ kỹ lắm'),
    ('mat',6,'Nói bạn nghĩ gì.','Câu đó với mình quý hơn bán được máy.','Quý hơn bán máy')],
    'Bạn hay quay lại cửa hàng nào, vì sao?','Kể chuyện thật. Khách đồng ý thì mới nêu tên hay đăng ảnh chung.')
    y('muoi-hai-dieu','ke','12 tháng, 12 điều mình mong',1,1,15,[
    ('ban',5,'Viết số 1 đến 12 lên tờ giấy.','Năm mới, mình viết mười hai điều, mỗi tháng một điều.','12 điều'),
    ('ban',6,'Quay tay viết hai điều đầu.','Tháng một: ngủ sớm. Tháng hai: về nhà nhiều hơn.','Tháng 1, tháng 2'),
    ('mat',6,'Giơ tờ giấy, che bớt một dòng.','Còn dòng này thì mình giữ bí mật.','Bí mật')],
    'Tháng một của bạn là điều gì?','Viết điều nhỏ, làm được. Không viết số tiền, chuyện riêng của người khác.',den='2027-02-20')
    y('don-quay-don-tet','ke','Dọn quầy đón Tết',1,0,15,[
    ('di',4,'Quay quầy lúc còn bừa.','Dọn quầy đón Tết, bắt đầu.','Trước khi dọn'),
    ('can',4,'Lau kính, lau máy, tay làm nhanh.','','Lau'),
    ('vat',4,'Cắm hoa hoặc đặt chậu cây nhỏ.','Thêm một chút cho có không khí.','Thêm hoa'),
    ('di',5,'Quay lại đúng góc ban đầu.','Xong. Nhìn khác hẳn chưa?','Sau khi dọn')],
    'Chỗ bạn làm đã trang trí Tết chưa?','Cảnh đầu và cảnh cuối đứng cùng một chỗ. Không quay kho, giấy tờ.',den='2027-02-06')
    y('bao-nhieu-gb','binh','Máy bạn đang dùng hết bao nhiêu GB?',1,1,10,[
    ('mat',5,'Nhìn ống kính.','Có người dùng ba trăm GB, có người chưa hết ba mươi.','Bao nhiêu GB?'),
    ('tay',6,'Mở phần bộ nhớ trên máy, chỉ vào con số.','Mở phần bộ nhớ ra xem, số nằm ngay đây.','Xem ở đây'),
    ('mat',6,'Nói ý của bạn.','Theo mình, hay quay video thì chọn nhiều, còn lại vừa đủ.','Mình nghĩ thế này')],
    'Máy bạn đang dùng bao nhiêu GB?','Dùng máy mẫu hoặc máy của bạn. Không chê ai dùng ít hay nhiều.')
    y('pin-con-bao-nhieu','binh','Ngay lúc này pin bạn còn bao nhiêu?',1,1,10,[
    ('mat',4,'Chỉ vào ống kính.','Đừng lướt. Nhìn góc trên, pin bạn còn bao nhiêu?','Còn bao nhiêu %?'),
    ('mat',5,'Làm mặt bình thản.','Trên năm mươi: bạn là người có kế hoạch.','Trên 50%'),
    ('mat',5,'Làm mặt lo.','Hai mươi: bạn đang tìm ổ cắm.','Khoảng 20%'),
    ('mat',5,'Hốt hoảng.','Dưới năm: sao còn ngồi xem mình?','Dưới 5%')],
    'Ghi số pin của bạn xuống đây xem nào?','Đùa vui, không khuyên gì về pin.')
    y('lam-tuong','binh','Vuốt tắt hết app có đỡ hao pin không?',1,1,10,[
    ('tay',5,'Vuốt tắt liên tục các app trên máy.','Nhiều người cứ vài phút lại làm thế này.','Vuốt, vuốt, vuốt'),
    ('mat',6,'Lắc đầu.','App hay dùng mà tắt mở liên tục thì chưa chắc đỡ pin.','Chưa chắc đỡ'),
    ('tay',7,'Mở phần pin, chỉ vào danh sách app.','Xem ở phần pin, app nào tốn nhất thì xử lý app đó.','Xem app tốn nhất')],
    'Bạn có thói quen vuốt tắt app không?','Nói "chưa chắc", không khẳng định thay hãng, không hứa thêm giờ pin.')
    y('tin-nhan-la','binh','Tin nhắn bắt bấm link: thật hay lừa?',1,1,10,[
    ('man',5,'Quay một tin nhắn lạ do bạn tự soạn.','Nhận được tin thế này, bạn có bấm không?','Bấm không?'),
    ('mat',6,'Giơ tay chặn.','Khoan. Giục gấp, kèm link lạ, thì đừng bấm.','Khoan đã'),
    ('mat',7,'Nói cách làm an toàn.','Tự mở app, hoặc gọi số in trên thẻ mà hỏi lại.','Tự mở app')],
    'Bạn từng nhận tin kiểu này chưa?','Tin tự soạn, link giả không bấm được. Không dùng tên ngân hàng, công ty thật.')
    y('khach-hoi-kho','chuyen','Khách hỏi câu mình không biết',2,1,15,[
    ('doi',5,'Khách hỏi một câu lạ.','Em ơi, máy này mang ra đảo có bắt được sóng không?','Câu khó'),
    ('mat',5,'Nghĩ thầm, mắt đảo.','Câu này chưa ai dạy mình cả.','Trong đầu mình'),
    ('doi',7,'Nói thật, rồi hỏi người khác.','Em chưa chắc, chị chờ em hỏi lại cho đúng ạ.','Nói thật'),
    ('doi',5,'Khách gật đầu.','Nói thế chị mới tin.','Chị mới tin')],
    'Câu khó nhất bạn từng bị hỏi là gì?','Khách do đồng nghiệp đóng. Không bịa câu trả lời.')
    y('ba-loi-bo-cuc','sp','3 lỗi làm ảnh chụp người bị xấu',2,1,20,[
    ('doi',4,'Đồng nghiệp đứng cho bạn chụp.','Chụp người mà dính ba lỗi này là hỏng ảnh.','3 lỗi'),
    ('anh',5,'Hiện tấm cắt ngang cổ chân.','Một, cắt đúng cổ chân.','1. Cắt chân'),
    ('anh',5,'Hiện tấm có cột mọc trên đầu.','Hai, có cái cột mọc trên đầu.','2. Cột trên đầu'),
    ('anh',5,'Hiện tấm đầu sát mép trên.','Ba, đầu chạm nóc ảnh.','3. Chạm nóc'),
    ('anh',5,'Hiện tấm đã sửa cả ba.','Lùi một bước, né cái cột, chừa chỗ trên đầu.','Sửa xong')],
    'Bạn hay dính lỗi nào?','Cố ý chụp lỗi bằng cùng một máy. Hỏi ý người mẫu trước khi đăng.')
    y('lat-nguoc-may','sp','Lật ngược máy, chân dài ra',2,1,15,[
    ('doi',4,'Chụp người đứng, máy cầm bình thường.','Chụp thế này thì chân ngắn đi một khúc.','Cầm bình thường'),
    ('tay',6,'Lật ngược máy, hạ sát đất.','Lật ngược máy, để ống kính sát mặt đất.','Lật ngược máy'),
    ('anh',5,'Hiện hai tấm cạnh nhau.','Cùng người, cùng chỗ.','Trước và sau')],
    'Bạn thử chưa, chân dài ra bao nhiêu?','Hỏi ý người được chụp. Mặc đồ kín đáo vì máy để thấp.')
    y('hoa-thap','sp','Chụp hoa sát đất mà không phải nằm',1,0,15,[
    ('vat',4,'Quay khóm hoa thấp.','Hoa thấp thế này, đứng chụp thì chỉ thấy đất.','Hoa thấp'),
    ('tay',6,'Ngồi xuống, hạ máy ngang bông hoa.','Hạ máy ngang bông hoa, phóng to lên hai lần.','Hạ máy, phóng 2x'),
    ('anh',5,'Hiện ảnh vừa chụp.','Nền phía sau mờ hẳn đi.','Kết quả')],
    'Chỗ bạn đang có hoa gì?','Không bẻ hoa, không giẫm vào luống.')
    y('ao-dai-tet','sp','Chụp áo dài Tết, đặt máy ở đâu?',2,1,20,[
    ('doi',4,'Người mẫu mặc áo dài đứng cạnh hoa hoặc tường đẹp.','Áo dài đẹp rồi, còn chỗ đặt máy thì sao?','Áo dài Tết'),
    ('tay',6,'Hạ máy xuống ngang ngực, giữ thẳng.','Để máy ngang ngực, đừng chúi từ trên xuống.','Ngang ngực'),
    ('doi',5,'Người mẫu đi chậm, tà áo bay.','Cho người mẫu đi chậm, bấm chụp liên tục.','Đi chậm'),
    ('anh',5,'Hiện tấm đẹp nhất.','Tấm này in ra treo được.','Treo được')],
    'Tết này bạn mặc màu gì?','Hỏi ý người mẫu trước khi đăng.',den='2027-02-20')
    y('chup-phao-hoa','sp','Chụp pháo hoa không bị nhoè',1,0,20,[
    ('di',4,'Quay trời tối hoặc ánh đèn xa.','Năm nào chụp pháo hoa cũng nhoè đúng không?','Năm nào cũng nhoè'),
    ('tay',6,'Tì máy vào lan can hoặc vật chắc.','Một, tì máy vào chỗ chắc.','1. Tì máy'),
    ('tay',6,'Chạm vào chỗ sáng, kéo giảm sáng.','Hai, chạm vào chỗ sáng, kéo tối xuống một chút.','2. Giảm sáng'),
    ('tay',5,'Giữ nút chụp liên tục.','Ba, chụp liên tục, rồi chọn.','3. Chụp liên tục')],
    'Tết này bạn xem pháo hoa ở đâu?','Chưa có pháo hoa thì tập với đèn đường. Không tự bắn pháo.',den='2027-02-07')
    y('cho-muon-may','sp','Cho người khác mượn máy mà vẫn yên tâm',2,1,10,[
    ('doi',4,'Đồng nghiệp chìa tay mượn máy.','Cho mượn gọi nhờ, mà sợ họ mở thứ khác?','Cho mượn máy'),
    ('tay',8,'Bật ghim màn hình trên một app.','Bật ghim màn hình, máy chỉ ở lại một app này.','Ghim màn hình'),
    ('tay',5,'Thử thoát ra, máy đòi mở khoá.','Muốn thoát thì phải mở khoá.','Không thoát được')],
    'Bạn có ngại cho mượn điện thoại không?','Thử trước trên máy mẫu, mỗi máy để mục này một chỗ.')
    y('don-dung-luong','sp','Máy báo đầy: dọn theo ba bước',1,0,10,[
    ('man',4,'Quay phần bộ nhớ gần đầy.','Máy báo đầy, khoan xoá ảnh.','Khoan xoá ảnh'),
    ('tay',6,'Mở danh sách file lớn.','Một, xem file nào to nhất trước.','1. File to nhất'),
    ('tay',6,'Mở thùng rác ảnh.','Hai, dọn thùng rác trong thư viện ảnh.','2. Thùng rác ảnh'),
    ('tay',6,'Mở danh sách app, chọn app lâu không dùng.','Ba, gỡ app lâu rồi không mở.','3. Gỡ app')],
    'Dọn xong bạn trống thêm được bao nhiêu?','Dùng máy mẫu. Nhắc người xem xem kỹ trước khi xoá.')
    y('trang-tri-man-hinh','sp','Một màn hình, đổi ba kiểu trong một phút',1,0,15,[
    ('man',4,'Quay màn hình đang để mặc định.','Mở máy ra thấy chán thì đổi áo cho nó.','Trước'),
    ('tay',6,'Đổi hình nền và màu biểu tượng.','Một, đổi hình nền trước.','1. Hình nền'),
    ('tay',6,'Đổi kiểu đồng hồ màn hình khoá.','Hai, đổi đồng hồ ở màn hình khoá.','2. Đồng hồ'),
    ('man',5,'Mở lại từ màn hình khoá cho xem.','Cùng một máy mà nhìn như máy khác.','Sau')],
    'Màn hình bạn đang để hình gì?','Dùng hình có sẵn trong máy hoặc hình bạn chụp.')
