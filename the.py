"""Thẻ kỹ năng DỰNG và NHỜ AI, và loại video nào tập thẻ nào. Muốn có video hướng dẫn cho thẻ thì điền link vào video."""
# mã, tên, vì sao, 3 bước làm trong CapCut trên điện thoại
DUNG=[
('cat_thua','Cắt đoạn thừa','Người xem lướt đi ngay trong lúc chờ bạn nói.',['Mở CapCut, chọn các cảnh theo đúng thứ tự quay.','Kéo tới chỗ bạn bắt đầu nói, bấm Tách, rồi xoá phần phía trước.','Cuối mỗi cảnh cũng làm vậy. Bấm phát lại, nghe không bị mất chữ nào là được.']),
('chinh_sang','Chỉnh sáng cho rõ','Hình tối thì máy đẹp mấy cũng không ai nhìn ra.',['Chạm vào cảnh bị tối, chọn Điều chỉnh.','Kéo Độ sáng lên từng chút, dừng khi thấy rõ mặt hoặc rõ máy.','So với ngoài đời: màu máy phải đúng màu thật, đừng kéo quá.']),
('phu_de','Phụ đề tự động','Nhiều người xem không bật tiếng.',['Chọn Văn bản hoặc Phụ đề, bấm Phụ đề tự động, chọn tiếng Việt.','Đọc lại từng dòng, sửa chữ sai, nhất là tên máy và tên riêng.','Kéo chữ lên khỏi mép dưới để không bị nút của TikTok che.']),
('anh_bia','Ảnh bìa dễ bấm','Người vào kênh chọn xem video nào là nhờ ảnh bìa.',['Bấm Bìa ở đầu dải phim, chọn khung hình rõ mặt hoặc rõ máy nhất.','Thêm một dòng chữ to, tối đa 5 chữ, lấy từ câu mở đầu.','Thu nhỏ màn hình lại nhìn thử, vẫn đọc được chữ là đạt.']),
('chu_buoc','Chữ theo từng bước','Người xem vừa nhìn vừa làm theo được.',['Chọn Văn bản, Thêm văn bản, gõ thật ngắn: 1. Mở cài đặt.','Kéo thanh chữ cho khớp đúng lúc tay bạn làm bước đó.','Nhân đôi dòng chữ cho bước 2, bước 3 để cùng cỡ, cùng chỗ.']),
('cat_nhip','Cắt nhanh, mỗi cảnh 2 giây','Cảnh đổi đều tay thì người xem ở lại lâu hơn.',['Xếp các cảnh ngắn, mỗi cảnh chọn đoạn đẹp nhất.','Kéo mỗi cảnh còn khoảng 1 đến 2 giây.','Cảnh quan trọng nhất để dài gấp đôi cho người ta kịp nhìn.']),
('phong_to','Phóng to chỗ cần xem','Nút trên màn hình nhỏ quá, người xem không thấy.',['Tách riêng đoạn tay bạn bấm vào nút.','Chạm vào đoạn đó, dùng hai ngón tay kéo cho to ra, đưa nút vào giữa.','Muốn phóng từ từ thì bấm hình thoi ở đầu đoạn, kéo tới cuối đoạn rồi mới phóng.']),
('truoc_sau','Trước và sau cạnh nhau','Nhìn hai hình cạnh nhau là hiểu, khỏi giải thích.',['Để hình trước ở dải chính. Bấm Lớp phủ, thêm hình sau.','Thu nhỏ hai hình, đặt một trên một dưới hoặc trái phải.','Ghi chữ Trước và Sau thật rõ ở mỗi hình.']),
('hai_khung','Mặt mình và clip cùng khung','Có mặt và lời của bạn thì mới không phải reup.',['Đặt clip muốn nói tới ở dải chính, tắt tiếng hoặc vặn nhỏ.','Bấm Lớp phủ, thêm đoạn bạn nói, đặt ở nửa dưới.','Mặt bạn phải đủ to để thấy rõ, và nói gần như suốt video.']),
('tieng_dong','Tiếng động đúng lúc','Một tiếng nhỏ đúng chỗ làm người ta để ý.',['Chọn Âm thanh, Hiệu ứng âm thanh, tìm tiếng ngắn như "pop" hoặc "click".','Kéo cho trùng đúng lúc chữ hiện ra hoặc tay bấm.','Cả video chỉ 2 đến 3 tiếng, và nhỏ hơn giọng nói.'])]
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
# mỗi loại video đi kèm 3 thẻ dựng và 3 thẻ AI, xếp từ dễ đến khó
BO=dict(
meo=(['cat_thua','chu_buoc','phong_to'],['rut_gon','mo_dau','gop_y']),
san_pham=(['chinh_sang','truoc_sau','phong_to'],['soat','dong_khach','gop_y']),
iot=(['chinh_sang','chu_buoc','truoc_sau'],['rut_gon','soat','dong_khach']),
trend=(['cat_thua','cat_nhip','tieng_dong'],['mo_dau','giong_minh','gop_y']),
nghi=(['chinh_sang','cat_nhip','anh_bia'],['chu_dang','giong_minh','them_y']),
ke=(['phu_de','cat_thua','anh_bia'],['hoi_nguoc','rut_gon','chu_dang']),
binh=(['phu_de','hai_khung','tieng_dong'],['soat','mo_dau','gop_y']),
quen=(['phu_de','anh_bia','cat_thua'],['giong_minh','chu_dang','them_y']))
CHUNG='Yêu cầu chung: viết tiếng Việt, xưng "mình", câu ngắn, đọc thành tiếng nghe tự nhiên, không dùng giọng quảng cáo. Không tự thêm giá, quà, thông số hay tính năng mà mình chưa nêu. Chỗ trong [ngoặc vuông] giữ nguyên. Không tạo ảnh, chỗ nào cần hình thì gợi ý ảnh thật mình tự chụp được.'
def du_lieu():
    d={x[0] for x in DUNG};a={x[0] for x in AI}
    assert set().union(*[set(b[0]) for b in BO.values()])==d and set().union(*[set(b[1]) for b in BO.values()])==a
    return dict(dung=[dict(ma=m,ten=t,mo=v,buoc=b,video='') for m,t,v,b in DUNG],ai=[dict(ma=m,ten=t,mo=v,luc=l,viec=x,video='') for m,t,v,l,x in AI],bo={k:dict(dung=b[0],ai=b[1]) for k,b in BO.items()},ai_chung=CHUNG)
