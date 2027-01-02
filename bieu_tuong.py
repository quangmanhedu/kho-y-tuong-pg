"""Biểu tượng pixel của từng kỹ năng. Nhân vật vẽ trong nhan-vat.js, dùng chung bảng màu ở đó."""
# biểu tượng 9x9, viền đen tự thêm
BT=dict(
thu_hut='.........,..wwwww..,.wwwwwww.,wwwcccwww,wwcckccww,wwwcccwww,.wwwwwww.,..wwwww..,.........'.replace(',','/'),
chu_de='..rrrrr../.rwwwwwr./rwwrrrwwr/rwrwwwrwr/rwrwgwrwr/rwrwwwrwr/rwwrrrwwr/.rwwwwwr./..rrrrr..',
giu_chan='.rr...rr./rrrr.rrrr/rwrrrrrrr/rrrrrrrrr/rrrrrrrrr/.rrrrrrr./..rrrrr../...rrr.../....r....',
doi_thoai='wwwwww.../wwwwww.../wkwkww.../wwwwww.../.w.gggggg/...gggggg/...gkgkgg/...gggggg/.......g.',
nhip='.y.....y./rrrrrrrrr/rrrrrrrrr/wwwwwwwww/wxxwxxwww/wwwwwwwww/wxxwwwwww/wwwwwwwww/.........',
may='..yyyyy../..ycccy../..ycccy../..ycccy../..ycccy../..ycccy../..ycccy../..yykyy../..yyyyy..',
noi='wwwwwwwww/wwwwwwwww/wwkwkwkww/wwwwwwwww/wwwwwwwww/.www...../.ww....../.w......./.........',
mat='..ttttt../.ttttttt./.tssssst./.sksssks./.sssssss./.ssqqqss./..sssss../.xxxxxxx./xxxxxxxxx',
ke='........./rrrr.rrrr/rwwwrwwwr/rwywrwywr/rwwwrwwwr/rwywrwywr/rwwwrwwwr/rrrrrrrrr/.........',
phoi='........./.tt...tt./.ss...ss./.ss...ss./xxxx.oooo/xxxx.oooo/xxxx.oooo/.yy...yy./.........',
dung='wkwkwkwkw/kwkwkwkwk/........./yyyyyyyyy/ynnnnnnny/yyyyyyyyy/ynnnnyyyy/yyyyyyyyy/.........',
ai='....g..../....y..../.yyyyyyy./.yccyccy./.yccyccy./.yyyyyyy./.ykkkkky./.yyyyyyy./..y...y..',
chua_dau='y.......y/.y.....y./..y...y../...y.y.../....y..../...r.r.../.rr...rr./r.rr.rr.r/.rr...rr.',
mot_cho_sang='....g..../.g.....g./...ggg.../..ggggg../g.ggggg.g/..ggggg../...ggg.../.g.....g./....g....',
giu_do='wwwwwwwww/wccccccgw/wcccccccw/wcccxcccw/wcxxxxccw/wxxxxxxxw/wwwwwwwww/wkkkkkkww/wwwwwwwww',
noi_cau='gg.wwwwww/gg.wwwwww/........./gg.wwwwww/gg.wwwwww/........./gg.wwww../gg.wwww../.........',
noi_tay='.....ggg./....ggg../...ggg.../..gggggg./....ggg../...ggg.../..ggg..../..gg...../..g......',
mot_khoang='..yyy..../.ycccy.../ycwcccy../ycccccy../ycccccy../.ycccy.../..yyyuu../......uu./.......uu',
dung_y='........./yyyygyyyy/ynnygyccy/ynnygycgy/ynnygyccy/ynnygyxxy/ynnygyxxy/yyyygyyyy/.........',
tieng_deu='....y..g./...yy...g/yyyyy.g.g/yyyyy.g.g/yyyyy.g.g/yyyyy.g.g/...yy...g/....y..g./.........',
rut_gon='wwwwwwwww/wwwwwwwww/........./..ggggg../...ggg.../....g..../........./..wwwww../..wwwww..',
mo_dau='...ggg.../..ggggg../.gggwggg./.ggggwgg./.ggggggg./..ggggg../...yyy.../...yyy.../....y....',
giong_minh='...yyy.../...ycy.../...yyy.../.g.yyy.g./.g.yyy.g./.gg.y.gg./...ggg.../....g..../..ggggg..',
hoi_nguoc='..ccccc../.cc...cc./......cc./.....cc../....cc.../....cc.../........./....cc.../....cc...',
dong_khach='..uuuuu../.uuuuuuu./.usssssu./.sksssks./.sssssss./..sqqss../.ooooooo./ooooooooo/ooooooooo',
soat='xxxxxxxxx/xxxxxxxxx/xxxxxxwxx/xxxxxwwxx/xwxxwwxxx/.xwwwxxx./.xxwxxxx./..xxxxx../....x....',
chu_dang='wwwwwwwww/wwrrwrrww/wwrrrrrww/wwwrrrwww/wwwwrwwww/wwwwwwwww/.ww....../.w......./.........',
gop_y='....g..../....g..../...ggg.../ggggggggg/.ggggggg./..ggggg../..ggggg../.ggg.ggg./.g.....g.',
them_y='...lll.../...lll.../...lll.../lllllllll/lllllllll/lllllllll/...lll.../...lll.../...lll...')
def bieu(m):
    A=BT[m].split('/');assert len(A)==9 and all(len(r)==9 for r in A),m
    A=['.'*11]+['.'+r+'.' for r in A]+['.'*11]
    return [''.join('k' if A[j][i]=='.' and any(0<=i+a<11 and 0<=j+b<11 and A[j+b][i+a]!='.' for a,b in((1,0),(-1,0),(0,1),(0,-1))) else A[j][i] for i in range(11)) for j in range(11)]
def du_lieu():return {m:bieu(m) for m in BT}
