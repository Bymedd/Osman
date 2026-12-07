/* ========================================
   Dönemler 19–26: Osmanlı'dan Günümüze
   ======================================== */

window.PERIODS = window.PERIODS || [];

window.PERIODS.push(
{
    id: 19, era: "CİHAN DEVLETLERİ",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "II. Mehmed (Fatih)",
        role: "Osmanlı padişahı, 1444–1446 / 1451–1481",
        note: "Gentile Bellini'nin 1480 tarihli portresi.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Bellini%2C_Gentile_-_Sultan_Mehmet_II.jpg/960px-Bellini%2C_Gentile_-_Sultan_Mehmet_II.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Bellini,_Gentile_-_Sultan_Mehmet_II.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 3132, h: 4226
    },
    title: "Osmanlı Devleti",
    dates: "1299 – 1922",
    tag: "Güçlü tarihî kanıt",
    lead: "Bir uç beyliğinden üç kıtaya yayılan altı yüzyıllık devlet.",
    body: [
        "Osman Bey'in 1299'da kurduğu kabul edilen beylik, Bizans sınırındaki konumu ve esnek ittifakları sayesinde hızla büyüdü. 1453'te II. Mehmed'in İstanbul'u fethiyle devlet bir imparatorluğa dönüştü.",
        "Yavuz Sultan Selim'in 1517 Mısır seferiyle halifelik ve kutsal şehirlerin himayesi Osmanlı'ya geçti. Kanuni Sultan Süleyman döneminde sınırlar Orta Avrupa, Kırım ve Basra Körfezi'ne uzandı; hukuk ve idare düzeni kurumsallaştı.",
        "1683 Viyana kuşatmasının başarısızlığı ve 1699 Karlofça Antlaşması geri çekilme dönemini başlattı. 19. yüzyılda Tanzimat ve Meşrutiyet reformlarıyla ayakta kalmaya çalışan devlet, I. Dünya Savaşı sonrasında 1922'de saltanatın kaldırılmasıyla sona erdi."
    ],
    facts: [
        "İstanbul 1453'te fethedildi.",
        "1699 Karlofça, ilk büyük toprak kaybı antlaşmasıdır.",
        "Saltanat 1 Kasım 1922'de kaldırıldı."
    ],
    camera: { lon: 30, lat: 41, span: 52 },
    places: ["istanbul", "bursa", "edirne", "belgrad", "kahire", "kudus", "bahcesaray"],
    events: ["istanbul1453", "caldiran", "viyana1683"],
    realm: {
        label: "Osmanlı Devleti (yaklaşık, 16. yy)",
        note: "Sınırlar altı yüzyıl boyunca büyük ölçüde değişti.",
        polygons: [[[18,43],[28,48],[40,46],[45,40],[40,31],[35,30],[30,25],[20,32],[15,38]]]
    },
    migrations: [
        { label: "Osmanlı'nın Rumeli'ye geçişi", note: "Yaklaşık yayılma yönü.",
          path: [[31,40],[27,41],[24,42],[21,44]] }
    ]
},
{
    id: 20, era: "CİHAN DEVLETLERİ",
    figure: {
        kicker: "Hanlığın merkezi",
        person: "Kırım Hanları",
        role: "Bahçesaray, 16.–18. yy",
        note: "Han Sarayı; hanlığın yönetim merkezi.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Bakhchisarai_Palace_Crimea.jpg/960px-Bakhchisarai_Palace_Crimea.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Bakhchisarai_Palace_Crimea.jpg",
        credit: "Wikimedia Commons · Kamu malı · Ward Lemke",
        w: 1600, h: 1200
    },
    title: "Kırım ve Kuzey Türk Hanlıkları",
    dates: "1438 – 1783",
    tag: "Güçlü tarihî kanıt",
    lead: "Altın Orda'nın mirası üzerinde kurulan hanlıklar, Kuzey Türk dünyasını şekillendirdi.",
    body: [
        "Altın Orda'nın çözülmesiyle Kazan (1438), Kırım (1441) ve Astrahan (1466) hanlıkları ortaya çıktı. Kırım Hanlığı, Hacı Giray'ın kurduğu hanedanla Bahçesaray merkezli güçlü bir yapıya dönüştü.",
        "Kırım Hanlığı 15. yüzyıl sonunda Osmanlı himayesine girdi; ancak iç işlerinde özerkliğini korudu. Kazan ve Astrahan hanlıkları ise 1552 ve 1556'da Rusya tarafından ilhak edildi.",
        "Kazak Hanlığı (1465–1847) bozkırda ayrı bir siyasi hat oluşturdu. 1783'te Kırım'ın Rusya tarafından ilhakı, bölgedeki Türk-İslam varlığının en büyük dönüm noktalarından biri oldu."
    ],
    facts: [
        "Kırım Hanlığı 1441'de kuruldu.",
        "Kazan 1552'de, Astrahan 1556'da ilhak edildi.",
        "Kırım 1783'te Rusya'ya bağlandı."
    ],
    camera: { lon: 38, lat: 47, span: 52 },
    places: ["bahcesaray", "kazan", "astrahan", "hive"],
    events: [],
    realm: {
        label: "Kuzey Türk hanlıkları (yaklaşık)",
        note: "Birbirinden bağımsız hanlıklar; tek sınır yoktur.",
        polygons: [[[32,46],[38,46],[40,43],[35,41],[32,43]],[[45,56],[55,58],[58,53],[48,52]]]
    },
    migrations: []
},
{
    id: 21, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Dönemin hükümdarı",
        person: "II. Mahmud",
        role: "Osmanlı padişahı, 1808–1839",
        note: "Dönem portresi; reformların başladığı saltanat.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Mahmud_II.jpg/960px-Mahmud_II.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Mahmud_II.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 1503, h: 2000
    },
    title: "19. Yüzyıl Dönüşümleri",
    dates: "1800 – 1900",
    tag: "Güçlü tarihî kanıt",
    lead: "Matbaa, okul ve gazete; Türk dünyasında yeni bir kamuoyu doğdu.",
    body: [
        "Osmanlı'da Tanzimat (1839) ve I. Meşrutiyet (1876) reformları, hukuk ve yönetimde köklü değişiklikler getirdi. Eğitim, basın ve belediye hizmetleri yeni bir devlet anlayışının parçası oldu.",
        "Kırım ve Kazan çevresinde İsmail Gaspıralı'nın öncülük ettiği Ceditçilik hareketi, usul-i cedit okulları ve Tercüman gazetesiyle (1883) yeni bir eğitim ve dil bilinci oluşturdu.",
        "Bu dönemde Türkçülük düşüncesi, dil ve tarih araştırmalarıyla birlikte gelişti. Dönüşümler farklı coğrafyalarda farklı hızlarda ilerledi; ortak tema, eğitim ve basın yoluyla toplumsal yenilenmeydi."
    ],
    facts: [
        "Tanzimat Fermanı 1839'da ilan edildi.",
        "Tercüman gazetesi 1883'te yayımlanmaya başladı.",
        "Ceditçi okullar Orta Asya'da yaygınlaştı."
    ],
    camera: { lon: 32, lat: 41, span: 52 },
    places: ["istanbul", "kazan", "bahcesaray", "buhara"],
    events: [],
    realm: {
        label: "Osmanlı ve Türk dünyası (yaklaşık)",
        note: "Reformlar devlet sınırlarını değiştirmedi; etki alanı genişledi.",
        polygons: [[[20,43],[30,45],[40,43],[42,38],[34,36],[24,37]]]
    },
    migrations: []
},
{
    id: 22, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Dönemin figürü",
        person: "İsmail Gaspıralı",
        role: "Eğitimci ve yayıncı, 1851–1914",
        note: "Arşiv fotoğrafı; cedidçi hareketin öncüsü.",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Ismail_Gaspirali_2.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Ismail_Gaspirali_2.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 863, h: 1147
    },
    title: "Türkistan ve Rus Hâkimiyeti",
    dates: "1860'lar – 1991",
    tag: "Güçlü tarihî kanıt",
    lead: "Buhara, Hive ve Hokand hanlıkları Rus ilerleyişiyle sarsıldı.",
    body: [
        "Rus İmparatorluğu, 1860'lardan itibaren Türkistan'da ilerledi: 1865'te Taşkent, 1868'de Buhara'nın himayesi, 1873'te Hive'nin himayesi, 1881'de Göktepe direnişinin kırılması bu sürecin duraklarıdır.",
        "1916'daki seferberlik isyanı ve Basmacı hareketi, Rus ve Sovyet yönetimine karşı uzun süreli direnişi temsil eder. 1924–1936 arasındaki millî sınırlandırma, Orta Asya'nın bugünkü cumhuriyet haritasını oluşturdu.",
        "Sovyet döneminde sanayileşme ve okuma yazma seferberliği yaşandı; alfabe değişiklikleri kültürel sürekliliği kısmen kopardı. 1991'de Sovyetler Birliği'nin dağılmasıyla beş Türk cumhuriyeti bağımsız oldu."
    ],
    facts: [
        "Taşkent 1865'te Rusya'nın eline geçti.",
        "Millî sınırlandırma 1924–1936 arasında yapıldı.",
        "1991'de beş Türk cumhuriyeti bağımsız oldu."
    ],
    camera: { lon: 66, lat: 43, span: 74 },
    places: ["taskent", "buhara", "hive", "askabat", "biskek", "astana"],
    events: [],
    realm: {
        label: "Rus hâkimiyetindeki Türkistan (yaklaşık)",
        note: "İdari sınırlar 1924–1936'da yeniden çizildi.",
        polygons: [[[46,42],[60,46],[75,50],[88,50],[90,40],[75,37],[60,38],[48,38]]]
    },
    migrations: [
        { label: "Rus ilerleyişi (1860'lar–1880'ler)", note: "Yaklaşık askerî hat.",
          path: [[52,50],[60,46],[68,44],[74,42]] }
    ]
},
{
    id: 23, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Dönemin lideri",
        person: "Mustafa Kemal Paşa",
        role: "TBMM Başkanı ve Başkomutan, 1921",
        note: "1 Mart 1921'de Meclis'te.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Mustafa_Kemal_Pasha_in_the_Turkish_Grand_National_Assembly%2C_1_March_1921.jpg/960px-Mustafa_Kemal_Pasha_in_the_Turkish_Grand_National_Assembly%2C_1_March_1921.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Mustafa_Kemal_Pasha_in_the_Turkish_Grand_National_Assembly,_1_March_1921.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 4096, h: 3090
    },
    title: "Millî Mücadele",
    dates: "1919 – 1923",
    tag: "Güçlü tarihî kanıt",
    lead: "İşgal altındaki Anadolu'da kongreler, ordu ve meclisle kurulan direniş.",
    body: [
        "Mustafa Kemal'in 19 Mayıs 1919'da Samsun'a çıkışı, Millî Mücadele'nin örgütlenme evresini başlattı. Amasya Genelgesi, Erzurum ve Sivas kongreleri direnişin siyasi çerçevesini çizdi.",
        "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi açıldı. 1921 Sakarya savunması taarruz gücünü korudu; 1922 Büyük Taarruz ve 9 Eylül'de İzmir'e giriş askerî direnişi zafere taşıdı.",
        "Mudanya Mütarekesi (1922) ve Lozan Antlaşması (1923) yeni devletin uluslararası çerçevesini belirledi. 29 Ekim 1923'te Cumhuriyet ilan edildi."
    ],
    facts: [
        "TBMM 23 Nisan 1920'de açıldı.",
        "Sakarya Muharebesi 1921'de yapıldı.",
        "Lozan Antlaşması 1923'te imzalandı."
    ],
    camera: { lon: 32, lat: 39, span: 26 },
    places: ["ankara", "sivas", "erzurum", "istanbul"],
    events: ["sakarya", "dumlupinar"],
    realm: {
        label: "Millî Mücadele döneminde Anadolu (yaklaşık)",
        note: "İşgal ve cephe hatları dönem içinde değişti.",
        polygons: [[[26,41],[36,42],[44,40],[42,36],[35,36],[28,36]]]
    },
    migrations: [
        { label: "Büyük Taarruz hattı (1922)", note: "Askerî ilerleyiş; yaklaşık.",
          path: [[32,39.5],[30.6,40.1],[29.9,39.1],[27.1,38.4]] }
    ]
},
{
    id: 24, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Dönemin lideri",
        person: "Mustafa Kemal Atatürk",
        role: "Türkiye Cumhuriyeti'nin ilk cumhurbaşkanı, 1923–1938",
        note: "Cumhurbaşkanlığı dönemi resmî portresi.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/K._Ataturk_president_de_la_Republique_Turque_%28cropped%29.jpg/960px-K._Ataturk_president_de_la_Republique_Turque_%28cropped%29.jpg",
        page: "https://commons.wikimedia.org/wiki/File:K._Ataturk_president_de_la_Republique_Turque_(cropped).jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 2106, h: 2818
    },
    title: "Cumhuriyet'in Kuruluşu",
    dates: "1923 – 1938",
    tag: "Güçlü tarihî kanıt",
    lead: "Hukuk, eğitim ve toplumsal hayatta köklü bir dönüşüm programı.",
    body: [
        "29 Ekim 1923'te Cumhuriyet ilan edildi; Ankara başkent oldu. Halifeliğin kaldırılması (1924), Tevhid-i Tedrisat ve hukuk reformları yeni devletin laik ve merkezî yapısını kurdu.",
        "Harf Devrimi (1928), soyadı kanunu (1934) ve kadınlara seçme-seçme hakkı (1934) toplumsal hayatı yeniden düzenledi. Sanayi planları, demiryolları ve devletçilik politikaları ekonomik kalkınmayı hedefledi.",
        "1938'de Atatürk'ün vefatına kadar süren bu dönem, kurumların inşası dönemi olarak değerlendirilir. Reformların toplumsal etkileri uzun vadede ve bölgesel farklılıklarla birlikte yaşandı."
    ],
    facts: [
        "Cumhuriyet 29 Ekim 1923'te ilan edildi.",
        "Harf Devrimi 1928'de yapıldı.",
        "Kadınlara milletvekili seçme-seçilme hakkı 1934'te verildi."
    ],
    camera: { lon: 32, lat: 39, span: 26 },
    places: ["ankara", "istanbul", "bursa", "erzurum"],
    events: [],
    realm: {
        label: "Türkiye Cumhuriyeti (1923 sınırlarına yakın)",
        note: "Lozan sınırları esas alınmıştır.",
        polygons: [[[25.6,41.7],[36,42.1],[44.8,41.6],[44.8,37.1],[36,36],[26,36.5]]]
    },
    migrations: []
},
{
    id: 25, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Dönemin devlet başkanı",
        person: "İsmet İnönü",
        role: "Cumhurbaşkanı, 1938–1950",
        note: "Resmî portre.",
        image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Ismet_Inonu_portrait.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Ismet_Inonu_portrait.jpg",
        credit: "Wikimedia Commons · Kamu malı",
        w: 529, h: 730
    },
    title: "Cumhuriyet Dönemi",
    dates: "1938 – 2000",
    tag: "Güçlü tarihî kanıt",
    lead: "Çok partili hayat, kentleşme ve sanayileşmeyle değişen Türkiye.",
    body: [
        "1946'da çok partili siyasi hayata geçildi; 1950 seçimleri iktidar değişimini demokratik yolla mümkün kıldı. 1960 ve 1980 askerî müdahaleleri siyasi hayatı kesintiye uğrattı.",
        "Kentleşme, göç ve sanayileşme toplumsal yapıyı dönüştürdü. 1980 sonrası liberalleşme politikaları ekonomi ve dış ticareti yeniden biçimlendirdi.",
        "1990'lı yıllarda Avrupa Birliği ile ilişkiler, Gümrük Birliği (1996) ve iletişim teknolojilerinin yaygınlaşması gündemi belirledi. Bu dönem, kurumsal modernleşmenin toplumsal sonuçlarıyla yüzleşme yıllarıdır."
    ],
    facts: [
        "Çok partili hayata 1946'da geçildi.",
        "Gümrük Birliği 1996'da yürürlüğe girdi.",
        "Kentleşme 1950 sonrasında hızlandı."
    ],
    camera: { lon: 32, lat: 39, span: 28 },
    places: ["ankara", "istanbul", "bursa", "konya"],
    events: [],
    realm: {
        label: "Türkiye Cumhuriyeti",
        note: "Sınırlar 1923'ten bu yana büyük ölçüde sabittir.",
        polygons: [[[25.6,41.7],[36,42.1],[44.8,41.6],[44.8,37.1],[36,36],[26,36.5]]]
    },
    migrations: []
},
{
    id: 26, era: "MODERNLEŞME VE ULUS",
    figure: {
        kicker: "Bugünün sahnesi",
        person: "Günümüz Türk dünyası",
        role: "Ankara, 21. yüzyıl",
        note: "Kızılay Meydanı; cumhuriyetin başkenti.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Ankara_asv2021-10_img70_K%C4%B1z%C4%B1lay_Square.jpg/960px-Ankara_asv2021-10_img70_K%C4%B1z%C4%B1lay_Square.jpg",
        page: "https://commons.wikimedia.org/wiki/File:Ankara_asv2021-10_img70_K%C4%B1z%C4%B1lay_Square.jpg",
        credit: "Wikimedia Commons · FAL 1.3 · A.Savin",
        w: 6280, h: 3533
    },
    title: "Günümüz Türk Dünyası",
    dates: "2000 – günümüz",
    tag: "Güçlü tarihî kanıt",
    lead: "Bağımsız cumhuriyetler, ortak kurumlar ve yeni ulaşım koridorları.",
    body: [
        "1991'den sonra Azerbaycan, Kazakistan, Kırgızistan, Özbekistan ve Türkmenistan bağımsız devletler olarak uluslararası sisteme katıldı. Türkiye ile ilişkiler kültürel ve ekonomik işbirliğiyle genişledi.",
        "Türk Dili Konuşan Ülkeler İşbirliği Konseyi, 2021'de Türk Devletleri Teşkilatı adını aldı. Enerji ve ulaşım koridorları (BTC, TANAP, Orta Koridor) bölgesel bağlantısallığı artırdı.",
        "Ortak alfabe, eğitim ve gençlik programları kültürel yakınlaşmayı destekliyor. Bugünkü tablo, ortak bir tarih mirası ile farklı siyasi ve ekonomik tercihlerin birlikte var olduğu bir çoğulluk gösterir."
    ],
    facts: [
        "Beş Türk cumhuriyeti 1991'de bağımsız oldu.",
        "Teşkilat 2021'de Türk Devletleri Teşkilatı adını aldı.",
        "Orta Koridor, Hazar üzerinden Avrupa'ya bağlanır."
    ],
    camera: { lon: 62, lat: 43, span: 100 },
    places: ["ankara", "baku", "astana", "taskent", "biskek", "askabat"],
    events: [],
    realm: {
        label: "Bağımsız Türk cumhuriyetleri",
        note: "Yaklaşık konumlar; siyasi sınır çizimi değildir.",
        polygons: [[[25.6,41.7],[36,42.1],[44.8,41.6],[44.8,37.1],[36,36],[26,36.5]],
                   [[44,42],[51,43],[51,38],[45,38]]]
    },
    migrations: []
}
);
