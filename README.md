# Kho ý tưởng quay video

Trang cho PG chọn ý tưởng rồi quay theo từng cảnh: https://quangmanhedu.github.io/kho-y-tuong-pg/

## Các file
- `tao_du_lieu.py`: nơi sửa và thêm ý tưởng. Chạy `python tao_du_lieu.py`, file tự kiểm rồi ghi ra `data/y-tuong.json`.
- `loi.py`: lời thoại đầy đủ từng cảnh. Sửa lời ở đây. `[ngoặc vuông]` là chỗ PG thay bằng chuyện của mình, trang tô vàng.
- `y_moi.py`: các ý thêm sau, chia 4 nhóm: giới thiệu kênh, đời sống kể chuyện, bình phẩm, nói về sản phẩm. Ý theo dịp có ngày hết hạn `den`, quá ngày tự ẩn.
- `data/y-tuong.json`: toàn bộ nội dung.
- `kho.js`, `kho.css`: phần hiển thị, đóng gói riêng trong lớp `.kyt`.
- `index.html`: trang chạy độc lập.

## Các màn
Trang đầu: dòng chặng đang tập, 7 loại video, 2 ý. Ý 1 vừa sức (chặng đang tập), ý 2 khó hơn một chút. 3 video đầu chỉ đưa ý dưới 10 phút. Không khoá gì: bấm loại nào cũng quay được.
Chạm dòng chặng thì mở màn kỹ năng (`#ky-nang`): 5 kỹ năng, mỗi video tập 1–2 kỹ năng, chạm kỹ năng thì trang chọn 2 ý tập đúng kỹ năng đó.
Bấm "Xong" ở cuối thì cộng vào kỹ năng. Thanh đếm số video đã tập, không phải điểm chấm.
Chặng và kỹ năng tự tính trong `tao_du_lieu.py` (`CHANG`, `KY`, `ky_nang`, `chang`). Không có phạt, không xếp hạng.
Link khác: `#mã-ý`, `#mã-ý/canh`, `#mã-ý/quay`.

## Nhớ ý đang quay dở
Lưu trên máy người xem (`localStorage.kyt_luu`): tối đa 5 ý đang dở, tới cảnh mấy, và cặp ý đã đổi trong ngày. Bấm "Xong" ở màn cuối thì xoá khỏi danh sách. Khung nhúng không lưu được trên máy thì truyền `luu: {doc, ghi}` để lưu chỗ khác.

## Gắn vào app khác
Chèn `kho.css`, `kho.js`, rồi gọi:

```js
KhoYTuong(theCanGan, duLieu, {ai: maNguoiDung}) // trong app; ai chỉ để chia ý, không gửi đi đâu
KhoYTuong(theCanGan, duLieu, {bam:true}) // trang riêng, mỗi ý có link riêng
```

Phần này không đọc thông tin của app và không gửi gì đi đâu.

## Quy tắc nội dung
- Kho này công khai: không tên PG, mã nhân viên, số điện thoại, mặt người thật.
- Không lặp kịch bản công ty giao. Không nói giá, quà, thông số.
- Hình minh hoạ tự vẽ, không chép video của người khác.
