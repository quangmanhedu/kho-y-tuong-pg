"""Ảnh thật nên chụp cho từng ý (trainer 02/01/2027): ảnh ngoài đời thay cho ảnh tự tạo bằng AI hay ảnh lấy trên mạng.
Mỗi ảnh cách nhau bằng |, tối đa 3. Dấu * đầu ảnh là có người khác trong hình, trang tự nhắc xin phép."""
A='''
tim-anh: Một tấm bạn tự chụp có biển, hoa hoặc món ăn, để lúc tìm là hiện ra|Bạn cầm Reno17 đang mở thư viện ảnh
chep-chu: Tờ công thức nấu ăn viết tay thật|Bạn cầm Reno17 chụp tờ giấy đó
don-man-hinh: Màn hình trước khi dọn|Màn hình sau khi dọn
mot-canh-ba-goc: Ba tấm ly nước thật, chụp bằng chính máy trong video|Bạn cầm Reno17 lúc đang chụp ly nước
may-cu-may-moi: Bạn cầm máy cũ của mình và Reno17, mỗi tay một máy|Một tấm cũ chụp bằng máy cũ của bạn
hai-mau: Bạn cầm hai chiếc Reno17 khác màu|Mỗi màu một tấm cạnh món đồ cùng tông
hao-pin: Màn hình phần pin trên máy của bạn|Bạn cầm máy ở chỗ nắng ngoài cửa shop
bon-kieu-khach: Bạn đứng ở quầy của mình|*Bạn và đồng nghiệp cùng diễn
goc-gan-shop: Ba góc thật gần shop, tự chụp bằng Reno17|Bạn đứng ở góc bạn thích nhất, tay cầm Reno17
trua-va-toi: Món ăn chụp buổi trưa|Đúng món đó chụp buổi tối, cùng góc
goi-giua-cho: Chỗ ồn thật bạn đang đứng|*Đồng nghiệp đang nghe máy trong shop
mot-gio-phim: Màn hình số pin lúc bắt đầu|Màn hình số pin sau một tiếng
mo-hop-im-lang: Hộp máy thật trước khi mở|Bạn cầm máy vừa mở hộp
trong-hop-co-gi: Mọi món trong hộp xếp ra bàn, chụp từ trên xuống|Bạn cầm Reno17 vừa lấy ra
len-do-cho-may: Máy trước khi lên đồ|Bạn cầm máy đã lắp ốp xong
ban-hang-online: Một món đồ nhỏ chụp thật bằng Reno17|*Người bán online quen cầm máy chụp hàng
di-hoc-xa: Góc học có máy mẫu đang mở bài học|Bạn cầm chiếc máy bạn gợi ý
dung-voi-doi-may: Màn hình bộ nhớ trước khi dọn|Màn hình bộ nhớ sau khi dọn
truoc-gio-mo-cua: Cửa shop lúc chưa mở|Quầy sáng đèn, bạn đứng bên kệ Reno17
nghi-trua: Hộp cơm trưa của bạn hôm nay|Con đường hoặc quán quen cạnh shop
ngay-mua: Mưa thật nhìn từ cửa shop|Bạn đứng ở quầy ngày mưa
biet-roi: *Bạn và đồng nghiệp đóng vai khách
mot-tieng: Bạn cầm Reno17 ở quầy|Ảnh ngày đầu đi làm của bạn, nếu còn
chi-xem-thoi: *Bạn và đồng nghiệp đóng vai khách|Cửa shop lúc trời tối
bao-nhieu-anh: *Chụp chung với người vừa trả lời|Màn hình chỉ có con số ảnh của bạn
may-cho-me: *Bạn chụp cùng mẹ|*Mẹ đang cầm điện thoại, nhìn từ phía sau cũng được
mot-tu: *Chụp chung cả nhóm vừa trả lời|Bạn ở quầy
minh-la-ai: Bạn đứng ở quầy, tay cầm Reno17|Bạn lúc làm việc mình thích ngoài giờ
kenh-co-gi: Bạn ở quầy, tay cầm Reno17|Quầy nhìn từ phía khách
vi-sao-lam-kenh: Bạn lúc đang tự quay video|Chỗ bạn hay đứng quay
duong-toi-shop: Biển hiệu shop|Một chỗ trên đường ai ở đây cũng biết|Bạn đứng trước cửa shop
hai-that-mot-dua: Ảnh thật của hai điều đúng, đăng ở bình luận khi trả lời
goc-quay-cua-minh: Quầy nhìn từ phía khách|Món đồ riêng của bạn ở quầy|Bạn đứng cạnh kệ Reno17
ngay-dau-va-nay: Ảnh cũ của bạn hồi mới đi làm|Bạn bây giờ, đứng đúng chỗ đó
bay-ngay-bay-meo: Bạn cầm Reno17, giơ tay ra dấu số ngày
hoi-gi-cung-duoc: Bạn ở quầy, tay cầm Reno17|Mẩu giấy ghi câu khách hay hỏi, do bạn tự viết
dong-nghiep-ke: *Bạn chụp chung với đồng nghiệp ở quầy
canh-hong: Ảnh chụp từ chính những cảnh quay hỏng của bạn|Bạn lúc đang dựng máy để quay
cam-on-moc-nho: Màn hình số người theo dõi của kênh|Bạn cầm tờ giấy viết tay chữ cảm ơn
khach-nho-nhat: *Bạn chụp chung với người khách đó, nếu gặp lại|Chỗ khách từng đứng ở quầy|Món quà hay lời nhắn khách để lại, che tên
may-dau-tien-ban: Quầy nơi bạn bán chiếc máy đầu tiên|Ảnh bạn hồi đó, nếu còn|*Bạn chụp chung với khách đó, nếu còn liên lạc
may-dau-tien-dung: Chiếc điện thoại cũ của bạn, nếu còn giữ|Bạn cầm máy cũ và Reno17 cạnh nhau
muoi-nam-truoc: Ảnh thật của bạn 10 năm trước|Bạn bây giờ, đứng giống dáng cũ
goi-ve-cho-me: *Bạn chụp cùng mẹ|Bạn đang gọi về nhà
bua-com-nha: Mâm cơm nhà hôm nay, chụp từ trên xuống|Món bạn thích nhất, chụp gần
mot-vong-cho: Cổng chợ buổi sáng|Món chỉ quê bạn có|*Người bán quen ở chợ
tu-que-minh: Một góc quê bạn, tự chụp|Đồ vật hoặc cảnh đúng với từ đó
ngay-nghi: Ly nước buổi sáng của bạn|Chỗ bạn đi chơi chiều nay
dong-cua: Shop lúc tắt đèn|Con đường bạn về nhà
ba-dieu-hoc-duoc: *Bạn đang tư vấn cho khách|Quầy lúc vắng
chuan-bi-tet: Góc nhà trước khi dọn|Góc nhà sau khi dọn|Món nhà bạn tự làm
clip-cong-ty-loi-minh: Bạn cầm đúng chiếc máy có trong clip|Ảnh bạn tự chụp bằng tính năng vừa nói
meo-tren-mang-that-khong: Kết quả thật trên máy bạn vừa thử
may-uot-bo-gao: Nắm gạo thật và khăn khô trên bàn|Bạn lau máy mẫu bằng khăn
tra-loi-binh-luan: Màn hình bình luận đó, che tên người hỏi|Bạn cầm máy làm theo câu hỏi
xem-lai-video-dau: Ảnh chụp từ video đầu tiên của bạn|Bạn bây giờ ở đúng chỗ đó
khen-video-dong-nghiep: *Bạn chụp chung với đồng nghiệp đó
kieu-chup-dang-hot: Tấm bạn vừa tự chụp theo kiểu đó bằng Reno17|*Cảnh hậu trường lúc loay hoay tạo dáng
cham-anh-dong-nghiep: Hai tấm đồng nghiệp chụp bằng Reno17|Một tấm bạn chụp để so
phim-va-doi-that: Bạn đang nghe điện thoại ở quầy
quay-lai-trend: Bạn làm trend đó ngay tại quầy|*Cả nhóm cùng làm
khong-ai-cung-can: Chiếc máy bạn đang dùng hằng ngày|Bạn đứng ở quầy
doan-anh-may-nao: Hai tấm cùng cảnh, chụp bằng hai máy OPPO|Bạn cầm hai máy đó
danh-gia-cu-va-moi: Bạn cầm Reno17|Một tấm bạn tự chụp làm bạn đổi ý
chup-dem-truoc-cua: Con đường trước shop, chụp đêm bằng Reno17|Bạn đứng trước cửa shop buổi tối, tay cầm Reno17
nguoc-sang: *Đồng nghiệp đứng ngược nắng, tấm chưa chạm|*Đúng chỗ đó, tấm đã chạm vào mặt
chu-to-cho-ba-me: Màn hình chữ nhỏ|Màn hình chữ to|*Ba mẹ đang đọc tin nhắn chữ to
chuyen-du-lieu: Máy cũ và Reno17 cạnh nhau|Cùng một tấm ảnh hiện trên hai máy
mau-nao-hop-do: Reno17 đặt trên áo thật của bạn|Bạn mặc áo đó, tay cầm Reno17
chia-doi-man-hinh: Màn hình đang chia đôi trên máy bạn|Bạn cầm Reno17 đang chia đôi màn hình
chup-nhom-hen-gio: *Cả nhóm chụp bằng hẹn giờ, đủ người
chup-thu-cung: Con vật nhà bạn, chụp bằng Reno17|Bạn chụp cùng con vật đó
khong-hop-voi-ai: Bàn tay bạn cầm máy, thấy rõ cỡ máy|Bạn đứng cầm máy ở quầy
thu-tieng-loa: Máy đặt trên bàn lúc đang thử loa|Bạn đứng cách máy vài bước
ba-tam-anh-tet: *Ba kiểu ảnh thật, chụp bằng Reno17|*Ảnh Tết cũ của nhà bạn
may-cho-ba-me-tet: *Bạn chụp cùng ba mẹ|Màn hình đã chỉnh chữ to
tam-anh-xau-nhat: Tấm nghiêng bạn tự chụp|Đúng tấm đó sau khi sửa
cam-bang-mot-tay: Bạn một tay xách đồ, một tay cầm Reno17
chao-nguoi-la: Quầy lúc vắng|Bạn ở quầy, nhìn ống kính
ngay-mot: Bạn cầm tờ giấy ghi "Ngày 1"|Chỗ bạn hay đứng quay
het-ngai: Ảnh bạn hồi còn ngại máy quay|Bạn đang tự quay video
quen-kich-ban: Tờ lời thoại viết tay của bạn|*Bạn và đồng nghiệp đóng vai khách
phoi-hop-nhip: *Cả quầy chụp chung sau khi quay xong
ban-du-trend: *Bạn và đồng nghiệp tạo dáng ở quầy
khach-quen-dan-ban: *Bạn chụp chung với hai người khách|Quầy nơi bạn gặp họ
muoi-hai-dieu: Tờ giấy 12 điều viết tay|Bạn cầm tờ giấy, che bớt một dòng
don-quay-don-tet: Quầy trước khi dọn|Quầy sau khi dọn, cùng một chỗ đứng|Bạn đứng cạnh chậu hoa ở quầy
bao-nhieu-gb: Màn hình bộ nhớ trên máy bạn
pin-con-bao-nhieu: Màn hình số pin của bạn ngay lúc này
lam-tuong: Màn hình phần pin trên máy bạn
tin-nhan-la: Màn hình tin nhắn do bạn tự soạn
khach-hoi-kho: *Bạn và đồng nghiệp đóng vai khách|Bạn đang tra lại câu trả lời trên máy mẫu
ba-loi-bo-cuc: *Ba tấm lỗi và một tấm đẹp, cùng một người mẫu
lat-nguoc-may: *Hai tấm cùng người, máy để thường và máy lật ngược
hoa-thap: Khóm hoa thật gần shop, chụp bằng Reno17|Bạn ngồi hạ máy ngang bông hoa
ao-dai-tet: *Người mẫu áo dài chụp bằng Reno17|Bạn mặc áo dài, tay cầm Reno17
chup-phao-hoa: Pháo hoa hoặc đèn đường bạn tự chụp|Bạn tì máy vào lan can lúc chụp
cho-muon-may: *Đồng nghiệp đang mượn máy của bạn|Màn hình lúc đang ghim
don-dung-luong: Màn hình bộ nhớ trước khi dọn|Màn hình bộ nhớ sau khi dọn
trang-tri-man-hinh: Ba màn hình thật sau khi đổi|Bạn cầm Reno17 với kiểu bạn thích nhất
'''
def anh(ma_co):
    ra={}
    from iot import ANH_IOT
    from chu_de import ANH as ANH_CD
    for d in (A.strip()+ANH_IOT.rstrip()+ANH_CD.rstrip()).split('\n'):
        m,t=d.split(':',1);assert m not in ra,m;ra[m]=[dict(ten=x.strip().lstrip('*'),**({'xin':1} if x.strip()[0]=='*' else {})) for x in t.split('|')]
        assert 1<=len(ra[m])<=3,m
    assert set(ra)<=ma_co,set(ra)-ma_co
    return ra
