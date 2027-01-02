# Kho ý tưởng quay video

Trang cho PG chọn ý tưởng rồi quay theo từng cảnh: https://quangmanhedu.github.io/kho-y-tuong-pg/

## Các file
- `tao_du_lieu.py`: nơi sửa và thêm ý tưởng. Chạy `python tao_du_lieu.py`, file tự kiểm rồi ghi ra `data/y-tuong.json`.
- `loi.py`: lời thoại đầy đủ từng cảnh. Sửa lời ở đây. `[ngoặc vuông]` là chỗ PG thay bằng chuyện của mình, trang tô vàng.
- `y_moi.py`: các ý thêm sau, chia 4 nhóm: giới thiệu kênh, đời sống kể chuyện, bình phẩm, nói về sản phẩm. Ý theo dịp có ngày hết hạn `den`, quá ngày tự ẩn.
- `iot.py`: 20 ý về đồng hồ, tai nghe, máy tính bảng, sạc, kèm ảnh thật nên chụp. Tính năng đã đối chiếu trang OPPO Việt Nam, không ghi thông số và giá.
- `data/y-tuong.json`: toàn bộ nội dung.
- `kho.js`, `kho.css`: phần hiển thị, đóng gói riêng trong lớp `.kyt`.
- `index.html`: trang chạy độc lập.

## Trò chơi "Xưởng phim"
Một video là một lần đóng máy, 4 bước: Kịch bản (viết sẵn, có nút nhờ AI sửa lời ngay từ video đầu), Quay từng cảnh, Gửi (PG tải cảnh lên Video Raw, trainer ghép, PG nhận ở Video Edited), Đăng (có sẵn chữ). Ai muốn tự ghép thì bấm "Mình muốn tự ghép" ở bước Gửi (`x.tu`), tự ghép bằng CapCut. Xong thì cuộn phim của chặng thêm một khung và nhận thẻ.

- **7 kỹ năng** quanh nhân vật: 5 kỹ năng quay (`KY`), Liền mạch (8 thẻ: quay sao cho các cảnh ăn khớp, mã nhóm vẫn là `dung`) và Khả năng sử dụng AI (9 thẻ) ở `the.py`. Làm 1 lần là biết, 3 lần là quen, 6 lần là vững.
- **5 mục tiêu theo cách chấm của HO** (`ho.py`): Nhịp đăng, Đúng chủ đề, Thu hút, Giữ chân, Đối thoại. Mỗi thẻ giúp đúng một mục tiêu. Game đếm số lần tập, không hiện cấp hay số liệu kênh của HO.
- **Mỗi loại video có bộ thẻ riêng** (`BO` trong `the.py`): 3 thẻ dựng, 3 thẻ AI, xếp từ dễ đến khó. Mỗi video chỉ tập 1 thẻ dựng và 1 thẻ AI, làm đủ 2 lần thì sang thẻ sau. Video không có lời thì bỏ các thẻ về lời.
- **Mở dần ở trang Gợi ý:** video 1 chỉ quay, từ video 2 thêm bước dựng, từ video 4 thêm bước nhờ AI. Bước dựng và AI bỏ qua được.
- **4 chặng năng lực, 20 video** (`chu_de.py`): Dám xuất hiện, Tạo giá trị, Xây niềm tin, Kết nối và mời ghé quầy. Mỗi chặng 5 video. Lời thoại là của kho này.
- **Chủ đề kênh** (`#chu-de`, `chu_de.py`): PG chọn một trong 5 chủ đề. Từ chặng 2, video mẹo và sản phẩm được chọn theo chủ đề; chủ đề nào ít mẹo thì chỉ tiêu mẹo chuyển sang sản phẩm.
- **3 thể loại, mỗi tuần 3 video** (`NHOM`, `TUAN` trong `chu_de.py`): PG chỉ thấy Mẹo hay, Sản phẩm, Đời thường. 8 loại cũ vẫn nằm bên trong để chọn bộ thẻ. Chặng 1: 2 đời thường, 1 mẹo. Chặng 2: 2 mẹo, 1 sản phẩm. Chặng 3: 2 sản phẩm, 1 đời thường. Chặng 4: mỗi thứ 1. Tuần tính từ thứ Hai, giữa tuần không đổi chỉ tiêu. Nhiệm vụ mỗi ngày lấy theo thể loại còn thiếu.
- **Tiến trình** (`#tien-trinh`): tuần này còn thiếu gì, từng video đang ở bước Chuẩn bị, Quay, Ghép hay Đăng.
- Không khoá, không phạt, không xếp hạng.
- Thẻ nào có video hướng dẫn thì điền link vào `video` trong `the.py`, nút "Xem video hướng dẫn" tự hiện.

## Nhân vật
Màn đầu là nhân vật pixel tự vẽ, nền trời xanh bãi cỏ, 7 kỹ năng tỏa ra xung quanh, kỹ năng đã tập thì sáng lên. Mỗi chặng xong nhân vật có thêm một món đồ: tai nghe, áo choàng, vương miện.
Nền là quầy theo chuỗi (`QUAY`, `canhNen`): biển hiệu, màu tường, đồ bày riêng, vẽ tay, không dùng logo. Mạng 7 trục quanh nhân vật (`mang`) cho thấy đã tập tới đâu: viền trắng ngoài là đích, mảng xanh là số lần đã tập, không phải điểm chấm.
Vẽ trong `nhan-vat.js` theo một mã dáng ngắn, ví dụ `Dmdk_elmt` là tóc dài, có mái, màu đen, đeo kính, áo đen, mi dài, cười mỉm, bông tai. Người dùng tự chỉnh ở `#nhan-vat`. Link `?nv=Dmdk_elmt` mở sẵn dáng đó. Mã dáng chỉ tả nhân vật, không ghi tên hay mã nhân viên vào kho này.
Biểu tượng kỹ năng ở `bieu_tuong.py`.

## Lộ trình riêng
Link `?lo=21mkt` mở game theo lộ trình riêng: số 1 là chặng bắt đầu (1-3), số 2 là mức dựng (0 chưa, 1 đang học, 2 tự làm được), chữ 1 là kiểu bài hợp, chữ 2 là kiểu nên thử (m mẹo, s sản phẩm, t trend, n nghỉ ngơi, k kể chuyện, b bình phẩm, q làm quen, i đồ IoT). Chữ cuối là mục tiêu (t thu hút, c đúng chủ đề, g giữ chân, d đối thoại, n nhịp đăng). Trang chỉ biết 5 ký tự này, không biết người dùng là ai.

## Ảnh thật
Mỗi ý có 1 đến 3 ảnh thật nên chụp, viết ở `anh.py`. Dấu `*` là có người khác trong hình, trang tự nhắc xin phép. Không hướng dẫn tạo ảnh bằng AI.

## Trend theo ngày
Thêm ý vào `trend_ngay.py` (có mẫu ở đầu file) rồi chạy `tao_du_lieu.py`. Ý mới lên đầu loại Trend vui, có nhãn "Mới" 3 ngày, tự ẩn sau 7 ngày. Ai đã quay từ 3 video thì trend mới nhất thành nhiệm vụ hôm đó.

## Các màn
`#` nhân vật, `#nhan-vat` chỉnh nhân vật, `#chon` video hôm nay, một trang gồm 4 bước và từng cảnh kèm lời (mỗi ngày một video; 3 thể loại ở dưới nếu muốn kiểu khác), `#mã-ý`, `#mã-ý/canh` kịch bản, `#mã-ý/quay` làm từng bước, `#dong-may` nhận kỹ năng, `#tien-trinh` tiến trình tuần, `#xuong` hành trình 4 chặng, `#nhom/quay|dung|ai`, `#muc-tieu`, `#chu-de`, `#ho/thu_hut|chu_de|giu_chan|doi_thoai|nhip`, `#the/mã-thẻ`.

## Nhớ trên máy
Lưu ở `localStorage.kyt_luu`: `phim` các ý đã đóng máy theo thứ tự, `the` số lần làm thẻ dựng và AI, `do` tối đa 5 ý đang dở (bước `b`, thẻ dựng `d`, thẻ AI `a`). Sổ bản cũ (`xong`, `do[].i`) tự chuyển sang. Khung nhúng không lưu được trên máy thì truyền `luu: {doc, ghi}` để lưu chỗ khác.

## Nhớ theo người, đổi máy vẫn còn
`noi-luu.js`: app mở trang bằng `#ma=<mã>`, mỗi mã một ngăn riêng trên máy. Điền `LINK` (Apps Script của trainer) thì tiến trình lưu chung, hai máy tự gộp. `LINK` trống thì chỉ nhớ trên máy.

## Gắn vào app khác
Chèn `kho.css`, `nhan-vat.js`, `kho.js`, rồi gọi:

```js
KhoYTuong(theCanGan, duLieu, {ai: maNguoiDung, nv: maDangNhanVat}) // trong app; ai chỉ để chia ý, không gửi đi đâu
KhoYTuong(theCanGan, duLieu, {bam:true}) // trang riêng, mỗi ý có link riêng
```

Phần này không đọc thông tin của app và không gửi gì đi đâu.

## Quy tắc nội dung
- Kho này công khai: không tên PG, mã nhân viên, số điện thoại, mặt người thật.
- Không lặp kịch bản công ty giao. Không nói giá, quà, thông số.
- Hình minh hoạ tự vẽ, không chép video của người khác.

## Kỹ năng và kết quả

7 ô quanh nhân vật là kỹ năng PG tập. 5 mục phía trên là kết quả của kênh theo cách HO chấm (`ho.py`). Chạm một kết quả thì các kỹ năng tạo ra nó sáng lên (`nutCua`); mở một kỹ năng thì thấy nó giúp kết quả nào (`giupHo`).

## 4 nút bước (02/01/2027)

- Kịch bản, Quay, Gửi, Đăng bấm được ở trang lời và trên đầu màn quay. Bấm bước chưa tới là xem trước, không tính là đã làm.
- Hàng số trong bước Quay: quay cảnh nào trước cũng được. Cảnh đã quay nhớ ở `x.q`, bước đang đứng ở `x.b`.
- Lời: sửa ở `loi.py`; việc phải làm khác đi thì ghi ở `LAM` cùng file; hình đúng với thứ đang nói ở `HINH` trong `tao_du_lieu.py`. Chuyện riêng, con số, lời khách luôn nằm trong `[ngoặc vuông]`, không viết sẵn như chuyện thật.
- Nền quầy là hình vẽ theo từng chuỗi (`canhNen` trong `kho.js`). Trainer đã xem ảnh quầy thật dạng pixel và bỏ ngày 02/01/2027 vì không đẹp; đừng thêm lại `anh/quay`.
- `kiem-canh.js`: PG chọn các đoạn vừa quay, trang báo tối, quay ngang, tiếng nhỏ, lệch giữa các đoạn. Chạy trên máy PG, video không rời máy.
