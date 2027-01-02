"""5 mục tiêu cho kênh theo cách chấm của HO. Trainer chốt 02/01/2027: đây là MỤC ĐÍCH, còn kỹ năng vẫn là 7 ô quanh nhân vật. Mỗi thẻ quay, dựng, AI giúp đúng một mục tiêu.
mã, chữ trong link, tên, nghĩa là gì, HO nhìn vào đâu, làm gì để tốt hơn, các thẻ tập, dùng được cho mọi video"""
HO=[
('thu_hut','t','Thu hút','Người lướt qua chịu dừng lại xem.','lượt xem thường gặp của 10 video gần nhất','Câu đầu dưới 15 chữ: gọi đúng người cần xem, nói đúng điều họ đang lo. Cảnh kết quả đẹp nhất thì đưa lên đầu.',['mo_dau','mot_cho_sang','mot_khoang','mat','may','gop_y'],['mo_dau','mot_cho_sang','mot_khoang','gop_y']),
('chu_de','c','Đúng chủ đề','Kênh nhìn vào là biết nói về gì.','bao nhiêu phần video có nội dung OPPO, mốc đẹp là 8 trên 10','Chọn một chủ đề rồi giữ. Cứ 10 video thì 8 video đúng chủ đề, 2 video về con người bạn. Nhớ gắn hashtag khu vực.',['dung_y','soat'],['dung_y','soat']),
('giu_chan','g','Giữ chân','Người ta xem hết và bấm thích.','lượt thích và bình luận so với lượt xem','Mỗi video chỉ hứa một chuyện. Các cảnh ăn khớp nhau: sáng đều, tiếng đều, câu sau nối câu trước.',['noi_cau','tieng_deu','noi_tay','chua_dau','giu_do','rut_gon','noi','ke'],['tieng_deu','noi_cau','chua_dau','rut_gon']),
('doi_thoai','d','Đối thoại','Người xem bình luận, chia sẻ cho bạn bè.','bình luận và chia sẻ trên mỗi 1.000 lượt xem','Cuối video hỏi một câu dễ trả lời. Có bình luận thì trả lời sớm, trong 2 giờ càng tốt.',['chu_dang','giong_minh','hoi_nguoc','dong_khach','phoi'],['chu_dang','giong_minh']),
('nhip','n','Nhịp đăng','Đăng đều để người xem nhớ mình.','số video trong 14 ngày, chuẩn là 3 video mỗi tuần','Một tuần 3 video là đủ. Quay dư thì để dành cho hôm bận.',['them_y'],['them_y'])]
# ô kỹ năng nên tập trước cho từng mục tiêu (gắn nhãn ở màn nhân vật)
NEN=dict(thu_hut='mat',chu_de='noi',giu_chan='dung',doi_thoai='ke',nhip='may')
CHU_DE=['san_pham','meo','iot']
def du_lieu(ma_the):
    C=[t for h in HO for t in h[6]];assert len(C)==len(set(C)) and set(C)==set(ma_the),set(C)^set(ma_the)
    return dict(ho=[dict(ma=m,chu=c,ten=t,mo=n,do_=d,lam=l,the=x,chung=y,nen=NEN[m]) for m,c,t,n,d,l,x,y in HO],ho_chu_de=CHU_DE)
