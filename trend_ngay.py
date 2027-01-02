"""Trend trainer quét mỗi ngày. Thêm ý mới lên ĐẦU danh sách dưới đây, rồi chạy: python tao_du_lieu.py
Ý ở đây tự vào loại Trend vui, lên đầu, có nhãn "Mới" trong 3 ngày, và tự ẩn sau số ngày ghi ở han.
Viết lại bằng lời của mình, không chép lời hay hình của video gốc, không ghi link hay tên kênh của người khác (trang này công khai).

    t('2027-01-03','ma-khong-dau','Tên video',1,1,10,[            # ngày quét, mã, tên, số người, có mặt 1/0, số phút quay
    ('mat',4,'Làm gì trong cảnh.','Lời nói nguyên câu.','Chữ trên hình'),
    ('tay',5,'Làm gì trong cảnh.','Lời nói nguyên câu.','')],
    'Câu hỏi cho người xem?','Điều cần nhớ trước khi quay.')      # kèm ảnh thật nên chụp ở anh.py; thêm han=14 nếu trend dài hơn 7 ngày
"""
import datetime
NGAY={}
def them(y):
    def t(ngay,*a,han=7):
        NGAY[a[0]]=ngay;y(a[0],'chuyen',*a[1:],den=str(datetime.date.fromisoformat(ngay)+datetime.timedelta(days=han)))
    # ---- dán ý mới ngay dưới dòng này ----
