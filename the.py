"""Thẻ kỹ năng LIỀN MẠCH (nhóm mang mã cũ "dung") và NHỜ AI, và loại video nào tập thẻ nào. Muốn có video hướng dẫn cho thẻ thì điền link vào video."""
# Trainer chốt 02/01/2027: trainer ghép video, nên PG tập quay các cảnh ăn khớp nhau, không tập CapCut. mã, tên, vì sao, 3 bước làm lúc quay
DUNG=[
('mot_cho_sang','Cảnh nào cũng sáng như nhau','Cảnh sáng cảnh tối, ghép lại nhìn như hai video khác nhau.',['Chọn một chỗ sáng, đứng quay mặt về phía đèn hoặc cửa.','Cảnh nào có mặt bạn thì quay hết ở chỗ đó, đừng để cửa sáng ở sau lưng.','Mở cảnh đầu và cảnh cuối xem liền nhau. Mặt sáng như nhau là được.']),
('tieng_deu','Tiếng cảnh nào cũng to đều','Cảnh to cảnh nhỏ thì người xem phải vặn loa, rồi lướt đi.',['Để máy cách miệng một cánh tay, cảnh nào cũng vậy.','Nói to như nhau. Chọn lúc shop vắng, nhạc đã vặn nhỏ.','Nghe lại hai cảnh liền nhau. Không phải vặn loa là được.']),
('noi_cau','Câu sau nối câu trước','Cảnh nào cũng mở lại từ đầu thì nghe rời rạc.',['Đọc lại câu cuối của cảnh trước, rồi mới nói câu đầu cảnh này.','Chỉ chào ở cảnh 1. Từ cảnh 2 vào thẳng chuyện.','Nghe còn rời thì thêm chữ nối: nhưng, vậy nên, còn đây là.']),
('giu_do','Cùng áo, cùng tóc, cùng đồ trên tay','Đổi áo giữa chừng thì người xem tưởng là chuyện khác.',['Quay hết các cảnh trong một buổi.','Đang cầm máy màu nào thì cảnh sau vẫn cầm máy đó.','Trước mỗi cảnh, nhìn lại áo, tóc, bảng tên của cảnh trước.']),
('mot_khoang','Mặt to bằng nhau ở mọi cảnh','Lúc xa lúc gần thì hình cứ nhảy.',['Dựng máy một chỗ, nhìn xem mặt mình to cỡ nào trong khung.','Cảnh sau đứng đúng khoảng đó, mắt ngang với ống kính.','Muốn gần hơn thì bước hẳn lại gần, để người xem thấy là có chủ ý.']),
('noi_tay','Tay làm tiếp việc đang làm','Cảnh trước đặt máy xuống, cảnh sau máy lại ở trên tay là thấy sai ngay.',['Cuối cảnh trước tay đang ở đâu, đầu cảnh sau bắt đầu từ đó.','Việc nào có nhiều bước thì quay đúng thứ tự làm thật.','Xem hai cảnh liền nhau, tay và máy không nhảy chỗ là được.']),
('dung_y','Nói tới đâu, cho thấy tới đó','Lời một đằng, hình một nẻo thì người xem không hiểu.',['Đọc lời của cảnh, tìm món đồ hoặc cái nút được nhắc tới.','Cho món đó vào giữa khung trước khi nói tới nó.','Món không nhắc tới thì cất ra ngoài khung.']),
('chua_dau','Chừa một giây đầu và cuối','Bấm quay xong nói ngay thì mất chữ đầu, trainer khó ghép.',['Bấm quay, đếm thầm một giây rồi mới nói.','Nói xong, giữ yên một giây rồi mới bấm dừng.','Nói vấp thì nói lại cả câu, đừng nói lại nửa câu.'])]
# mã, tên, được gì, lúc nào dùng (truoc quay / sau dựng), việc nhờ AI
AI=[
('rut_gon','Rút lời cho ngắn','Lời gọn hơn, đỡ phải nhớ.','truoc','Rút gọn lời trên để đọc hết trong khoảng 20 giây (khoảng 65 chữ). Giữ câu mở đầu và các bước chính. Trả về đúng số cảnh như cũ, mỗi cảnh một đoạn.'),
('mo_dau','Nghĩ 5 câu mở đầu','Chọn câu làm người ta dừng lại.','truoc','Viết 5 câu mở đầu khác nhau cho video này, mỗi câu dưới 12 chữ: một câu hỏi, một câu gây tò mò, một câu nói đúng nỗi bực, một câu hài, một câu nói ngược. Ghi vì sao mỗi câu làm người xem dừng lại.'),
('giong_minh','Viết lại cho giống mình nói','Nghe như bạn nói, không như đọc bài.','truoc','Hỏi mình 3 câu ngắn về cách mình hay nói chuyện (xưng hô, từ hay dùng, vui hay trầm). Đợi mình trả lời xong rồi viết lại lời trên theo đúng giọng đó, giữ nguyên ý.'),
('hoi_nguoc','Để AI hỏi ra chuyện thật','Chuyện thật của bạn hay hơn chuyện mẫu.','truoc','Đừng viết ngay. Hãy hỏi mình lần lượt 5 câu, mỗi lần một câu, để mình nhớ lại một chuyện có thật giống chủ đề này. Sau đó viết lại lời theo đúng những gì mình kể, không thêm chi tiết mình không nói.'),
('dong_khach','AI đóng khách cho bạn tập','Tập trả lời trước khi quay.','truoc','Hãy đóng vai một khách đang xem máy ở quầy và hỏi mình về chủ đề này, mỗi lần một câu, hơi khó tính nhưng lịch sự. Sau 4 câu thì dừng, chỉ ra câu mình trả lời hay nhất và một câu nên nói lại cho dễ hiểu hơn.'),
('soat','Soát chỗ nói quá','Tránh nói sai, nói quá lời.','truoc','Chỉ ra những câu có thể bị hiểu là nói quá, hứa chắc, chê hãng khác hoặc chưa có căn cứ. Với mỗi câu, viết lại một câu vừa phải hơn. Câu nào cần mình tự kiểm lại trên máy thật thì ghi rõ.'),
('chu_dang','Viết chữ đăng bài','Có câu hỏi để người xem bình luận.','sau','Viết 3 dòng chữ đăng kèm video này, mỗi dòng dưới 20 chữ, giọng thân thiện. Mỗi dòng kết bằng một câu hỏi dễ trả lời. Không dùng chữ in hoa cả câu.'),
('gop_y','Gửi video nhờ góp ý','Biết một điều cần sửa cho lần sau.','sau','Mình gửi kèm video vừa dựng. Xem và cho biết: 3 giây đầu có làm người ta muốn xem tiếp không, chỗ nào chậm hoặc khó nghe (ghi giây thứ mấy), và đúng MỘT điều nên sửa cho video sau. Khen một điểm mình làm tốt.'),
('them_y','Từ 1 video ra 5 ý mới','Hết lo mai không biết quay gì.','sau','Từ video này, gợi ý 5 video tiếp theo mình quay được một mình tại cửa hàng trong 15 phút. Mỗi ý ghi: tên, câu mở đầu, 3 cảnh cần quay.')]
# mỗi loại video đi kèm 3 thẻ liền mạch và 3 thẻ AI, xếp từ dễ đến khó
BO=dict(
meo=(['dung_y','tieng_deu','noi_tay'],['rut_gon','mo_dau','gop_y']),
san_pham=(['mot_cho_sang','dung_y','noi_cau'],['soat','dong_khach','gop_y']),
iot=(['mot_cho_sang','noi_tay','dung_y'],['rut_gon','soat','dong_khach']),
trend=(['chua_dau','noi_tay','giu_do'],['mo_dau','giong_minh','gop_y']),
nghi=(['mot_cho_sang','chua_dau','noi_cau'],['chu_dang','giong_minh','them_y']),
ke=(['noi_cau','tieng_deu','mot_khoang'],['hoi_nguoc','rut_gon','chu_dang']),
binh=(['tieng_deu','mot_khoang','noi_cau'],['soat','mo_dau','gop_y']),
quen=(['tieng_deu','mot_khoang','giu_do'],['giong_minh','chu_dang','them_y']))
CHUNG='Yêu cầu chung: viết tiếng Việt, xưng "mình", câu ngắn, đọc thành tiếng nghe tự nhiên, không dùng giọng quảng cáo. Không tự thêm giá, quà, thông số hay tính năng mà mình chưa nêu. Chỗ trong [ngoặc vuông] giữ nguyên. Không tạo ảnh, chỗ nào cần hình thì gợi ý ảnh thật mình tự chụp được.'
def du_lieu():
    d={x[0] for x in DUNG};a={x[0] for x in AI}
    assert set().union(*[set(b[0]) for b in BO.values()])==d and set().union(*[set(b[1]) for b in BO.values()])==a
    return dict(dung=[dict(ma=m,ten=t,mo=v,buoc=b,video='') for m,t,v,b in DUNG],ai=[dict(ma=m,ten=t,mo=v,luc=l,viec=x,video='') for m,t,v,l,x in AI],bo={k:dict(dung=b[0],ai=b[1]) for k,b in BO.items()},ai_chung=CHUNG)
