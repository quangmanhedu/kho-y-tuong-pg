"""5 kỹ năng theo cách chấm của HO (trainer chốt 02/01/2027: chỉ dùng 5 kỹ năng này). Mỗi mẹo quay, dựng, AI thuộc đúng một kỹ năng.
mã, chữ trong link, tên, nghĩa là gì, HO nhìn vào đâu, làm gì để tốt hơn, các thẻ tập, dùng được cho mọi video"""
HO=[
('thu_hut','t','Thu hút','Người lướt qua chịu dừng lại xem.','lượt xem thường gặp của 10 video gần nhất','Câu đầu phải làm người ta tò mò. Hình đầu phải sáng, rõ mặt hoặc rõ máy.',['mo_dau','anh_bia','chinh_sang','mat','may','gop_y'],['mo_dau','anh_bia','chinh_sang','gop_y']),
('chu_de','c','Đúng chủ đề','Kênh nhìn vào là biết nói về gì.','bao nhiêu phần video có nội dung OPPO, mốc đẹp là 8 trên 10','Ưu tiên video Sản phẩm, Mẹo, Đồ IoT. Đăng nhớ gắn hashtag khu vực.',['chu_buoc','truoc_sau','phong_to','soat'],['soat']),
('giu_chan','g','Giữ chân','Người ta xem hết và bấm thích.','lượt thích và bình luận so với lượt xem','Bỏ đoạn thừa, mỗi cảnh một ý, để dành cái hay ở cuối.',['cat_thua','phu_de','cat_nhip','tieng_dong','rut_gon','noi','ke'],['cat_thua','phu_de','cat_nhip','rut_gon']),
('doi_thoai','d','Đối thoại','Người xem bình luận, chia sẻ cho bạn bè.','bình luận và chia sẻ trên mỗi 1.000 lượt xem','Cuối video hỏi một câu dễ trả lời. Có bình luận thì trả lời trong ngày.',['chu_dang','giong_minh','hoi_nguoc','dong_khach','hai_khung','phoi'],['chu_dang','giong_minh']),
('nhip','n','Nhịp đăng','Đăng đều để người xem nhớ mình.','số video trong 14 ngày, chuẩn là 3 video mỗi tuần','Một tuần 3 video là đủ. Quay dư thì để dành cho hôm bận.',['them_y'],['them_y'])]
CHU_DE=['san_pham','meo','iot']
def du_lieu(ma_the):
    C=[t for h in HO for t in h[6]];assert len(C)==len(set(C)) and set(C)==set(ma_the),set(C)^set(ma_the)
    return dict(ho=[dict(ma=m,chu=c,ten=t,mo=n,do_=d,lam=l,the=x,chung=y) for m,c,t,n,d,l,x,y in HO],ho_chu_de=CHU_DE)
