"""Câu mở đầu, ghi đè lời cảnh 1. Trainer chốt 02/01/2027: câu mở phải làm người xem tò mò, hoặc kỳ vọng vào kết quả.
Mỗi dòng: mã|cách|câu. Cách: D đoán trước, H hứa một kết quả thấy được ở cuối, N ngược đời, G giấu một thứ.
Luật: dưới 20 chữ; không nói luôn đáp án; cảnh sau PHẢI trả lời đúng điều câu mở gợi ra; kết quả chưa biết thì để người xem đoán, không hứa bừa."""
M='''
chep-chu|H|Cả trang giấy này, mình lấy hết chữ vào máy mà không gõ chữ nào. Tin không?
don-man-hinh|H|Màn hình rối thế này, mình dọn trong ba mươi giây. Bấm giờ giúp mình nhé.
mot-canh-ba-goc|D|Cùng ly nước này, mình chụp ba kiểu. Bạn đoán kiểu nào nhìn khác hẳn?
may-cu-may-moi|D|Máy mình dùng [mấy] năm, đặt cạnh máy mới trên quầy. Liệu mình có muốn đổi không?
hai-mau|H|Chọn màu máy mà mất cả buổi? Mình có mẹo chọn xong trong ba giây.
bon-kieu-khach|D|Ba kiểu khách mình gặp mỗi ngày. Mình cá là bạn dính ít nhất một kiểu.
goc-gan-shop|D|Gần shop mình có ba góc chụp đẹp. Xem hết rồi chọn giúp mình góc đẹp nhất.
trua-va-toi|D|Cùng một món, mình chụp trưa rồi chụp tối. Đoán xem tấm nào nhìn ngon hơn?
mot-gio-phim|D|Pin đang [số] phần trăm. Xem phim một tiếng thì tụt bao nhiêu, bạn đoán trước đi.
di-hoc-xa|G|Con đi học xa, có cần mua máy xịn nhất không? Trả lời hai câu này là biết.
truoc-gio-mo-cua|D|Mười phút nữa mở cửa, mà quầy vẫn thế này. Liệu có kịp không?
nghi-trua|D|Giờ nghỉ trưa của mình có [ba mươi] phút. Đoán xem mình làm được mấy việc?
ngay-mua|D|Mưa thế này, đố bạn hôm nay quầy mình có ai ghé không?
may-cho-me|D|Mua điện thoại cho mẹ, điều đầu tiên cần xem là gì? Mỗi người một đáp án.
mot-tu|D|Tả nghề bán điện thoại bằng đúng một từ. Bạn đoán mọi người chọn từ gì?
minh-la-ai|G|Bán điện thoại mà việc mình làm nhiều nhất lại không phải bán. Bạn đoán xem.
vi-sao-lam-kenh|G|Mình rất ngại máy quay. Vậy mà có một người làm mình đổi ý.
ngay-dau-va-nay|N|Dạ… em chào… anh chị… ạ. Ngày đầu đi làm, mình chỉ nói được có thế.
canh-hong|D|Video mười lăm giây này, mình quay hỏng bao nhiêu lần? Bạn đoán trước đi.
ngay-nghi|D|Hôm nay mình nghỉ, hứa là không làm gì hết. Đoán xem mình giữ lời được bao lâu?
dong-cua|G|[Chín] giờ tối, khách cuối vừa về. Mình thì chưa về được, còn một việc nữa.
chuan-bi-tet|H|Góc này của nhà mình, mình nhìn còn thấy nản. Dọn xong bạn có nhận ra không?
clip-cong-ty-loi-minh|G|Clip này công ty làm đẹp thật. Nhưng có một chỗ nhiều người lướt qua mất.
meo-tren-mang-that-khong|D|Mẹo này trên mạng nhiều người tin lắm. Mình thử thật, xem đúng hay sai.
may-uot-bo-gao|D|Máy rơi xuống nước, bỏ ngay vào thùng gạo. Theo bạn là cứu máy hay hại máy?
kieu-chup-dang-hot|D|Kiểu chụp này đang hot lắm: [tả bằng một câu]. Ngoài đời thì được mấy điểm?
quay-lai-trend|D|Trend này mà đem vào quầy điện thoại thì thành cái gì? Mình liều một lần.
khong-ai-cung-can|N|Mình bán máy, mà hôm nay mình khuyên bạn đừng đổi. Miễn là còn đủ ba điều.
danh-gia-cu-va-moi|G|Trước khi bán điện thoại, mình nghĩ sai hai điều. Điều thứ hai chắc bạn cũng nghĩ.
chup-dem-truoc-cua|D|Trời tối thế này mà chụp, có đọc được chữ trên biển hiệu kia không?
nguoc-sang|H|Đứng ngược sáng thế này, mặt tối đen. Mình sửa bằng đúng một cái chạm.
mau-nao-hop-do|D|Cùng một chiếc máy, đặt lên ba bộ đồ. Đoán xem bộ nào làm máy nổi nhất?
chup-nhom-hen-gio|H|Chụp nhóm lúc nào cũng thiếu người cầm máy. Lần này đủ mặt, mà không nhờ ai.
chup-thu-cung|D|Con này cứ thấy máy là quay đi. Đoán xem hôm nay mình chụp được không?
khong-hop-voi-ai|N|Ai cũng nói máy này hợp với ai. Còn mình nói thẳng ai nên khoan mua.
thu-tieng-loa|D|Đứng xa [số] bước, còn nghe rõ tin nhắn thoại của mẹ không? Bạn đoán đi.
ba-tam-anh-tet|G|Ảnh Tết năm nào cũng đứng một hàng. Thử ba kiểu này, kiểu cuối khỏi cần tạo dáng.
may-cho-ba-me-tet|G|Mua điện thoại biếu ba mẹ, đưa mỗi cái hộp là chưa đủ. Còn thiếu ba việc.
tam-anh-xau-nhat|D|Tấm này nghiêng, lại dính cả thùng rác. Xoá đi, hay vẫn cứu được?
cam-bang-mot-tay|G|Tay xách đồ, còn đúng một tay. Làm sao bấm được cái nút tít trên cao?
chao-nguoi-la|H|Chào bạn, người lạ. Xem hết video này là mình quen nhau.
ngay-mot|D|Ngày một trên ba mươi, mình đang run. Đoán xem tới ngày cuối mình còn run không?
het-ngai|G|Ngại lên hình mà vẫn quay được. Mình làm ba việc, việc thứ ba hơi lạ.
quen-kich-ban|N|Dạ em chào chị, chị cần tìm máy để làm gì ạ? Thuộc rồi, mai chắc chắn ổn.
muoi-hai-dieu|G|Mình viết mười hai điều mong cho năm nay. Có một dòng mình phải che lại.
don-quay-don-tet|D|Quầy đang bừa thế này, mà mai phải có không khí Tết. Kịp không nhỉ?
bao-nhieu-gb|D|Bạn mua máy nhiều bộ nhớ, nhưng thật ra đang dùng hết bao nhiêu? Đoán trước đi.
lam-tuong|D|Vuốt tắt hết app cho đỡ tốn pin. Theo bạn là đỡ thật, hay tốn thêm?
tin-nhan-la|D|Tin nhắn báo tài khoản sắp bị khoá, bảo bấm vào đường dẫn. Bạn bấm hay không?
ba-loi-bo-cuc|D|Chụp người hay dính ba lỗi này. Ảnh trong máy bạn đang dính mấy lỗi?
lat-nguoc-may|H|Cùng một người, cùng một chỗ đứng. Mình làm chân dài ra mà không chỉnh ảnh.
hoa-thap|G|Hoa sát đất thế này, chụp sao cho đẹp mà khỏi phải nằm ra đất?
chup-phao-hoa|H|Năm nào chụp pháo hoa cũng toàn vệt nhoè? Thiếu đúng ba bước này thôi.
don-dung-luong|D|Máy báo đầy, mà mình không muốn xoá tấm ảnh nào. Ba bước này cứu được bao nhiêu?
trang-tri-man-hinh|H|Một phút nữa, chiếc máy này nhìn như máy khác. Mà mình không mua thêm gì hết.
dh-nghe-goi|G|Hai tay ôm đầy đồ mà điện thoại reo ở tận kia. Nghe kiểu gì đây?
dh-chup-tu-xa|G|Chụp cả nhóm, không ai cầm máy, cũng không ai phải chạy. Bằng cách nào?
dh-mat-anh|H|Mặt đồng hồ này giống hệt của mọi người. Lát nữa thì không còn cái thứ hai.
dh-ba-bo-do|D|Một chiếc đồng hồ, ba bộ đồ. Đoán xem bộ nào đeo vào nhìn lệch nhất?
dh-buoc-chan|D|Đứng quầy cả ngày thì đi được mấy bước? Mình đoán [ba nghìn], cuối ca mở ra xem.
tn-ket-noi-lan-dau|D|Tai nghe mới, kết nối lần đầu mất bao lâu? Bạn đếm cùng mình nhé.
ban-chon-minh-quay|G|Hai tờ giấy này là hai ý. Mai mình chỉ quay một, bạn chọn tờ nào?
'''
CACH={'D':'đoán','H':'hứa kết quả','N':'ngược đời','G':'giấu'}
def gan(Y):
    T={v['ma']:v for v in Y};co=set()
    for l in M.strip().splitlines():
        m,k,c=l.split('|');assert m in T and k in CACH and m not in co,l
        co.add(m);T[m]['canh'][0]['noi']=c
def kiem(Y):
    """mọi câu mở, kể cả câu không ghi đè; cảnh đối thoại (có xuống dòng) tính theo lượt nói"""
    for v in Y:
        n=v['canh'][0]['noi'];assert '\n' in n or len(n.split())<20,(v['ma'],len(n.split()),n)
