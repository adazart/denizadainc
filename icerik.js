/* SİTENİN İÇERİĞİ
   Yeni iş eklemek için ISLER'deki bir { ... } satırını kopyala, bilgilerini değiştir, sonra id'sini aşağıdaki listelerden birine yaz.
   Resim dosyası img/ID.jpg, küçük hali img/k/ID.webp olur. Boş bıraktığın bilgiler sitede görünmez. */

/* Ana sayfanın başında sırayla dönen işler: [id, arkasındaki renk] */
const VITRIN=[["cingeneler","#14263b"],["proje-01","#0d4a48"],["tabak","#7a4a33"],["kirmizi","#e5141c"],["zeytin","#8fb0cf"],["seytan","#123a42"]];

/* İşler sayfasının sırası: [id, arkasındaki renk]. */
const PROJELER=[["cingeneler","#14263b"],["kitap","#e3a873"],["proje","#0d4a48"],["sirket","#15100d"],["mamut","#a9765c"],["sanki","#a8444a"],["karakter","#1d6a52"],["koltuk","#b5aca3"]];

/* İllüstrasyon sayfası. Her iş bir grupta; "Tümü" eskiz dışındakileri gösterir. */
const CIZIMLER=[
  ["Karakter",["seytan","omuz","cicekli","tabak","caybardagi","tuval","birdirbir","otuzdort","saksafon","devre","maske","telefon"]],
  ["Mekân",["mendirek","dalga","sofra","baca","oda","kalabalik","magara","col","gece-oda","sehpa","yagmur","monstera","parke","tup"]],
  ["Çizgi",["makine","cizgiroman","sigara","tavuk","ofis","kultablasi","zeplin","akvaryum","vav","minder"]],
  ["Piksel",["ter","okay","bloklar","vakit","et","ufuk","yesil"]],
  ["Eskiz",["desen-masa","eller","bandana","sokakkopegi","kus","cikis","dismacunu","ejder","sapkali","balikci","orman","emziren","kivrilmis","karalama","balik","tezgah","kasalar","patika","profil","bukle","ense","tekcizgi","uyuklayan","puskul","sarmasik","ufleyen","aralik","kupa","korsan","abajur","cekmece","heykel","dallar"]],
];

/* Resim sayfası. */
const RESIMLER=[
  ["Tuval ve kâğıt",["lavabo","kirmizi","hesap","uzanan","dortlu","araba","mutfakta","gomlek","basak","mavi","sarilan","kizil","sandalye","okcular","kahvalti","manzara","mutfak","kapi","karton","yatak","mum"]],
  ["Baskı",["polis","klozet","yildiz","irem"]],
  ["Sipariş",["zeytin","kadin","adam","takim"]],
];

/* Ana sayfada işlerin altındaki seçkiler; her köşeli parantez bir sıra. */
const SECKI_CIZIM=[["birdirbir","cicekli","mendirek","tuval"],["makine","omuz","dalga","caybardagi"]];
const SECKI_RESIM=[["lavabo","uzanan","hesap"],["gomlek","kadin","araba","dortlu"]];

/* Birlikte çalıştığın yerler. */
const YERLER=["Can Yayınları","Ayrıntı Yayınları","Phew Phew Games"];

const ISLER = [
  { id:"lavabo",  ad:"Dök İçini", bolum:"geleneksel", yil:"", teknik:"tuval üzerine akrilik", olcu:"70x50 cm", oran:1.394, tarif:"Lavaboya eğilmiş bir adam, siyah beyaz", detay:["lavabo-detay"], yazi:"dok-icini" },
  { id:"kirmizi", ad:"Yedi İklim Dört Köşeyi Dolandım", bolum:"geleneksel", yil:"2026", teknik:"tuval üzerine akrilik", olcu:"50x30 cm", oran:1.658, tarif:"Kırmızı fon önünde, elinde tabancayla gözlüklü bir adam", detay:["kirmizi-detay","kirmizi-detay2"] },
  { id:"hesap", ad:"Hesap Lütfen", bolum:"geleneksel", yil:"", teknik:"tuval üzerine akrilik", olcu:"50x30 cm", oran:1.443, tarif:"Masada yan yana oturan genç bir çift, siyah beyaz", soz:"Öfkeli ve dinç, umut duymaya hevesli, umut için savaşan bir çift genç. Benim yaşımdalarken ebeveynlerim." },
  { id:"araba", ad:"Yanıyor", bolum:"geleneksel", yil:"", teknik:"kağıt üzerine akrilik", olcu:"yaklaşık 150x100 cm", oran:0.943, tarif:"Karanlıkta alevler içinde bir araba", detay:["araba-detay"] },
  { id:"okcular", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"kağıt üzerine karışık teknik", olcu:"yaklaşık 150x100 cm", oran:.863, tarif:"Kırmızı zemin üzerinde siyah okçular, vinçler ve büyük bir terazi" },
  { id:"basak", ad:"Dörtyol'da Hasat", bolum:"geleneksel", yil:"", teknik:"kağıt üzerine akrilik", olcu:"", oran:0.941, tarif:"Tarlada kucağında başak demeti taşıyan bir adam" },
  { id:"mavi", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"", olcu:"", oran:1.255, tarif:"Mavi bir odada sigara içen sarı saçlı biri, arkada kırmızı sandalyeler" },
  { id:"kahvalti", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"mukavva üzerine karışık teknik", olcu:"70x150 cm", oran:1.436, tarif:"Kahvaltı masasında oturan yüzsüz iki beyaz figür" },
  { id:"seytan", ad:"Dijital Kabus", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Ekranların önünde kırmızı bir şeytan ve kapaklı bir telefon" },
  { id:"kalabalik", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.814, tarif:"Mavi gökyüzü altında kalabalık bir şehir, sokak lambaları ve eğri bir bina" },
  { id:"bloklar", ad:"İsimsiz", bolum:"dijital", piksel:1, yil:"", teknik:"Dijital", olcu:"", oran:1.000, tarif:"Gece, dama zeminde yükselen beton bloklar" },
  { id:"baca", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Sarı gökyüzü, tüten fabrika bacaları ve uzun gölgeli siyah bir adam" },
  { id:"maske", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Kar maskeli biri ve havada levye tutan bir el, siyah beyaz" },
  { id:"bandana", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.765, tarif:"Saçları iki yandan örgülü, bandanalı, çizgili atletli bir kadın" },
  { id:"ufuk", ad:"İsimsiz", bolum:"dijital", piksel:1, yil:"", teknik:"Dijital", olcu:"", oran:1.000, tarif:"Karanlık su, ufukta soluk bir şehir" },
  { id:"cikis", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.86, tarif:"Çöp adamlar kapıdan çıkıyor, altta kırmızı harflerle çıkış yazıyor" },
  { id:"kus", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.791, tarif:"Uzun parmaklı bir kadın ve uzun gagalı bir kuş" },
  { id:"kultablasi", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.278, tarif:"Siyah beyaz çizgi roman karesi: eğik bir yüz, masada bardaklar ve küllük" },
  { id:"oda",     ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:.698, tarif:"Gece, pencere önündeki masada çizim yapan biri" },
  { id:"balikci", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Şapkalı bir balıkçı: arabadan iniyor, oltasını atıyor, göl kenarında bekliyor" },
  { id:"ofis", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Ofiste masanın iki yanında oturan iki kişi, birinin yüzü ekranın arkasında" },
  { id:"telefon", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Koltukta telefonuna bakan gözlüklü, bıyıklı bir adam" },
  { id:"monstera", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.793, tarif:"Geniş pencereli, bitkili bir oda, siyah ve krem" },
  { id:"sapkali", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Kucağında tüfekle oturan şapkalı, sakallı bir adam, arkasında kazıklar" },
  { id:"saksafon", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Kıvırcık saçlı biri başını eğmiş, nefesli bir çalgı çalıyor" },
  { id:"karalama", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.769, tarif:"Masaya eğilmiş, bir şeyle uğraşan gözlüklü bir adam" },
  { id:"gece-oda", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.793, tarif:"Gece, kapısı aralık bir oda, kalorifer ve bitkiler" },
  { id:"kasalar", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.432, tarif:"Üst üste kasalar, eski bir araba ve bir darağacı eskizi" },
  { id:"sigara", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.791, tarif:"Sigara içen uzun saçlı bir kadın, ağacın yanında yüzü olmayan bir adam" },
  { id:"patika", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.324, tarif:"Ağaçların arasından geçen bir patika, iki kare" },
  { id:"sehpa", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.793, tarif:"Sehpalı, bitkili bir oda, siyah ve krem fırça çizgileri" },
  { id:"cicekli", ad:"Rüyamda Gördüm", bolum:"dijital", yil:"2024", teknik:"Dijital", olcu:"", oran:0.777, tarif:"Yüzünü turuncu bir örtüyle kapatmış mavi gözlü biri, kırmızı çiçekler ve ağaçlı bir manzara" },
  { id:"ter", ad:"Şimdi Kafama Sıkacağım", bolum:"dijital", piksel:1, yil:"2023", teknik:"Dijital", olcu:"", oran:1.040, tarif:"Kanlı gözlü, terleyen kel bir adam ve kulağından çekilen kırmızı bir şey, piksel" },
  { id:"devre", ad:"Klanker", bolum:"dijital", yil:"2026", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Kafası kapak gibi açılmış, içi devre ve kablo dolu biri" },
  { id:"tabak", ad:"Keyfine Bak Tatlım", bolum:"dijital", yil:"2024", teknik:"Dijital", olcu:"", oran:0.91, tarif:"Masada dilini çıkararak yemek yiyen gözlüklü bir adam" },
  { id:"sokakkopegi", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.798, tarif:"Sokakta iki köpek, park etmiş arabalar ve demirli pencereler" },
  { id:"et", ad:"İsimsiz", bolum:"dijital", piksel:1, yil:"", teknik:"Dijital", olcu:"", oran:0.904, tarif:"Masada dişleri olan bir et küpü, yanında dikenli bir dal" },
  { id:"puskul", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Kafasından dallar çıkan, tüylü ve püsküllü bir yaratık" },
  { id:"omuz", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.971, tarif:"Omuzlarında bir şeytanla bir melek oturan düşünceli bir adam" },
  { id:"parke", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Gri bir oda, pencere ve eğik duran parkeler" },
  { id:"sofra", ad:"Etik ve Ahlak Sofrası", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.772, tarif:"Eğik bir masada boş bir tabak, çatal ve bıçak" },
  { id:"orman", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Mavi gri kağıtta yaşlı bir ağaç ve ince gövdeli bir orman" },
  { id:"dalga", ad:"Deniz", bolum:"dijital", yil:"2026", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Mor, mavi, turkuaz dalgalar ve kum" },
  { id:"emziren", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.759, tarif:"Ağacın altında bebeğini emziren uzun başlı bir kadın" },
  { id:"cizgiroman", ad:"Veysel'in Duygu Dünyası", bolum:"dijital", yil:"2025", teknik:"Dijital", olcu:"", oran:0.825, tarif:"Şapkalı figürler, saatler ve uydurma harflerle bir çizgi roman sayfası" },
  { id:"kivrilmis", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.757, tarif:"İki karede kulakları dik bir köpek: biri yandan, biri kıvrılmış yatarken" },
  { id:"makine", ad:"Dopamin Teröristi", bolum:"dijital", yil:"2025", teknik:"Dijital", olcu:"", oran:0.807, tarif:"Serumlar ve robot kollar arasında koltuğa uzanmış gözlüklü bir adam" },
  { id:"dismacunu", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.846, tarif:"Dişlerini sıkan kıvırcık bir adam, bir köpek ve bağıran sakallı biri" },
  { id:"minder", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.818, tarif:"Devrik duran turuncu minderli bir sandalye, masa ve saksı" },
  { id:"sarmasik", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.781, tarif:"Çekmeceli bir dolap, üstünde saksı ve aşağı sarkan bir sarmaşık" },
  { id:"tup", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Turuncu bir koridorda yangın tüpü ve kırmızı bir çizgi" },
  { id:"uyuklayan", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.815, tarif:"Yere kıvrılmış, yukarı bakan bir köpek" },
  { id:"akvaryum", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.31, tarif:"Çekmecelerin üstünde bir akvaryum, yanda saksı" },
  { id:"zeplin", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.245, tarif:"Deniz kıyısında bir kule ve gökte bir zeplin" },
  { id:"okay", ad:"Ankara", bolum:"dijital", piksel:1, yil:"2023", teknik:"Dijital", olcu:"", oran:1.000, tarif:"Mavi gökyüzü, noktalı bulutlar, telefon ekranında ve uzakta bloklar, kırmızı OKAY yazısı" },
  { id:"birdirbir", ad:"Gün Doğuyor", bolum:"dijital", yil:"2025", teknik:"Dijital", olcu:"", oran:0.779, tarif:"Kızıl gökyüzü altında, kalkanlı polislerin önünde birdirbir oynayan iki kişi" },
  { id:"vakit", ad:"İsimsiz", bolum:"dijital", piksel:1, yil:"", teknik:"Dijital", olcu:"", oran:1.000, tarif:"Dar bir sokakta mermer desenli bir figür, üstte IT'S TIME yazısı" },
  { id:"otuzdort", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.805, tarif:"Pembe zeminde bağdaş kurmuş gözlüklü, bıyıklı bir adam ve 34 yazan mavi tabela" },
  { id:"magara", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Mağarada kırmızı bir ekran ve lazerli kameralar" },
  { id:"tekcizgi", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Kıvrılan yeşil çizgilerle bir yüz" },
  { id:"yesil", ad:"İsimsiz", bolum:"dijital", piksel:1, yil:"", teknik:"Dijital", olcu:"", oran:0.970, tarif:"Siyah üstünde yeşil noktalardan dalgalı bir desen" },
  { id:"ense", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Arkadan görünen sarışın bir adam, gömleği mavi çizgilerle yarım bırakılmış" },
  { id:"vav",     ad:"Amentü Gemisi", bolum:"dijital", yil:"2026", teknik:"Dijital", olcu:"", oran:.794, tarif:"Bir kayığın içinde siyah vav harfleri" },
  { id:"profil", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Gözlüklü, sakallı bir adamın yandan yüzü" },
  { id:"tuval", ad:"İsimsiz", bolum:"dijital", yil:"2024", teknik:"Dijital", olcu:"", oran:0.805, tarif:"Kıvırcık saçlı biri büyük bir tuvalin önünde oturuyor; tuvalde yan yana iki kişi", soz:"dijital resim umut ve benim\nmazi tepelerin mesih'im\ndüşüverdim kalkar insan\nkalktım ve de geri geldim" },
  { id:"bukle", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"İki yakın kare: bukleli saçlar ve gözler, sakallı bir çene" },
  { id:"mendirek", ad:"Elvin'in Rüyası", bolum:"dijital", yil:"2026", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Mor bir gecede turuncu taş yolun ucunda ışıklı küçük bir yapı" },
  { id:"tezgah", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.765, tarif:"Üstte mavi ve kırmızı iki kare, altta tezgahta süt kutusu, şişe ve oyuncak araba" },
  { id:"caybardagi", ad:"Annem", bolum:"dijital", yil:"2025", teknik:"Dijital", olcu:"", oran:0.857, tarif:"Ellerini kenetlemiş bir kadın, önünde boş tabak ve çay bardağı" },
  { id:"ejder", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:1.275, tarif:"Odaya giren kanatlı bir ejderha, alevler içinde bir kılıç ve masada biri" },
  { id:"tavuk", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.8, tarif:"Yerde oturan mekanik elli biri ve bir tavuk" },
  { id:"kupa", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Kömür dokulu bir kupa" },
  { id:"balik", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Havuzdan dışarı uzanan iri bir balık ve onu ısıran bir başkası" },
  { id:"ufleyen", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Yüzü boş bırakılmış, saksafon çalan biri" },
  { id:"yagmur", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.794, tarif:"Dışarıda yağmur, içeride masa başında sigara içip çizen biri" },
  { id:"aralik", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.744, tarif:"Kapısı aralık bir oda, armut koltuk, şamdan ve yerde parkeler" },
  { id:"col", ad:"İsimsiz", bolum:"dijital", yil:"", teknik:"Dijital", olcu:"", oran:0.698, tarif:"Çölde şapkalı bir adam, uzun gölgesi ve öne çıkmış yakın bir çift göz" },
  { id:"uzanan",  ad:"Mina", bolum:"geleneksel", yil:"2026", teknik:"tuval üzerine yağlı boya", olcu:"", oran:.688, tarif:"Yastıklara uzanmış, gözleri kapalı gülümseyen bir kadın", detay:["uzanan-detay"] },
  { id:"dortlu",  ad:"Annem", bolum:"geleneksel", yil:"2026", teknik:"tuval üzerine akrilik", olcu:"", oran:.699, tarif:"Dört kişilik siyah beyaz grup portresi" },
  { id:"zeytin",  ad:"Kalamata", bolum:"siparis", yil:"2026", teknik:"tuval üzerine yağlı boya", olcu:"70x120 cm", oran:1.333, tarif:"Gün batımında deniz kıyısında eğik bir zeytin ağacı", detay:["zeytin-detay"] },
  { id:"mutfakta", ad:"Fanatik", bolum:"geleneksel", yil:"2023", teknik:"tuval üzerine yağlı boya", olcu:"70x70 cm", oran:1.154, tarif:"Mutfakta yukarıdan görülen, sarı saçlı ve gözlüklü biri" },
  { id:"gomlek", ad:"İsimsiz", bolum:"geleneksel", yil:"2023", teknik:"tuval üzerine akrilik", olcu:"50x50 cm", oran:1.208, tarif:"Sarı desenli gömlekli, kollarını kavuşturmuş genç bir adam" },
  { id:"polis", ad:"İsimsiz", bolum:"baski", yil:"2023", teknik:"ahşap baskı", olcu:"", oran:1.38, tarif:"Bir polis arabasının çevresinde karanlık figürler, siyah beyaz baskı", detay:["polis-detay"] },
  { id:"yildiz", ad:"İsimsiz", bolum:"baski", yil:"2023", teknik:"ahşap baskı", olcu:"", oran:1.391, tarif:"Yıldızlı şapkalı bir figür ve kocaman bir el, siyah beyaz baskı" },
  { id:"klozet", ad:"Küçük Bir Mola", bolum:"baski", yil:"2023", teknik:"linol baskı", olcu:"", oran:1.604, tarif:"Yukarıdan görülen fayanslı bir tuvalet: lavabo ve kapağı açık klozet, siyah beyaz baskı" },
  { id:"irem", ad:"İrem", bolum:"baski", yil:"2023", teknik:"linol baskı", olcu:"", oran:.626, tarif:"Bir elini başına dayamış gözlüklü biri, siyah beyaz baskı, altında imza" },
  { id:"sandalye", ad:"Gösteri", bolum:"geleneksel", yil:"2024", teknik:"kağıt üzerine karışık teknik", olcu:"yaklaşık 100x150 cm", oran:.846, tarif:"Sandalye, lavabo, araba ve arkası dönük şapkalı bir adam" },
  { id:"kizil", ad:"İsimsiz", bolum:"geleneksel", yil:"2026", teknik:"tuval üzerine akrilik", olcu:"", oran:0.644, tarif:"Kırmızı ve siyah bir odada oturan bir figür" },
  { id:"mum", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"", olcu:"", oran:0.677, tarif:"Karanlıkta iki mumun yanında oturan bir adam" },
  { id:"manzara", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"", olcu:"", oran:1.457, tarif:"Kızıl bir manzaraya bakarak oturan figürler" },
  { id:"sarilan", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"", olcu:"", oran:0.676, tarif:"Kollarını kendine sarmış genç bir adamın siyah beyaz portresi" },
  { id:"karton", ad:"İsimsiz", bolum:"geleneksel", yil:"2023", teknik:"mukavva üzerine akrilik", olcu:"", oran:0.505, tarif:"Karton üzerinde kırmızı sandalyelerde oturan beyaz figürler ve gölgeleri" },
  { id:"mutfak", ad:"İsimsiz", bolum:"geleneksel", yil:"2025", teknik:"kağıt üzerine akrilik", olcu:"", oran:0.757, tarif:"Loş bir mutfakta tek başına bir sandalye ve buzdolabı" },
  { id:"kapi", ad:"İsimsiz", bolum:"geleneksel", yil:"2025", teknik:"kağıt üzerine karışık teknik", olcu:"", oran:0.759, tarif:"Zincirle aralık duran ahşap bir kapı" },
  { id:"yatak", ad:"İsimsiz", bolum:"geleneksel", yil:"", teknik:"", olcu:"", oran:1.166, tarif:"Dağınık bir yatak" },
  { id:"eller", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.929, tarif:"Ellerini kaldırmış takım elbiseli bir kalabalık, karakalem" },
  { id:"desen-masa", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.771, tarif:"Dağınık bir masanın başında eğilmiş genç bir adam, karakalem" },
  { id:"dallar", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:1.128, tarif:"Pembe zemin üzerinde siyah, dala benzeyen çizgiler" },
  { id:"korsan", ad:"Korsanlar tarafından alıkonuldum", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.917, tarif:"Kırmızı boyayla eşyalar ve altında el yazısı" },
  { id:"abajur", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.649, tarif:"Kırmızı ve kahverengi boyayla dolap üstünde bir abajur" },
  { id:"cekmece", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.704, tarif:"Çekmeceli bir dolap ve kumaşlar" },
  { id:"heykel", ad:"İsimsiz", bolum:"defter", yil:"", teknik:"", olcu:"", oran:0.653, tarif:"Kalın siyah çizgilerle üst üste duran nesneler" },
  { id:"sanki", etiket:"film afişi",   ad:"Sanki Berbat Geçen Bir Hayatın Özeti Gibiydi", bolum:"proje", tur:"Film afişi", yil:"", ekip:"Yazan ve yöneten: Burak Yasin Tunçlar", oran:.698, tarif:"Kırmızı baskı parçalarından oluşan film afişi",
    eskizler:[["adem-1","Kahverengi kâğıtta göz, araba ve bina çizimlerinden küçük kareler, altta siyah zeminde kırmızı adem yazısı"],["adem-2","Açık zeminde aynı küçük kareler, altta köşeli harflerle kırmızı adem yazısı"]] },
  { id:"kitap", etiket:"kitap",   ad:"Yeryüzünden Mektuplar", bolum:"proje", tur:"Kitap kapağı", yil:"2026", not:"Mark Twain, Can Yayınları", sirt:"#d9cfca", oran:.637, tarif:"Pipo içen kırmızı bir şeytanın olduğu kitap kapağı" },
  { id:"cingeneler", etiket:"kitap", ad:"Çingeneler", bolum:"proje", tur:"Kitap, kapak illüstrasyonu", yil:"2024", not:"Carter Scholz, Ayrıntı Yayınları", sirt:"#1b2c42", oran:.658, tarif:"Uzayda, elinde bastonla arkası dönük duran bir astronotun olduğu kitap kapağı" },
  { id:"mamut", etiket:"kitap", ad:"Geniş Ovaların Mamutları", bolum:"proje", tur:"Kitap, kapak illüstrasyonu", yil:"2023", not:"Eleanor Arnason, Ayrıntı Yayınları", sirt:"#5d5364", oran:.667, tarif:"Bozkırda yürüyen yaralı bir mamutun olduğu kitap kapağı" },
  { id:"koltuk", etiket:"film afişi",  ad:"Koltuk", bolum:"proje", tur:"Film afişi", yil:"", not:"", oran:.698, tarif:"Üzerinde iki şişe duran beyaz bir koltuk" },
  { id:"kadin",   ad:"Portre", bolum:"siparis", yil:"2026", teknik:"tuval üzerine yağlı boya", olcu:"24x30 cm", yanyana:1, cerceve:"siyah", oran:.809, tarif:"Sarı fonda koyu saçlı bir kadın portresi" },
  { id:"adam",    ad:"Portre", bolum:"siparis", yil:"2026", teknik:"tuval üzerine yağlı boya", olcu:"24x30 cm", yanyana:1, cerceve:"siyah", oran:.812, tarif:"Gülümseyen yaşlı bir adam portresi" },
  { id:"takim",   ad:"Portre", bolum:"siparis", yil:"2026", teknik:"tuval üzerine yağlı boya", olcu:"24x30 cm", yanyana:1, cerceve:"siyah", oran:.8, tarif:"Takım elbiseli, kravatlı, gülümseyen siyah saçlı bir adam portresi" },
  { id:"sirket", etiket:"film", ad:"Şirk-et", bolum:"proje", cisim:"film", tur:"Kısa film", yil:"2026", not:"makyaj, maske, aksesuar ve prop", ekran:"sirket-2", oran:1.42, tarif:"Eski bir televizyon, ekranında filmden kapüşonlu, kızıl maskeli biri", link:"https://www.youtube.com/watch?v=NrGdVbvLbc0", linkAd:"YouTube'da izle",
    sahneler:[["sirket-2","Kapüşonlu, kızıl maskeli biri davulun başında, yakından"],["sirket-1","Bej zeminli bir odada pelerinli figürler, yerde biri, davul ve boş bir koltuk"],["sirket-3","Yüzü yeşile boyalı, siyah pelerinli biri elini uzatıyor"],["sirket-4","Karanlıkta maskeli davulcu, önde turuncu ışıkta bir baş"]] },
  { id:"anomaly", etiket:"oyun", ad:"Anomaly Agent", bolum:"proje", tur:"Oyun", yil:"", not:"Phew Phew Games", soz:"2D pixel oyun asset tasarımı", oran:.88, tarif:"Üstünde Anomaly Agent yazan bir oyun kartuşu", link:"https://store.steampowered.com/app/2378620/Anomaly_Agent/", linkAd:"Oyuna git" },
  { id:"karakter", ad:"Piksel karakter", bolum:"proje", tur:"Karakter tasarımı ve animasyon", yil:"", teknik:"pixel art, 22 kare", oran:1, tarif:"Siyah paltolu, kısa saçlı küçük bir piksel karakter" },
];

/* Sergiler. isler: resmin yukarıdaki id'si. */
const SERGILER = [
  { yil:"2026", ad:"Süreyya Ağaoğlu Sanat Ödülleri", yer:"Evin Sanat Galerisi, İstanbul", isler:["kirmizi"] },
  { yil:"2026", ad:"Koridor Bakım ve Onarım Çalışması", yer:"Marmara Üniversitesi GSF Resim Bölümü, İstanbul", isler:[] },
  { yil:"2026", tarih:"3-12 Mart 2026", ad:"Bazaart", yer:"2PLAN Terminal, İstanbul", isler:["lavabo","hesap"] },
];

/* Şiirler hakkında sayfasında, sayfaları olan hikâyeler tasarımlar masasında dergi olarak durur.
   tur: "Hikâye", "Şiir", "Not"... Şiirde satırlar yazdığın yerden kırılır.
   ingilizce: metnin çevirisi; yazarsan site İngilizceyken Türkçesinin yerine bu çıkar. */
const YAZILAR = [
  { id:"taktuk", tur:"Hikâye", baslik:"Tak-tuk", sayfalar:["taktuk-1","taktuk-2"], metin:"oha, yuh!\nkendinden geriye kalmamış krallık sakinleri, istilacıları hatta!\ncigaramı içerim.\n\nMerdivenden indi, sakalını topladı ayağının altından\naşağıdan: kimdir bu \"tak-tuk tak-tuk\"!?\n\nkendi gölgesinin ardından koşan adam\n\"Tak-tuk\" kim olabilir ki?\nsadece bu eski botların sesi\n\nayak sesi duymaktan korkar bazı insan\nözellikle belki ona doğru koşan\nfakat koşan kimse yoktu şuan...\nsessiz gerginlikti, birbirlerini görmeyeli\nkendi kendilerini yiyen yamyamlar olmuşlardı, besbelli...\n\nTaçlar düşeli epey geçmişti oysa.\n(herkesin yavaş yavaş tamam dediği o vakitlerde \"tak-tuk\"lar hoş görülürdü.)\nburnu beyaz kral yaşlanmış durdu önünde\n\nSÖYLE.", ingilizce:"whoa, boo!\nresidents of a kingdom with nothing left of itself, its invaders even!\nI smoke my ciggie.\n\nHe came down the stairs, gathered his beard from under his foot\nfrom below: who is this \"tak-tuk tak-tuk\"!?\n\nthe man running after his own shadow\nwho could \"Tak-tuk\" be?\nit's only the sound of these old boots\n\nsome people are afraid of hearing footsteps\nespecially, maybe, ones running towards them\nbut no one was running right now...\nit was a silent tension, since they last saw each other\nthey had become cannibals eating themselves, clearly...\n\nYet it had been a good while since the crowns fell.\n(in those days when everyone was slowly saying okay, \"tak-tuk\"s were tolerated.)\nthe white-nosed king, grown old, stood before him\n\nSAY IT." },
  { id:"siir-sehir", tur:"Şiir", baslik:"Bıktım bu şehirden", el:"siir-sehir.webp", oran:0.712, metin:"Bıktım bu şehirden\nGözümü açmamla cıvıldıyor hala kuşlar\nşanslıyım ki etrafımda cıvıldayan kuşlar var\nBir sigara yakıyorum yüzümü yıkamadan\ngörürseniz beni, farkındayım suçumun\n\nAblacım ayakların çıplak, cam batacak.\nküçük kızın var arkanda yatıyor\ntopladığın şişelerin üzerinde\nminicik vücudunu salmış tamamen\ngözlerimin içine bakıyor\n\nağır adımlarla çektin arabanı\nkızın kesmedi göz temasını\nkocamandı gözleri vücuduna oranla\nmahcubiyetime sarındım, utandım\nçok güzelsin diyebildim ona\nne denir bilemedim, susabilirdim oysa\n\nbaşka kelime çıkaramadım ağzımdan\nutandım, gündelik utanmamdan fazlaca\ngözlerim doldu ağlayacaktım\naz kalsın ağlayacaktım, utandım\n\nvicdan bir hayırmış sanrısı büyük\nhızlıca kendime geldim, gittiniz.\nsildim gözlerimi, utandım kendimden\nyerinde olsam nefret ederdim benden.", ingilizce:"I'm sick of this city\nThe moment I open my eyes the birds are still chirping\nI'm lucky to have birds chirping around me\nI light a cigarette before I've washed my face\nif you see me, I'm aware of my guilt\n\nSister, your feet are bare, the glass will cut you.\nyour little girl is lying behind you\non top of the bottles you've collected\nher tiny body has let go completely\nshe is looking right into my eyes\n\nyou pulled your cart with heavy steps\nyour girl never broke eye contact\nher eyes were huge for her body\nI wrapped myself in my embarrassment, I was ashamed\nyou're so beautiful, was all I could tell her\nI didn't know what one says, though I could have kept quiet\n\nI couldn't get another word out of my mouth\nI was ashamed, far more than my everyday shame\nmy eyes filled, I was going to cry\nI very nearly cried, I was ashamed\n\nconscience, they say, is a good deed; a great delusion\nI quickly came to myself, you were gone.\nI wiped my eyes, ashamed of myself\nif I were you I would hate me." },
  { id:"siir-diken", tur:"Şiir", baslik:"enayilik karın ağrısı", el:"siir-diken.webp", oran:0.790, metin:"enayilik karın ağrısı\nkarnımda tenya\nayağımda diken\nsaplanıp kaldı diken\n\ndönüp durdum arkamı\ndönüp bakıp durdum\naynı sahne\ntekrar tekrar\naraba kazası\n\nbaktım baktım durdum\nattıkça adım\nçimen koktu ayağımın altı\nasfaltta yürüyoruz\nçimen koktu ayağımın altı", ingilizce:"being a sucker, a stomach ache\na tapeworm in my belly\na thorn in my foot\nit went in and stayed, the thorn\n\nI kept turning my back\nkept turning round to look\nthe same scene\nagain and again\na car crash\n\nI looked and looked and stopped\nwith every step I took\nthe sole of my foot smelled of grass\nwe are walking on asphalt\nthe sole of my foot smelled of grass" },
  { id:"siir-umut", tur:"Şiir", baslik:"yok umudun kitabı", el:"siir-umut.webp", oran:1.825, metin:"yok umudun kitabı\nnerede doğacağı bilinmez\nbatırsan da gemileri\nsu yüzüne çıkar parçaları\nne zaman çıkar\nbilinmez", ingilizce:"hope has no book\nno one knows where it will be born\neven if you sink its ships\ntheir pieces rise to the surface\nwhen they will rise\nno one knows" },
  { id:"siir-yar", tur:"Şiir", baslik:"güzel, balım, çiçek, yar", el:"siir-yar.webp", oran:0.475, metin:"güzel, balım, çiçek, yar\nseni benim bulamadım\nsapkın ettim kendimi\nayaklarım kalmadı\nmecnununum diyeymiş\n\nraks ettin her sözüme\nakıl kârı iş değil\nyürüdüm, varamadım\nyürüdüm, varamadım\nyürüdüm belki bir vakit\nçöl vaha açar diye\n\nyürüdüm, varamadım\nkahpe oldu yüreğim\nçölün kuru tozuyla\nmeşk kaldı son dileğim\n\nkuş geçtin göz ucumdan\nakıl kârı iş değil\nyol bitti duramadım\nyar bana bakar diye", ingilizce:"lovely, my honey, flower, beloved\nI could not find you, mine\nI led myself astray\nI have no feet left\nall so I could say I'm your Majnun\n\nyou danced to my every word\nit makes no sense at all\nI walked, I could not arrive\nI walked, I could not arrive\nI walked, thinking maybe one day\nthe desert would open an oasis\n\nI walked, I could not arrive\nmy heart turned traitor\nwith the dry dust of the desert\nmy last wish was left to song\n\na bird, you passed the corner of my eye\nit makes no sense at all\nthe road ended, I could not stop\nthinking my beloved might look at me" },
  { id:"siir-coban", tur:"Şiir", baslik:"elin çobanından", el:"siir-coban.webp", oran:0.737, metin:"elin çobanından\nlaf dinledim de\nneyime?\n\nonun koyunlar\nkendine\nbenim koyunlar\nkendime", ingilizce:"so I took a telling\nfrom a strange shepherd,\nwhat for?\n\nhis sheep\nare his\nmy sheep\nare mine" },
  { id:"siir-fisilti", tur:"Şiir", baslik:"uykumda duydum fısıltı", el:"siir-fisilti.webp", oran:1.157, metin:"uykumda duydum fısıltı,\n\"kahr-ı münharif\"\npiç bile olsa bir tohum\nekildiyse yeşerir\n\nnamahrem gözle bakmak insanoğluna,..\nbir kadına sordum,\ntopal at mıdır beşeriyet?\nelinde bebesi vardı, ağladı,", ingilizce:"in my sleep I heard a whisper,\n\"the wrath gone astray\"\neven a bastard seed\nif sown, turns green\n\nto look at humankind with forbidden eyes,..\nI asked a woman,\nis humanity a lame horse?\nshe had her baby in her arms, she cried," },
  { id:"siir-isk", tur:"Şiir", baslik:"ışk, tek oturtur", el:"siir-isk.webp", oran:1.014, metin:"ışk, tek oturtur\nyahut beni, beyhudar.\nyerinden de ettirir\nbaşka yerim bulurum.\n\ncan muhtaç bir câna\ndeğil deyen hak idir\nkalkıp bakıp bilemem\nbu yolum ne yoludur.", ingilizce:"love, it sits you down alone\nor else me, in vain.\nit drives you from your place too\nI will find another place.\n\na soul is in need of a soul\nthe only one who says it isn't is God\nI can't get up and look and know\nwhat road this road of mine is." },
  { id:"siir-eklem", tur:"Şiir", baslik:"hayattan kurutur yaşamak", el:"siir-eklem.webp", oran:2.755, metin:"hayattan kurutur yaşamak,\ntadı, tuzudur çünkü\nbirşey - birşey\npaslandırmaz en azından,\nmobil tutar eklemleri", ingilizce:"living dries you out of life,\nbecause it is its taste, its salt\nsomething - something\nat least it doesn't let you rust,\nit keeps the joints mobile" },
  { id:"dok-icini", tur:"Şiir", baslik:"Dök İçini", metin:`Eski dümen
Dönmez olur
Pas tutar
Dönerse şaşırma
Her fırsatta
(Su birikmiş)
Baktım kendime
Çamurlu suda
Dibi karaydı suyun
Kara sudan içilmez
İçtim işte
İçerim de`, ingilizce:`An old rudder
Stops turning
Gathers rust
If it turns, don't be surprised
At every chance
(Water has pooled)
I looked at myself
In muddy water
The bottom of the water was black
You don't drink from black water
Well, I drank
And I'll drink again` },
];

/* Sipariş sayfasındaki dosyalar. Dosyanın içindeki çizimler sırayla dizilir. */
const DOSYALAR = [
  { id:"proje", ad:"proje", teknik:"dijital", baslik:"İllüstrasyon serisi", aciklama:"Bir proje için yaptığım taslak çizimler", isler:[
    { id:"proje-01", oran:0.698, tarif:"Ormanda suyun içinde geriye bakan bir kadın, uzakta bir adam" },
    { id:"proje-14", oran:0.698, tarif:"Dalları gökyüzünü kaplayan büyük bir ağaç" },
    { id:"proje-07", oran:0.698, tarif:"Dereli, çamlı, turuncu bir vadi" },
    { id:"proje-16", oran:0.698, tarif:"Mor ağacın dibinde sarılan bir çift ve bir tavşan" },
    { id:"proje-08", oran:0.698, tarif:"Dağların önünde duran uzun saçlı, sakallı bir adam" },
    { id:"proje-03", oran:1.449, tarif:"Gece ormanda ateşin çevresinde oturan insanlar" },
    { id:"proje-05", oran:0.698, tarif:"Gece ormanda kuşlara bakan bir kadın ve bir tavşan" },
    { id:"proje-13", oran:1.432, tarif:"Mavi bir gecede kıvrılan yol ve pembe çiçekler" },
    { id:"proje-10", oran:0.698, tarif:"Nilüferli suda sırtı dönük bir adam ve bir kadın" },
    { id:"proje-04", oran:0.698, tarif:"Su kenarında yan yana oturan bir kadın ve bir adam" },
    { id:"proje-09", oran:0.698, tarif:"Bozkırda bir kadın ve öne konmuş yakın portresi" },
    { id:"proje-12", oran:0.698, tarif:"Ayakları suda, birbirine yaslanmış bir çift" },
    { id:"proje-02", oran:0.698, tarif:"Dalına yılan dolanmış ağacın altında bir çift" },
    { id:"proje-17", oran:0.698, tarif:"Çitin yanında oturan bir hayvanı gösteren el" },
    { id:"proje-18", oran:0.698, tarif:"Ormanda ateşin önünde duran üç siluet" },
    { id:"proje-15", oran:0.698, tarif:"Gece ağacın altında çizgiyle taslaklanmış hayvanlar" },
    { id:"proje-11", oran:0.698, tarif:"Açık bir manzarada yürüyen bir adam ve bir kadın" },
    { id:"proje-06", oran:0.698, tarif:"Geyiğe yaslanmış sakallı bir adam" },
    { id:"proje-19", oran:0.698, tarif:"Tepe eteğinde ağaçlar, siyah çizgi taslağı" },
    { id:"proje-20", oran:0.698, tarif:"Eğri ağaçlı manzara, kurşun kalem taslağı" },
  ] },
  { id:"renk", ad:"renk denemeleri", is:"sirket", geri:"film", teknik:"dijital", aciklama:"Şirk-et için dijital renk denemeleri", isler:[
    { id:"renk-4", oran:1.259, tarif:"Yeşil yüzlü, pelerinli biri elini uzatıyor, geniş renk lekeleriyle" },
    { id:"renk-2", oran:1.259, tarif:"Karanlıkta yukarı bakıp gülen sakallı bir adam, sarı ve kiremit lekeler" },
    { id:"renk-1", oran:0.794, tarif:"Kırmızı ışıkta masanın başında öne eğilmiş biri" },
    { id:"renk-3", oran:1.259, tarif:"Siyah zeminde sarı ve turuncu lekelerle bir baş ve omuz" },
    { id:"renk-5", oran:1.259, tarif:"Yakından bir göz, içinde mavi yansımalar" },
  ] },
  { id:"storyboard", ad:"storyboard", is:"sanki", teknik:"dijital", aciklama:"Sanki Berbat Geçen Bir Hayatın Özeti Gibiydi", isler:[
    { id:"sb-1", oran:1.432, tarif:"1. Yol kenarında bir araba, iki kişi" },
    { id:"sb-2", oran:1.432, tarif:"2. Birini arabaya taşıyan insanlar" },
    { id:"sb-3", oran:1.432, tarif:"2-1. Direksiyon başında arkasına yaslanmış biri" },
    { id:"sb-4", oran:1.432, tarif:"2-2. Dikiz aynasında gözler" },
    { id:"sb-5", oran:1.432, tarif:"2-3. Deniz kenarında duran biri ve araba" },
    { id:"sb-6", oran:1.432, tarif:"2-4. Uzakta iki kişi, önde bir baş" },
    { id:"sb-7", oran:1.432, tarif:"2-5. Kolunu kaldırmış bağıran bir adam" },
  ] },
];

/* Hakkında yazısı. Değiştirirsen ingilizce.js'teki karşılığını da değiştir. */
const HAKKIMDA=["10+ senedir güzel sanatlar eğitimi alıyorum.","Kitap kapağı, dijital illüstrasyon, karakter ve konsept tasarımı, pixel art, yağlı boya ve baskı çalışıyorum. Yayınevleri, filmler ve oyunlar için çizdim."];
const ALANLAR=["Kitap kapağı ve afiş","Dijital illüstrasyon","Karakter ve konsept tasarımı","Pixel art","Yağlı boya, akrilik, baskı","Film için maske, makyaj ve prop"];
const MAIL="adaincesagir@gmail.com", INSTA="zorbelart";

/* Piksel karakterin hareketleri: [dosya, adı, kare sayısı, karenin eni, boyu] */
const KARELER=[["s-duran","Duruş",5,15,23],["s-kosan","Koşu",6,16,23],["s-ates","Ateş",5,24,22],["s-vurul","Vurulma",6,18,25]];
/* Senin fotoğrafların: ilki hakkında sayfasında, ikincisi Şirk-et sayfasında. */
const FOTOLAR=[{tarif:"Deniz Ada gece sokakta çömelmiş, siyah beyaz"},{tarif:"Deniz Ada, kendi yaptığı maskeyi takan oyuncunun atkısını bağlıyor"}];
