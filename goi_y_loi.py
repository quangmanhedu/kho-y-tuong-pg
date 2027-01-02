"""Cách nói khác cho từng cảnh, ngoài lời chính. Mỗi dòng: số cảnh|cách nói. Cảnh nào cũng ghép được với cách nào của cảnh khác.
Tiêu chuẩn (KIEN_THUC.md), sai là báo lỗi ngay khi dựng: câu mở đầu dưới 20 chữ; nói kịp số giây của cảnh; không trùng lời chính."""
G={'dh-buoc-chan':'''
1|Bạn đoán một con số đi: đứng quầy hết ca, mình đi bao nhiêu bước?
1|[Bạn mình] bảo đứng quầy nhàn lắm. Mình cược [ly trà sữa], cuối ca xem số bước.
2|Mới vào ca, đồng hồ đang ở số này. Bạn nhớ giúp mình nhé.
2|Số lúc bắt đầu đây. Cuối ca mình xem lại.
3|Khách hỏi máy, mình đi lấy. Khách hỏi ốp, mình lại đi lấy.
3|Tưởng đứng yên, mà hết ra cửa lại vào kho.
4|Hết ca rồi. Giờ là [đọc số bước thật].
4|Khoan nhìn, chốt số của bạn đi. Rồi, [đọc số bước thật].
5|Thảo nào tối về chỉ muốn gác chân lên.
5|Còn bạn, một ngày đi bao nhiêu bước?
'''}
def gan(Y):
    T={v['ma']:v for v in Y};assert set(G)<=set(T),set(G)-set(T)
    for m,s in G.items():
        for l in s.strip().splitlines():
            i,t=l.split('|');c=T[m]['canh'][int(i)-1];n=len(t.split())
            assert c['noi'] and t!=c['noi'] and t not in c.get('khac',[]),(m,l)
            assert n<=c['giay']*4,(m,l,'nói không kịp',n,c['giay'])
            assert i!='1' or n<20,(m,l,'câu mở đầu dài')
            c.setdefault('khac',[]).append(t)
        assert all(len(c.get('khac',[]))==2 for c in T[m]['canh'] if c['noi']),(m,'mỗi cảnh có lời cần đúng 2 cách nói khác')
