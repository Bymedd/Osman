/* ========================================
   Dönemler 10–18: İslamiyet, Selçuklular ve
   Cihan Devletleri
   ======================================== */

window.PERIODS = window.PERIODS || [];

window.PERIODS.push(
{
    id: 10, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Satuk Buğra Han",
        role: "Karahanlı hükümdarı, öl. 955",
        note: "Artuç'taki türbesi; hükümdarın anıtsal mirası.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Tomb_of_Sultan_Satuk_Bughra_Khan_%2827778560748%29.jpg/960px-Tomb_of_Sultan_Satuk_Bughra_Khan_%2827778560748%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Tomb_of_Sultan_Satuk_Bughra_Khan_(27778560748).jpg",
        credit: "Wikimedia Commons · CC BY 2.0 · David Stanley",
        w: 1024, h: 768
    },
    title: "Karahanlılar",
    dates: "840 – 1212",
    tag: "Güçlü tarihî kanıt",
    lead: "İslamiyet'i devlet dini olarak benimseyen ilk büyük Türk hanedanı.",
    body: [
        "840'ta Karluk boylarının öncülüğünde kurulan Karahanlı Devleti, Kaşgar ve Balasagun merkezli bir hanedan olarak ortaya çıktı. Satuk Buğra Han döneminde (10. yüzyıl) İslamiyet hanedan içinde yayıldı.",
        "999'da Buhara'nın alınmasıyla Maveraünnehir denetimi güçlendi. Türkçe, İslamî kültürle birlikte yazı dili hâline geldi: Yusuf Has Hacib'in Kutadgu Bilig'i (1069–70) ve Kâşgarlı Mahmud'un Divânü Lügati't-Türk'ü (1072–74) bu dönemin eserleridir.",
        "1042'de hanedan doğu ve batı kollarına ayrıldı. Karahanlılar 1212'de Harezmşahlar tarafından ortadan kaldırıldı; ancak Türk-İslam edebiyat ve devlet geleneğine etkileri kalıcı oldu."
    ],
    facts: [
        "Kutadgu Bilig 1069–70'te yazıldı.",
        "Divânü Lügati't-Türk 1072–74'te tamamlandı.",
        "Devlet 1042'de doğu ve batı olarak bölündü."
    ],
    camera: { lon: 74, lat: 42, span: 50 },
    places: ["kasgar", "balasagun", "semerkant", "buhara"],
    events: ["talas"],
    realm: {
        label: "Karahanlı Devleti (yaklaşık)",
        note: "Sınırlar dönem içinde değişti.",
        polygons: [[[62,45],[72,45],[80,44],[83,38],[76,36],[67,37],[61,40]]]
    },
    migrations: []
},
{
    id: 11, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Sultan Mahmud",
        role: "Gazneli hükümdarı, 998–1030",
        note: "14. yüzyıl minyatüründe fil üzerinde; sonradan yapılmış tasvir.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Mahmud_of_Ghazni_on_an_elephant.jpg/960px-Mahmud_of_Ghazni_on_an_elephant.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Mahmud_of_Ghazni_on_an_elephant.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 1784, h: 1374
    },
    title: "Gazneliler",
    dates: "977 – 1186",
    tag: "Güçlü tarihî kanıt",
    lead: "Afganistan merkezli Türk sultanlığı, Hindistan'a uzanan seferlerle büyüdü.",
    body: [
        "Gazne merkezli devlet, Sebüktekin'in 977'de yönetimi almasıyla güçlü bir sultanlığa dönüştü. Gazneli Mahmud (998–1030) döneminde Horasan, Afganistan ve kuzey Hindistan'ı kapsayan geniş bir alanda hâkimiyet kuruldu.",
        "Saray, Biruni ve Firdevsi gibi bilgin ve şairleri himaye etti; Gazne bir kültür merkezi hâline geldi. Hindistan seferleri ganimet ve ticaret getirdi, ancak kalıcı yönetim kurmakta sınırlı kaldı.",
        "1040'ta Dandanakan'da Selçuklulara yenilen Gazneliler, Horasan'ı kaybetti ve bölgesel bir güce dönüştü. 1186'da Gurlular tarafından yıkıldı."
    ],
    facts: [
        "Gazneli Mahmud 998–1030 arasında hüküm sürdü.",
        "Biruni ve Firdevsi sarayda himaye gördü.",
        "1040 Dandanakan yenilgisi gerilemeyi başlattı."
    ],
    camera: { lon: 68, lat: 33, span: 46 },
    places: ["gazne", "lahor", "nisabur", "merv"],
    events: [],
    realm: {
        label: "Gazneli Devleti (yaklaşık)",
        note: "Hindistan'da kalıcı sınırlar oluşmadı.",
        polygons: [[[60,37],[70,37],[74,33],[72,28],[66,26],[60,30]]]
    },
    migrations: [
        { label: "Gazneli seferleri (Hindistan yönü)", note: "Sefer güzergâhları dönemsel olarak değişti.",
          path: [[68,33],[72,31],[75,29],[77,28]] }
    ]
},
{
    id: 12, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Tuğrul Bey",
        role: "Büyük Selçuklu Devleti'nin ilk sultanı, 1037–1063",
        note: "Topkapı Sarayı minyatürü; 14. yüzyıl tasviri.",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_%28304_B%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_(304_B).jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 783, h: 1103
    },
    title: "Büyük Selçuklu Devleti",
    dates: "1037 – 1194",
    tag: "Güçlü tarihî kanıt",
    lead: "Horasan'dan Anadolu'ya uzanan ilerleyiş, Türk tarihinin yönünü değiştirdi.",
    body: [
        "Tuğrul ve Çağrı Beyler, 1037'de Nişabur çevresinde Selçuklu hâkimiyetini kurdular; 1040 Dandanakan zaferi Gazneli üstünlüğüne son verdi. 1055'te Tuğrul Bey Bağdat'a girerek Abbasi halifesinin koruyucusu oldu.",
        "Alp Arslan'ın 1071 Malazgirt zaferi Bizans'ı sarsarken, Melikşah döneminde devlet en geniş sınırlarına ulaştı. Nizamülmülk'ün kurduğu Nizamiye medreseleri, devlet teşkilatı ve ilmî hayatı yeniden biçimlendirdi.",
        "1141 Katvan yenilgisi ve iç taht kavgaları devleti zayıflattı. 1194'te Harezmşahlar son Selçuklu sultanını ortadan kaldırdı; ancak Anadolu'da kurulan Selçuklu kolu yaşamaya devam etti."
    ],
    facts: [
        "Malazgirt Savaşı 1071'de yapıldı.",
        "Nizamiye medreseleri bu dönemde kuruldu.",
        "Devlet 1194'te Harezmşahlar tarafından sona erdirildi."
    ],
    camera: { lon: 58, lat: 36, span: 56 },
    places: ["merv", "nisabur", "isfahan", "bagdat", "malazgirt"],
    events: ["malazgirt"],
    realm: {
        label: "Büyük Selçuklu Devleti (yaklaşık)",
        note: "Batıda Anadolu'ya uzanan etki alanı.",
        polygons: [[[45,40],[58,42],[70,41],[74,36],[66,31],[52,30],[44,34]]]
    },
    migrations: [
        { label: "Selçuklu ilerleyişi: Horasan'dan Anadolu'ya", note: "Göçebe grupların ve ordunun yaklaşık yönü.",
          path: [[62,38],[52,36],[44,35],[36,38]] }
    ]
},
{
    id: 13, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "I. Alâeddin Keykubad",
        role: "Anadolu Selçuklu sultanı, 1220–1237",
        note: "Alanya'daki heykeli; modern, temsilî bir tasvir.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Al%C3%A2eddin_Keykubad_%28Alanya%29.jpg/960px-Al%C3%A2eddin_Keykubad_%28Alanya%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Al%C3%A2eddin_Keykubad_(Alanya).jpg",
        credit: "Wikimedia Commons · CC BY-SA 3.0 · Kiss Tamás",
        w: 2848, h: 1707
    },
    title: "Anadolu Selçuklu Devleti",
    dates: "1077 – 1308",
    tag: "Güçlü tarihî kanıt",
    lead: "Anadolu'da Türk yurdu kurumsallaştı; kervansaray ve medrese ağı doğdu.",
    body: [
        "1077'de Süleyman Şah tarafından kurulan Anadolu Selçuklu Devleti, İznik'i ilk başkent yaptı; 1097'de Konya'ya taşındı. 1176 Miryokefalon zaferi, Bizans'ın Anadolu'yu geri alma umudunu büyük ölçüde sona erdirdi.",
        "I. Alâeddin Keykubad döneminde (1220–1237) devlet zirveye ulaştı: Alanya ve Sinop limanları alındı, kervansaraylar ve tersaneler kuruldu. Ticaret yolları güvenlik altına alındı, Konya ve Kayseri büyük kültür merkezleri oldu.",
        "1243 Kösedağ yenilgisi Moğol hâkimiyetini getirdi; merkezî otorite çözüldü. 1308'de devlet fiilen sona erdi ve Anadolu'da Türk beylikleri dönemi başladı."
    ],
    facts: [
        "Başkent 1097'de Konya'ya taşındı.",
        "Miryokefalon 1176'da kazanıldı.",
        "Kösedağ (1243) Moğol hâkimiyetini başlattı."
    ],
    camera: { lon: 33, lat: 38.5, span: 28 },
    places: ["konya", "kayseri", "sivas", "erzurum"],
    events: ["miryokefalon", "kosedag"],
    realm: {
        label: "Anadolu Selçuklu Devleti (yaklaşık)",
        note: "Kıyılar ve sınır bölgeleri dönemsel olarak el değiştirdi.",
        polygons: [[[27,41],[33,42],[40,41],[44,40],[43,37],[36,36],[30,37]]]
    },
    migrations: []
},
{
    id: 14, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Celaleddin Harezmşah",
        role: "Harezmşahların son hükümdarı, 1220–1231",
        note: "Hint-İran minyatüründe İndus'u geçerken.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg/960px-Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river%2C_escaping_Chinggis_Khan_and_his_army.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river,_escaping_Chinggis_Khan_and_his_army.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 1610, h: 2500
    },
    title: "Harezmşahlar",
    dates: "1077 – 1231",
    tag: "Güçlü tarihî kanıt",
    lead: "Orta Asya'nın son büyük yerleşik Türk devleti, Moğol istilasıyla yıkıldı.",
    body: [
        "Harezm valiliğinden doğan hanedan, 12. yüzyıl sonunda İran ve Maveraünnehir'e yayıldı. 1194'te son Büyük Selçuklu sultanını yenerek bölgenin en güçlü devleti hâline geldi.",
        "Alâeddin Muhammed döneminde sınırlar genişledi; ancak 1219'da başlayan Moğol istilası karşısında direniş örgütlenemedi. Buhara, Semerkant ve Merv büyük yıkım gördü.",
        "Celâleddin Harezmşah, 1231'e kadar direnişi sürdürdüyse de devleti yeniden kuramadı. Bu yıkım, Orta Asya'nın demografik ve kültürel yapısını derinden etkiledi."
    ],
    facts: [
        "1194'te Büyük Selçuklu Devleti'ni sona erdirdi.",
        "Moğol istilası 1219'da başladı.",
        "Celâleddin Harezmşah 1231'e kadar direndi."
    ],
    camera: { lon: 61, lat: 39, span: 44 },
    places: ["hive", "semerkant", "merv", "tebriz"],
    events: [],
    realm: {
        label: "Harezmşah Devleti (yaklaşık)",
        note: "Sınırlar hızla değişti; yaklaşık gösterim.",
        polygons: [[[52,45],[62,46],[70,44],[73,38],[66,34],[55,36],[51,40]]]
    },
    migrations: [
        { label: "Moğol istilası (1219–1221)", note: "İstila yönü; tek bir ordu hattı değildir.",
          path: [[75,48],[68,45],[62,41],[58,37]] }
    ]
},
{
    id: 15, era: "İSLAMİYET VE SELÇUKLULAR",
    figure: {
        kicker: "Beyliğin mirası",
        person: "Mengücek Beyliği",
        role: "Divriği, 12.–13. yy",
        note: "Divriği Ulu Camii taç kapısı; beyliğin mimari mirası.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Divrigi_mosque_detail003.jpg/960px-Divrigi_mosque_detail003.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Divrigi_mosque_detail003.jpg",
        credit: "Wikimedia Commons · CC BY-SA 4.0 · Dosseman",
        w: 1050, h: 1600
    },
    title: "Türk Beylikleri",
    dates: "1080 – 1300",
    tag: "Güçlü tarihî kanıt",
    lead: "Dağınık beylikler, Anadolu'da yeni bir siyasi çoğulluk ve kültür üretti.",
    body: [
        "Anadolu Selçuklularının zayıflamasıyla birlikte Danişmendliler, Saltuklular ve Mengücekliler gibi ilk beyliklerin ardından Karamanoğulları, Germiyanoğulları, Aydınoğulları, Saruhanoğulları, Menteşeoğulları ve Osmanoğulları sahneye çıktı.",
        "Beylikler, yerel yönetim ve imar faaliyetleriyle Anadolu'nun Türkleşmesini kalıcılaştırdı. Türkçe, bu dönemde edebiyat ve devlet dilinde daha güçlü biçimde kullanılmaya başlandı.",
        "Beyliklerin rekabeti, birinin diğerlerini zamanla kendi çatısı altında toplamasıyla sonuçlandı. Osmanlı Beyliği, coğrafi konumu ve esnek ittifak politikası sayesinde bu yarıştan öne çıktı."
    ],
    facts: [
        "İlk beylikler 11. yüzyılın sonunda kuruldu.",
        "Türkçe edebiyat bu dönemde güçlendi.",
        "Osmanlı Beyliği 14. yüzyılda birleştirici güç oldu."
    ],
    camera: { lon: 33, lat: 39, span: 28 },
    places: ["konya", "bursa", "kayseri", "erzurum"],
    events: [],
    realm: {
        label: "Anadolu beylikleri (yaklaşık)",
        note: "Siyasi parçalanma nedeniyle tek sınır çizilemez.",
        polygons: [[[27,41],[36,42],[44,40],[42,36],[35,36],[28,37]]]
    },
    migrations: []
},
{
    id: 16, era: "CİHAN DEVLETLERİ",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Batu Han",
        role: "Altın Orda'nın kurucu hanı, 1227–1255",
        note: "Reşidüddin minyatüründe tahtında.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Batu_Khan_on_the_Throne_by_Rashid_al-Din.jpg/960px-Batu_Khan_on_the_Throne_by_Rashid_al-Din.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Batu_Khan_on_the_Throne_by_Rashid_al-Din.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 2553, h: 2166
    },
    title: "Altın Orda ve Kıpçak Bozkırı",
    dates: "1240'lar – 1502",
    tag: "Güçlü tarihî kanıt",
    lead: "İdil boyundan Kırım'a uzanan hanlık, Doğu Avrupa'nın siyasi çerçevesini belirledi.",
    body: [
        "Batu Han'ın 1236–1242 seferleri sonucunda kurulan Altın Orda, İdil (Volga) boyundaki Saray merkezli bir hanlıktı. Kıpçak bozkırı, Harezm ve Kırım bu yapının parçalarıydı.",
        "Berke Han döneminde İslamiyet güçlendi; Özbek Han (1313–1341) döneminde devlet en istikrarlı çağını yaşadı. Rus knezlikleri uzun süre hanlığa bağlı kaldı ve vergi ödedi.",
        "1380 Kulikovo yenilgisi ve 1395'te Timur'un seferi merkezî gücü sarstı. Hanlık 15. yüzyılda Kazan, Kırım, Astrahan gibi parçalara ayrıldı; 1502'de Kırım Hanlığı Saray'ı alarak Altın Orda'ya son verdi."
    ],
    facts: [
        "Başkent İdil kıyısındaki Saray'dı.",
        "Özbek Han dönemi (1313–1341) zirve yıllarıdır.",
        "1502'de Kırım Hanlığı son verdi."
    ],
    camera: { lon: 52, lat: 49, span: 64 },
    places: ["saray", "kazan", "astrahan", "bahcesaray"],
    events: [],
    realm: {
        label: "Altın Orda (yaklaşık)",
        note: "Sınırlar hanlıklar arasında sürekli değişti.",
        polygons: [[[30,55],[45,58],[62,55],[74,52],[76,45],[60,42],[45,44],[30,48]]]
    },
    migrations: [
        { label: "Batu Han'ın batı seferi (1236–1242)", note: "Yaklaşık ilerleme hattı.",
          path: [[62,50],[52,52],[42,52],[32,53]] }
    ]
},
{
    id: 17, era: "CİHAN DEVLETLERİ",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Emir Timur",
        role: "Timurluların kurucusu, 1370–1405",
        note: "Bilinen en erken Timur portresi (1405–1409).",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/81/Timur_seated_%28earliest_known_portrait%29%2C_Timurid_genealogy%2C_1405-1409%2C_Samarkand_%28TSMK%2C_H2152%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Timur_seated_(earliest_known_portrait),_Timurid_genealogy,_1405-1409,_Samarkand_(TSMK,_H2152).jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 858, h: 1371
    },
    title: "Timur ve Timurlular",
    dates: "1370 – 1507",
    tag: "Güçlü tarihî kanıt",
    lead: "Semerkant merkezli imparatorluk, askerî gücü kültürle birleştirdi.",
    body: [
        "Timur, 1370'te Maveraünnehir'de hâkimiyeti ele geçirdi ve kısa sürede İran, Irak, Kafkasya ve Hindistan'a uzanan seferler düzenledi. 1395'te Altın Orda'yı, 1398'de Delhi'yi, 1402'de Ankara'da Osmanlı'yı yenilgiye uğrattı.",
        "Seferler yıkıcıydı; ancak Timur, Semerkant'ı bilim ve sanat merkezi hâline getirdi. Torunu Uluğ Bey'in rasathanesi ve gözlem tabloları, İslam astronomisinin zirvelerinden sayılır.",
        "Timur'un 1405'teki ölümünden sonra imparatorluk parçalandı; Timurlu hanedanı 15. yüzyıl boyunca Herat ve Semerkant çevresinde kültürel bir altın çağ yaşattı. 1507'de Şeybaniler Herat'ı alarak hanedan hâkimiyetine son verdi."
    ],
    facts: [
        "Ankara Savaşı 1402'de yapıldı.",
        "Uluğ Bey'in rasathanesi 15. yüzyılda kuruldu.",
        "Timurlu kültürü Herat ve Semerkant'ta gelişti."
    ],
    camera: { lon: 64, lat: 38, span: 54 },
    places: ["semerkant", "buhara", "tebriz", "delhi"],
    events: ["ankara1402"],
    realm: {
        label: "Timur İmparatorluğu (yaklaşık)",
        note: "Sefer temelli geçici hâkimiyet; sınırlar süreklilik taşımaz.",
        polygons: [[[45,42],[60,45],[72,43],[79,38],[72,32],[62,30],[52,32],[45,36]]]
    },
    migrations: [
        { label: "Timur'un batı seferleri", note: "Sefer güzergâhları; kalıcı yerleşim değil.",
          path: [[66,39],[60,36],[54,34],[47,34]] }
    ]
},
{
    id: 18, era: "CİHAN DEVLETLERİ",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Babür",
        role: "Babürlü Devleti'nin kurucusu, 1526–1530",
        note: "1605–1615 tarihli idealleştirilmiş portre.",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/86/Idealized_portrait_of_Babur_%281483-1530%29%2C_painted_in_1605-1615_in_India_%28British_Museum_1921%2C1011%2C0.3%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Idealized_portrait_of_Babur_(1483-1530),_painted_in_1605-1615_in_India_(British_Museum_1921,1011,0.3).jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 611, h: 780
    },
    title: "Babürlüler",
    dates: "1526 – 1857",
    tag: "Güçlü tarihî kanıt",
    lead: "Hindistan'da üç yüzyıl süren Türk-İslam imparatorluğu.",
    body: [
        "Fergana kökenli Babür, 1526 Panipat Savaşı'nda Delhi Sultanlığı'nı yenerek Babürlü Devleti'ni kurdu. Devlet, kısa sürede kuzey Hindistan'ın büyük bölümüne yayıldı.",
        "Ekber Şah (1556–1605) döneminde idari reformlar yapıldı, dinler arası diyalog politikası izlendi. Şah Cihan döneminde Tac Mahal başta olmak üzere Babürlü mimarisinin en ünlü eserleri inşa edildi.",
        "Evrenzib'in ardından merkezî otorite zayıfladı; Maratha ve Sih güçleri ile İngiliz Doğu Hindistan Şirketi'nin etkisi arttı. 1857 ayaklanmasının bastırılmasıyla imparatorluk resmen sona erdi."
    ],
    facts: [
        "Panipat Savaşı 1526'da yapıldı.",
        "Tac Mahal 17. yüzyılda inşa edildi.",
        "1857'de İngiliz hâkimiyeti kesinleşti."
    ],
    camera: { lon: 78, lat: 26, span: 44 },
    places: ["delhi", "agra", "lahor"],
    events: [],
    realm: {
        label: "Babürlü Devleti (yaklaşık)",
        note: "Güneyde hâkimiyet dönemsel olarak genişledi.",
        polygons: [[[68,30],[78,32],[88,28],[90,22],[82,18],[74,22],[68,26]]]
    },
    migrations: []
}
);
