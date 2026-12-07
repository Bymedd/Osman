/* ========================================
   Data Loader – Veri Yükleme Modülü
   ======================================== */

const DataLoader = (() => {
    const cache = {};

    async function loadJSON(path) {
        if (cache[path]) return cache[path];
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
            const data = await response.json();
            cache[path] = data;
            return data;
        } catch (err) {
            console.warn(`[DataLoader] Veri yüklenemedi: ${path}`, err);
            return null;
        }
    }

    async function loadText(path) {
        if (cache[path]) return cache[path];
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`HTTP ${response.status}: ${path}`);
            const text = await response.text();
            cache[path] = text;
            return text;
        } catch (err) {
            console.warn(`[DataLoader] Metin yüklenemedi: ${path}`, err);
            return null;
        }
    }

    function get(path) {
        return cache[path] || null;
    }

    function clear() {
        Object.keys(cache).forEach(key => delete cache[key]);
    }

    return { loadJSON, loadText, get, clear };
})();
window.DataLoader = DataLoader;

window.AppData = {
    periods: [
        { id: 1, name: "Coğrafyanın Hikayesi", start: "10000 BCE", end: "3000 BCE", description: "Orta Asya'nın coğrafyası ve erken yaşam", evidence: "Coğrafi ve arkeolojik bulgular" },
        { id: 2, name: "Tarih Öncesi Topluluklar", start: "3000 BCE", end: "200 BCE", description: "Arkeolojik kültürler ve erken yerleşimler", evidence: "Arkeolojik bulgu" },
        { id: 3, name: "İlk Türk Siyasi Oluşumları", start: "200 BCE", end: "100 CE", description: "Erken Türk siyasi teşkilâtları", evidence: "Akademik görüş" },
        { id: 4, name: "Hunlar", start: "100 CE", end: "400 CE", description: "Büyük göçler ve İmparatorluk", evidence: "Güçlü tarihî kanıt" },
        { id: 5, name: "Avrupa Hunları", start: "370 CE", end: "469 CE", description: "Avrupa'daki Hun varlığı ve etkileri", evidence: "Güçlü tarihî kanıt" },
        { id: 6, name: "Göktürkler", start: "552 CE", end: "744 CE", description: "Göktürk Kağanlığı'nın kuruluşu ve çöküşü", evidence: "Güçlü tarihî kanıt" },
        { id: 7, name: "İkinci Göktürk Kağanlığı", start: "682 CE", end: "744 CE", description: "Orhun Yazıtları dönemi", evidence: "Güçlü tarihî kanıt" },
        { id: 8, name: "Uygurlar", start: "744 CE", end: "840 CE", description: "Uygur Devleti ve kültür", evidence: "Güçlü tarihî kanıt" },
        { id: 9, name: "Kırgızlar ve Diğer Erken Dönem Toplulukları", start: "550 CE", end: "1200 CE", description: "Kırgız Kağanlığı ve diğer Türk oluşumları", evidence: "Akademik görüş" },
        { id: 10, name: "Karahanlılar", start: "840 CE", end: "1212 CE", description: "İslamiyet'i kabul eden ilk Türk devleti", evidence: "Güçlü tarihî kanıt" },
        { id: 11, name: "Gazneliler", start: "977 CE", end: "1186 CE", description: "Gazneli Sultanlığı ve Hindistan seferleri", evidence: "Güçlü tarihî kanıt" },
        { id: 12, name: "Büyük Selçuklu Devleti", start: "1037 CE", end: "1194 CE", description: "Selçuklu İmparatorluğu ve Malazgirt Zaferi", evidence: "Güçlü tarihî kanıt" },
        { id: 13, name: "Anadolu Selçuklu Devleti", start: "1077 CE", end: "1308 CE", description: "Anadolu'daki Türk devlet kuruluşu", evidence: "Güçlü tarihî kanıt" },
        { id: 14, name: "Harezmşahlar", start: "1077 CE", end: "1231 CE", description: "Harezmşah Devleti ve coğrafya", evidence: "Güçlü tarihî kanıt" },
        { id: 15, name: "Türk Beylikleri", start: "1080 CE", end: "1300 CE", description: "Anadolu Türk beylikleri", evidence: "Güçlü tarihî kanıt" },
        { id: 16, name: "Altın Orda ve Kıpçak Oluşumları", start: "1200 CE", end: "1500 CE", description: "Altın Orda Hanlığı ve Kıpçak bozkırı", evidence: "Güçlü tarihî kanıt" },
        { id: 17, name: "Timur ve Timurî Dönem", start: "1370 CE", end: "1507 CE", description: "Timur İmparatorluğu ve Timurlu Rönesansı", evidence: "Güçlü tarihî kanıt" },
        { id: 18, name: "Babürlüler", start: "1526 CE", end: "1857 CE", description: "Hindistan'daki Babür İmparatorluğu", evidence: "Güçlü tarihî kanıt" },
        { id: 19, name: "Osmanlı Devleti", start: "1299 CE", end: "1922 CE", description: "Osmanlı İmparatorluğu ve tarihî gelişim", evidence: "Güçlü tarihî kanıt" },
        { id: 20, name: "Kırım Hanlığı ve Diğer Türk Hanlıkları", start: "1441 CE", end: "1783 CE", description: "Kırım Hanlığı ve Kuzey Türk hanlıkları", evidence: "Güçlü tarihî kanıt" },
        { id: 21, name: "19. Yüzyıl Dönüşümleri", start: "1800 CE", end: "1900 CE", description: "Türk dünyasında modernleşme çabaları", evidence: "Güçlü tarihî kanıt" },
        { id: 22, name: "Türkistan ve Rus Hâkimiyeti", start: "1800 CE", end: "1991 CE", description: "Orta Asya'daki Rus hâkimiyeti", evidence: "Güçlü tarihî kanıt" },
        { id: 23, name: "Millî Mücadele", start: "1919 CE", end: "1923 CE", description: "Türkiye Millî Mücadelesi ve Kurtuluş Savaşı", evidence: "Güçlü tarihî kanıt" },
        { id: 24, name: "Türkiye Cumhuriyeti Kuruluşu", start: "1923 CE", end: "1938 CE", description: "Cumhuriyet'in ilanı ve Atatürk dönemi", evidence: "Güçlü tarihî kanıt" },
        { id: 25, name: "Cumhuriyet Dönemi", start: "1938 CE", end: "2000 CE", description: "Çok partili yaşam ve modern Türkiye", evidence: "Güçlü tarihî kanıt" },
        { id: 26, name: "Günümüz Türk Dünyası", start: "2000 CE", end: "Devam Ediyor", description: "Bağımsız Türk devletleri ve Türk dünyası", evidence: "Güçlü tarihî kanıt" }
    ],
    scenes: [
        { id: 5, periodId: 5, title: "Bölüm 5 – Avrupa Hunları", paragraphs: ["Hunlar, 4. yüzyılda Orta Asya'dan Avrupa'ya doğru büyük bir göçe başladılar.", "Atila'nın liderliğindeki İmparatorluk, Roma İmparatorluğu'na karşı güçlü bir güç oldu.", "Hunların Avrupa'ya gelen hareketi, tarihî olarak 'Büyük Göçler' dönemiyle ilişkilendirilir."], scrollStart: 400, scrollEnd: 500, mapAction: "show-hun-europe" },
        { id: 6, periodId: 6, title: "Bölüm 6 – Göktürkler", paragraphs: ["552'de Bumin Kağan tarafından kurulan Göktürk Kağanlığı, ilk büyük Türk İslam öncesi devletiydi.", "Orhun ve Yenisey havzalarından geniş bir coğrafyaya yayıldı.", "Türklerin ilk yazılı tarihî kaydı olarak Orhun Yazıtları bu döneme aittir."], scrollStart: 500, scrollEnd: 600, mapAction: "show-gokturks" },
        { id: 7, periodId: 7, title: "Bölüm 7 – İkinci Göktürk Kağanlığı", paragraphs: ["682'de İlteriş Kağan tarafından yeniden kurulmuştur.", "Orhun Yazıtları, bu dönemde dikilen en önemli tarihî belgelerdir.", "Tonyukuk, Bilge Kağan ve Kültigin gibi liderler bu dönemde öne çıktı."], scrollStart: 600, scrollEnd: 700, mapAction: "show-second-gokturks" },
        { id: 8, periodId: 8, title: "Bölüm 8 – Uygurlar", paragraphs: ["744'te Kutluk Bilge Kül Kağan tarafından kurulan Uygur Devleti, Ordu Balık'ı başkent etti.", "Maniheizm'i resmi din kabul etmesi ve yerleşik kültürüyle dikkat çeker.", "Uygur alfabesi, birçok Türk kültüründe kullanılan yazı sisteminin öncülüdür."], scrollStart: 700, scrollEnd: 800, mapAction: "show-uyghurs" },
        { id: 9, periodId: 9, title: "Bölüm 9 – Kırgızlar ve Diğer Erken Topluluklar", paragraphs: ["Kırgız Kağanlığı, Yenisey havzasında güçlü bir Türk oluşumuydu.", "840'ta Uygur Devleti'ni yıkmışlardır.", "Diğer erken dönem Türk toplulukları arasında Oğuzlar, Peçenekler ve Kıpçaklar sayılabilir."], scrollStart: 800, scrollEnd: 900, mapAction: "show-kyrgyz" },
        { id: 10, periodId: 10, title: "Bölüm 10 – Karahanlılar", paragraphs: ["Satuk Buğra Han'ın liderliğinde İslamiyet'i kabul eden ilk büyük Türk devletidir.", "Kaşgar ve Balasagun önemli şehirleriydi.", "Divânü Lügati't-Türk ve Kutadgu Bilig gibi eserler bu dönemde yazılmıştır."], scrollStart: 900, scrollEnd: 1000, mapAction: "show-karakhanids" },
        { id: 11, periodId: 11, title: "Bölüm 11 – Gazneliler", paragraphs: ["977'de Sebüktekin tarafından kurulan Gazneli Sultanlığı, Hindistan'da geniş etki kurdu.", "Gazneli Mahmud'un Hindistan seferleriyle büyük bir güç hâline geldi.", "Gazneli Devleti, Türk-İslam kültürünün yayılmasında önemli rol oynadı."], scrollStart: 1000, scrollEnd: 1100, mapAction: "show-ghaznavids" },
        { id: 12, periodId: 12, title: "Bölüm 12 – Büyük Selçuklu Devleti", paragraphs: ["1037'de Tuğrul Bey tarafından kurulan Büyük Selçuklu Devleti, 1071'de Malazgirt Zaferi'ni kazandı.", "Anadolu'da Türk yerleşimine kapı açtı.", "Nizamülmülk gibi büyük devlet adamları bu dönemde yaşadı."], scrollStart: 1100, scrollEnd: 1200, mapAction: "show-great-selcuks" },
        { id: 13, periodId: 13, title: "Bölüm 13 – Anadolu Selçuklu Devleti", paragraphs: ["1077'de Süleyman Şah tarafından kurulan Anadolu Selçuklu Devleti, Konya'yı başkent etti.", "Anadolu'da Türk kültürünün kökleşmesini sağladı.", "Alâeddin Keykubad gibi güçlü sultanlar bu dönemde hâkimiyet kurdu."], scrollStart: 1200, scrollEnd: 1300, mapAction: "show-anatolia-selcuks" },
        { id: 14, periodId: 14, title: "Bölüm 14 – Harezmşahlar", paragraphs: ["1077'den 1231'e kadar Orta Asya'da güçlü bir Türk devletiydi.", "Semerkant ve Gürgenç önemli merkezler olarak kullanıldı.", "Cengiz Han'ın Moğol orduları tarafından yıkıldı."], scrollStart: 1300, scrollEnd: 1400, mapAction: "show-khwarezmians" },
        { id: 15, periodId: 15, title: "Bölüm 15 – Türk Beylikleri", paragraphs: ["Anadolu Selçuklularının çöküşü sonrası Anadolu'da Türk beylikleri ortaya çıktı.", "Osmanoğulları, Karamanoğulları ve Eşrefoğulları gibi beylikler bu dönemde öne çıktı.", "Anadolu'da yeni Türk devletlerinin kuruluş dönemidir."], scrollStart: 1400, scrollEnd: 1500, mapAction: "show-beyliks" },
        { id: 16, periodId: 16, title: "Bölüm 16 – Altın Orda ve Kıpçak Oluşumları", paragraphs: ["13. yüzyılda Batu Han tarafından kurulan Altın Orda, Kıpçak bozkırını kapsadı.", "Saray Batu ve Saray Berke önemli şehirleriydi.", "Doğu Avrupa ve Rus knezlikleri üzerinde hâkimiyet kurdu."], scrollStart: 1500, scrollEnd: 1600, mapAction: "show-golden-horde" },
        { id: 17, periodId: 17, title: "Bölüm 17 – Timur ve Timurî Dönem", paragraphs: ["1370'lerde Timur tarafından kurulan Timur İmparatorluğu, geniş bir coğrafyaya yayıldı.", "Semerkant başkent olarak kullanıldı ve bilim ile sanatın merkezi oldu.", "Timur'un vefatı sonrası Timurlular dönemi kıtada devam etti."], scrollStart: 1600, scrollEnd: 1700, mapAction: "show-timurids" },
        { id: 18, periodId: 18, title: "Bölüm 18 – Babürlüler", paragraphs: ["1526'da Babür Şah tarafından Hindistan'da kurulan Babür İmparatorluğu, 1857'ye kadar sürdü.", "Agra'da Tac Mahal gibi eşsiz mimari eserler bu dönemde yapıldı.", "Türk, Fars ve Hint kültürünün birleştiği önemli bir dönemdir."], scrollStart: 1700, scrollEnd: 1800, mapAction: "show-mughals" },
        { id: 19, periodId: 19, title: "Bölüm 19 – Osmanlı Devleti", paragraphs: ["1299'da Osman Bey tarafından kurulan Osmanlı Devleti, altı yüzyıldan uzun sürdü.", "1453'te İstanbul'un fethiyle Bizans İmparatorluğu'nu sona erdirdi.", "Kanuni Sultan Süleyman gibi güçlü padişahlar bu dönemde hâkimiyet kurdu."], scrollStart: 1800, scrollEnd: 1900, mapAction: "show-ottomans" },
        { id: 20, periodId: 20, title: "Bölüm 20 – Kırım Hanlığı ve Diğer Türk Hanlıkları", paragraphs: ["1441'de Hacı Giray Han tarafından kurulan Kırım Hanlığı, 1783'e kadar sürdü.", "Karadeniz kuzeyi ve Kırım Yarımadası'nda hâkimiyet kurdu.", "Uzun süre Osmanlı İmparatorluğu'nun himayesinde varlığını sürdürdü."], scrollStart: 1900, scrollEnd: 2000, mapAction: "show-crimea" },
        { id: 21, periodId: 21, title: "Bölüm 21 – 19. Yüzyıl Dönüşümleri", paragraphs: ["Tanzimat ve Meşrutiyet gibi modernleşme çabaları bu dönemde gerçekleşti.", "Türk dünyasında okul, gazete ve dergi yayını arttı.", "Modern Türk kimliğinin şekillenme sürecidir."], scrollStart: 2000, scrollEnd: 2100, mapAction: "show-19th-century" },
        { id: 22, periodId: 22, title: "Bölüm 22 – Türkistan ve Rus Hâkimiyeti", paragraphs: ["19. yüzyıldan 1991'e kadar Orta Asya'da Rus İmparatorluğu ve Sovyet Birliği hâkimiyet kurdu.", "Bağımsızlık hareketleri 1991'de sonuçlandı.", "Kazakistan, Kırgızistan, Özbekistan, Türkmenistan ve Azerbaycan bağımsız devletler oldu."], scrollStart: 2100, scrollEnd: 2200, mapAction: "show-russian-rule" },
        { id: 23, periodId: 23, title: "Bölüm 23 – Millî Mücadele", paragraphs: ["1919'da Mustafa Kemal Atatürk'ün liderliğindeki Millî Mücadele, Anadolu'nun bağımsızlığını sağladı.", "Lozan Antlaşması ile Türkiye Cumhuriyeti'nin sınırları uluslararası alanda tanındı.", "Türk milleti Kurtuluş Savaşı'ndan zaferle çıktı."], scrollStart: 2200, scrollEnd: 2300, mapAction: "show-national-struggle" },
        { id: 24, periodId: 24, title: "Bölüm 24 – Türkiye Cumhuriyeti Kuruluşu", paragraphs: ["1923'te Mustafa Kemal Atatürk tarafından Türkiye Cumhuriyeti ilan edildi.", "Ankara başkent olarak seçildi.", "Atatürk İnkılapları ile Türkiye'nin modern devlet yapısı kuruldu."], scrollStart: 2300, scrollEnd: 2400, mapAction: "show-republic-founding" },
        { id: 25, periodId: 25, title: "Bölüm 25 – Cumhuriyet Dönemi", paragraphs: ["1938'den 2000'e kadar Türkiye, çok partili siyasi hayatına geçti.", "Demokratik kurumlar, sanayileşme ve toplumsal dönüşüm süreçleri yaşandı.", "Modern Türkiye'nin kurumsal temelleri güçlendi."], scrollStart: 2400, scrollEnd: 2500, mapAction: "show-republic-era" },
        { id: 26, periodId: 26, title: "Bölüm 26 – Günümüz Türk Dünyası", paragraphs: ["2000'lerden itibaren bağımsız Türk devletleri (Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan, Türkmenistan) uluslararası alanda etkin rol alıyor.", "Türk Devletleri Teşkilatı (TDT) gibi kuruluşlar kuruldu.", "Türk dünyasında kültürel ve ekonomik işbirliği arttı."], scrollStart: 2500, scrollEnd: 2600, mapAction: "show-modern-turkic" }
    ],
    cities: [
        { name: "Samarkand", x: 520, y: 480, period: 1 },
        { name: "Bukhara", x: 500, y: 500, period: 1 },
        { name: "Kaşgar", x: 620, y: 440, period: 2 },
        { name: "Ordu Balık", x: 580, y: 430, period: 3 },
        { name: "Konya", x: 450, y: 550, period: 13 },
        { name: "Bursa", x: 400, y: 600, period: 19 },
        { name: "İstanbul", x: 350, y: 650, period: 19 },
        { name: "Edirne", x: 320, y: 630, period: 19 }
    ],
    sources: [
        { name: "Türk Tarih Kurumu", url: "https://ttk.gov.tr/" },
        { name: "Kültür Portalı", url: "https://www.kulturportali.gov.tr/" },
        { name: "Wikipedia (TR)", url: "https://tr.wikipedia.org/" },
        { name: "Wikipedia (EN)", url: "https://en.wikipedia.org/" }
    ]
};