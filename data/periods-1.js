/* ========================================
   Dönemler 1–9: Bozkır ve İlk Kağanlıklar
   Her dönem bir "sahne"dir; kamera, sınır ve
   göç verileri scroll ile sürülür.
   ======================================== */

window.PERIODS = window.PERIODS || [];

window.PERIODS.push(
{
    id: 1, era: "BOZKIR VE KÖKEN",
    figure: {
        kicker: "Coğrafi çerçeve",
        person: "Bozkır coğrafyası",
        role: "Moğolistan bozkırı, 1997",
        note: "Anlatının sahnesi: Avrasya bozkırının bugünkü görünümü.",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Tree_on_the_Mongolian_steppe_%28June_1997%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Tree_on_the_Mongolian_steppe_(June_1997).jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 759, h: 493
    },
    title: "Coğrafyanın Hikâyesi",
    dates: "Coğrafi çerçeve",
    tag: "Coğrafi ve arkeolojik bulgular",
    lead: "Türk tarihi, Karadeniz'in kuzeyinden Mançurya'ya uzanan bir bozkır kuşağında başlar.",
    body: [
        "Avrasya bozkırı, Tuna'dan Mançurya'ya kadar kesintisiz sayılabilecek geniş bir otlak kuşağıdır. Kuzeyde Sibirya ormanları, güneyde çöller ve yüksek dağlar bu kuşağı çevreler; Tanrı, Altay ve Sayan dağları göç yollarını yönlendirir.",
        "Seyhun ve Ceyhun nehirleri Orta Asya'yı ikiye böler; Orhun, Yenisey ve İdil boyları ise hayvancılığa dayalı toplulukların ana damarlarıdır. Karasal iklim, uzun ve sert kışlarla birlikte mevsimlik göçü neredeyse zorunlu kılar.",
        "Bu coğrafya devlet sınırları değil, koridorlar üretmiştir. At, yay ve sürü yönetimi bozkırda hızlı hareketi; İpek Yolu ise ticareti ve kültürel alışverişi mümkün kıldı. Tarih boyunca güç, bu koridorların denetimine bağlı oldu."
    ],
    facts: [
        "Bozkır kuşağı yaklaşık 8.000 km boyunca uzanır.",
        "Atın evcilleştirilmesi hareketliliği ve savaş biçimini kökten değiştirdi.",
        "Nehir vadileri hem tarım hem ticaret için doğal üs işlevi gördü."
    ],
    camera: { lon: 76, lat: 44, span: 105 },
    places: ["otuken", "kasgar", "merv"],
    events: [],
    realm: {
        label: "Avrasya bozkır kuşağı",
        note: "Ekolojik bölge; siyasi sınır değildir.",
        polygons: [[[25,50],[50,53],[75,55],[100,54],[120,50],[125,44],[115,42],[95,40],[75,40],[50,42],[30,45]]]
    },
    migrations: []
},
{
    id: 2, era: "BOZKIR VE KÖKEN",
    figure: {
        kicker: "Arkeolojik kanıt",
        person: "Sintashta buluntuları",
        role: "Güney Urallar, MÖ ~2000–1800",
        note: "Mezar buluntusu çömlek ve at koşum parçaları (çizim).",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Sintashta1_copy.jpg/960px-Sintashta1_copy.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Sintashta1_copy.jpg",
        credit: "Wikimedia Commons · CC BY-SA 4.0",
        w: 1583, h: 2166
    },
    title: "Tarih Öncesi ve Erken Topluluklar",
    dates: "MÖ ~3500 – MÖ ~800",
    tag: "Arkeolojik bulgu",
    lead: "Bozkırın ilk çoban toplulukları, tarih yazmadan önce coğrafyayı biçimlendirdi.",
    body: [
        "Kazakistan'daki Botai yerleşmeleri, atın evcilleştirilmesine dair en erken arkeolojik izler arasındadır (yaklaşık MÖ 3500). Bu bulgu, bozkırdaki yaşam biçiminin binlerce yıl süren dönüşümünün başlangıcı sayılır.",
        "Afanasyeva, Andronovo ve Karasuk kültürleri; metal işçiliği, araba teknolojisi ve otlak ekonomisiyle öne çıkar. Andronovo çevresi, MÖ ikinci binyılda Urallar'dan Yenisey'e kadar geniş bir alanda iz bıraktı.",
        "Bu kültürleri doğrudan 'Türk' olarak adlandırmak mümkün değildir: maddi kültür ile dil ve kimlik arasındaki bağ tartışmalıdır. Burada anlatılan, Türkçe konuşan toplulukların sonradan miras aldığı bozkır uygarlık birikimidir."
    ],
    facts: [
        "Andronovo çevresi yaklaşık MÖ 2000–900 arasına tarihlenir.",
        "Kurgan mezarları, atlı savaşçı elitlerin varlığına işaret eder.",
        "Dil-kimlik bağı doğrudan arkeolojik bulguyla kanıtlanamaz."
    ],
    camera: { lon: 74, lat: 46, span: 62 },
    places: ["astana", "biskek", "kasgar"],
    events: [],
    realm: {
        label: "Andronovo kültür çevresi (yaklaşık)",
        note: "Arkeolojik kültür alanı; devlet sınırı değildir.",
        polygons: [[[55,52],[75,54],[88,52],[92,46],[80,42],[62,44]]]
    },
    migrations: []
},
{
    id: 3, era: "BOZKIR VE KÖKEN",
    figure: {
        kicker: "Dönemin figürü",
        person: "Hiung-nu soylusu",
        role: "Noin-Ula çevresi, MÖ 1. – MS 1. yy",
        note: "Kurgandan çıkarılan giysi ve kuşak (müze canlandırması).",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Xiongnu_chieftain_%28black_backgrouond%29.jpg/960px-Xiongnu_chieftain_%28black_backgrouond%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Xiongnu_chieftain_(black_backgrouond).jpg",
        credit: "Wikimedia Commons · CC BY-SA 4.0 · Davide Mauro",
        w: 1452, h: 3133
    },
    title: "İlk Siyasi Oluşumlar",
    dates: "MÖ ~3. yy – MS 1. yy",
    tag: "Akademik görüş",
    lead: "Bozkırda ilk kez geniş konfederasyonlar kuruldu; yazılı kaynaklar Çin yıllıklarıdır.",
    body: [
        "Çin kaynakları, MÖ 3. yüzyıldan itibaren bozkırda Hiung-nu (Xiongnu) adıyla anılan güçlü bir konfederasyondan söz eder. Dingling, Wusun ve Yüeçiler gibi topluluklar da aynı kaynaklarda geçer.",
        "Bu konfederasyonların Türkçe konuşup konuşmadığı tartışmalıdır; ancak siyasi örgütlenme biçimleri, sonraki Türk kağanlıklarına model olmuştur. Boylar birliği, hanedan meşruiyeti ve göçebe ordu düzeni bu dönemde belirginleşir.",
        "Yazılı kaynakların neredeyse tamamı komşu yerleşik devletlerin gözünden yazılmıştır. Bu nedenle erken dönem anlatısı, arkeoloji ve dil biliminin sağladığı dolaylı kanıtlarla birlikte okunmalıdır."
    ],
    facts: [
        "Hiung-nu konfederasyonunun kuruluşu MÖ 209'a tarihlenir.",
        "Bozkır ordusu, atlı okçuluk üzerine kuruluydu.",
        "Kaynaklar tek taraflıdır; yorum dikkat gerektirir."
    ],
    camera: { lon: 100, lat: 46, span: 58 },
    places: ["otuken", "turfan", "kasgar"],
    events: [],
    realm: {
        label: "Erken bozkır konfederasyonlarının etki alanı (yaklaşık)",
        note: "Sınırlar dönemsel olarak değişir; çizim yaklaşıktır.",
        polygons: [[[86,50],[105,52],[115,48],[108,42],[95,40],[88,44]]]
    },
    migrations: []
},
{
    id: 4, era: "BOZKIR VE KÖKEN",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Mete Han (Modu)",
        role: "Asya Hun Devleti, MÖ 209–174",
        note: "Modern müze heykeli; çağdaş bir tasvir, tarihî portre değildir.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Modu_Chanyu.jpg/960px-Modu_Chanyu.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Modu_Chanyu.jpg",
        credit: "Wikimedia Commons · CC BY-SA 4.0 · KoizumiBS",
        w: 3024, h: 4032
    },
    title: "Asya Hunları",
    dates: "MÖ 209 – MS 1. yy",
    tag: "Güçlü tarihî kanıt",
    lead: "Mete Han'ın örgütlediği konfederasyon, bozkırda ilk büyük imparatorluk deneyimidir.",
    body: [
        "MÖ 209'da Mete (Modu) Han, Hiung-nu boylarını tek bir siyasi çatı altında topladı. Han Hanedanı ile onlarca yıl süren savaş, ardından gelen barış ve hediye anlaşmaları iki tarafın dengesini belirledi.",
        "Hun devleti, kağanın merkezî otoritesi ile boyların özerkliği arasında kurulmuş bir dengeydi. Ordu onlu sisteme göre düzenlenmişti; bu yapı sonraki Türk devletlerinde de izlenebilir.",
        "MS 48'de devlet kuzey ve güney olarak bölündü; güney kısmı Han etkisine girdi, kuzey kısmı ise MS 1. yüzyılda dağıldı. Hun mirası, Avrupa'ya uzanan göçlerle yeni bir tarihsel aşamaya taşındı."
    ],
    facts: [
        "Mete Han dönemi MÖ 209–174 arasıdır.",
        "Hun ordusu onluk sisteme göre örgütlenmişti.",
        "MS 48'deki bölünme, devletin sonunun başlangıcı oldu."
    ],
    camera: { lon: 102, lat: 46, span: 55 },
    places: ["otuken", "turfan"],
    events: [],
    realm: {
        label: "Asya Hun Devleti (yaklaşık)",
        note: "Hâkimiyet alanı dönem içinde değişir; yaklaşık gösterim.",
        polygons: [[[87,49],[100,52],[112,50],[118,45],[110,40],[99,38],[90,40],[85,45]]]
    },
    migrations: [
        { label: "Hun akınları: bozkır merkezinden Çin sınırına", note: "Yaklaşık yön; tek bir rota değildir.",
          path: [[101,47],[104,45],[108,42],[111,40]] }
    ]
},
{
    id: 5, era: "İLK KAĞANLIKLAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Attila",
        role: "Avrupa Hunları, 434–453",
        note: "Chronicon Pictum'da Attila tasviri (14. yüzyıl).",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Attila-ChroniconPictum.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Attila-ChroniconPictum.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 634, h: 607
    },
    title: "Avrupa Hunları",
    dates: "370 – 469",
    tag: "Güçlü tarihî kanıt",
    lead: "İdil'i geçen Hun grupları, Avrupa'nın güç dengesini bir yüzyıl boyunca sarstı.",
    body: [
        "370'lerde Hun grupları İdil (Volga) hattını aşarak Karadeniz'in kuzeyine ulaştı. Got ve diğer Germen topluluklarının batıya itilmesi, Roma İmparatorluğu'nun sınırlarını sarsan büyük göç dalgasını tetikledi.",
        "Balamber'den Attila'ya uzanan süreçte Hunlar, Tuna boyunda merkezî bir güç hâline geldi. Attila 434–453 arasında hem Doğu hem Batı Roma'ya karşı seferler düzenledi; 451'de Katalaunum'da durduruldu.",
        "Attila'nın 453'teki ölümü ve 454'te Nedao'da alınan yenilgi, imparatorluğun hızla dağılmasına yol açtı. Hun toplulukları Avrupa'da eridi; ancak askerî ve diplomatik etkileri uzun süre hissedildi."
    ],
    facts: [
        "Attila 434–453 arasında hüküm sürdü.",
        "451 Katalaunum Savaşı ilerleyişi durdurdu.",
        "Hun ordusu çokuluslu bir yapıydı."
    ],
    camera: { lon: 42, lat: 48, span: 62 },
    places: ["saray", "belgrad", "edirne"],
    events: [],
    realm: {
        label: "Avrupa Hunları (yaklaşık)",
        note: "Etki alanı mevsimsel ve değişkendir.",
        polygons: [[[20,50],[40,52],[58,52],[64,47],[52,43],[35,45],[22,46]]]
    },
    migrations: [
        { label: "Hunların batıya ilerleyişi (370'ler)", note: "Karadeniz'in kuzeyinden Tuna havzasına.",
          path: [[50,50],[42,49],[34,48],[26,47],[19,47]] }
    ]
},
{
    id: 6, era: "İLK KAĞANLIKLAR",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "Bumin Kağan",
        role: "Göktürk Kağanlığı'nın kurucusu, 552",
        note: "Kazakistan'daki anıtı; temsilî, modern bir tasvir.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/%D0%9C%D0%BE%D0%BD%D1%83%D0%BC%D0%B5%D0%BD%D1%82_%D0%91%D1%83%D0%BC%D1%8B%D0%BD-%D0%BA%D0%B0%D0%B3%D0%B0%D0%BD%D0%B0_%28%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%B1%D0%B1%D0%B0%D1%81-%D0%B0%D0%B3%D0%B0%2C_2026_%D0%B3%D0%BE%D0%B4%29.jpg/960px-%D0%9C%D0%BE%D0%BD%D1%83%D0%BC%D0%B5%D0%BD%D1%82_%D0%91%D1%83%D0%BC%D1%8B%D0%BD-%D0%BA%D0%B0%D0%B3%D0%B0%D0%BD%D0%B0_%28%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%B1%D0%B1%D0%B0%D1%81-%D0%B0%D0%B3%D0%B0%2C_2026_%D0%B3%D0%BE%D0%B4%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%BE%D0%BD%D1%83%D0%BC%D0%B5%D0%BD%D1%82_%D0%91%D1%83%D0%BC%D1%8B%D0%BD-%D0%BA%D0%B0%D0%B3%D0%B0%D0%BD%D0%B0_(%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%B1%D0%B1%D0%B0%D1%81-%D0%B0%D0%B3%D0%B0,_2026_%D0%B3%D0%BE%D0%B4).jpg",
        credit: "Wikimedia Commons · CC BY 4.0 · Dmitriy Koşelev",
        w: 1884, h: 4080
    },
    title: "Göktürk Kağanlığı",
    dates: "552 – 630",
    tag: "Güçlü tarihî kanıt",
    lead: "Türk adını devlet adı olarak taşıyan ilk kağanlık, bozkırı yeniden birleştirdi.",
    body: [
        "552'de Bumin Kağan, Avar (Juan-juan) hâkimiyetine son vererek Göktürk Kağanlığı'nı kurdu. Merkez Ötüken ve Orhun havzasıydı; kısa sürede Altay'dan Mançurya'ya, batıda Hazar'a kadar geniş bir alan denetim altına alındı.",
        "Devlet, kağanın başkanlığında boylar federasyonu olarak işledi; doğu ve batı kanatları ayrı yönetildi. Sasani ve Bizans ile kurulan ittifaklar, İpek Yolu ticaretinin denetimini amaçlıyordu.",
        "581'deki taht kavgalarının ardından devlet doğu ve batı olarak ikiye ayrıldı. Doğu kanadı 630'da Tang Hanedanı'nın egemenliğine girdi; bağımsızlık yaklaşık yarım yüzyıl sonra yeniden kurulacaktı."
    ],
    facts: [
        "552'de Bumin Kağan tarafından kuruldu.",
        "Devlet doğu ve batı kanatlarına ayrılarak yönetildi.",
        "Bizans ile Sasani'ye karşı ittifak kuruldu."
    ],
    camera: { lon: 95, lat: 48, span: 60 },
    places: ["otuken", "ordubalik", "merv", "buhara"],
    events: [],
    realm: {
        label: "Göktürk Kağanlığı (yaklaşık)",
        note: "Batı kanadının sınırları dönem içinde genişledi.",
        polygons: [[[58,48],[78,54],[100,55],[118,50],[124,45],[115,41],[100,38],[85,39],[70,42],[60,44]]]
    },
    migrations: [
        { label: "Kağanlığın batıya genişlemesi", note: "Askerî seferler ve boyların bağlanması.",
          path: [[60,46],[75,49],[95,50],[110,48]] }
    ]
},
{
    id: 7, era: "İLK KAĞANLIKLAR",
    figure: {
        kicker: "Dönemin figürü",
        person: "Kül Tigin",
        role: "Göktürk prensi ve komutanı, 684–731",
        note: "Orhun bölgesindeki Kül Tigin başı; döneme yakın tasvir.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Kul-tegin_head_%282023-03-07%29_01.jpg/960px-Kul-tegin_head_%282023-03-07%29_01.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Kul-tegin_head_(2023-03-07)_01.jpg",
        credit: "Wikimedia Commons · CC BY-SA 4.0 · Vyacheslav Kirillin",
        w: 3864, h: 5152
    },
    title: "İkinci Göktürk Kağanlığı",
    dates: "682 – 744",
    tag: "Güçlü tarihî kanıt",
    lead: "Orhun Yazıtları bu dönemin sesidir: devlet, halk ve yöneticiye öğüt.",
    body: [
        "682'de İlteriş (Kutluk) Kağan, Tang hâkimiyetine karşı ayaklanarak kağanlığı yeniden kurdu. Kapgan Kağan döneminde bozkır yeniden birleştirildi; devlet Basmil, Karluk ve Uygur gibi boylarla ilişkiler içinde ayakta kaldı.",
        "Bilge Kağan, Kül Tigin ve Tonyukuk dönemi, devletin en istikrarlı yıllarıdır. 732–735 arasında dikilen Orhun Yazıtları, Türkçenin bilinen ilk uzun yazılı belgeleri olarak devlet anlayışını ve halka öğütleri aktarır.",
        "Yazıtlarda vurgulanan temel tema, Çin'e bağımlılığın getirdiği yıkımdır. 744'te Uygur, Basmil ve Karluk ittifakı kağanlığı sona erdirdi."
    ],
    facts: [
        "682'de İlteriş Kağan tarafından yeniden kuruldu.",
        "Orhun Yazıtları 732–735 arasında dikildi.",
        "Tonyukuk, devletin stratejik aklı olarak öne çıktı."
    ],
    camera: { lon: 101, lat: 48, span: 50 },
    places: ["otuken", "ordubalik", "turfan"],
    events: ["orhun"],
    realm: {
        label: "İkinci Göktürk Kağanlığı (yaklaşık)",
        note: "Yaklaşık hâkimiyet alanı.",
        polygons: [[[62,47],[78,52],[98,53],[112,49],[116,44],[104,40],[90,40],[75,42],[64,44]]]
    },
    migrations: []
},
{
    id: 8, era: "İLK KAĞANLIKLAR",
    figure: {
        kicker: "Dönemin figürü",
        person: "Uygur prensleri",
        role: "Bezeklik Mağarası 9, 9.–12. yy",
        note: "Duvar resminde saray çevresi; dönemin kendi görsel kaynağı.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Uyghur_princes_wearing_Chinese-styled_robes_and_headgear._Bezeklik%2C_Cave_9%2C_9-12th_century_CE.jpg/960px-Uyghur_princes_wearing_Chinese-styled_robes_and_headgear._Bezeklik%2C_Cave_9%2C_9-12th_century_CE.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Uyghur_princes_wearing_Chinese-styled_robes_and_headgear._Bezeklik,_Cave_9,_9-12th_century_CE.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 2160, h: 2014
    },
    title: "Uygurlar",
    dates: "744 – 840",
    tag: "Güçlü tarihî kanıt",
    lead: "Bozkır devleti yerleşik hayata yöneldi; şehir, yazı ve sanat gelişti.",
    body: [
        "744'te Kutluk Bilge Kül Kağan önderliğinde kurulan Uygur Kağanlığı, Ordu Balık'ı (Karabalgasun) başkent yaptı. Devlet, bozkır geleneğini sürdürmekle birlikte yerleşik hayata belirgin biçimde yöneldi.",
        "762'de Maniheizm'in devlet dinî olarak benimsenmesi, kültür ve sanatı derinden etkiledi. Turfan ve Bezeklik çevresinde duvar resimleri, el yazmaları ve mimari eserler gelişti; Uygur alfabesi geniş kullanım alanı buldu.",
        "Uygurlar, İpek Yolu ticaretinde ve Çin ile ilişkilerde etkili oldu. 840'ta Yenisey Kırgızlarının saldırısı devleti yıktı; Uygur grupları Turfan ve Kansu çevresine çekilerek yeni beylikler kurdu."
    ],
    facts: [
        "Ordu Balık, bozkırdaki ilk büyük yerleşik başkentlerdendir.",
        "Maniheizm 762'de devlet dinî olarak kabul edildi.",
        "840'taki Kırgız saldırısı devleti sona erdirdi."
    ],
    camera: { lon: 98, lat: 46, span: 50 },
    places: ["ordubalik", "turfan", "otuken"],
    events: [],
    realm: {
        label: "Uygur Kağanlığı (yaklaşık)",
        note: "Yaklaşık sınırlar; güneyde Tarım havzası etki alanı.",
        polygons: [[[85,51],[100,53],[110,49],[104,43],[93,42],[85,46]]]
    },
    migrations: []
},
{
    id: 9, era: "İLK KAĞANLIKLAR",
    figure: {
        kicker: "Arkeolojik kanıt",
        person: "Yenisey Kırgızları",
        role: "Yenisey havzası, 9.–12. yy",
        note: "Kırgızlara atfedilen arkeolojik eserler.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Yenisei_Kyrgyz_artefacts.jpg/960px-Yenisei_Kyrgyz_artefacts.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Yenisei_Kyrgyz_artefacts.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 2816, h: 2112
    },
    title: "Kırgızlar ve Bozkır Halkları",
    dates: "840 – 1200",
    tag: "Akademik görüş",
    lead: "Uygur Devleti'nin yıkılışından sonra bozkır, birçok Türk topluluğunun sahnesi oldu.",
    body: [
        "Yenisey havzasında güçlenen Kırgızlar, 840'ta Uygur başkentini alarak Orta Asya'daki dengeleri değiştirdi. Kırgız hâkimiyeti kalıcı bir merkezî devlet kurmaktan çok, bölgesel bir üstünlük olarak kaldı.",
        "Bu yüzyıllarda Oğuzlar Seyhun boyunda, Peçenekler Karadeniz'in kuzeyinde, Kıpçaklar ise geniş bozkırda etkiliydi. Hazar Kağanlığı (yaklaşık 650–969) İdil ağzında ticaret ve dinler arası bir merkez olarak dikkat çeker.",
        "İdil Bulgarları, 922'de İslamiyet'i kabul ederek kuzey ticaret yollarında önemli bir kültür merkezi kurdu. Bu toplulukların bir kısmı sonraki devletlerin kuruluşunda doğrudan rol oynadı; Oğuzlar ise Selçuklu hareketinin zeminini hazırladı."
    ],
    facts: [
        "Kırgızlar 840'ta Uygur Devleti'ni yıktı.",
        "Hazar Kağanlığı yaklaşık 650–969 arasında sürdü.",
        "İdil Bulgarları 922'de İslamiyet'i kabul etti."
    ],
    camera: { lon: 88, lat: 50, span: 68 },
    places: ["otuken", "saray", "kazan", "merv"],
    events: [],
    realm: {
        label: "Bozkır halklarının etki alanları (yaklaşık)",
        note: "Tek bir devlet değil, iç içe geçmiş siyasi yapılar.",
        polygons: [[[75,45],[90,52],[105,50],[110,42],[95,38],[82,40]],[[30,52],[45,55],[58,53],[58,46],[42,46],[30,48]]]
    },
    migrations: [
        { label: "Kırgızların Uygur başkentine yürüyüşü (840)", note: "Yaklaşık askerî güzergâh.",
          path: [[93,52],[98,50],[103,48]] }
    ]
}
);
