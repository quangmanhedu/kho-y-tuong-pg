# Kho ý tưởng quay video

Trang cho PG chọn ý tưởng rồi quay theo từng cảnh: https://quangmanhedu.github.io/kho-y-tuong-pg/

## Các file
- `tao_du_lieu.py`: nơi sửa và thêm ý tưởng. Chạy `python tao_du_lieu.py`, file tự kiểm rồi ghi ra `data/y-tuong.json`.
- `data/y-tuong.json`: toàn bộ nội dung.
- `kho.js`, `kho.css`: phần hiển thị, đóng gói riêng trong lớp `.kyt`.
- `index.html`: trang chạy độc lập.

## Các màn
Đi từ tổng quan đến chi tiết, mỗi màn một việc: chọn kiểu, chọn ý, xem qua, xem từng cảnh (nếu cần), quay.
Link: `#mã-kiểu`, `#mã-ý`, `#mã-ý/canh`, `#mã-ý/quay`. Thêm thông tin mới thì đặt vào đúng màn, không dồn lên màn đầu.

## Gắn vào app khác
Chèn `kho.css`, `kho.js`, rồi gọi:

```js
KhoYTuong(theCanGan, duLieu)            // trong app, khung nhúng
KhoYTuong(theCanGan, duLieu, {bam:true}) // trang riêng, mỗi ý có link riêng
```

Phần này không đọc thông tin của app và không gửi gì đi đâu.

## Quy tắc nội dung
- Kho này công khai: không tên PG, mã nhân viên, số điện thoại, mặt người thật.
- Không lặp kịch bản công ty giao. Không nói giá, quà, thông số.
- Hình minh hoạ tự vẽ, không chép video của người khác.
