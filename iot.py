"""Ý quay về đồ IoT: đồng hồ, tai nghe, máy tính bảng, sạc (trainer 02/01/2027). Góc dùng hằng ngày, không lặp bài tập luyện của chiến dịch Watch 5.
Tính năng đã đối chiếu oppo.com/vn ngày 02/01/2027: OPPO Watch 5 (nghe gọi, mặt đồng hồ sáng tạo, giấc ngủ, điều khiển camera từ xa cần ColorOS 17), Enco Buds3 Pro (chạm 2, 3, giữ lâu; chụp ảnh; kết nối kép).
Mỗi ý: y(...) như tao_du_lieu.py, lời viết đủ ngay tại đây. ANH: ảnh thật nên chụp, dấu * là có người khác. VE: hình vẽ riêng."""
MA=[]
def them(y0):
    def y(ma,*a):MA.append(ma);y0(ma,'iot',*a)
    y('dh-nghe-goi','Tay bận, nghe điện thoại trên cổ tay',1,1,10,[
    ('mat',5,'Hai tay ôm hộp máy, điện thoại reo ở xa.','Hai tay đang bận mà điện thoại lại reo. Trước đây là mình bỏ lỡ luôn.','Hai tay đang bận'),
    ('can',5,'Quay gần đồng hồ hiện cuộc gọi, chạm nghe.','Giờ nó hiện ngay trên cổ tay. Mình chạm một cái là nghe.','Chạm là nghe'),
    ('mat',6,'Nói vào đồng hồ một câu thật.','Alo, em nghe đây. Dạ, chiều em rảnh, chị cứ ghé nhé.',''),
    ('mat',5,'Nhìn ống kính.','Nói thật là chỗ đông người thì hơi ngại, vì ai cũng nghe thấy. Còn lúc bận tay thì tiện lắm.','')],
    'Bạn hay lỡ cuộc gọi lúc nào nhất?','Kết nối đồng hồ với điện thoại trước. Nhờ đồng nghiệp gọi, không để lộ số.')
    y('dh-chup-tu-xa','Chụp cả nhóm, bấm bằng đồng hồ',2,1,15,[
    ('hai',4,'Dựng điện thoại lên kệ, hai người đứng xa.','Chụp cả nhóm mà không ai phải chạy. Xem nhé.','Không ai phải chạy'),
    ('can',5,'Quay gần đồng hồ đang hiện hình từ camera.','Trên đồng hồ thấy luôn khung hình của điện thoại. Ai bị cắt đầu là biết ngay.',''),
    ('doi',5,'Tạo dáng, một người chạm đồng hồ.','Xích vào một chút. Rồi, cười lên. Một, hai, ba.',''),
    ('anh',4,'Hiện tấm ảnh vừa chụp.','Đây, đủ người, không ai phải đứng ngoài.','Đủ người')],
    'Nhóm bạn có ai toàn phải cầm máy chụp không?','Điện thoại và đồng hồ phải lên ColorOS 17, có máy chưa hỗ trợ. Thử trước rồi mới quay.')
    y('dh-mat-anh','Đưa ảnh của mình lên mặt đồng hồ',1,0,15,[
    ('can',4,'Quay gần mặt đồng hồ đang để mặc định.','Mặt đồng hồ này đẹp, nhưng mà giống của mọi người.','Giống mọi người'),
    ('tay',6,'Mở ứng dụng trên điện thoại, chọn mặt đồng hồ sáng tạo.','Mình mở ứng dụng trên điện thoại, vào phần mặt đồng hồ, rồi chọn một tấm ảnh mình tự chụp.','Chọn ảnh của mình'),
    ('can',4,'Đồng hồ đổi sang ảnh mới.','Chờ một chút là nó hiện lên cổ tay.',''),
    ('can',4,'Xoay cổ tay cho bắt sáng.','Giờ thì không cái nào giống cái này nữa.','Của riêng mình')],
    'Bạn sẽ để ảnh gì lên đồng hồ?','Dùng ảnh bạn tự chụp: hoa, trời, con vật. Tên mục có thể khác tuỳ bản ứng dụng.')
    y('dh-ba-bo-do','Một đồng hồ, ba kiểu mặc',1,1,20,[
    ('mat',4,'Mặc áo đi làm, giơ cổ tay.','Một chiếc đồng hồ, mình thử với ba bộ đồ xem bộ nào hợp.','3 bộ đồ'),
    ('mat',4,'Đổi sang áo đi chơi.','Bộ thứ hai, đi chơi cuối tuần.','Đi chơi'),
    ('mat',4,'Đổi sang đồ thể thao.','Bộ thứ ba, đồ thể thao.','Thể thao'),
    ('can',5,'Quay gần đồng hồ, đổi mặt cho hợp màu áo.','Mẹo là đổi mặt đồng hồ cho cùng tông với áo. Nhìn khác hẳn.','Đổi mặt cho hợp')],
    'Bạn chọn bộ số mấy?','Đứng cùng một chỗ ở cả ba bộ thì ghép lại mới đẹp.')
    y('dh-buoc-chan','Bán điện thoại một ngày đi bao nhiêu bước?',1,1,15,[
    ('mat',5,'Đầu ca, giơ cổ tay.','Ai cũng bảo bán điện thoại là đứng một chỗ. Hôm nay mình đeo đồng hồ đếm thử.','Đếm thử một ngày'),
    ('can',4,'Quay số bước lúc đầu ca.','Đầu ca, số bước của mình là từng này.','Đầu ca'),
    ('di',5,'Đi lại quanh quầy, lấy máy, lau kệ.','Lấy máy, cất máy, ra cửa, vào kho. Cứ thế cả ngày.',''),
    ('can',4,'Quay số bước lúc cuối ca.','Cuối ca, [đọc số bước thật]. Bạn đoán có trúng không?','Cuối ca'),
    ('mat',4,'Nhìn ống kính, đấm đấm vào chân.','Bảo sao tối về cái chân nó biểu tình.','')],
    'Đoán xem nghề của bạn một ngày đi bao nhiêu bước?','Đọc đúng số trên đồng hồ, không làm tròn cho đẹp.')
    y('dh-dem-qua-ngu','Đêm qua mình ngủ thế nào?',1,1,10,[
    ('mat',4,'Ngáp, cầm ly nước.','Mình cứ tưởng đêm qua ngủ ngon lắm.','Tưởng ngủ ngon'),
    ('can',6,'Quay gần báo cáo giấc ngủ.','Mở đồng hồ ra xem thì ngủ được [số giờ thật], mà thức giấc tận [số lần].','Báo cáo giấc ngủ'),
    ('mat',6,'Nghĩ một chút rồi nói.','Nghĩ lại thì đúng, tối qua mình lướt điện thoại tới khuya. Tối nay cất máy sớm, mai khoe lại.',''),
    ('mat',4,'Nhìn ống kính.','Xem để biết thôi nhé, thấy mệt lâu ngày thì nên đi khám.','')],
    'Đêm qua bạn ngủ được mấy tiếng?','Đồng hồ không phải thiết bị y tế. Không nói nó chữa hay phát hiện bệnh.')
    y('dh-chi-xem-gio','Đồng hồ thông minh chỉ để xem giờ?',1,1,10,[
    ('mat',5,'Nhún vai.','Nhiều bạn bảo mình: điện thoại có giờ rồi, đeo đồng hồ làm gì?','Đeo làm gì?'),
    ('can',5,'Cho xem đồng hồ báo cuộc gọi.','Mình dùng nhiều nhất là xem ai gọi mà không phải móc điện thoại ra.','1. Xem ai gọi'),
    ('can',5,'Cho xem số bước hoặc giấc ngủ.','Thứ hai là xem hôm nay mình đi được bao nhiêu, ngủ được mấy tiếng.','2. Xem mình đi, ngủ'),
    ('mat',5,'Nhìn ống kính.','Còn nếu bạn chỉ cần xem giờ thật, thì chưa cần mua đâu.','Nói thật')],
    'Bạn đeo đồng hồ để làm gì?','Nói đúng việc bạn dùng hằng ngày. Không chê đồng hồ thường.')
    y('dh-hop-voi-ai','Ai nên đeo đồng hồ thông minh?',1,1,10,[
    ('mat',4,'Cầm đồng hồ lên.','Ba kiểu người này mình thấy đeo là hợp.','3 kiểu người'),
    ('mat',5,'Giơ một ngón.','Một là hay bận tay: nấu ăn, bế con, khuân đồ.','1. Hay bận tay'),
    ('mat',5,'Giơ hai ngón.','Hai là hay quên: quên đi lại, quên đi ngủ, cần có cái nhắc.','2. Hay quên'),
    ('mat',5,'Giơ ba ngón.','Ba là đang tập đi bộ, chạy bộ, muốn biết mình đi tới đâu.','3. Đang tập'),
    ('mat',5,'Cười.','Còn bạn nào ngại đeo đồ trên tay thì thôi, đừng cố.','')],
    'Bạn thuộc kiểu số mấy?','Nói về thói quen dùng, chưa cần nói giá.')
    y('tn-ba-kieu-cham','Tai nghe: chạm mấy lần thì làm gì?',1,0,10,[
    ('can',4,'Quay gần tai nghe đang đeo hoặc trên tay.','Có tai nghe rồi mà cứ phải rút điện thoại ra để chuyển bài?','Khỏi rút điện thoại'),
    ('can',4,'Chạm hai lần.','Chạm hai lần là sang bài. Có người gọi thì chạm hai lần là nghe.','2 lần: sang bài, nghe máy'),
    ('can',4,'Chạm ba lần.','Chạm ba lần là quay lại bài trước.','3 lần: bài trước'),
    ('can',4,'Giữ lâu.','Còn giữ lâu là chỉnh to nhỏ.','Giữ: to nhỏ'),
    ('tay',5,'Mở phần cài đặt tai nghe trên điện thoại.','Không quen thì vào phần chức năng tai nghe mà đổi lại theo ý mình.','Đổi theo ý mình')],
    'Bạn hay chạm nhầm kiểu nào?','Cách chạm này của Enco Buds3 Pro. Tai nghe khác thì thử trước rồi sửa lời.')
    y('tn-chup-anh','Chạm tai nghe để chụp ảnh',1,1,10,[
    ('mat',4,'Dựng điện thoại, đứng ra xa.','Đi một mình mà muốn có ảnh đẹp thì làm sao?','Đi một mình'),
    ('tay',5,'Mở máy ảnh, dựng điện thoại chắc chắn.','Dựng điện thoại lên, mở máy ảnh, rồi đeo tai nghe vào.','Dựng máy, đeo tai nghe'),
    ('mat',5,'Tạo dáng, chạm tai nghe hai lần.','Đứng vào chỗ đẹp, tạo dáng, chạm tai nghe hai lần.','Chạm 2 lần'),
    ('anh',4,'Hiện tấm vừa chụp.','Xong rồi. Không cần nhờ ai, cũng không phải chạy.','Khỏi nhờ ai')],
    'Bạn hay nhờ ai chụp ảnh cho mình?','Dùng Enco Buds3 Pro với điện thoại OPPO, tính năng nằm trong phần chức năng tai nghe. Thử trước.')
    y('tn-hai-may','Một tai nghe, hai máy cùng lúc',1,0,15,[
    ('hai',5,'Để hai máy cạnh nhau, một máy phát phim.','Đang xem phim trên máy này mà máy kia có người gọi. Đổi tai nghe kiểu gì cho kịp?','Đổi sao kịp?'),
    ('tay',6,'Mở chức năng tai nghe, bật kết nối hai thiết bị.','Mình vào phần chức năng tai nghe, bật kết nối hai thiết bị lên.','Bật kết nối kép'),
    ('hai',5,'Máy kia đổ chuông, chạm tai nghe để nghe.','Giờ máy kia reo, mình chạm tai nghe là nghe được luôn.',''),
    ('can',4,'Quay gần tai nghe.','Xong cuộc gọi lại quay về xem phim tiếp.','Xem tiếp')],
    'Bạn đang dùng mấy máy một lúc?','Thử trước bằng hai máy mẫu. Có cặp máy chuyển chậm hơn, cứ nói đúng như vậy.')
    y('tn-cho-on','Đeo tai nghe gọi giữa chỗ ồn',2,1,15,[
    ('di',4,'Lia một vòng chỗ ồn.','Chỗ này ồn thế này, gọi bằng tai nghe thì bên kia có nghe không?','Ồn thật'),
    ('mat',5,'Đeo tai nghe, gọi cho đồng nghiệp.','Alo, nghe mình nói gì không? Mình đang đứng ngoài đường.',''),
    ('doi',6,'Đồng nghiệp kể lại đúng những gì nghe được.','[Nói đúng những gì đồng nghiệp nghe được, rõ hay không rõ.]','Bên kia nghe được gì?'),
    ('mat',4,'Nhìn ống kính.','Kết quả thật đấy, mình không cắt gì hết.','Không cắt')],
    'Bạn hay gọi điện ở chỗ nào ồn nhất?','Nghe sao nói vậy. Đứng trên vỉa hè, không đứng dưới lòng đường.')
    y('tn-ket-noi-lan-dau','Kết nối tai nghe lần đầu',1,0,10,[
    ('can',4,'Quay hộp tai nghe trên tay.','Tai nghe mới mua về, kết nối lần đầu thế này.','Lần đầu'),
    ('can',4,'Mở nắp hộp, để cạnh điện thoại.','Bật Bluetooth trên điện thoại, rồi mở nắp hộp để sát bên.','Mở nắp, để sát bên'),
    ('tay',4,'Chạm kết nối khi bảng hiện lên.','Máy hỏi có kết nối không, mình chạm vào.','Chạm kết nối'),
    ('tay',5,'Chỉ vào số pin của tai nghe và hộp.','Xong. Ở đây xem được tai nghe với hộp còn bao nhiêu pin.','Xem pin ở đây')],
    'Lần đầu kết nối bạn có bị kẹt không?','Xoá tai nghe khỏi máy mẫu trước khi quay thì mới hiện như lần đầu.')
    y('tn-goi-khong-nghe','Đeo tai nghe ở quầy, ai gọi cũng không nghe',2,1,15,[
    ('mat',4,'Đeo tai nghe, lắc lư lau máy.','Đang vắng khách, bật bài mình thích đã.','Vắng khách'),
    ('doi',4,'Khách đứng sau gọi mấy lần.','Em ơi. Em gì ơi. Em ơi!',''),
    ('doi',5,'Quay lại, giật mình.','Ôi, em xin lỗi! Anh chị đứng đây lâu chưa ạ?','Giật mình'),
    ('mat',5,'Cất tai nghe vào hộp, nói nhỏ.','Bài học hôm nay: tai nghe hay quá cũng khổ. Đi làm thì cất vào hộp.','')],
    'Bạn đã bao giờ đeo tai nghe mà lỡ chuyện gì chưa?','Khách do đồng nghiệp đóng. Chỉ quay lúc vắng.')
    y('pad-ba-viec','Máy tính bảng ở nhà dùng vào ba việc gì?',1,0,15,[
    ('ban',4,'Máy tính bảng trên bàn ăn.','Nhà mình có một cái máy tính bảng, mà cả nhà ai cũng dùng.','Cả nhà dùng'),
    ('can',5,'Mở công thức nấu ăn, dựng trong bếp.','Sáng thì để trong bếp, mở công thức nấu ăn. Chữ to, đứng xa vẫn đọc được.','1. Nấu ăn'),
    ('can',5,'Mở phim hoặc gọi video.','Tối thì gọi video cho người ở xa, cả nhà ngồi chung một khung hình.','2. Gọi về nhà'),
    ('can',5,'Chia đôi màn hình, vừa đọc vừa ghi.','Lúc rảnh thì chia đôi màn hình, một bên xem, một bên ghi chép.','3. Vừa xem vừa ghi')],
    'Nhà bạn dùng máy tính bảng làm gì nhiều nhất?','Dùng máy mẫu cũng được. Không để lộ mặt người đang gọi nếu chưa hỏi.')
    y('pad-cho-con','Cho con mượn máy tính bảng, bật gì trước?',1,1,10,[
    ('mat',5,'Cầm máy tính bảng, làm mặt lo.','Đưa máy cho con mượn mười phút, mà quay lại đã hai tiếng rồi.','10 phút thành 2 tiếng'),
    ('tay',6,'Mở phần dành cho trẻ em trong cài đặt.','Trước khi đưa, mình vào cài đặt, tìm phần dành cho trẻ em.','Tìm phần trẻ em'),
    ('tay',6,'Chọn app được mở và thời gian dùng.','Chọn app nào con được mở, và dùng trong bao lâu.','Chọn app, chọn giờ'),
    ('mat',5,'Nhìn ống kính.','Xong thì đưa máy, rồi vẫn ngồi cạnh con nhé. Máy không trông con thay mình được.','')],
    'Nhà bạn cho con dùng máy bao lâu một ngày?','Không quay trẻ em. Tên mục mỗi máy có thể khác, thử trước.')
    y('sac-nguoc','Điện thoại sạc được cho tai nghe?',1,0,10,[
    ('can',4,'Quay tai nghe báo hết pin.','Đang ở ngoài đường mà tai nghe hết pin.','Tai nghe hết pin'),
    ('can',5,'Nối dây từ điện thoại sang hộp tai nghe.','Mình lấy dây sạc nối từ điện thoại sang hộp tai nghe.','Nối dây'),
    ('tay',5,'Cho thấy máy báo đang sạc ra ngoài.','Điện thoại nhường pin cho tai nghe. Nhìn đây, nó báo đang sạc.','Đang sạc'),
    ('can',5,'Để hai món cạnh nhau.','Chữa cháy thôi nhé, xong rồi nhớ sạc lại cho điện thoại.','Chữa cháy thôi')],
    'Bạn hay quên sạc món nào nhất?','Chỉ máy có sạc ngược mới làm được. Thử đúng máy mẫu đó trước khi quay.')
    y('iot-trong-tui','Ba món công nghệ trong túi mình đi làm',1,1,10,[
    ('mat',4,'Giơ chiếc túi lên.','Mở túi đi làm của mình xem có gì nhé.','Trong túi có gì?'),
    ('can',5,'Lấy tai nghe ra.','Món một, tai nghe. Trên đường đi làm mà không có là buồn lắm.','1. Tai nghe'),
    ('can',5,'Giơ đồng hồ trên tay hoặc lấy ra.','Món hai, đồng hồ. Đeo để biết ai gọi lúc đang bận tay.','2. Đồng hồ'),
    ('can',5,'Lấy dây sạc ra.','Món ba là cái này, dây sạc. Quên gì thì quên, không quên được nó.','3. Dây sạc')],
    'Trong túi bạn có món gì không thể thiếu?','Lấy đồ bạn dùng thật. Cất giấy tờ, thẻ trước khi quay.')
    y('iot-doan-do','Nhắm mắt sờ, đoán món gì',2,1,15,[
    ('doi',4,'Một người bịt mắt, một người đưa đồ.','Luật chơi: nhắm mắt, sờ, đoán. Sai thì mua nước cho cả quầy.','Sai là mua nước'),
    ('doi',5,'Đưa hộp tai nghe.','Tròn tròn, trơn trơn... Hộp tai nghe!','Món 1'),
    ('doi',5,'Đưa đồng hồ.','Có dây, có mặt vuông vuông. Đồng hồ!','Món 2'),
    ('doi',6,'Đưa củ sạc hoặc món khó.','Cái gì nặng nặng thế này? Thôi, mình chịu. Mở mắt được chưa?','Món 3: khó')],
    'Bạn đoán được mấy món?','Ngồi vững rồi chơi. Đặt khăn bên dưới để đồ không rơi.')
    y('iot-khach-hay-hoi','Mua tai nghe hay đồng hồ trước?',1,1,10,[
    ('mat',5,'Hai tay cầm hai món.','Khách hay hỏi mình: chỉ mua được một món thì mua tai nghe hay đồng hồ?','Chọn một thôi'),
    ('can',5,'Giơ tai nghe.','Hay nghe nhạc, hay gọi điện, đi xe buýt đi học thì lấy tai nghe trước.','Hay nghe, hay gọi'),
    ('can',5,'Giơ đồng hồ.','Còn hay bận tay, hay đi bộ, hay quên giờ giấc thì lấy đồng hồ.','Hay bận tay'),
    ('mat',5,'Nhìn ống kính.','Chưa biết chọn thì ra quầy đeo thử cả hai. Thử không mất gì.','Thử trước đã')],
    'Là bạn thì bạn chọn món nào?','Hỏi thói quen của khách trước, đừng nói giá trong video.')
ANH_IOT='''
dh-nghe-goi: Bạn đeo OPPO Watch 5 lúc đang bận tay ở quầy|Màn hình đồng hồ hiện cuộc gọi, che số
dh-chup-tu-xa: *Tấm ảnh nhóm chụp bằng đồng hồ|Màn hình đồng hồ lúc đang canh khung hình
dh-mat-anh: Tấm ảnh bạn tự chụp để đưa lên đồng hồ|Cổ tay bạn đeo đồng hồ với ảnh đó
dh-ba-bo-do: Bạn đeo OPPO Watch 5 với ba bộ đồ thật của mình
dh-buoc-chan: Màn hình số bước đầu ca|Màn hình số bước cuối ca|Bạn đeo đồng hồ ở quầy
dh-dem-qua-ngu: Màn hình báo cáo giấc ngủ thật của bạn
dh-chi-xem-gio: Bạn đeo OPPO Watch 5 ở quầy|Màn hình bạn hay mở nhất trên đồng hồ
dh-hop-voi-ai: Bạn đeo đồng hồ lúc nấu ăn hoặc khuân đồ|Bạn đeo đồng hồ lúc đi bộ
tn-ba-kieu-cham: Bạn đeo tai nghe Enco Buds3 Pro|Tai nghe và hộp trên bàn
tn-chup-anh: Tấm ảnh bạn tự chụp bằng cách chạm tai nghe|Chỗ bạn dựng điện thoại
tn-hai-may: Tai nghe đặt giữa hai máy|Bạn đeo tai nghe, tay cầm Reno17
tn-cho-on: Chỗ ồn thật bạn đang đứng|*Đồng nghiệp đang nghe máy
tn-ket-noi-lan-dau: Hộp tai nghe mở nắp cạnh Reno17
tn-goi-khong-nghe: *Bạn và đồng nghiệp đóng vai khách
pad-ba-viec: Máy tính bảng dựng trong bếp nhà bạn|Bàn học hoặc bàn làm việc có máy tính bảng
pad-cho-con: Màn hình phần dành cho trẻ em|Bạn cầm máy tính bảng
sac-nguoc: Điện thoại đang nối dây sạc cho tai nghe|Màn hình báo đang sạc ra ngoài
iot-trong-tui: Ba món thật trong túi bạn, xếp ra bàn|Bạn đeo túi đi làm
iot-doan-do: *Hai bạn đang chơi đoán đồ ở quầy
iot-khach-hay-hoi: Bạn một tay cầm tai nghe, một tay cầm đồng hồ|*Khách đang đeo thử ở quầy
'''
VE={**{m:{'can':'dongho'} for m in 'dh-nghe-goi dh-chup-tu-xa dh-mat-anh dh-ba-bo-do dh-buoc-chan dh-dem-qua-ngu dh-chi-xem-gio'.split()},**{m:{'can':'tainghe'} for m in 'tn-ba-kieu-cham tn-hai-may tn-ket-noi-lan-dau sac-nguoc iot-trong-tui iot-khach-hay-hoi'.split()},'pad-ba-viec':{'can':'bang','ban':'bang'},'pad-cho-con':{'tay':'bang'}}
