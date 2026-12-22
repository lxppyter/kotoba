import { KONU } from "./konu-aciklama.ts";

// Deneme sorularının açıklamaları: önce doğru cevaba götüren ipucu, sonra diğer şıkların neden düştüğü.
const DENEME_1: Record<number, string> = {
  // Kelime
  1: "Boşluktan sonra \"to use\" geliyor ve bebeğin refleksleri kullanmaya yatkın olduğu anlatılıyor: inclination to do = bir şeyi yapma eğilimi. assertion: iddia, equivalent: eş değer, ambiguity: belirsizlik, estimation: tahmin.",
  2: "Kilo verince kilodan kaynaklanan horlama azalır. Azaltmak: curtail. release: serbest bırakmak, exceed: aşmak, ensure: sağlamak, revive: canlandırmak; hiçbiri horlamayı azaltmaz.",
  3: "Yüzyıllarca dikkatli çalışma yapılmış; insan bunun sonunda ipuçlarını doğru okumayı öğrenir: accurately. İpucu \"careful study\". disputably: tartışmalı biçimde, incidentally: bu arada, reluctantly: isteksizce, implicitly: üstü kapalı.",
  4: "Eğitimci öğrencinin içindeki en iyiyi ortaya çıkarmak ister: bring out the best in someone. call off: iptal etmek, get over: atlatmak, interfere with: karışmak, pass down: kuşaktan kuşağa aktarmak.",
  5: "Boşluktan sonra parçalar sayılıyor: sıradan ilişkilerden kalıcı bağlara kadar. Bütün + parçaları görürsen \"içermek, -den oluşmak\" ara: comprise. dispel: gidermek, constrain: kısıtlamak, contend: iddia etmek, allocate: ayırmak.",
  6: "\"as there are still...\" sebebi veriyor: bazı insanlar teknolojiye hâlâ ulaşamıyor. Demek ki dağılım eşit değil: unevenly distributed. undeniably: inkâr edilemez biçimde, invariably: her zaman, irreversibly: geri döndürülemez biçimde, inseparably: ayrılmaz biçimde.",
  7: "Öğrenciler hayalleri için yüzlerce saatlerini veriyor: sacrifice time = zamanından fedakârlık etmek. alleviate: hafifletmek, prolong: uzatmak, earn: kazanmak, yield: ürün vermek. Saat kazanılmıyor, harcanıyor.",
  8: "Tırnaktaki bazı değişiklikler hastalık belirtisi olabilir; yani doktora görünmeyi gerektirir: warrant medical attention. exclude: dışlamak, hinder: engellemek. conspire ve strive arkasına doğrudan nesne almaz.",

  // Dil bilgisi
  9: "İki taraf birbirine zıt: kralların da günlük hayatı var, ama tarihte bu kavram sıradan insanları anlatır. Başta zıtlık kuran bağlaç While. Seeing that sebep, Unless \"-medikçe\", Until \"-e kadar\" verir. Whether ise \"or not\" gibi bir seçenek ister.",
  10: "Meslekler hangi açıdan dengeleniyor? Cinsiyet açısından: in terms of gender. Cinsiyet burada sebep değil, ölçü; bu yüzden as a result of ve thanks to düşer. in case of: olursa diye, as opposed to: -in aksine.",
  11: "Buz adamı bulan kişinin kendisi de buzda ölü bulunuyor; bu bilgi \"kaderin garip cilvesi\" demenin dayanağı. given that = -i göz önüne alınca. unless, only when ve provided that koşul, until zaman bildirir; burada koşul ya da süre yok.",
  12: "Kuraklık geleneksel hayatı zorladı, ama çoğu hâlâ göçebe. \"still\" kelimesi beklenmeyen bir sonucu gösterir, yani zıtlık: Although. Because ve As long as düz sonuç ister; In case \"olur diye\", Until \"-e kadar\" demektir.",
  13: "appear'dan sonra to gelir, böylece B, D ve E düşer. İlk şehirler çok eskide ortaya çıktı, yani görünme şimdi, olay geçmişte: to have arisen. İkinci boşluk amaç: necessary to support = beslemek için gerekli. C'de ikinci kısım gereksiz yere geçmişe gidiyor.",
  14: "Buğday açlıkla baş etmek için yetiştirilmiş. Öyleyse lezzet olarak değil, çaresizlik ürünü olarak görülmüş: rather than = -den çok, yerine. on the basis of: -e dayanarak, by means of: aracılığıyla, with reference to: -e ilişkin, as a result of: sonucunda.",
  15: "Üzerinde yazı olan ürün: labelled with. Bir şeye giden kısa yol: shortcut to. İlk boşlukta kararsız kalsan bile shortcut to kalıbı seni tek başına E'ye götürür.",
  16: "with + isim + -ing, ana cümleye eşlik eden durumu anlatır: with innovation providing access = yenilikler erişim sağlarken. İkinci boşlukta fırsatın kime sunulduğu var: opportunities for learners. İkisi de yalnızca C'de.",

  // Cümle tamamlama
  17: "Cümle \"dünyadan kopmak isteyenlere yalnızlık hissi verir\" diyor. Neden? Çünkü denizin çok üstünde, kayaların tepesindeler. Yalnızlığı açıklayan tek şık D. Diğerleri sütunlardan, çiçek kokusundan, manzaradan ve kültürden söz ediyor; hiçbiri ıssızlıkla ilgili değil.",
  18: "Although zıtlık ister. \"Hormonların etkileri çok çeşitli\" ↔ \"hepsinin ortak amacı tek\". Çeşitli ile ortak karşı karşıya. Diğer şıklar hormonlar hakkında doğru bilgiler ama çeşitliliğin zıddı değil. Tuzak: konu aynı diye seçmek.",
  19: "\"Kolera bazı yerlerde hep var\" ↔ \"ama genellikle savaş ve kıtlıktaki büyük göçlerle anılır\". Biri sürekli durum, öteki özel dönem. A ölüm oranını, B belirtiyi, D iyileşenleri, E korunmayı anlatıyor; \"hep var\" bilgisiyle zıtlık kurmuyorlar.",
  20: "Bilim insanları gaganın ne işe yaradığını uzun süre çözememiş. Devamı: \"ama gözlemciler bunun yuvayı koruyan bir silah olduğunu söylüyor\". Bilmece → olası cevap, arada but. B'de so var; \"çözemediler, bu yüzden eş bulmaya yarar\" mantıksız. A ve C gaganın işlevini açıklamıyor, E'de as sebep kuruyor ama şaşırmanın sebebi bu değil.",
  21: "however'dan sonra \"ücretsiz ve televizyondaki konserler operayı sevdirdi\" deniyor. Öncesinde tersi olmalı: opera seçkinlere özgü görülürdü (elitist). \"its popularity\" de öncede tek bir şey, operanın kendisi geçtiğini gösterir. Diğerlerinde sevilmeme ya da uzaklık fikri yok.",
  22: "Given that = -i göz önüne alınca; düz sonuç ister. Kurallar kesin değil ve herkes tam uymuyor → insanların bazen kuraldan sapması olağandır (diverge: sapmak). E tam tersini, herkesin uyduğunu söylüyor. A, B ve D uymama fikrine bağlanmıyor.",
  23: "Çekingen insanlar etkinliklerden kaçınır. Neden? Çünkü korku ve kaygı yüzünden yapamazlar: as burada \"çünkü\". \"to do so\" da katılmayı gösterir. B ve D \"thus, although\" ile ters mantık kuruyor. C'deki but zıtlık istiyor ama söylediği aynı yönde. E konu değiştiriyor.",
  24: "Önce genel fikir var: ev işleri çocuğun ince el becerisini geliştirir. Sonra somut örnek gelir: hamur karıştırmak, kurabiye kesmek → for example. \"baking\" ile \"batter, cookie dough\" aynı konu. B büyük kas becerisine kayıyor, D ve E ters yöne gidiyor, C tanım veriyor.",

  // Çeviri
  25: "Önce ana yapıyı kur: ortam sizi zorlar VE yardımcı olur → forces you ... and helps you. Sıra aynı, fazlalık yok: B. A \"is what forces\" ile vurgu ekliyor ve \"sizi\" eksik. C \"not only ... but also\" ekliyor. D ve E ana cümleyi değiştiriyor.",
  26: "\"karşılık gelir\" = refers to. Ana cümle: Psikolojik ilk yardım ... önleme karşılık gelir. refers to yalnızca D'de ana fiil. E \"sağlar\"ı ana fiil yapıyor. B \"farklı\"yı önlemlere bağlıyor, oysa farklı olan sebepler. C özneyi insanlar yapıyor.",
  27: "Ana cümle: Acupuncture generally helps alleviate = Akupunktur ... hafifletilmesine genellikle yardımcı olur. \"cannot ... or would\" = edilemeyen YA DA yaratan: B. A'da \"edilemese de\" zıtlığı uydurma. C edilgen yapıyor, D \"ancak\" ekliyor, E özneyi hastalıklar yapıyor.",
  28: "\"Tarihi ve mirası ilham kaynağı olan Türkiye\" = Türkiye, whose history and heritage have been a source of inspiration. İlham veren Türkiye değil, tarihi; E burada düşüyor. \"de\" = as well. A yazarları özne yapıyor, B \"sayesinde\" (thanks to) diyor, D \"while\" ile iki cümleyi karşılaştırıyor.",
  29: "Sırayla kur: emin değilseniz → If you are not certain; tüketmemelisiniz → should not consume; çünkü → as. Üçü de C'de, \"hızlı bir biçimde\" de var. A \"quickly\"yi atlıyor ve must not diyor. B \"emin olsanız bile\" diyor. D mantar zehirli olabilir diye başlıyor. E \"emin olmalısınız\" diyor.",
  30: "Ana cümle: Learning a second language is a long and complex process; sonra çünkü = as. \"Ulaşmanız VE geliştirmeniz\" iki ayrı iş, and ile bağlı: D. A \"by developing\" ile ikinciyi birincinin yolu yapıyor. B \"while embracing\" diyor. C ve E'de çünkü yok.",
  31: "\"which mostly results from...\" virgüllü ek bilgi; Türkçede ismin önüne gelir: \"...kaynaklanan azalma\". Ana fiil is one of = sorunlardan biridir: C. A ve B ek bilgiyi ana yargı yapıyor. D \"olduğu için\" sebebini uyduruyor. E ana fiili \"kaynaklanmaktadır\" yapıyor.",
  32: "Ana cümle: sınırlar ... \"Ateş Çemberi\" olarak anılır. Sebebi iki tane: ev sahipliği yaptığı VE barındırdığı için → because they are home to ... and comprise: B. A %75'i sebepten çıkarıyor. C'de sebep yok. D sebebi yanlış yere koyuyor. E'de ana cümle değişmiş.",

  // Diyalog
  33: "Boşluktan sonraki cevaba bak: \"Bu, yeni ayın doğuşuyla ilgili, 21 Ocak ile 20 Şubat arasında olabilir\". Yani tarihin neden değiştiği sorulmuş: C. \"That has something to do with\" bir sebep cevabıdır. D adını, E gününü, B uzunluğunu soruyor.",
  34: "Jim'in son sözü: \"İnsanların bireyselliğe dikkat etmemesi yazık\". Önceki cümlede her insanın farklı olduğu söylenmiş olmalı: we are all unique. individuality = unique. Diğer şıklarda kişiden kişiye farklılık yok.",
  35: "Jenny \"It's worth giving it a try\" diyor: denemeye değer. Denenecek bir şey önerilmiş olmalı: some techniques. A, B, C ve E kaygıyı anlatıyor ama denenecek bir şey vermiyor.",
  36: "Marie \"What's that?\" diye tanım sormuş, sonra \"Ben de çoğu zaman öyle davranıyorum\" diyor. Yani Seth bir tanım ve davranış örneği vermiş: C. A ve D tanım vermiyor. B aşırı olumluluğu anlatıyor. E \"kötü değil\" diyor, oysa Marie bununla baş etmek istiyor.",
  37: "Cevap \"Certainly yes\" ile başlıyor: boşlukta evet/hayır sorusu var. Devamında \"her uygulama bizi izliyor\" deniyor, demek ki soru uygulamaların verimizi kullanmasıydı: B. A ve C konuyu yarara ve korunmaya çekiyor. D korunma yolunu, E yasaları soruyor.",
  38: "Robert \"Şimdi anlaşıldı; insanlar bunu o kadar geç keşfetmiş olamaz, 1950 resmî tanınma\" diyor. Yani müzik daha önce de kullanılıyormuş: had already been using. A bugünü anlatıyor. B ve C zamanı açıklamıyor. D \"tedavi saymadılar\" diyerek ters düşüyor.",
  39: "Cevapta donmuş topraktaki bakterinin salgına yol açtığı örneği var ve \"salgın görebiliriz\" deniyor. Soru: bu canlılar hastalık yapabilir mi? D. A kaynak, B bulaşıcılık farkı, C araştırmacıların görüşü, E önlem soruyor; cevapta bunların hiçbiri yok.",
  40: "Sarah \"Haklısın; kişisel bir bakış eklenirse konu daha yakın gelir\" diyor. Yani Daniel bilgiyi bozmadan ilgiyi canlı tutmaktan söz etmiş: A. C fazla basitleştirmeyi, D görsel ve kolay kelimeyi, B harekete geçmeyi, E izleyici zevkini konuşuyor.",

  // Anlamca en yakın cümle
  41: "Üç parça: tırtılda tavuktan DAHA ÇOK protein var; şaşırtıcı değil; birçok böcekçilin besini. Üçü de B'de. A \"tavuk kadar\" diyor. C \"tavuk yerine\" diyor. D proteini tersine çeviriyor. E \"şaşırtıcı biçimde\" diyor.",
  42: "Kontrolsüz yüksek tansiyon riski artırabilir → düzenli ölçtür VE sonucu doktorla konuş. B hepsini koruyor (can ≈ may, regularly ≈ routinely). A \"doktorun emirlerine uy\" ve \"büyük ihtimalle\" ekliyor. C sebebi değiştiriyor. D \"kontrol edilemeyen\" ve kesin will diyor. E \"çoğu zaman büyük risk\" diyor.",
  43: "Ok yönünü çiz: tat duyusu azalır → tuz ve şeker artar → tansiyon ve besin kaybına katkı. Oku aynı kalan tek şık B. A ve E tat kaybını sonuca çeviriyor. C \"tuz yüzünden tat azalıyor\" diyor. D her şeyi tersine döndürüyor.",
  44: "but = although, few = a small number, because of = due to. C üçünü de karşılıyor. A \"derslere rağmen\" diyor. B \"cesaretini kırabilir\" diye olasılık ekliyor. D \"ilgilerini çekmiyor\" diyor. E dersi sebep olmaktan çıkarıp sonuç yapıyor.",
  45: "İki yarı: bölge için büyük fırsat AMA bilinen yerler için olası tehdit; sebep yüksek potansiyeli. A hepsini taşıyor: great potential, opportunity, could threaten. B ve C'de \"fırsat sunuyor\" yargısı kayboluyor. D ve E özneyi turizm sektörü yapıyor.",
  46: "Üç bilgi: ilaçlamada antibiyotik hızla arttı; en çok streptomisin kullanılıyor; amaç bahçeleri tehdit eden hastalığı kontrol etmek. E üçünü de söylüyor. A \"hâlâ tehlikede\", B \"kontrol edilemiyor\", C \"olmasa yok olurdu\", D \"suçlanıyor\" ekliyor. Eklenen bilgi şıkkı düşürür.",
  47: "Hastalık hastası: aşırı kaygılı → ölümcül hastalığı var sanıyor → doktor yok dese BİLE inanmayı sürdürüyor. even after = even if: D. C \"doktor deyince vazgeçer\" diyor (unless), tam tersi. A tanımı yalnızca inatçılara veriyor. B ve E doktordan güvence istemeyi ekliyor.",
  48: "ever since a century ago = yüz yıl öncesinden beri; ever-grander = larger and larger; what particles are made of = what atoms are composed of: C. A \"atom nasıl çalışır\" diyor. B amacı model yapmak sanıyor. D modeli anlamaktan söz ediyor. E yüz yıl önce yapılanı hızlandırıcı sanıyor.",

  // Paragraf tamamlama
  49: "Önceki cümle: \"yalnızca betimlemekle kalmadı\". Devamı ne yaptığını söylemeli: karşılaştırdı, eleştirerek değerlendirdi. \"it\" = subject matter. Sonraki \"Thus ... önyargısız ve meraklı\" da buna bağlı: C. B yine yalnızca betimleme. A, D ve E \"kalmadı\" sözünü tamamlamıyor.",
  50: "Önce \"arılar kendini kopyalıyor\", sonra \"dişi üreterek yeni kraliçeyi doğururlar, koloni yaşar\". Arada kraliçenin öldüğü söylenmeli; \"this cloning trick\" de önceki cümleye bağlanıyor: A. B gene, C başka arılara, D çatışmaya, E başka kovanlara kayıyor.",
  51: "Sonraki cümle: \"They ALSO ... kurumun gayriresmî yanına alışırlar\". Demek ki önce resmî yanı anlatılmış: formal mission, policies. formal ↔ informal ve also birlikte A'yı gösteriyor. Diğer şıklarda alışılan bir şey yok.",
  52: "Sonraki cümlelerde hep zıt yanlar var: ulusal AMA uluslararası, sanat YİNE DE ticari başarı. Bunu haber veren cümle: contradictory aspects (çelişkili yanlar). Ayrıca paragraf \"film akımı nedir?\" diye başlıyor, E ona da cevap veriyor. A isim, B görüntü, C ve D eleştiri konusuna kayıyor.",
  53: "Önce \"bu zevkin bir bedeli var\", sonra \"They ALSO have other health disadvantages\". other demek, bir zarar zaten söylenmiş: yüksek kalori, kilo. B. D olumlu. A genel bir öğüt. C ve E paragrafın devamında zaten söylenenleri erken söylüyor.",
  54: "Sonraki cümlede \"such an event\" ve \"such an occurrence\" var: boşlukta tek bir olay anlatılmış olmalı. 30 dalgıcın bir kaplumbağayı kovalaması: A. \"This leads to\" da önceki merakın sonucu. Diğer şıkların hiçbirinde olay yok.",
  55: "Önce \"birçok açıklama var\" deniyor, sonra aşırı koruyan aileler ve testler anlatılıyor; ikisi de yardım etmek isterken zarar veriyor. C bunu özetliyor: önlemesi gereken şeyler krizi sürdürüyor. \"families and professionals\" = aileler ve testler. B \"ilgi azlığı\" diyerek ters düşüyor.",
  56: "Önce \"dezavantajı kullanışsız olması\" (awkwardness), sonra \"AMA bu kullanışsız aletler güç kazandırır\". Arada kullanışsızlık açıklanmalı: tutacak yeri yok, ağırlığı dengesiz → B. Diğerleri genel alet bilgisi veriyor, kullanışsızlıktan söz etmiyor.",

  // Anlatım bütünlüğü
  57: "Paragraf zıtlıkları anlatıyor: güzel ↔ çirkin, tarihî ↔ ileri görüşlü, en yüksek ↔ en alçak. IV yalnızca eyaletin büyüklüğünü söylüyor, içinde zıtlık yok. Tuzak: I'de \"immense\" geçtiği için büyüklük konuya uygun sanılır.",
  58: "Paragraf iyi haberi anlatıyor: kaplan sayısı artıyor. III'teki \"The boost in numbers\" doğrudan I'e bağlanır. Aradaki II ise sayıların neden azaldığını söyleyip zinciri koparıyor. IV geçmişi hatırlatıyor ama V'teki \"This is an achievement\" için gerekli.",
  59: "Zincir: Venüs'te okyanus yok → Dünya'da okyanus karbondioksidi emer → Venüs'te emilmez, birikir → sonuç güçlü sera etkisi. IV bitki ve toprağın buharlaşmasını anlatıyor. V'teki \"The result\" III'e bağlanır, IV'e değil.",
  60: "Paragraf çığın neden oluştuğunu sayıyor: eğim, zayıf katman, yoğun kar, rüzgâr. IV ise kayakçılara kemik kırmama öğüdü veriyor. Tuzak: \"weak layers\" sözü III'ten alınmış, yani kelime aynı ama konu farklı.",
  61: "V'teki \"his system was very much like Copernicus' later system\" III'teki İbnü'ş-Şâtır'ı anlatıyor. Araya giren IV öznesi Kopernik olan bir cümle; onu okuyunca \"his\" yanlış kişiye gider. Zamir zincirini koparan cümle: IV.",
  62: "I \"eskiden derin deniz boş sanılırdı\", III \"AMA bugün bilim insanları bu eski fikri bıraktı\" diyor. But doğrudan I'e bağlanır. II ise canlıları ayrıntısıyla sayıp araya giriyor. II'den sonra \"But\" demek anlamsız kalır.",
  63: "Sıra: BPA plastikte kullanılır → birçok kapta bulunur → zararı görüldü → önlem. II ise hava ve su yoluyla maruz kalmayı anlatıyor. I'deki plastikten III'teki kaplara geçişi bozuyor. Tuzak: BPA sözcüğü her cümlede var, sözcüğe değil konuya bak.",
  64: "V \"these changes\" diyor: göçebelikten tarıma, tarımdan şehre geçiş (I, II, III). IV ise yöneticiler ve köylüler arasındaki toplum yapısını anlatıyor, bir değişim değil. Ayrıca medeniyet adı V'te ilk kez veriliyor, IV onu erken kullanıyor.",
};

const DENEME_2: Record<number, string> = {
  // Kelime
  1: "Terfi kararı bugünkü performansa göre veriliyor. Öyleyse kariyer için işinde yetkin olman gerekir: competence = yetkinlik. assurance: güvence, balance: denge, recession: ekonomik durgunluk, insurance: sigorta.",
  2: "Despite zıtlık haber veriyor: ıssız bir yer AMA altında zengin kaynak var, yani herkes sahip olmak istiyor. Bu bir anlaşmazlık doğurur: controversy about. discrimination: ayrımcılık, substitution: yerine koyma, exposure: maruz kalma, neglect: ihmal.",
  3: "\"Her şehirde görülür ama en çok ---- büyük şehirlerde\": görülmek ile aynı yönde bir sıfat lazım: evident = belirgin. arbitrary: keyfî, convenient: elverişli, constructive: yapıcı, mediocre: vasat.",
  4: "Koalalar aşırı avlanmış; demek ki sayıları çok sert düşmüş: drop drastically. Düşüş ve artış fiillerinin yanında drastically, dramatically, sharply ara. strictly: katı biçimde, cautiously: dikkatle, ardently: tutkuyla, merely: yalnızca.",
  5: "Boşluktan sonra themselves var: manifest itself = kendini göstermek, ortaya çıkmak. Hastalık kendini konuşmada gösterir. alienate: yabancılaştırmak, diminish: azalmak; hastalık kendini geliştirmez ya da almaz.",
  6: "Kimyasal bileşikler → kanser: sebep ve sonuç ilişkisi. lead to = -e yol açmak. rely on: güvenmek, break into: zorla girmek, pass for: sanılmak, call off: iptal etmek.",

  // Dil bilgisi
  7: "Recently, present perfect'in habercisidir: have uncovered. İkinci boşluk genel bir gerçek: alışkanlıklar rol oynar → play. A'da uncover geniş zaman, recently ile uymaz. E'de had played, hâlâ süren bir gerçeği geçmişe gömer.",
  8: "Bazı insanlar 6 metreden görebilir: can = yetenek. Normal gören biri aynı netlik için yaklaşmak zorunda kalırdı; bu hayalî bir durum: would have to move. must ve ought to zorunluluk verir, oysa burada yetenek anlatılıyor.",
  9: "İki kalıbı bil, soru biter: the chance to do ve consider doing. Yalnızca E ikisini de veriyor. consider'dan sonra asla to gelmez; böylece B, C ve D düşer. A'da having consumed gereksiz yere geçmişe gidiyor.",
  10: "equate A with B = A'yı B ile bir tutmak. obstacle to = -in önündeki engel. Tek kalıbı bilsen bile B çıkar. Tuzak: \"mutlulukla özgürlük arasında\" diye düşünüp between seçmek; between, and ister.",
  11: "İşlem sırasında uyanık olmak: during procedures. Uygun aday: candidate for. İkisi birlikte yalnızca C'de. through \"boyunca\" gibi görünse de A'daki candidates at diye bir kullanım yok.",
  12: "Sosyal medya artık hayatın parçası; bu yüzden ilgi artıyor. Now that = artık ... olduğuna göre, sebep verir. Although ve While zıtlık ister ama iki taraf aynı yönde. Supposing that: diyelim ki. As much as: her ne kadar.",
  13: "\"Yıllarca değersiz gördüler\" ↔ \"son zamanlarda önemini fark ettiler\". Eski ile yeni ters: however. accordingly ve as a result sonuç, in other words tekrar, for example örnek verir; burada hiçbiri yok.",
  14: "Çok yediği hâlde neden kilo veriyor? Çünkü kas ve yağ glikoz alamayıp küçülüyor: because. Cümledeki zıtlığı baştaki even though zaten kurmuş, bu yüzden although ikinci kez gerekmez. in case: olur diye, as long as: -dığı sürece.",
  15: "\"İster uzun süreli hayranı ol ister ara sıra takip et, bunu zaten biliyorsun\": whether ... or. Sonuç iki durumda da aynı kalıyorsa bu kalıbı ara. Both, and ister; Neither, nor ister ve cümleyi olumsuz yapar.",
  16: "Birçok sızıntı olayı var AMA çok az araştırma var. Beklenmeyen sonuç + arkasından isim gelmesi: Despite. Due to ve As a result of \"çok olay olduğu için az araştırma\" derdi, mantıksız olurdu. Similar to: benzer, In accordance with: uygun olarak.",

  // Cloze
  17: "\"Müziği değiştirmesinin YANI SIRA gençlerin müzikle ilişkisini de değiştirdi.\" İki başarı üst üste ekleniyor: In addition to. Instead of birini iptal eder; Despite ve In contrast with zıtlık ister.",
  18: "otherwise = yoksa, o olmasaydı. Elvis olmasaydı beyaz gençler bu müzikle tanışmazdı: geçmişe dair hayalî sonuç → would not have been exposed. otherwise + geçmiş görürsen would have ara. should not have: olmamalıydı, başka anlam.",
  19: "popularise something for an audience: bir şeyi bir kitle için yaygınlaştırmak. Kime yönelik olduğu for ile verilir. against: karşı, without: -sız, under: altında; towards hareket yönü bildirir.",
  20: "\"Bu müziği yapan ilk beyaz kesinlikle o değildi\" ↔ \"bu türleri birleştiren ilk kişi oydu\". Değildi / oydu karşıtlığı: however. for instance örnek, as a result sonuç, in short özet, that is açıklama verir.",
  21: "Cümlede Elvis için hep zıt sıfatlar sayılıyor: cömert ama bencil. Yani çelişkileri kendinde taşıyor: embody = bünyesinde barındırmak. cease: son vermek, falsify: tahrif etmek, condemn: kınamak, devastate: yıkmak.",
  22: "Sağlıklı alışkanlığı zorunluluk olarak değil, fırsat olarak görmek: opportunities rather than obligations. Olumlu ve olumsuz iki seçenekten biri tercih ediliyor. because of sebep, in spite of zıtlık, contrary to \"-in tersine\" demektir.",
  23: "Sonraki cümlede brokolinin çıtır ve lezzetli olduğu anlatılıyor; bunlar özelliktir: attributes. Sonda da \"wonderful qualities\" geçiyor, aynı anlam. ration: tayın, possession: sahip olunan şey, structure: yapı, sense: duyu.",
  24: "\"Yerlerse kendilerini iyi hissederler\": koşul → if. \"would feel\" de bunu destekliyor. unless \"yemezlerse\" demek olurdu, tam ters. moreover cümle bağlar, burada yan cümle var.",
  25: "craving for = bir şeye duyulan güçlü istek. İstek bildiren isimler genelde for alır: desire for, need for, craving for. Kalıbı ezberle; mantıkla to seçmek kolay bir tuzak.",
  26: "encourage someone to do something. Nesne (them) varsa arkasından to + yalın fiil gelir: to make. to have made geçmişi anlatır, gerek yok. let ve make ile karıştırma; yalın fiili onlar ister.",

  // Cümle tamamlama
  27: "Even though: \"birçok kişi hâlâ inanmıyor\" ↔ \"kanıtlar çok güçlü\". İnanmamak ile güçlü kanıt karşı karşıya: A. D ve E ilk yarıyla aynı yönde. B sonuçların belirsizliğine, C tesadüfe kayıyor.",
  28: "\"if doing so helps them...\": doing so bir eylemi, them kişileri gösterir. C'de ikisi de var: insanlar zor duyguları kabul eder (welcome), bu onları hedefe götürüyorsa. A, B ve D'de bu kişilerin yapacağı bir eylem yok; E yalnızca puan bilgisi veriyor.",
  29: "Because of health hazards: zararlı olduğu için ne yapılır? Yasaklanır: has been banned. Diğer şıklar kurşunun ne kadar yaygın ve kullanışlı olduğunu anlatıyor; zarar bunların sebebi olamaz.",
  30: "Unless = -medikçe: yardım etmezlerse kötü bir sonuç olur → çevre projeleri durabilir. could come to a halt = durma noktasına gelebilir. B, C ve D \"yardım etmezlerse\" koşulunun sonucu değil, genel bilgi.",
  31: "Provided that = -mek şartıyla, iyi bir sonuç bekletir. Program iyi tasarlanır ve yönetilirse öğrenci kredileri işe yarar: valuable contribution. Diğer şıklar kredi hakkında doğru bilgiler ama bu koşula bağlı değil.",
  32: "\"can hope to\" bir umut, bunun gerçekleşmesi için şart gerekir: only if. Çin tıbbı ancak yeni bilimsel bulgulara dikkat edilirse Batı tıbbıyla ortak olabilir. C zıtlık, A taviz, D rastgele zaman veriyor. E'deki \"as if\" \"sanki\" demek.",
  33: "\"Çöp gömme ana yöntem\" ↔ \"ama başka yöntemler aranıyor\": though + alternative methods. D because ile \"geri dönüştürülebildiği için gömülüyor\" diyor, mantığı ters. A eski çöplükleri, B çürüme süresini anlatıyor. C'deki sebep tam kurulmuyor.",
  34: "\"Popülerliği arttı\" ↔ \"sağlık sorunlarına yatkın oldukları söyleniyor\": although. A'daki because \"nefes alamadıkları için popüler\" demek olur. B'nin iki yarısı zıt değil. D ve E popülerliğin artmasını açıklamıyor.",
  35: "\"Yüzyıllardır biliniyor\" ↔ \"ama kafein ancak 1800'lerde ayrıştırıldı\". Eski ile geç karşı karşıya; only in the early 1800s ipucu. B ve C'de bilim insanlarının işi içme keyfinin sebebi gibi duruyor. A ve E zaman karşıtlığı kurmuyor.",
  36: "Rezil olmaktan korkan kişi ne yapar? Kaçınır: and therefore they will avoid. \"such participation\" da \"doing something in public\"i karşılıyor. D although ile aynı şeyi zıtlık gibi sunuyor. C örneği sebep yapıyor. A ve E başka konu.",

  // Çeviri
  37: "Ana cümle etken: two German mountaineers discovered = iki dağcı buldular. Yalnızca B hem etken hem tek cümle. C edilgen. A cümleyi \"ve bu adam\" ile ikiye bölüyor. D'nin ana fiili \"korunmuştur\", E'nin \"anılmaktadır\".",
  38: "Because'un altında iki sebep var: vazgeçilmez VE tat veriyor. Ana cümle: insanlar ilgilenmiştir. D'de iki sebep de \"için\"e bağlı. A yalnızca tadı sebep yapıyor. B'de sebep yok. C \"nedeni ... olmasıdır\" diye kuruyor. E tadı sebepten çıkarıyor.",
  39: "refers to = anlamını taşır. İçi: algılamak VE betimlemek; amaç: doğrulanabilir gözlem (in order to, verified). Hepsi D'de. A amacı \"yanı sıra\" yapıyor. B ve E verified yerine \"gözlemlenebilecek\" diyor. C \"gerekmektedir\" ekliyor.",
  40: "Sırayı takip et: açık insanlar → bilgiyi farklı işler → BU yaratıcılığı artırır (and this helps) → böylece (so) çözümleri fark ederler. E aynı sırada. A yeteneği yaratıcılığa, B çözüm bulmaya bağlıyor. C ve D \"açık olma\"nın yerini değiştiriyor.",
  41: "Ana cümle: Evlat edinme ... bir olgudur = Adoption is a phenomenon that constantly evolves. C ve E ana fiili \"evolves\" yapıyor. B iki ayrı cümle kuruyor. D \"refers to\" ve \"karşılamak amacıyla\" diyor, oysa Türkçede \"uygun olarak\" (in relation to) var.",
  42: "Üç parça: -masına rağmen mekanizmaları VAR; biriken maddeler VARDIR; bunlar iritasyona VEYA hastalığa yol açar. A'da there are ve or var. B, C, D ve E iritasyonu hastalığın sebebi yapıyor, yani \"veya\" kayboluyor.",

  // Paragraf
  43: "\"more than a quarter of a century ago\" = metindeki twenty-seven years ago. Orada \"deep political and economic crisis\" var; B aynı şeyi başka sözle söylüyor: administrative and financial difficulties. A ve E tam tersi. D \"more stable\" diyor. C altyapıdan söz ediyor, metinde yok.",
  44: "1994 anlaşması yatırımcılara petrol sahalarını açmış, ardından \"inflow of capital\" gelmiş: A. B'deki Sovyet yardımı metinde yok. C tersini söylüyor; ülke alıcı değil satıcı. D'de en büyük zorluk petrol dışına çıkmak olmalıydı. E'deki \"limited\" metne ters.",
  45: "\"Yüzyılın anlaşması\" diye anılmak bir övgüdür: hailed as = praised. Kelimeyi bilmesen de çevresine bak: övücü bir ad var. ignore: görmezden gelmek, recruit: işe almak, cease: durmak, retain: elde tutmak.",
  46: "Metin \"en büyük zorluk diversifying away from hydrocarbons, petrol dışı ekonomi öncelik\" diyor: başka gelir kaynağı aramak. A'daki \"hemen bırakmak\" yanlış; kırk yıl daha yararlanılacak. D ve E yine petrole bağlı kalmak demek.",
  47: "Metnin ilk cümlesi: \"neredeyse öldü AMA etkisi hâlâ çok büyük\". D aynısı. A \"evrilemedi\" diyor, metinde evolving version var. B zamanı yanlış: zirve 1970'lerin sonu. C \"unutuldu\" diyor. E uydurma bir sebep.",
  48: "\"Sonraki yazılarının çoğu bu kitabın fikirlerini yeniden işler ya da genişletir\": demek ki kitap temel taşı, cornerstone. B ters; önce edebiyatı etkiledi. C ve E etkileyeni etkilenen yapıyor. D'deki isimler kitabın konusu değil.",
  49: "\"saw his ideas as so revolutionary that...\" so ... that sebebi verir: fikirleri devrimciydi. revolutionary = groundbreaking. C doğru gibi durur, çünkü başka alanları etkilemesi metinde var; ama bu kıyasın sebebi olarak o söylenmiyor.",
  50: "\"an evolving version ... has been absorbed by later thinking\" = zamanla evrildi ve bugünkü çalışmalara girdi: E. A tuzak: etkisi edebiyatın ötesine, beşerî ve sosyal bilimlere KADAR gitti; onların ötesine değil. B, C ve D metinde yok.",
  51: "İlk cümle: gaz salımı okyanusları asitleştirir; sonra \"changes in ocean chemistry they cause\". B aynısı. A sebep ile sonucu ters çeviriyor. C okyanusun zaten yaptığı bir işi gaza mal ediyor. D ve E karşılaştırması metinde yok.",
  52: "DMS güneş ışığını uzaya yansıtıp gezegeni soğutuyor: cooling = decreasing the temperatures. B asitleşmeye yol açtığını söylüyor, oysa asitleşme DMS'yi azaltıyor. C bitkinin yansıttığını söylüyor; yansıtan DMS. D ve E de ters.",
  53: "2100'de sanayi öncesine göre daha az DMS salınacak; demek ki eskiden daha çoktu: D. A'da küçük kelime tuzağı: yüzde 18 AZALACAK, yüzde 18'E düşmeyecek. C sebebi ters çeviriyor. E: 2–4,5 artı en çok 0,48 derece, 5'i aşmıyor.",
  54: "Yazar başta \"çoğu insan bunu bilmiyor\" diyor, sonra asitleşmeyi anlatıyor: az bilinen bir etkiyi tanıtmak. A karşılaştırması yok. B yönü ters; metin sıcaklığın etkisini değil sebebini anlatıyor. D çok genel. E öğüt yok.",
  55: "Çalgı çalmak beynin duyu bilgisini yorumlayışını değiştiriyor: brain responds to different stimuli. C \"en iyi\" diyor; metin yalnızca iki yoldan biri diyor. D metindeki \"multisensory and motor\" ile çelişiyor. B ve E metinde yok.",
  56: "\"attention gets better when a new language is studied\" → improve attention. Diğer şıklar ya metinde yok (beyin hasarı, ruhsal bozukluk) ya da müziğe ait (motor ve duyusal yan). Tuzak: iki konunun özelliklerini karıştırmak.",
  57: "\"even a short, intensive course can show beneficial effects\" neredeyse kelimesi kelimesine A. B yaş ve risk, C karşılaştırma, E müzikle birleştirme ekliyor. D'de \"overall\" fazla; çalışma yalnızca bazı işlevlerden (some) söz ediyor.",
  58: "Son cümle: \"it is never too late to start\". Yazar seni başlamaya çağırıyor: Encouraging. Tutum sorusunda son cümleye ve olumlu ya da olumsuz sözcüklere bak. Burada never too late ve beneficial olumlu; Neutral bu yüzden düşer.",
  59: "İlaçlar arıtmada yok olmuyor, suya karışıyor, balık ve kuşların davranışını bozuyor: C. B \"arıtmada giderilen\" diyor, metin \"giderilmeyen\". D'de only yanlış; temiz bölgelerde de bulunmuş. A ve E metinde yok.",
  60: "Böceği yiyen örümcek, balık, kuş, yarasa, kurbağa: zincirle geçiyor. Yarasa ve kuş suda yaşamıyor; \"suda yaşasın yaşamasın, dolaylı etki\" = B. C \"tedavide emilmeyen 69 ilaç yüzünden\" diyor. D pristine'i (el değmemiş) zengin sanıyor. E \"ölümcül\" ekliyor.",
  61: "Balıklar \"less vigilant about avoiding predators\" oluyor: daha az tetikte, yani av olmaya daha açık: B. A örümcek diyor, oysa dişiye az şarkı söyleyen kuşlar. C, D ve E'deki karşılaştırmalar metinde yok.",
  62: "Metin baştan sona ilacın suya karışıp hayvanlara zarar vermesini anlatıyor: ilaç kirleticiye dönüşünce. A yalnızca yöntem, B arıtma yolları, E tek ayrıntı. C çok geniş; konu her türlü kirlilik değil, ilaç. Başlık ne dar ne geniş olmalı.",

  // Diyalog
  63: "Graham sonra \"orada yediğin HEMEN HER ŞEY lezzetli gelir\" diyor; bu, \"çantaya ne koyayım?\" sorusunun cevabı: C. A ve B zaten öneri veriyor, cevabı gereksiz kılar. D'nin \"less risky\" sözünün karşılığı yok. E suya geri dönüyor.",
  64: "Eleanor \"demek başka bitkiler onları yenecek, onlarla beslenen hayvanlar da yok olacak\" diyor. THEY bir bitki olmalı: crops. B'de tarım bitkileri ve yerlerini alan yabani türler var. A zekâya, C hayvanlara, D patlamalara, E plastiğe gidiyor.",
  65: "Debbie \"bilmiyordum; adın tarihi sandığımdan basitmiş\" diyor. Demek ki net ve basit bir açıklama gelmiş: Buda + Pest. A bilmediğini söylüyor. B adın hep aynı olduğunu söylüyor, nereden geldiğini değil. D ve E açıklama vermiyor.",
  66: "Alison \"But THOSE EFFORTS kıyıya zarar veriyor\" diyor. Önceki cümlede insanların yaptığı bir çaba olmalı: breakwaters and seawalls. A göçü, C avlanmayı, D istiridyenin dayanıklılığını, E resifin korunmasını konuşuyor.",
  67: "Sarah \"şehirde kalalım\" diyor; cevaptan sonra \"öyleyse ısırılmamayı öğrenelim\" diye plan değiştiriyor. Demek ki şehir de güvenli değilmiş: D. Actually itirazı haber verir. C öneriyi kabul ediyor. A şehirden söz etmiyor. B belirti, E tedavi.",

  // Anlamca en yakın cümle
  68: "İki parça: hikâye zengin bir gelenek doğurdu + nerede geçtiği hâlâ bilinmiyor. A ikisini de taşıyor: gave rise to, confusing where it took place. B \"kabul ediyorlar\" ekliyor. C ve D kafası karışan konuyu değiştiriyor. E geleneği bilim insanlarına yazdırıyor.",
  69: "Azalan şey hücrelerin GÜCÜ, sayısı değil; sonuç da kesin değil olası (can ≈ may). D ikisini de koruyor. A \"sayıları azalır\" diyor. B \"causes\" ile kesin konuşuyor. C gücü insanlara veriyor. E sırayı bozuyor.",
  70: "rarely above 15 cm = barely longer than 15 cm; one of the smallest = among the tiniest; largely = mostly: B. A \"en küçüğü\" diyor. C \"çünkü\" ekliyor. D böceklerin ARASINDA yaşadığını söylüyor; oysa living off = beslenmek. E 15 cm'yi avlara veriyor.",
  71: "While = zıtlık: şehir büyümesi refahla ilişkilendirilebilir AMA sağlık eşitsizliği en çok şehirlerde. D'de however var. A, B ve C refahı ya da büyümeyi eşitsizliğin sebebi yapıyor. E \"as long as\" ile koşul uyduruyor.",

  // Paragraf tamamlama
  72: "Sonraki cümle: \"araştırmacılar YALNIZCA Sauromatianların izini buldu\". only, bir eksikliği haber verir: Amazonların kendisine dair kanıt yok → B. Ardından \"Nevertheless efsane popülerdi\" de buna uyuyor. Diğerleri hikâyeyi anlatmayı sürdürüyor.",
  73: "Önce bir sebep (kişilik), sonra \"çağın ruhu AS WELL rol oynar\" ile başka bir sebep. Arada da sebep olmalı: iş ortamı. \"can ALSO be the product of\" tam bu. B patronu, C ve D zararı, E istatistiği anlatıyor.",
  74: "Önce \"yeni bir sorun değil\". Sonra aldatmanın kazandırdıkları. Arada hem eskiliği hem yalanı söyleyen cümle gerek: insanlar konuşmanın başından beri yalan söylüyor: A. B çözüm, C kaygı, D etik, E medya; hiçbiri \"eski\" fikrini sürdürmüyor.",
  75: "Son cümle: \"ABI tam da BU SORUNU ele alır\". this very issue bir eksikliği göstermeli: hiçbir kitap bu teknolojilerin nasıl birleştirileceğini anlatmamış: D. \"none of these\" de önceki kitaplara bağlanıyor. Diğerlerinde çözülecek bir sorun yok.",

  // Anlatım bütünlüğü
  76: "Paragraf internetten alışverişin nasıl işlediğini anlatıyor: basit görünür, hizmetler, ürünler, arkadaki karmaşık ağ. III ise öneri sistemleriyle kullanıcı davranışını tahmin etmeyi anlatıyor. IV'teki \"And with retail goods\" II'deki Services'e bağlanır.",
  77: "Paragraf canlı konsere GİTMENİN yararlarını anlatıyor: beyin uyumu, hormonlar. III ise sanal konserin sunduklarını övüyor. IV'teki \"But a concert's impact is not limited to...\" da II'deki keyfe bağlanır. Tuzak: III'te de konser geçiyor.",
  78: "Paragraf iki dilli beynin dil öğrenmesini ve beyin farklarını anlatıyor. IV ailelerin çocuk yetiştirme kaygısı. V'teki \"the neuroscience behind THIS\" III'teki beyin farkına bağlanır; IV araya girince bağ kopuyor.",
  79: "Sıra: Ay 40 yıl unutuldu → 2013'te değişti → ilgi patladı → NASA ve Çin geri koşuyor. V'teki \"racing back to it\" III'teki ilgiyi sürdürüyor. IV ise su aramayı anlatıyor; ilginin artışıyla ilgili değil.",
  80: "Paragraf kütleçekim dalgalarını anlatıyor: tahmin → açıklama → yıllarca kanıt yok → 2016'da bulundu. II başka galaksilerin keşfini anlatıyor, dalgalarla ilgisi yok. III'teki \"The German-born physicist\" doğrudan I'deki Einstein'a bağlanır.",
};

const DENEME_3: Record<number, string> = {
  // Kelime
  1: "Korku insanı paraşütle atlamaktan alıkoyar: deterrent to = caydırıcı şey. \"but ... high cost\" de ikinci bir engel ekliyor, yani boşluk da engel olmalı. resemblance: benzerlik, adjustment: uyum, submission: boyun eğme, adherence: bağlılık.",
  2: "\"En yaygın alerji\" AMA yaşa ve gruba göre değişen ne? Yaygınlık: prevalence. common ile aynı fikir. utilisation: kullanım, withdrawal: geri çekilme, precaution: önlem, termination: sona erme.",
  3: "\"as it takes time\" sebebi veriyor: zaman alıyorsa anlık DEĞİLDİR: not instantaneous. Boşluktan önceki not'ı gözden kaçırma. hospitable: konuksever, convertible: dönüştürülebilir, detrimental: zararlı, preliminary: ön.",
  4: "Sorun dünya çapına yayılmış; demek ki artış çok hızlı: increase exponentially = katlanarak artmak. conveniently: elverişli biçimde, alternatively: ya da, precisely: tam olarak, fruitfully: verimli biçimde.",
  5: "Bilgisayar okuryazarlığının yolu yetkinlik kazanmaktır: attain competence. exclude: dışlamak, relieve: hafifletmek, deteriorate: kötüleşmek, restrict: kısıtlamak; hepsi olumsuz ya da ilgisiz.",
  6: "\"but ... minefield (mayın tarlası)\" kötü bir şeyi haber veriyor: insanlar sorunla karşılaşır: run into problems. look for: aramak, give up: vazgeçmek, turn down: reddetmek, hand over: teslim etmek. Kimse sorun aramaz.",

  // Dil bilgisi
  7: "Çalışmanın sonucu hâlâ geçerli: has revealed. \"are at increased risk\" genel bir gerçek olduğu için yanındaki yan cümle de geniş zaman: people who sleep. İkisi birlikte yalnızca B'de. D ve A geleceğe gidiyor, E her şeyi geçmişe gömüyor.",
  8: "Ideally ↔ in practice: olması gereken ↔ gerçekte olan. Beklenip gerçekleşmeyen şey: should have signified. Gerçekte olan düz geçmiş: moved. must have kesine yakın tahmindir, burada gerçekleşmedi.",
  9: "Protez ayak parmağı mumyaya takılmış, yani edilgen: attached (which was attached). Ana özne \"The discovery\", tekil: proves. \"nothing new\" genel bir gerçek olduğu için geniş zaman uygun. D'deki attaching etken olur, parmak bir şey takmaz.",
  10: "Nasıl kilo veriyor? Kendini aç bırakarak: through = yoluyla. Kimlerde görülüyor? Genç kızlar arasında: among. Grup içinde görülen şey için among ara. D'deki by makul görünür ama \"found on girls\" olmaz.",
  11: "concern about = -e ilişkin kaygı. Enerji bir kaynaktan üretilir: generated from sources. Tuzak: E'deki concerns over da doğru bir kullanım, ama generated into sources olmaz. İki boşluğu da dene.",
  12: "\"Bazı mantarlar yararlı\" ↔ \"bazıları zehirli\". certain types ... others kalıbı iki grubu karşılaştırır: Although. Since sebep, Provided that ve Only when koşul, Once \"-ince\" demektir.",
  13: "\"it is not surprising\" = şaşırtıcı değil. Bir şey şaşırtıcı değilse ortada sebep vardır: Because such a connection existed. Although deseydik \"şaşırtıcı\" olması gerekirdi. not surprising görünce sebep ara.",
  14: "Çocuklar kolay hedef → bu yüzden denetim gerekli. İki yarı aynı yönde, ilk yarı sebep: Since = çünkü. Although ve Even if zıtlık ister. Unless \"hedef olmadıkça\" der, anlamı tersine çevirir.",
  15: "\"Öyle üstün hızları vardı ki hemen yayıldılar\": such + isim + that. Sıfat tek başına olsaydı so gelirdi; burada superior speed bir isim grubu, o yüzden such. Sonda sonuç cümlesi varsa that'i ara.",
  16: "Tarihte kitap önemli ↔ diğer sosyal bilimlerde makale önemli. İki alan karşılaştırılıyor: in contrast to. \"such as\" tuzağı: örnek gibi durur ama \"where articles are far more important\" zıtlığı gösteriyor.",

  // Cloze
  17: "Sonraki cümle: \"It is ALSO because of the political change\". also because, önceden bir sebep söylendiğini gösterir: due to the social changes. Cloze'da boşluktan sonraki cümleyi mutlaka oku; cevap orada.",
  18: "Devrim neden bir dönüm noktası? Modern siyasi kültürün başlangıcı olduğu için: because. Önceki cümlenin sebebi açıklanıyor. although ve unless ters yöne çeker, as if \"sanki\" der.",
  19: "Anayasa kabul edilir: adopt a constitution. Metnin sonunda aynı söz geçiyor: \"constitutions adopted in Europe\". withdraw: geri çekmek, neglect: ihmal etmek, jeopardise: tehlikeye atmak, dispel: gidermek.",
  20: "Üç anayasa Fransa'nın sınırlarının çok ötesinde ilham vermiş: far beyond the borders. far ile en doğal giden edat beyond. Devamında başka ülkelerin kralları anlatılıyor, bu da \"öte\"yi destekliyor.",
  21: "force someone to do something = birini bir şeye zorlamak: to accept. Araya uzun bir nesne girmiş (most ruling monarchs); onu parmağınla kapat, kalıp görünür. to have accepted fazladan geçmişe gider.",
  22: "Eski ortakları ömür boyu hapse girmiş; demek ki onlara ihanet etmiş: betray. execute: idam etmek, recall: hatırlamak, convert: dönüştürmek, anticipate: beklemek. Virgülden sonraki \"sending them to prison\" ipucu.",
  23: "Film neden başarılı? Harika oyuncuları sayesinde: on account of = -den dolayı. at the expense of: pahasına, as opposed to: -in aksine, except for: hariç, in comparison to: -e kıyasla.",
  24: "on the rise = yükselişte. Kalıplaşmış bir söz: yıldızı parlayan bir gangster. Kelime kelime düşünmek burada işe yaramaz; on the rise, on the increase, on the decline üçlüsünü birlikte öğren.",
  25: "ambition to do = bir şey yapma hırsı: to gain. ambition, desire, attempt, decision gibi isimlerden sonra to gelir. Önündeki in'e aldanma; o succeeds in his ambition kalıbının parçası.",
  26: "\"Hikâyeyi heyecanla sürdürüyor\" ↔ \"bazıları suçluları özendirdiğini düşündü\": övgü ile eleştiri: even though. given that sebep, as long as ve only when koşul, as if \"sanki\" verir.",

  // Cümle tamamlama
  27: "\"Unless THEY regard the material THEY ARE TAUGHT as worth learning\": they, ders alanlar, yani öğrenciler. Değerli bulmazlarsa → istekli olmazlar: C. D ve E olumlu genel bilgi, koşulun sonucu değil. A sınıfı, B öğretmeni anlatıyor.",
  28: "While zıtlık: \"süregelen (chronic) stres zarar verir\" ↔ \"kısa süreli stres yararlı olabilir\". chronic ile short-term, problems ile beneficial karşı karşıya. C ve E yine zararı sayıyor, yani aynı yönde. A ve B önlem.",
  29: "İkinci yarı: \"halk onaylamadığı için reklamcılar vazgeçer\". Buna ters düşecek şey: kazançlı olsa BİLE → Even if a successful return. \"such approaches\" = subliminal advertisements. B, C ve D \"vazgeçme\" ile mantıklı bağ kurmuyor. E'deki gerekçesizlik zaten aynı yönde.",
  30: "In addition to physical → yanına başka bir zarar eklenmeli: psychological. Bedensel + ruhsal. A, C ve E zarar eklemiyor. B bir tanım. in addition to'dan sonra aynı türden ikinci bir parça ara.",
  31: "Even though \"geriledi\" ↔ \"ünü yüzyıllarca sürdü\": B. continued for many centuries, decline'ın zıddı. A başlangıcı, C denemeyi, D rahipleri, E dini anlatıyor; hepsi doğru bilgi ama gerilemenin zıddı değil.",
  32: "\"Gezmek mimariyi yaşamanın en iyi yolu\" ↔ \"ama altındaki yapıyı anlamak için çizmelisin\". Görmek yetmez fikri: B. A aynı şeyi tekrar ediyor. C sebep olamaz. D ve E mimar olmaya ve dünyayı değiştirmeye kayıyor.",
  33: "\"Görünüşleri neredeyse aynı\" ↔ \"ama ekşilikleri çok farklı\": nearly identical ile ranges from ... to karşı karşıya. A kullanımı, B kökeni, C vitamini, E parfümü anlatıyor; hiçbiri \"aynı\"nın zıddı değil.",
  34: "Tüketici zor yeniliği benimsemez, MEĞERKİ buna değeceğine inansın: unless they are convinced. \"the effort\" da \"radical behaviour changes\"i karşılıyor. E risk almayı sevdiklerini söylüyor, ters. A, C ve D konuyu değiştiriyor.",
  35: "\"Yerli kültür tehdit altında diye korkuyorlar\" ↔ \"ama geleneksel müziğin yaşaması tersini kanıtlıyor\": proves otherwise = öyle olmadığını gösteriyor. Diğer şıklar bu korkuya cevap vermiyor.",
  36: "Neden en kolay dillerden biri? Çünkü basit ve esnek: because ... simplicity. easiest ile simplicity aynı fikir. A, B ve E \"kolay\" yargısıyla bağ kurmadan başka bilgi veriyor. C'de in order that amaç bildirir; kolay olması bir amaç değil.",

  // Çeviri
  37: "İskelet: \"One of the difficulties ... is that A and thus B\" = zorluklardan biri, A ve DOLAYISIYLA B'dir. D'de ikisi de var. A \"tercih etmeleri\" diyor; relied on tercih değil. B ve E okuryazar olmamayı sebebe indiriyor. C \"dolayısıyla\"yı atlıyor.",
  38: "after turning 60 = 60 yaşına geldikten sonra. may be able to hinder AND reduce: iki ayrı olasılık, ikisi de \"-ebilir\". D'de ikisi de var. B \"engelleyebilen insanlar\" diye daraltıyor. C özneyi kişiler yapıyor. E \"artırsa da ... için\" kuruyor. A \"60 yaşına gelindiğinde\" diyor.",
  39: "As well as being low in calories = düşük kalorili olmalarının yanı sıra; are ... AND can help = ve yardımcı olabilir: C. A ve B \"olduğu için\" ekliyor. D ana bilgiyi değiştiriyor. E'de can kaybolmuş, \"olmaktadır\" kesin konuşuyor.",
  40: "İki ana cümle, arada ancak: started to recover slowly, BUT ... prevented: D. A ve B \"engelleyen şeydi\" vurgusu ekliyor. C \"delayed\" (geciktirdi) diyor, oysa engelledi. E özneyi bozuyor; endüstri kendi kendini engellemiş oluyor.",
  41: "Üç parça: Despite considerable progress + how the brain computes REMAINS an unsolved problem + because questions have not been answered. C. B \"hesap yapabildiği\" (can) diyor. A sebep ile sonucu çeviriyor. D \"so\" ile kuruyor. E \"we cannot solve\" diyor.",
  42: "\"Karşılaştıklarında\" = When ... meet; \"bırakarak\" = abandoning; \"davranabilirler\" = can act: B. A \"likely\" ve \"and abandon\" diyor. C bırakmayı sebep yapıyor. D \"insan vücudunun bölgeleri vardır\" diye başlıyor. E \"if\" ekliyor.",

  // Paragraf
  43: "\"The issue is important BECAUSE our self-image as a species is at stake\": sebep cümlede hazır. B aynısı. D \"güçlenir\" diyor, metinde yok. C ve E kanıtlanmış gibi konuşuyor. Sebep sorusunda metinde because, since ara.",
  44: "İnsanı ayrı tutanların dayanağı: \"language and thought are closely associated\" = strong link. D. A ve B onların karşıtlarının işine yarar. C \"davranış ile düşünce\" diyor, küçük ama önemli fark. E dil öğrenmeye kayıyor.",
  45: "\"animals in captivity AND in the wild ... sophisticated communicative behaviour\" = ister tutsak ister yabani: E. A ve B bir karşılaştırma uyduruyor. C ve D metne ters; alanlar kurulmuş, kanıt bulunmuş.",
  46: "Son cümlede yazar kendi sesiyle konuşuyor: \"it appears plausible that many animals have thoughts\" → makul buluyor: A. B ve D karşı görüş. C \"can be scientifically investigated\" ile çelişiyor. E'deki \"destroyed\" çok sert.",
  47: "\"not mentioned\" sorusu: şıkları tek tek metinde ara. Müşteri, rakip, kur ve faiz riski var. Bankadan kredi ALAMAMAK yok; metin zaten borç almış şirketi anlatıyor: C. E ile C'yi karıştırma.",
  48: "\"linked to the success of ONE IDEA or ONE GEOGRAPHIC REGION\" = a specific idea or location: B. A ve C büyük şirketlerin yaptığı. Tuzak: aynı cümlede whereas var, ikinci yarı küçük şirketlere ait.",
  49: "Son cümle: \"caution cannot simply be thrown to the wind\" = tedbir elden bırakılamaz. Yazar dikkatli: Cautious. \"Fortune favours the brave\" seni Supportive'e çeker, ama ardından BUT geliyor. But'tan sonrası yazarın gerçek sesi.",
  50: "Metin riskleri sayıyor, sonra \"mindful olun, ölçün, yönetin\" diyor: uyarı. inherent = işin doğasında olan. B caydırma yok. C \"yararını aşar\" demiyor. D ve E riski övüyor, metin övmüyor.",
  51: "Metnin ilk cümlesi: parmak ile başparmak arasında tutabiliyorlardı: A. Eski araştırma \"yapamazlar\" diyordu, \"contrary to\" bunu soruyor. D ve E eski görüş. B \"çok çaba harcadı\", C \"takı yaparak öğrendi\" diyor; metinde yok.",
  52: "Kemikler kalın olduğu için ince iş yapamazlar sanılıyordu: \"implying a lack of fine control\", \"previous studies\". B'deki previously considered anahtar. A \"only power grips\" diyor; yeni bulgu tersini gösteriyor. C ve D sebep uyduruyor.",
  53: "Önce iki kanıt çelişiyordu (\"was at odds with\"), bu çalışma onları uyuşturdu: reconcile = uzlaştırmak, en yakını matches. challenge: karşı çıkmak, divide: bölmek, identify: belirlemek, abandon: bırakmak.",
  54: "Metin tek soruya cevap arıyor: Neandertal elini nasıl kullanıyordu, güçle mi incelikle mi? E. C yalnızca kemik karşılaştırması değil. A etkiyi, D modern insanı öne alıyor. B tarihî kayıt diyor, yöntem 3D tarama.",
  55: "7,3'e karşı 0,07 ölüm: uçak çok daha güvenli: C. \"one of the safest ways\" de söylüyor. A popülerlik, B korkanların sayısı, D artış; metinde hiçbir artış bilgisi yok. Sayı görünce neyin sayısı olduğuna bak.",
  56: "\"This safety is THANKS TO the testing ... before its first flight\" = uçuş öncesi testler: C. thanks to, sebebi doğrudan gösterir. Motor metinde geçiyor ama güvenliğin sebebi olarak değil, test edilen parça olarak.",
  57: "\"Each time they have to ground an aircraft because of bad weather, they lose money\": A. B -55'i kaza sebebi yapıyor; metinde motorun dayanması gereken sıcaklık. C, D ve E metinde yok.",
  58: "\"the greatest risk is during take-off\" = uçuşun ilk aşaması: C. E tuzak: 8.000 metre geçiyor, ama en tehlikeli an orası değil. although'dan sonraki kısım cevabı veriyor. A ve B abartı.",
  59: "\"emotional or important events become deeply rooted\": duygu eşlik ederse kalıcı olur: B. A deneydeki elektrik şokuna kanar; o yalnızca deneyin aracı. C, D ve E metinde yok.",
  60: "\"weak memories are maintained by the brain for a set period of time\" = bir süre saklanır: E. A \"hiçbir zaman o kadar kalıcı olmaz\" diyor, metinde yok. B günlük tekrar uydurma. D \"mutlaka kaybolur\" diyor; oysa güçlenebilirler.",
  61: "İlk gruptaki resimler, aynı türü SONRADAN şokla eşleşince daha iyi hatırlandı: A. E yalnızca araçlar diyor; şok araçlarla YA DA hayvanlarla verildi. B karşılaştırması metinde yok. C ve D çalışmanın amacını değiştiriyor.",
  62: "Baştaki soru ve son cümle aynı: sonradan gelen bir ipucu eski zayıf anıyı güçlendirir: A. Ana fikir için ilk ve son cümleyi karşılaştır. B ve D çok genel, C zayıflamayı, E olumlu sonuçları anlatıyor.",

  // Diyalog
  63: "Beth \"it's TRUE that coins represent trade and international relations\" diyor; yani Daniel tarih ve ekonomiden söz etmiş: B. trade → economics, international relations → history. A güç, C metal, D para sevgisi, E cevap yok.",
  64: "Jeff \"Neither\" = ikisi de değil diyor. Demek ki iki seçenek sunulmuş: harsh penalties OR ecological taxes. İçinde \"or\" ile iki öneri olan tek şık D. Neither, both, either görünce iki seçenekli soruyu ara.",
  65: "Michael \"sağlıklı beslenme anahtar, alerjiyi önleyebilir\" diyor. Sorulan: nasıl kaçınılır? D. Baştaki Actually bir yöntem veriyor. A belirtileri, B alerjenleri, C evde kalmayı, E süreyi soruyor.",
  66: "Elizabeth \"To address THIS\" diyor; this bir sorun olmalı. B sorunu büyütüyor: doktorlar gereksiz yazıyor. C ve E sorunun çözüldüğünü söylüyor, o zaman \"İşe yaradı mı?\" diye sorulmazdı. A ve D başka bir öneri.",
  67: "Öğrenci \"konuyu seviyorum BECAUSE yorumlar çok değişiyor\" diyor: bir \"neden\" sorusuna cevap: Why do you consider it worth discussing? B. Öğretmenin \"I see your point now\" demesi de önceden kuşku duyduğunu gösteriyor.",

  // Anlamca en yakın cümle
  68: "İki parça: ergenliği kaçınılmaz çatışma dönemi saymak YANLIŞ + erken ergenlik büyük değişim dönemi. B ikisini de koruyor. A \"so\" ile sebep kuruyor. C kaçınılmazlığı doğru sayıyor. D \"daha yoğun\" diyor. E yanlış olanı değişime bağlıyor.",
  69: "\"Yarar önemsizse haklı çıkarılamaz\" = \"önemli yarar OLMADIKÇA haklı çıkarılamaz\": unless there are significant benefits: C. negligible = önemsiz. A, B ve E \"yararı olsa bile\" diyor. D dereceye bağlıyor, biraz yumuşak.",
  70: "regardless of the complexity = no matter how complicated; in the same way = the same process: D. A \"etkileyebilir\" diyor, ters. B belirleyici yapıyor. C hızdan söz ediyor. E \"öyleymiş gibi görünse de\" ekliyor.",
  71: "Tek nöron hakkında çok, birlikte çalışmaları hakkında çok az bilgi. D: rather limited despite vast knowledge. A \"katkı sağlayabilir\", B ve E \"odaklanmalı, genişletmeli\" ekliyor. C tek nöronun işini de düşünce üretimine bağlıyor.",

  // Paragraf tamamlama
  72: "Sonraki cümlede \"THESE and other underlying neurological processes\" var: boşlukta bir süreç anlatılmalı: anıları pekiştirmek ve düzenlemek: A. \"its main functions\" = uykunun. Diğer dört şık rüya yorumuna gidiyor.",
  73: "Sonraki cümle iki seçenekli bir soru: taklit mi ediyorlar, gerçekten mi hissediyorlar? Önünde tartışma olduğunu söyleyen cümle gerek: some debate about HOW infants do it: D. \"this process\" da öncekine bağlı. Diğerleri soruyu hazırlamıyor.",
  74: "Sonraki cümle: \"The tools used in THIS PROCESS include DNA-splitting enzymes and host organisms\". Boşlukta bir işlem olmalı: bir canlının genini ötekine yerleştirmek: E. B genel. A, C ve D gen bilgisi veriyor, işlem anlatmıyor.",
  75: "Önce \"yetersiz beslenebilirler\", sonra \"bazıları yağı tümden keser\". Arada sebep: giderek daha çok kısıtlarlar: \"THAT IS BECAUSE ... restrictive\": C. \"Some cut out entire food groups\" bunun örneği. A tanım, B bağlantı, D öğüt, E cinsiyet.",

  // Anlatım bütünlüğü
  76: "Paragraf topluluk önünde konuşma korkusu ve alıştırma yapmak hakkında. IV konuşmacıların birbirinden farkını anlatıyor. V'teki \"practising IN THESE WAYS\" III'teki alıştırmalara bağlanır; IV araya girince \"bu yollar\" boşta kalıyor.",
  77: "Paragraf balina köpekbalığı ile insan ilişkisini anlatıyor: zararsız → dalgıçla oynar → AMA insan ona zararlı. III nerede toplandıklarını söylüyor. IV'teki dalgıç oyunu II'deki \"tehlikeli değil\"in örneği, ikisi yan yana durmalı.",
  78: "Paragraf yavaş ve hızlı kas liflerinin oranını anlatıyor. III örnek veriyor, V \"THESE DIFFERENCES, genetically determined\" diyor: bu farklar III'teki oranlar. IV koşucuların hangi mesafeyi sevdiğini anlatıyor, liften söz etmiyor.",
  79: "Paragraf Toltekleri anlatıyor: Aztekler onlardan geliyor → şehir kurdular → yenildiler → dağıldılar. II ise Azteklerin kendi efsane yurdu Aztlan. Özne Toltekten Azteğe kayıyor. Tarih sırası da I'den III'e akıyor.",
  80: "Paragraf timsahlar ile dinozorların bağını anlatıyor. III'teki \"Although THEY look like lizards\" I'deki \"crocodiles and alligators\"a bağlanır. II tek bir timsahın suda avlanmasını söylüyor, araya girip they'i bozuyor.",
};

const DENEME_4: Record<number, string> = {
  // Kelime
  1: "Filozoflar tanrıları bırakıp doğanın sorularına yöneliyor; yönelttikleri şey araştırmaları: inquiries. \"questions\" ipucu, inquiry onunla aynı aileden. fallacy: yanılgı, incentive: teşvik, complaint: şikâyet, precaution: önlem.",
  2: "Uzay çöpü istasyona çarpabilir (hit); çarpışma gövdede delik açar: collision. Boşluk, önceki hit fiilinin isim hâli. succession: art arda gelme, conversion: dönüşüm, fluctuation: dalgalanma, deviation: sapma.",
  3: "While zıtlık: Batı'da düşüş ↔ Asya'da \"---- and still growing\". Büyüyen bir sektör kâr eder: profitable. fragile: kırılgan, confidential: gizli, peculiar: tuhaf, notorious: kötü ünlü.",
  4: "Bin harften yalnızca biri farklı; yani çeşitlilik dikkat çekecek kadar az: remarkably little. Zarf, little'ı güçlendiriyor. elaborately: ayrıntılı biçimde, ambiguously: belirsizce, sufficiently: yeterince, promptly: hemen.",
  5: "\"Betonu güçlendiren çelik çubuklar gibi\" → bağlantıları sağlamlaştırır: fortify. Benzetme cevabı veriyor. penetrate: içine girmek, overcome: üstesinden gelmek, implement: uygulamak, receive: almak.",
  6: "Siberkondri bir hastalık olarak anlatılıyor; hastalığa yakalanmak: come down with. make up for: telafi etmek, cut down on: azaltmak, get away with: cezasız kalmak, look around for: aranmak.",

  // Dil bilgisi
  7: "So far (şimdiye kadar) present perfect'i çağırır: have been shown. İkinci boşlukta \"already\" ile yine aynı zaman: have already learned. Zaman ipucunu cümlenin başında ara; tek başına A, B ve D'yi eler.",
  8: "\"If an age could ever be...\" hayalî bir koşul; karşılığı would: it would be. Roma'nın çöküşü geçmişte olduğu için arkasından gelen yüzyıllar da geçmiş: followed. could + would çiftini tanı, gerisi kolay.",
  9: "Resimler bulunmuş, yani edilgen: discovered (which were discovered). is thought + to ile devam eder; varış geçmişte kaldığı için to have arrived. B ve E'de ikinci boşlukta to yok, hemen düşer.",
  10: "Miktar farkı by ile verilir: increase by 20 percent. Dolunay süresince: during a full moon. Artış ve azalış fiillerinde by farkı, to varılan sayıyı gösterir. D'deki to 20 percent \"yüzde 20'ye çıkar\" olurdu.",
  11: "Uzayda: in outer space; bu kalıp sabit. Yalnızca D'de in var. B'deki between güçlü bir tuzak, çünkü relationship between çok tanıdık; ama at outer space olmaz. İkinci boşluk ilkinden daha kolaysa oradan başla.",
  12: "Elektrik salımın yüzde 41'i → bu yüzden çözüm yenilenebilir enerjiden geçer. İlk yarı sebep: Since = çünkü. While zıtlık, Until süre, Unless olumsuz koşul, As if \"sanki\" ister.",
  13: "\"Köpekler bizim farklı düşündüğümüzü anlıyor\" ↔ \"ama sebebini anlamaları pek olası değil\" (unlikely): Even though. Given that deseydik ikinci yarı olumlu bir sonuç olurdu. unlikely olumsuz bir kelimedir, gözden kaçırma.",
  14: "\"Yüzlerce program var\" ↔ \"yalnızca bir avucu işe yarıyor\". hundreds of ile only a handful karşı karşıya: Although. Büyük sayı ile küçük sayıyı yan yana görürsen zıtlık ara.",
  15: "\"O kadar soğuk ki yaşam yok\": so + sıfat + that. cold yalnız bir sıfat, arkasında isim yok; isim olsaydı such gelirdi. B'deki both, and ister; burada that yok diye C ve A da düşer.",
  16: "Güneş enerjisi suyun buharlaşmasını sağlıyor: Thanks to = sayesinde. Arkasında isim grubu var ve iki yarı sebep sonuç ilişkisinde. Rather than, As opposed to ve Unlike karşılaştırma, In terms of \"bakımından\" der.",

  // Cloze
  17: "Nehir bir çizgidir, uygarlıklar onun boyunca dizilir: along the rivers. at bir nokta, into içine hareket, toward yöne doğru hareket anlatır. Yol, kıyı ve nehir görünce along'u düşün.",
  18: "Önce ortak özellikler (ticaret, yazı), sonra \"her biri AYRICA kendine özgü özelliklere sahipti\". Ortak ↔ kendine özgü: However. For instance örnek, Otherwise \"yoksa\", Instead \"onun yerine\" ister.",
  19: "Nil'in bereketli toprağı ile çevredeki çöl karşılaştırılıyor: by contrast with the desert. thanks to seçersen tarımı çöl sağlamış olur, mantıksız. in terms of: bakımından, in place of: yerine, by means of: aracılığıyla.",
  20: "\"Navigation was easy, as boats ---- northwards\": geçmişte var olan bir olanak: could travel. must have ve may have tahmin, would have gerçekleşmemiş durum, ought to öğüt verir; burada hiçbiri yok.",
  21: "Köyler birleşiyor; ticaret ve sel suyunu denetleme ihtiyacı bunu hızlandırıyor: encouraged. Sonraki cümle de \"birlikte çalışmak zorundaydılar\" diyor. abandon, overlook ve threaten olumsuz; distribute: dağıtmak.",
  22: "Ölen deniz kuşlarının resimleri zararın boyutunu gösterir: the extent of the damage. Sık kullanılan bir ikili. improvement: iyileşme, suspension: askıya alma, eradication: yok etme, release: salınım.",
  23: "Cümlenin ana fiili remains; öyleyse boşluk kısaltılmış bir yan cümle. Kirliliğe pestisit YOL AÇIYOR: pollution (which is) triggered by. Arkadaki by edilgenliği ele veriyor; böylece triggering ve having triggered düşer.",
  24: "without limit = sınırsızca. Yanlış varsayım şu: okyanus kendini sınırsız temizler. Kalıp olarak öğren. Anlam da destekliyor; \"tehlikeli varsayım\" abartılı bir inanç olmalı.",
  25: "Göller neden kirlendi? Atık sudaki kimyasallar yüzünden: because of. Arkasında isim var, o yüzden because değil because of. except for: hariç, contrary to: -in aksine, rather than: -den çok, in pursuit of: peşinde.",
  26: "Önce bir kirlilik sebebi, sonra bir tane daha (sanayi atığı, asit yağmuru); \"add to\" da ekleme anlatıyor: Moreover. Therefore sonuç, Even so zıtlık, For instance örnek, Instead yerine koyma verir.",

  // Cümle tamamlama
  27: "Because: kültür farklarına ilgi artıyor → özgün kültür sunan turizme talep artıyor: E. growing awareness → increasing demand, iki artış birbirini izliyor. Diğerleri kültür ve turizm hakkında genel sözler, sonucu göstermiyor.",
  28: "Although \"hepsi aynı fikirde\" ↔ \"kesin bir görüş birliği yok\": all agree ile no consensus karşı karşıya: E. Diğer şıklar arkeoloji hakkında bilgi veriyor ama anlaşmazlık içermiyor.",
  29: "As burada \"-dıkça\": güvensizlik yaşayan çoğaldıkça, eşyada teselli arama da artar: E. A, B ve D eşyaya bağlanmanın azaldığını söylüyor, ters yönde. C genel bir yargı.",
  30: "While: \"kızlara yönelik ürünler iki yüzyıldır popüler\" ↔ \"bu konudaki araştırma hâlâ yeni\": A. Eski ile yeni zıt. B, C ve E araştırmaları anlatıyor ama yeniliğini söylemiyor. D ihtiyaç bildiriyor.",
  31: "When + geniş zaman: sayıları eşiğe ulaşınca ne YAPARLAR? they switch on: B. they bakterileri gösterir. A ilacı, C bizi, E bitkileri anlatıyor. D genel bir özellik; eşiğe ulaşınca olan bir olay değil.",
  32: "\"Doğrulamak uzun sürebilir\" ↔ \"ama yeni keşif umut verdi\": but ... raised hopes: A. Olumsuz sonra olumlu. B'deki sebep gecikmeyi açıklamıyor. C halkı, D dernekleri anlatıyor. E'nin so'su uzun sürmenin sonucu değil.",
  33: "İkinci yarı: \"few realise\" = çok azı farkında. Karşısında \"most people know\" olmalı: C. most ile few, know ile realise karşı karşıya. D'de iki yarı da \"farkında değil\", yani aynı yönde. A ve B sebep kuruyor.",
  34: "\"Kıtlık kaçınılmaz olacak\" kötü bir sonuç; koşulu: çözüm BULUNMAZSA: Unless a solution is found. food shortages ile demand for food aynı konu. E'de koşul kıtlığı doğurmuyor. A'da destek azalmıyor.",
  35: "Neden ciddiye alınmalı? Çünkü tansiyon ve şeker riskini artırabilir: given that = -i göz önüne alınca. Sebep veren tek mantıklı şık C. A'daki whereas ve D'deki though zıtlık kuruyor. E'deki so sonucu yanlış yere koyuyor.",
  36: "\"Kızla erkeği ayırmak çok zor, MEĞERKİ kıyafet gibi bir ipucu olsun\": unless there are cultural indicators: A. B amaç, C koşul, D ve E sebep veriyor ama bebekleri ayırmanın zorluğunu açıklamıyor.",

  // Çeviri
  37: "Because = oldukları için; \"there were some cultures believing\" = düşünen bazı kültürler VARDI: A. B \"bazı kültürler inanıyordu\" diyerek there were'i düşürüyor. C volkanları patlamaların sebebi yapıyor. D ve E \"sebebi ... olmasıydı\" diye kuruyor.",
  38: "According to = göre; have shown = göstermiştir; yet to explore = henüz keşfetmemiş: A. D ve E raporu özne yapıyor (\"rapor göstermiştir\"). B \"aksine\" diyor ve adları yer değiştiriyor. C \"görülmüştür\" ekliyor.",
  39: "neither ... nor = ne ... ne de. One of the biggest = en büyük zorluklarından BİRİ: B. A \"ya ... ya da\" diyor, yani birini yeterli sayıyor. C'de \"ne ne de\" yok. D ve E \"en büyük zorluk\" diyor, \"biri\" kaybolmuş. D ayrıca \"için\" ekliyor.",
  40: "Türkçedeki zinciri izle: beslenirler → bu yüzden (so) → böylelikle (and therefore) kalabilirler: C. contain = içeren. A \"which means\" ekliyor. B \"Because\" ile başlıyor. D özneyi yapraklar yapıyor. B ve D'deki excessive \"aşırı\" demek.",
  41: "Ana cümle: Dünya sıcak bir dönem GEÇİRMİŞTİR = underwent: A. Asteroidin iki sıfatı var: nesli tükettiği düşünülen VE sıcaklığı artıran. B ve D dinozorları sıcak döneme öldürtüyor. C özneyi tükenme yapıyor. E \"dinozorların etkisiyle\" diyor.",
  42: "Ana fiil \"öne sürmektedir\" = suggest; \"ortaya koyarak\" = revealing: A. B ana fiili \"kanıt sundular\" yapıp \"therefore\" ekliyor. C yaşı özne yapıyor. D \"Provided that\" ile koşul kuruyor. E \"iddia\"yı özne yapıyor.",

  // Paragraf
  43: "\"Most people, from those who live alone to the rich and famous\" = her kesimden insan: A. B \"unvaryingly\" (hiç değişmeden) diyor; metin kişiden kişiye değiştiğini söylüyor. D \"well-known triggers\" diyor, sebepler bilinmiyor. C ve E metinde yok.",
  44: "Utangaçlık \"ilk üç dört yıldan genç yetişkinliğe kadar korunan\" bir özellik: ilk yıllar sonrası için belirleyici OLABİLİR: C (might). A \"ne yaparsa yapsın\" diyor, fazla kesin. Çıkarımda might ve may çoğu zaman güvenlidir.",
  45: "İki görüş var: genetik yatkınlık ve konuşmayan ebeveyn. İkisi de anne babaya bağlanıyor: B. A ebeveynin çocukken utangaç olmasını ekliyor. C \"tıbbi yardım şart\" diyor. E \"kolay\" diyor; metin yalnızca azaltmaktan söz ediyor.",
  46: "Paragrafın yarısı belirtiler, yarısı olası sebepler: D ikisini de kapsıyor. A yalnızca genetik, C yalnızca son cümle. B \"yeni araştırma bulguları\"na daraltıyor. Amaç sorusunda bütün metni örten şıkkı seç.",
  47: "\"abolished GRADUALLY in VARYING degrees\" = aynı anda ve hızda olmadı: C. D ters: Brezilya sonuncuydu. E \"1888'e kadar girişim yok\" diyor, oysa 1800'lerin başında başlamış. B'de ürünler Avrupa'ya gidiyor. A alt tabakaya katıldılar.",
  48: "Kölelik bitince: \"poverty and inequality\", \"dictatorships, civil conflicts\" = eşitsizlik ve istikrarsızlık: A. D ve C olumlu, metin olumsuz. B ekonomiyi diktatörlüğe bağlıyor, metin bağlamıyor. E toprak satın alma yasağından söz ediyor, yok.",
  49: "\"designed to serve the needs of industrialised countries, NOT the local people\": yerel halk ikinci planda: A. B ve C tam tersi. D \"beklendiği kadar başarılı değil\" ve E \"savaşların sebebi\" metinde yok.",
  50: "Metin köleliğin bitişinden sonrasını anlatıyor: yoksulluk, dengesizlik, kauçuk patlaması: sonuçlar: C. B yalnızca tarih. A neden yaygın olduğunu, D kölelerin çabasını anlatmıyor. E yatırımı köleliğin bitişine bağlıyor, uydurma.",
  51: "\"foods lose nutritional value as vitamins degrade due to heat, light...\" = sağlığa katkısı azalır: A. Soru \"çabuk bozulmasa bile\" diyor; bu metindeki \"Even if they do not become unappetising\" cümlesi. B hâlâ bozulmayı anlatıyor.",
  52: "\"since they first started cooking meat over a fire\": C. A ters; mayalar şekeri aside çevirir. D tuzak: 19. yüzyılda BAŞLAMADI, ilerledi. E \"all types\" diyor, metin \"certain bacteria\". all, only, always görünce dur.",
  53: "\"advanced considerably in the 19th century\" = bloomed: B. A ve C'deki sebepler metinde yok. D pastörizasyonun ötekileri azalttığını söylüyor, yok. E \"usually\" ekliyor. İki yakın soruda önceki sorunun cevabı da işine yarar.",
  54: "\"all the organic materials we eat are perishable\" + önlemek için yöntemler: korunmazsa bozulur: C. unless = -medikçe. A \"only\", E \"most efficient\" ekliyor. B iştah açıcıysa zararsız diyor, tehlikeli bir uydurma. D de metinde yok.",
  55: "\"However, the lie detector of popular fancy is mythological\" = insanların sandığı gibi değil: B. A sayı karşılaştırması yok. C psikolojiyi değil bedeni ölçer. D \"özellikle kontrol soruları\" diyor. E soruların sırasında kaydediliyor.",
  56: "İlgili soruya verilen tepki, kontrol sorusuyla KARŞILAŞTIRILINCA anlam kazanıyor: kontrol olmadan işe yaramaz: C. D \"normal tepki yalan\" diyor, ters; güçlü tepki yalan sayılıyor. B gizleme amacını uyduruyor.",
  57: "Masum kişi de ilgili sorudan rahatsız olup güçlü tepki verebilir; yalancıdan ayırmak zor: B. \"biased against the truthful respondent\". D \"a majority\" ve \"isteksizlik\" diyor; metin \"as many as 50 percent\" ve tepki diyor.",
  58: "Metin cihazın neyi ölçtüğünü ve sonucun nasıl okunduğunu anlatıyor: temel çalışma ilkesi: C. A kandırma, D tarihçe yok. E yalnızca örnekteki para. B bir parça, bütün değil.",
  59: "\"books read in childhood can stay with us forever\" = hayat boyu hatırlarız: D. often ile forever farkına takılma; can ile yumuşatılmış. A resim, C harf öğretmek, E çözümlemek; hepsi metindeki kelimelerden kurulmuş tuzak.",
  60: "\"See how others do it and find out what works for you\" = farklı yolları öğrenmek: B. A taklit diyor, metin öğrenmek diyor. C kâr, D hedef kitle, E popüler tema; hiçbiri yok.",
  61: "\"make every word count\" = her kelimenin değeri olsun; count burada \"önemli olmak\": matter. Saymak anlamı değil. Çok anlamlı bir kelimede en bildiğin anlam çoğunlukla tuzaktır. stimulate: uyarmak, imply: ima etmek, necessitate: gerektirmek.",
  62: "First, Secondly, Finally ile yazar olmak isteyene öğütler sıralanıyor: D. Emir kipleri (read, take a look, learn) öğüt işaretidir. A okumayı öğretmiyor. C karşılaştırma yok. B ve E küçük ayrıntılar.",

  // Diyalog
  63: "Mary \"Not really! Basit teknoloji, telefon uygulaması yeter\" diyor: özel ekipman gerekir mi diye sorulmuş: B. Not really evet/hayır sorusuna cevaptır; konu araç. A ve C para, D yarar, E doğruluk soruyor.",
  64: "Molly \"ama bence ÇOĞU gerekliydi\" diyor. them = sahneler. James bazı sahnelerin gereksiz olduğunu söylemiş: E. \"Don't you think so?\" → \"Actually, I don't\". Diğerlerinde gerekli ya da gereksiz sayılacak bir şey yok.",
  65: "Lucy \"hiç yoktan iyidir, ofiste esneme yapabilirim\" diyor: küçük bir egzersiz önerilmiş: beş dakika bile yeter: B. C ilaç, D mutluluk, E program, A suçlama. \"better than nothing\" küçük bir şeye işaret eder.",
  66: "Chelsea ilacın NASIL çalıştığını anlatıyor: genleri egzersiz olmadan etkinleştiriyor. Soru: ilaç hareketin yerini nasıl tutar? A. B isteği, C sıklığı, D hissi, E görüşü soruyor. Cevap \"thanks to\" ile yöntem veriyor.",
  67: "Doktor bademciklerin yararını anlatıyor, \"except when they are sore\" diyerek. Hasta \"ağrıyorlar, niye katlanayım?\" demiş: B. Sonunda \"demek ki aldırmamalıyım\" diye ikna oluyor. D şimdiden ikna olmuş. C aşıya kayıyor.",

  // Anlamca en yakın cümle
  68: "Üç parça: çalışma, -70'te bile donmaz, sebep tuz. A: stays liquid even when -70, because the salt prevents. B donar diyor. C \"-70'e KADAR\" diyor. D sebebi ters kuruyor. E \"ulaştığı anda\" diyor, yani ancak o zaman.",
  69: "Yaygın kanı: boş iş; gerçek: işe yarar. Contrary to popular belief = E. A \"aslında anlamsız\" diyor. B anlam çıkarmayı gereksiz sayıyor, yerler değişmiş. C \"should\" ekliyor. D \"popüler etkinlik\" diyor, yaygın kanıyı siliyor.",
  70: "\"The only time it can help is when the user is fully aware of both\" = yararlanmak için ikisini de bilmeli: A. B güçlü yanın fazla olmasını istiyor. D yalnızca güçlü yanı alıyor. C ve E sırayı ve koşulu bozuyor.",
  71: "Üç parça: her yaşın ilgisi, yaşlılar için özellikle önemli, sebep rahatlık ve güvenlik: B. A rahatlığı herkese veriyor. C yaşlılar ilgilenenlerin \"en büyük grubu\" diyor. D \"herkes için önemli\" diyor. E \"yaştan bağımsız\" diyor, ters.",

  // Paragraf tamamlama
  72: "Sonraki cümle: \"As a result of THIS, toplam sayı tartışmalı\". Sayının neden belirsiz olduğu söylenmeli: dil mi lehçe mi ayırmak zor: A. Önceki \"yakın akraba\" fikrine de bağlanıyor. B ses, C köken, D tarih, E başka diller.",
  73: "Sonra: \"We can THEN see situations with clarity ... wisdom in others' point of view\". Önce ne yapmalı? Kendi bakışımızın tek olmadığını fark etmek: A. Egoyu yerine koymanın yolu da bu. B, C, D ve E bu adımı vermiyor.",
  74: "Sonraki cümleler gelişmeyi sayıyor: daha uzun yaşıyoruz, şiddet azaldı. Önünde genel cümle: eski zorlukların bir kısmı çözüldü: A. B ve E zihnin sorunlarına, C ve D değerlere gidiyor.",
  75: "Önce \"ergenlikte saatler geç olur\", sonra \"55'te çocukluktaki saate döneriz\". Arada eğilimin tersine dönmesi gerek: \"This trend continues until ..., then gradually REVERSES\": B. Diğerleri okul başarısı, araştırma ve sosyal medya.",

  // Anlatım bütünlüğü
  76: "Paragraf Wagner'in operalarını anlatıyor: müzik ve söz, bütün sanatlar, leitmotif, Ring. V ise orkestra şefliği üzerine bir denemesi. Aynı kişi ama başka iş. Tuzak: isim aynı diye konu da aynı sanmak.",
  77: "Zaman çizgisi: 15. yüzyıl Aztekler → Avrupalılar gelince yenildiler → köylere toplandılar. II \"Today\" diyerek bugüne atlıyor. III'teki \"But ... those powerful people\" doğrudan I'deki Azteklere bağlanır.",
  78: "Yöntem anlatılıyor: bozuk gen → sağlıklı geni virüse koy → V virüs hücreye geni taşır. IV fareleri sesle sınamayı araya sokuyor. V'teki \"the virus\" III'teki virüstür; ikisi yan yana durmalı.",
  79: "Paragraf depresyon ile kaygının yaşlılarda birlikte görülmesini soruyor ve cevaplıyor. III bilişsel bozulmanın yaşla arttığını söylüyor; birliktelikten söz etmiyor. II'deki soruya IV cevap vermeye başlıyor.",
  80: "Deney anlatılıyor: koyun sayanlar geç uyudu → en iyisi huzurlu manzara → koyun saymak sıkıcı. III ise gündüz kısa uykunun yararı. IV'teki \"what worked best\" II'deki denemenin sonucu, arası kopmamalı.",
};

const DENEME_5: Record<number, string> = {
  // Kelime
  1: "Mars'ta eskiden okyanus vardı, şimdi yer altında ondan geriye kalan bir şey olabilir: remnants = kalıntılar. \"in the past\" ve \"still\" ipucu. attraction: çekicilik, adjustment: ayarlama, precaution: önlem, illustration: örnek resim.",
  2: "Çok ciddi tehditler kaplanın varlığını tehlikeye atar: put in jeopardy. Boşluk threats ile aynı yönde, yani olumsuz olmalı. extension: uzatma, resistance: direnç, distinction: ayrım, corruption: yolsuzluk.",
  3: "\"repeatedly seen\" = tekrar tekrar görülüyor; demek ki etki her yere yayılmış: pervasive. insignificant tam tersi. restraining: kısıtlayan, disruptive: düzeni bozan, dampening: söndüren.",
  4: "Yapması aylar süren, parlak renkli tören kumaşı: ince ince, ayrıntılı işlenmiş: intricately. tediously \"bıktırıcı biçimde\" demek; övgü cümlesine uymaz. persistently: ısrarla, incidentally: bu arada, objectively: tarafsızca.",
  5: "from Hungary ... to Egypt: toprak bir yerden bir yere UZANIR: stretch from ... to. wander: gezinmek, escalate: tırmanmak, emigrate: göç etmek, circulate: dolaşmak. Gezen Evliya Çelebi, uzanan imparatorluk; özneye dikkat.",
  6: "Kendi kimliğini bırakıp başka kültürün özelliklerini üstüne almak: take on. \"leaving behind\" karşı hareketi gösteriyor. break into: zorla girmek, put away: kaldırmak, make out: seçebilmek, bring about: yol açmak.",

  // Dil bilgisi
  7: "\"in recent years\" present perfect ister: has hit. Isınma da başlamış ve sürüyor: has been warming. A ve E geçmişte kapanmış bir zaman anlatır. \"in recent years\", \"so far\", \"over the last\" gibi sözler hep aynı zamanı çağırır.",
  8: "Yüzlerce mezar kazmışlar; demek ki defin önemliydi: geçmiş için güçlü tahmin must have held. Mezarlar bugün görülebiliyor: can be seen. for = çünkü, kanıtı getiriyor. should have \"yapmalıydı ama yapmadı\" der.",
  9: "stop + -ing = yapmayı bırakmak: stop moving. stop to move \"hareket etmek için durmak\" olurdu. force + biri + to: forces them to do so. İkinci boşlukta to isteyen fiili görmek seçenekleri ikiye indirir.",
  10: "Çok sayıda uzman arasındaki iletişim: among professionals. arise FROM = -den kaynaklanmak. A'da between de olabilir gibi görünür, ama arising to olmaz. Fiilin yanındaki edat daha kesin ipucudur; oradan başla.",
  11: "from an early age = küçük yaştan beri; kalıp. through advertising = reklam yoluyla. Araç ya da yol anlatırken through kullanılır. A'daki by an early age \"küçük yaşa kadar\" der, about ise araç bildirmez.",
  12: "Yaşlanınca kilo alınıyor, ÇÜNKÜ metabolizma yavaşlıyor: since. Virgülden sonraki yarı sebep. but ve even if zıtlık, as if \"sanki\", if only \"keşke\" verir.",
  13: "Feminizm fark yarattı, çünkü mücadele birçok alanda sürdü: as = çünkü. İkisi de geçmişte gerçekleşmiş olay. provided that ve as long as koşul, unless olumsuz koşul, in case önlem bildirir; burada koşul yok.",
  14: "\"Artık daha çok eğlence\" ↔ \"ama ciddi rekabet tümüyle kaybolmadı\": even though. not entirely sözü çoğu zaman bir istisna ekler. just as benzerlik, so that amaç, provided that ve as long as koşul verir.",
  15: "Çiftçiliği etkileyen şeyler artıyor: yalnızca iklim değil, küresel talep de: not only ... but also. \"by\" iki yanda da tekrar ediyor; eşit iki parça. neither seçersen iklim etkisiz olur, sonuç cümlesi çöker.",
  16: "İpek Yolu ticareti bağladı, bunun DIŞINDA hastalık da taşıdı: Apart from = -in yanı sıra. İki ayrı etki toplanıyor. In case of: durumunda, In terms of: bakımından, On behalf of: adına, For the purpose of: amacıyla.",

  // Cloze
  17: "Virgülden sonra ek bilgi: genç kan beyni yaşlanmaktan KORUYOR: preventing = which prevents. Yapan kanın kendisi, o yüzden edilgen değil. having prevented daha önce bitmiş bir iş anlatırdı.",
  18: "Yaşlı farelerin organları sağlıklı oldu: bu düzenden yararlandılar: benefit from. Devamındaki \"developing healthier organs\" cevabı açıklıyor. dispense with: vazgeçmek, compensate for: telafi etmek, put off: ertelemek.",
  19: "Genç kan onarıyor ↔ yaşlı kan zarar veriyor: while = -iken, oysa. Zıt iki bilgi yan yana: young / old, restorative / harmful. until, as soon as ve after zaman sırası kurar; burada sıra yok.",
  20: "Antikor sayesinde fareler korundu: thanks to. Yousef'in bulduğu bileşik zararlı proteini durduruyordu; sonuç olumlu. contrary to: -in aksine, compared to: kıyasla, regardless of: -e bakmaksızın.",
  21: "stop + biri + from + -ing = birini bir şeyden alıkoymak: stopped people from starting. prevent de aynı kalıbı kullanır. Boşluktan sonraki -ing ile öndeki stop'u birlikte görünce cevap hazır.",
  22: "Yangın, savaş, salgın ansızın çıkar: break out. Sonraki cümlede alevler yayılıyor. go off: alarm çalmak ya da bomba patlamak, fade away: solup gitmek, fall behind: geride kalmak, run out: tükenmek.",
  23: "Yangın DURUMUNDA iki acil istasyon işe yarar: in case of a fire. Arkasında isim var. by means of seçersen yangın bir araç olur. instead of: yerine, apart from: dışında, as well as: yanı sıra.",
  24: "Önce istasyonlar, sonra kaçış yolları: bir önlem daha: In addition. However ve On the contrary zıtlık, In other words tekrar açıklama, To sum up özet ister; metin hâlâ yeni bilgi veriyor.",
  25: "Temiz hava koridorların İÇİNDEN yayılır: spread through corridors. Bir yerin içinden geçip yayılma through ile anlatılır. against: -e karşı, during zaman için, about: hakkında.",
  26: "\"wait until ---- \": until, when, after gibi zaman bağlaçlarından sonra will gelmez; gelecek anlamı present simple ile verilir: arrives. Ana cümlede \"will have to\" var; D'nin tuzağı da bu.",

  // Cümle tamamlama
  27: "While \"güzellik temel şart gibi\" ↔ \"ama fikir üretmezse ünü biter\": yalnız güzellik yetmez: B. A, D güzelliği destekliyor, aynı yönde. C ve E para ve yatırımdan söz ediyor, karşıtlık yok.",
  28: "Although \"dış etki aldı\" ↔ \"kültürü aynı kaldı\": C. outside influences ile remained homogenous karşı karşıya. A yerleşim, B firavun, D piramit, E savunma; hepsi Mısır hakkında doğru görünen ama zıtlık kurmayan bilgiler.",
  29: "Owing to = yüzünden: ev alamayanlar çoğalınca evsizlik görünür oldu: D. A konutun azlığını anlatıyor ve bu sonuç değil, başka bir sebep. B tam ters sonuç. E de sebep olabilecek bir şey.",
  30: "\"Anlamlı bir çerçeveye OTURTULMADIKÇA\" teknolojinin etkisi azdır: D. unless'ten önce olumsuz bir sonuç gelir. A ve E olumlu; \"iyi yerleştirilmezse harika bir ortam sunar\" mantıksız olur. it = technology.",
  31: "Even though \"başta alay edildi\" ↔ \"ölümüne kadar dünyada kabul gördü\": C. initially ile by the time of his death zaman karşıtlığı kuruyor. they = the new methods. E'de gerileme var, alayla aynı yönde.",
  32: "\"Yağlı olanlar daha az yaralandı\" ↔ \"ama bu yağ hava yastığı fikri sanıldığı kadar koruyucu olmayabilir\": but: D. E yağın korumasını tekrar ediyor, although ile zıtlık kurmuyor. C'deki since bulguyla çelişiyor.",
  33: "\"Bir sorun yoktur, MEĞERKİ düşünceler hayata zarar vermeye başlasın\": unless: D. B \"büyük sıkıntı yaratınca sorun yoktur\" der, saçma. A ve E hastalığın ağırlığını anlatıyor; sorun olmadığını açıklamıyor.",
  34: "Ana cümle: savaşlar bölgeyi yoksullaştırdı. Karşısında zenginlik olmalı: toprağı verimli, madenleri servet kaynağı: C. wealth ile impoverished karşı karşıya. A'da zayıf sanayi, yani aynı yön. Unless geçmiş olaya uymaz.",
  35: "\"Beşinci yüzyıla kadar çalıştı\" ↔ \"yedinci ve sekizinciden sonra yapım yavaşladı\": while + sonraki dönem: C. Yüzyıllar zaman sırasını gösteriyor. B aynı yüzyılı but ile tekrar ediyor. A ve D'nin bağlaçları sonuç kuramıyor.",
  36: "as long as = -diği sürece: egemenliğe saygı gösterildikçe ekonomiye girmelerinde tehlike yok: D. Koşul güven veriyorsa sonuç da güvenli olmalı. C olumsuz sonuç veriyor. European powers iki yanda da var; konu sürüyor.",

  // Çeviri
  37: "\"in the 17th century, WHEN scientists...\" = bilim insanlarının farkına vardıkları 17. yüzyılda: D. when yüzyılı niteliyor. A \"varmasıyla\", B \"varınca\", E \"vardıkları için\" diyerek sebep ya da zaman bağı kuruyor; C özneyi değiştiriyor.",
  38: "Recent studies have shown THAT chocolate can slow ... because ...: araştırmalar gösteriyor + yavaşlatabildiğini + çünkü: B. can ve can harm iki \"-ebil\" olmalı. C araştırmayı kakaoya bağlıyor. A, D, E çünkü'nün yerini bozuyor.",
  39: "Virgüller arası \"the first mammal...\" = ilk memeli OLAN Dolly; when her birth was announced = duyurulduğunda: D. A \"olduğundan\" diye sebep ekliyor. B ana cümleyi \"ilk memeliydi\" yapıyor. C iki ayrı olay, E \"ve\" ile bağlıyor.",
  40: "\"ilk kullandıklarında\" = When people first used; \"ancak 1300'lerde\" = it was not until the 1300s that: D. E'deki hardly \"neredeyse hiç\" demek. A yiyeceği başa alıyor. B ve C \"ilk kullandıklarında\" cümlesini bozuyor.",
  41: "İki ayrıntı: \"-ması gerekirken\" = while ... should; \"teşvik edilmesine gerek yok\" = do not need to be ENCOURAGED: C. A teşviki yanlış gruba veriyor. B ve D teşviki atlıyor. D ve E çok tuz ile az tuzu eşitliyor.",
  42: "\"zorunda olsaydık ... edemezdik\" = If we had to ..., we would be: E. \"bu yüzden\" = therefore. B would yerine will kullanıyor. C koşulu kestirme yollara taşıyor. D \"zorunda değiliz\" diyor. A \"sayesinde\" ekliyor.",

  // Paragraf
  43: "İki haftalık eğitimden sonra yüzde 85 doğruluk: D. A \"eğitimden önce bile\" diyor. E \"daha iyi\" diyor; metin \"similar to\", yani benzer. B yemeği aptallığa bağlıyor. C yemeğin dokuya benzediğini uyduruyor.",
  44: "Listede \"misshapen pharmaceutical capsules\" var = biçimi bozuk kapsüller: A. D \"taklit\" diyor, metin yalnızca ayırt etmek. B ters, 1.800'den fazlasını hatırlıyorlar. E insanla karşılaştırma yapıyor, yok. C iki ayrı örneği birleştirmiş.",
  45: "\"time-consuming, labour-intensive and expensive\" = hem emek hem para olarak pahalı: C. Cevap metnin başka kelimelerle söylenişi. D eğitimin uzatılmasını, E güvercinlerin yaygın kullanıldığını söylüyor; ikisi de yok.",
  46: "Son cümle güvercinlerin araştırmacılara yardım edebileceğini söylüyor: gelecekte tanıda kullanılaBİLİR: C (could). E \"definitely\" diyor, fazla kesin. A \"en zeki kuş\" diyor. B yıllarca süren eğitimi doktorlardan alıp kuşa veriyor.",
  47: "Dört yaşındaki çocuk çatal bıçak, kalem ve makas kullanıyor: D. A ve E \"tamamlandı\" diyor; metin \"birkaç yıl daha gelişir\" der. C beşten çok önce diyor. B okul öncesinde görülmediğini söylüyor, ters.",
  48: "Dört yaş: \"learning to handle eating cutlery well\" = kaşıkla kendi yiyebilir: B. Eşleştirmede şıkkın yaşını metinde bul. C beş yaş \"quite advanced\". A \"near independence\". D altı yaşta değişim var. E uydurma.",
  49: "\"An important milestone\" = önemli bir dönüm noktası: breakthrough: B. C \"ultimate\" (son, en üst) diyor; gelişim sürüyor. A \"total independence\" aşırı. D görme yönünü altı yaştan alıyor. E hızı yapbozdan.",
  50: "Metin dört, beş, altı yaşta el göz uyumunu sırayla anlatıyor: gelişim evreleri: A. D yalnızca okul öncesi. B bütün hareket gelişimini karşılaştırıyor. C zorluklar yok. E \"kolay kazanılan\" diyor, metin söylemiyor.",
  51: "\"may include sensations of taste, smell, hearing, or pain\" = duyusal deneyim mümkün: E. A \"rarely\" diyor, metin \"clearly reflects\". C fiziğe uyar diyor, ters. D sebep sonucu çeviriyor. B \"çoğunlukla\"; metin \"katılan ya da izleyen\".",
  52: "\"the sleeper is actually aware of dreaming\" = rüya gördüğünü biliyor: A. recognise = be aware. C \"tam uyanık\" diyor, oysa uyuyor. B \"not uncommon\" sözünü \"en yaygın\"a çevirmiş; nadir değil, en sık demek değildir.",
  53: "Kimi bilim insanı önemli buluyor, kimi tümüyle önemsiz: görüş birliği yok: C. A iki karşıt görüşü tek cümlede birleştirmiş. E \"good majority\", D \"more scientists\" diyor; metin sayı vermiyor. B yanlış sebep.",
  54: "Metin rüyanın tuhaflığını, çeşitlerini ve çözülmemiş anlamını anlatıyor: A, rüyaların anlaşılmaz dünyası. B ruh çözümlemesi yalnızca bir cümle. C türler, D günlük hayata etkisi, E zihinsel yararlar; hepsi dar ya da yok.",
  55: "\"designed to prevent contamination ... from dirt, oil, insects\" = ürünü kirden koruma: A. impurities = yabancı maddeler. D tuzak: metin temizliğin kolaylığını söylüyor, bakımı değil. C süt ile teması önlemek, mantıksız.",
  56: "\"an alloy of chromium and steel\" = iki metalin karışımı: C. B \"uzun temasta bile\" diyor; metin uzun temasın paslandırdığını söylüyor. D oksit tabakası gidince direnç kalmaz. E klor tabakayı sertleştirmez, söker.",
  57: "Son cümle: \"smooth surfaces to avoid build-up of the product\" = ürün birikmesin diye: D. accumulation = build-up. E sökmeden temizlemeyi anlatıyor; o pompalama ile ilgili. Soruda smooth varsa o kelimenin yanındaki amacı al.",
  58: "Baştan sona ekipman: malzemesi, temizliği, yüzeyi: E. B yalnızca temizlik ve sağım. D kirlenme sebepleri küçük bir parça. A pazarlama, C seri üretim yok. Başlık en çok tekrar eden kelimeyi içermeli: equipment.",
  59: "\"something researchers had long suspected\" + \"clear evidence\" = eski bir görüş doğrulandı: D. A ve E \"ilk kez\", B \"en eski\" diyor; metin demiyor. C çelişki yok; önceki çalışma annenin Neandertal olduğunu zaten göstermiş.",
  60: "\"Earlier analysis\" ve \"studies carried out before\" = daha önce de yapılmış: D. A \"only if\" diyor. B iki grubun DNA'sını benzetiyor, oysa kızın DNA'sı ikisine eşit uyuyor. C yalnız bir endişeyi genelliyor.",
  61: "\"I convinced myself – and my colleagues\" = ikna etmesi gerekmiş; demek ki başta kuşkuluydular: sceptical. Tutum sorusunda fiilden geriye düşün: ikna edilen kişi önce inanmıyordur. envious: kıskanç, indifferent: ilgisiz.",
  62: "\"different groups of humans have always mixed\" = gruplar arası karışma yeni değil: A. B \"akla gelmezdi\" diyor, oysa çoktan şüpheleniliyordu. C metinde istenmiyor. D \"saflık bozulması\" diye yargı ekliyor. E ters.",

  // Diyalog
  63: "Sunucu \"Yes! Soğuk algınlığı yavaş kötüleşir, grip hızlı tren gibi çarpar\" diyor: konu şiddet: severity: B. Yes onay veriyor. C \"etkileri benzer\" diyor; cevap fark anlatıyor. D baş ağrısı, A dinlenme.",
  64: "Adam \"vay, harika bir tatil\" diyor: Lara bir geziyi anlatmış olmalı: Çin Seddi: B. C \"tatil planımdan söz ettim mi?\" diye soruyor ama planı söylemiyor. A, D ve E'de övülecek belirli bir tatil yok.",
  65: "Rob \"Well,\" diye başlayıp ayak izinin nasıl kalabildiğini açıklıyor. Sherry de sonunda \"demek çok şans gerekiyor\" diyor. O hâlde başta şansın ne ilgisi var diye sormuş: B. Rob'un ilk sözündeki lucky de bunu doğuruyor.",
  66: "Kim \"ilginin nereden geldiğini şimdi anladım\" diyor: Hailey bir kaynak söylemiş: Anne Boleyn kitabı: B. A, C ve E dart hakkında bilgi, kişisel kaynak değil. D Kim'i azarlıyor.",
  67: "Jackson \"Exactly. İşte bu yüzden daha iyi yöntem gerek\" diyor: Swanson sorunu büyüten bir şey söylemiş: bağlantı arttıkça açık artıyor: B. E \"risk azaldı\", D \"programcılar yeter\" diyor, ters. A'daki \"this restructuring\" havada kalıyor.",

  // Anlamca en yakın cümle
  68: "Zincir: içten gülme → endorfin → acıya dayanma: E. A \"ONLY when\" diyor. B ve D sırayı çeviriyor; gülmeyi endorfinin sonucu yapıyor. C \"should\" ile öğüde dönüyor. Sebep sonuç zincirinde okların yönüne bak.",
  69: "Bir kısmı yetişkin davranışının habercisi, bir kısmı hayatta kalmak için şart: B. precursor → predetermine, vital → crucial. A \"because\" ekliyor. C \"hayatta kalanlar için\" diyor. D ve E hangisinin yaşayacağını tahmin ettiriyor.",
  70: "Yüzde 74'üne bir daha bakılmıyor; en kolay unutulan selfie: E. B yüzde 74'ün HEPSİNİ selfie yapıyor. A yüzde 74'ü telefona bağlıyor. C ve D \"en kolay\"ı atlıyor. Sayının neyi saydığını iki cümlede de kontrol et.",
  71: "Sağlıklı kişi, önerilen doz, yan etki yok; kronik hasta önce doktora: B. despite = although, prior to = before. A \"güvenle alabilir\" diyor. C \"tehlikesi az biliniyor\" diyor. D since ekliyor. E sağlıklıyı uyarıyor.",

  // Paragraf tamamlama
  72: "Önce \"İLK KEZ bağlandı\", sonra \"But recently, Woodcock...\". Araya eski durum girer: etkiler biliniyordu ama güçlü kanıt yoktu: C. D \"başka sebep arıyorlar\" diyor, sonraki çalışmayla çelişir. E yasak, A iletişim.",
  73: "Önce \"insan bedeni gibi\", sonra \"otomobilde de BENZER dolaşım sistemleri var\". Araya insanın dolaşımı gelmeli: our circulatory system: A. similar kelimesi öncekini gösterir. B hemen otomobile geçiyor; benzerlik havada kalır.",
  74: "Nevertheless = yine de: öncesinde bir eksiklik olmalı: çalışma erken aşamada: D. Sonra \"yine de kanıta katkı sağlıyor\". C \"şüphesiz kanıtlandı\" diyor, nevertheless'i bozar. E ve B de olumlu ya da tarafsız bilgi.",
  75: "Önce \"karo sistemi geliştirdi\", sonra \"the system captures water\". Arada karoların yapısı: küçük delikli, kanallı: C. These tiles doğrudan öncekini gösteriyor. A asfalt, B bitki, D sorunu başa sarıyor, E kirlilik.",

  // Anlatım bütünlüğü
  76: "II: sis ışığı saçar → IV \"THIS property\" bunu kullanır → V saçılan ışığı inceler. III istatistik ile 3-D çizimi araya sokuyor. IV'teki this property II'deki saçılmayı göstermeli; III araya girince bağ kopar.",
  77: "II'den V'e ünlülerin reklamda kullanılması: kimler, ne zaman, liste nasıl genişledi. I ise sağlık ve kilo verme sözleri. Konu dışı cümle ilk cümle de olabilir; ilk cümleyi baştan doğru sayma, ötekilerle karşılaştır.",
  78: "II, III, IV uyarıları anlatıyor: Hawking, Musk, ikisinin kaygısı; V askerî harcama. I \"daha çok yolumuz var\" diyor, uyarıyla ilgisiz ve ters yönde. IV'teki both men II ve III'ü bağlıyor; bunlar kopmaz.",
  79: "Müziğin başlangıcı: bilinmiyor → tahmin → ilk çalgı beden → ses, el, ayak. III flütlerin en eskilerden olduğunu söylüyor; IV \"ilk çalgı bedendi\" ile uyuşmuyor. V, IV'teki body'yi açıklıyor.",
  80: "Paragraf takımyıldızların adlandırılma tarihi: eski çağ → 48 tane → bugün hâlâ var → yeni adlar. IV içindeki yıldızların ortak yanı olup olmadığını söylüyor; adla ve tarihle ilgisi yok.",
};

const DENEME_6: Record<number, string> = {
  // Kelime
  1: "Araştırma bir şey bulmuş ve şu sonuca işaret ediyor: pointing to the conclusion that. Arkadaki that cümlesi sonucun kendisi. violation: ihlal, development: gelişme, compulsion: zorlama, obstacle: engel.",
  2: "Yeni ilaçta neyi sınarsın? İşe yarayıp yaramadığını: efficacy = etkililik. scarcity: kıtlık, urgency: aciliyet, ambiguity: belirsizlik, uniformity: tek biçimlilik. Boşluğu \"testing the ... of medicines\" ile dene.",
  3: "Birindeki bozukluk ötekini de etkiliyor; demek ki ikisi ayrılmaz: inseparable. Sonuç cümlesi cevabı tarif ediyor. inconvenient: elverişsiz, unremarkable: sıradan, inexplicable: açıklanamaz, unsophisticated: basit.",
  4: "Haritalar az, okyanus geniş ve derin: incelemesi zorluğuyla ÜNLÜ: notoriously difficult. Sık kullanılan bir ikili; birlikte öğren. admirably: hayranlık verici biçimde, questionably: şüpheli, properly: düzgünce, incidentally: bu arada.",
  5: "Devamı cevabı açıklıyor: mutlu yüzü üzgün yüzden ayırt etmekte zorlanıyorlar = duyguları TANIMAK: identifying. distinguish ile aynı aile. overcome: üstesinden gelmek, provoke: kışkırtmak, improve: geliştirmek.",
  6: "İnsan başarıları öğrenme yeteneğimizden KAYNAKLANIR: stem from. from kökeni gösterir. Sonuç solda, sebep sağda. call off: iptal etmek, bring down: düşürmek, take out: çıkarmak, figure out: çözmek.",

  // Dil bilgisi
  7: "\"For the first time\" present perfect ister: have shown. Gösterilen şey genel bir gerçek: opening ... helps, geniş zaman. Özne tek parça (opening), o yüzden helps. \"ilk kez\" görünce have + V3 ara.",
  8: "Şimdi: hava ince ve soğuk, su bulunamaz: cannot exist. Geçmiş: bir zamanlar varsa koşullar farklı olMALI: must have been. Geçmiş tahmin için must have + V3. must not \"yasak\" demek, imkânsızlık değil; E düşer.",
  9: "Jeneratörler çalışsaydı güç verecekti ama bozuldu: would have provided. Depremin tsunamiye yol açması kısaltılmış: the earthquake (which led) leading to. must have provided \"kesin vermiştir\" olur, oysa veremedi.",
  10: "Yüzyıl boyunca sürekli bir akış: Throughout. Okurlar arasında: among readers. \"a steady flow\" baştan sona süreyi gösteriyor. During da zamanı karşılar ama through readers olmaz; ikinci boşluk B'yi eler.",
  11: "in origin = köken bakımından; kalıp. grow into = büyüyüp bir şeye dönüşmek. from origin çok cazip, çünkü \"kökenden\" gibi duruyor; ama \"Latin from origin\" denmez. Türkçe düşünmek burada yanıltır.",
  12: "\"Çoğu İngilizdi\" ↔ \"başka milletlerden de çok kişi vardı\": While = -se de. primarily British ile other nationalities karşı karşıya. Because olsaydı İngiliz olmaları ötekileri getirmiş olurdu.",
  13: "\"Pek bir şey yapılmamıştı, ta ki Çinliler pusulayı kullanana KADAR\": not ... until. Baştaki Not much ve had been, until ile birlikte bir çift kuruyor. as soon as \"hemen sonra\" verir, ters olur.",
  14: "Su her yeri kaplıyor ↔ ama nasıl geldiği bilmece: but. Bilinen ile bilinmeyen karşı karşıya. instead ve otherwise iki cümleyi tek başına bağlayamaz. so ve as sebep sonuç ister.",
  15: "Kişilik o kadar önemli ki her dal katkı yapmaya çalışmış: such a ... aspect THAT. Arada isim (aspect) olduğu için so değil such. Boşluktan hemen sonra a/an + sıfat + isim görünce such düşün.",
  16: "Boğaz'ın önemi iki kıtayı ayırması SAYESİNDE: thanks to. unique aspect olumlu bir sebep. in spite of \"rağmen\" olurdu, ama ayırmak önemi azaltmaz. similar to: benzer, in place of: yerine, contrary to: aksine.",

  // Cloze
  17: "İki ölüm ve bunların YANI SIRA kimsenin yaralanmadığı olaylar aynı yerde toplandı: along with. Virgüller arasına ek bir grup giriyor. owing to sebep, by means of araç, with the aim of amaç, on behalf of \"adına\" verir.",
  18: "2015'te 33, 2014'te 23, 2013'te 14: yıllar kıyaslanıyor: By comparison. Rakamlar yan yana gelince karşılaştırma ara. For instance tuzak: bunlar örnek değil, başka yılların sayıları.",
  19: "attribute A to B = A'yı B'ye bağlamak, sebebini o saymak. \"not to ... but to\" yapısındaki iki to kalıbı ele veriyor. lead to ve expose to da to alır, ama \"artışı bir şeye götürmek\" anlamsız kalır.",
  20: "\"For the last 60 years\" = son 60 yıldır, bugüne kadar: have allowed. used to \"eskiden yapardı, artık değil\" der. had allowed geçmişten daha geçmişi anlatır. for the last + süre, present perfect işaretidir.",
  21: "Nehirden okyanusun İÇİNE taşımak: from ... into. from'u görünce varış yerini gösteren edatı ara. upon üstünde, about hakkında, for için; hiçbiri varış bildirmez.",
  22: "Kürkleri yok, hava soğuk, hayatta kalmak için bulmak ZORUNDAYDILAR: had to find. \"in order to survive\" zorunluluk gösteriyor. should have found \"bulmalıydı ama bulmadı\", would have found gerçekleşmemiş bir durum.",
  23: "Zenginlik, sınıf, din gibi etkenler giyimi BELİRLEDİ: factors determined. factor ile sık giden fiil. blur: bulanıklaştırmak, endure: dayanmak, exhaust: tüketmek, threaten: tehdit etmek.",
  24: "Kıyafet kişi hakkında ipucu verir: etnik köken, sınıf, cinsiyet BAKIMINDAN: in terms of. Arkasında ölçütler sıralanıyor. regardless of \"bakmaksızın\" ters anlam verir. rather than: -den çok.",
  25: "a basis for = bir şey için temel. Kalıp: kültürü incelemek için sağlam bir dayanak. from ve over Türkçeden gelen tuzaklar. İsim + edat çiftlerini tek kelime gibi ezberle.",
  26: "\"Törenlerde özel kıyafet var\" → BU YÜZDEN kıyafetin törende, toplumda merkezi yeri var: Therefore. İkinci cümle birinciden çıkan sonuç. Instead, However ve Even so zıtlık ister; yok.",

  // Cümle tamamlama
  27: "As = -diği için: yerleşimcilerden bıkmışlar → saldırıp onları püskürtmeye karar verdiler: C. Bıkan Dakotalar; harekete geçen de onlar olmalı. D anlaşma ters yönde. B ve E'de özne yerleşimciler.",
  28: "Because: bilgi ve YANLIŞ bilgi yağıyor → efsaneyi gerçekten ayırmak zor: A. information / misinformation ile reality / myth eşleşiyor. E de karışıklıktan söz ediyor, ama bir anketi anlatıyor; sebep sonuç kurulmuyor.",
  29: "\"Uzun süre yararlı sanıldı\" ↔ \"ama artık istenen sonucu vermediği biliniyor\": yet: D. For a long time ile now zaman karşıtlığı. B ve C cezanın kötü yanını ek ya da sonuç gibi bağlıyor; zıtlık gerekiyordu.",
  30: "While \"herkesin kendi yöntemi var\" ↔ \"bazı yöntemler standart\": E. own way ile standard karşı karşıya. A sonucu etkileyen şeyleri sayıyor. B ve D hayvan kalıntılarının yararını anlatıyor, karşıtlık yok.",
  31: "Even though \"duyguları hayvana bağlamaktan kaçındılar\" ↔ \"kanıtlar yas tuttuklarını gösteriyor\": C. B ve E insana özgü diyor, aynı yönde. D araştırma az diyor, o da aynı yönde. A biçimden söz ediyor.",
  32: "\"Tek bir bölgeyle sınırlı değil\" ↔ \"ağırlıkla solda olsa da\": Although: C. localised mainly ile not restricted karşı karşıya. B cazip ama eşgüdüm, tek yerde olmamayı destekler; zıtlık kurmaz.",
  33: "Neden Rönesans insanı deniyor? Çünkü o dönem birçok alanda başarılı kişiler yetiştirdi: C. several fields ile a number of different areas aynı söz. B her alanı etkiledi diyor ama While zıtlık ister.",
  34: "Baskı insana popüler olanı yaptırır → BU YÜZDEN ergenlikte güçlü bir itici güçtür: so: D. it = peer pressure. C \"in other words\" deyip tersini, direnmeyi anlatıyor. B tanım veriyor, however ile bağlanmaz.",
  35: "Neden 40'larda güçlendirmek gerek? Çünkü kemik yoğunluğu azalmaya başlar: as = çünkü: B. \"during this period\" 40'ları gösteriyor. A'daki so sonuç vermiyor. C, E duruş bozukluğuna kayıyor. D koşul koyuyor.",
  36: "\"En büyük düşmanlardan biri\" → bu yüzden eleştiri aldı: so: D. A'daki thus \"çok tüketilmesi mantıklı\" diyor, ters. E salata gibi iyi bir gelişmeyi sebep gösteriyor. B koşul kuruyor; gerçeğe koşul bağlanmaz.",

  // Çeviri
  37: "İki ana fiil and ile bağlı: has become popular AND has been the subject: \"gelmiştir ve ... olmuştur\": B. A ve D ilk fiili sıfata çeviriyor (yaygınlaşan, sahip olan). C \"-arak\", E \"için\" ekliyor.",
  38: "make a record = tutarlar; not only ... also = sadece ... kalmaz, aynı zamanda: C. this attention = bu dikkat, özne o. D \"dikkatle tutarlar\" diye dikkati zarfa çeviriyor. E araştırmacıyı özne yapıyor. A ve B ilk cümleyi bozuyor.",
  39: "İki yarı though ile bağlı: \"ispat edilmiştir ANCAK ... kanıtlar bulunmaktadır\": D. may be = olabileceğine dair. A kanıt ile ispatın yerini değiştiriyor, kültür ile ülkeyi de. B tek cümleye indiriyor. C \"olsa da\" ile ilk yarıyı yan cümle yapıyor.",
  40: "\"çünkü\" ikinci sırada: as fat intake negatively affects ...; ikisi de: both of which; uykuyu düzenleyen saat: the clock THAT REGULATES: B. A ve D düzenlemeyi etkileşimin amacı ya da biçimi yapıyor. C çünkü'yü başa alıyor. E sebebi siliyor.",
  41: "Özne \"takıntı\" ve yol açan o: obsession ... LEADS TO excessive weight loss: C. Ayrıca \"where\" = -dığı bir bozukluk. A bozukluğa takıntı sebep olur diyor. D, E bozukluğu özne yapıyor. B \"birey takıntılıdır\" diyor.",
  42: "\"-sa da\" önde, \"çoğu araştırmacı\" arkada: Although ... most researchers put forward: D. B \"many\" (birçok) diyor. A ve C sırayı çevirip yan cümleyi sona atıyor. E \"presume\" (varsayar) diyor ve \"bölgelerdeki kentler\" yapıyor.",

  // Paragraf
  43: "\"faith in the unaided human senses, particularly the naked eye\" = çıplak göze güçlü inanç: E. Kimse icat etmeye kalkmadı, çünkü göz yeter sanılıyordu. B tuzak: bilginlerin ilgisizliği sonraki dönemde, camcılar için de söylenmiyor.",
  44: "\"invented by chance\" + \"disks for leaded windows\" = başka iş yaparken rastlantıyla: E. A işi bu diyor, oysa pencere yapıyor. B optiğe ilgili diyor, metin optik bilmediğini söylüyor. D amaçlı icat, rastlantıya ters.",
  45: "lente mercimek demek; \"not the sort of word a professor would use\": ilk adı akademik değil: B. Soruda unacademic geçiyorsa metinde aynı kelimeyi bul, yanındaki sebebi al. C bir tahmin; A ve E sonraki dönem.",
  46: "\"greatest advances\" + \"We do not know who invented eyeglasses, how or where\" = büyük icat, ayrıntısı bilinmiyor: B. A çaba ürünü diyor, oysa rastlantı. E kelime kökeni mucidi vermiyor. C ve D genel ve metin dışı.",
  47: "\"irreversible change ... may bring catastrophe to the rest of the world\" = dünya çapında yıkım olabilir: D. devastation = catastrophe. A \"yeni bulundu\" diyor, metin \"this is not news\". B sözünü bozacak, tutacak değil.",
  48: "\"recklessness\" (pervasızlık) ve \"break its promise\": yazar memnun değil: dissatisfied. sarcastic alay demek; yazar ciddi ve kaygılı. Tutum sorusunda yazarın seçtiği yüklü kelimeye bak. impartial: tarafsız.",
  49: "\"getting less severe, thanks largely to ... collective action\" = ortak çaba ile azaldı: B. A penisilinin çok kullanımı diyor, sorunun sebebi zaten aşırı kullanım. C doktorlar yıllardır uyarıyor. E teknoloji değil, alışkanlık.",
  50: "İki sorun da \"collective action\" istiyor; birinde var, düzeliyor; ötekinde yok, kötüleşiyor: A. Tekrar eden söz ana fikirdir. D yöntem karşılaştırmıyor. C ve E yalnızca eleştiri; metnin tamamı değil.",
  51: "\"a series of wars produced a shortage of adult male labour in Britain\" = savaş, erkek işçi azlığı: C. shortage = lack. B ters; yetkililer çok memnundu. A çocukların arttığını söylüyor, metin söylemiyor. E uydurma.",
  52: "\"most schools were already reserved for the children of landowners, and THEREFORE ... illiterate\": E. therefore sebebi işaretliyor. A ve D birinin engellediğini söylüyor; metin okulların ayrılmış olduğunu. C ve B yorum.",
  53: "\"As the quality of goods deteriorated and overseas sales declined\" = kalite ve dış satış düştü: B. \"real reason\" çıkarı soruyor, iyiliği değil. D zorladılar diyor, oysa katıldılar. C \"sosyokültürel\" diyerek sebebi yumuşatıyor.",
  54: "Önce \"most profitable\", sonra okumasız işçi ve düşen kalite: başta kârlı, sonra zararlı: D. Zaman içindeki dönüşü gösteren tek şık. E yalnızca son cümle. A ülkeleri karşılaştırmıyor. C savunuyor.",
  55: "\"chemicals that dissolve and assemble in some OTHER LIQUID: perhaps methane, kerosene\" = çözücü olabilirler: D. C \"proved\" ve \"better\" diyor. B bulundu diyor. Metinde perhaps varsa şıkta could olmalı.",
  56: "Asimov'un yazısı \"Not as We Know It: The Chemistry of Life\" = başka kimyayla yaşam fikri: C. D Cassini'den önce, 1962'de yazmış. E Benner'a ilham verdi diyor; metin yalnızca ikisini sıralıyor. B \"ilk kişi\" diyor.",
  57: "\"broached the subject in his essay\" = konuyu açtı, ortaya attı: introduced. Nesnesi the subject; konu açılır. distort: çarpıtmak, revise: düzeltmek, obscure: gizlemek, simplify: basitleştirmek. İlk kez söz edilen konuya uyan tek fiil bu.",
  58: "Baştan sona soru şu: başka dünyalarda suyun yerini başka sıvı tutabilir mi? B. A iki ad, ayrıca Dünya'daki yaşam değil. C gezegenler son cümle. D ve E suyla ilgili, konu suyun yerine geçecek şey.",
  59: "\"to motivate ... which may also ensure the companies' long-term success\" = gelecekteki başarıya katkı: A. prosperity = success. E \"verimsiz çalışanlar\" diyor; metin en iyileri. C ve D performans hedefini çarpıtıyor.",
  60: "\"the higher the rating, the higher the pay increase\" = artışı puan belirler: C. B çalışan kendini puanlamıyor. D başkalarıyla değil, hedeflerle karşılaştırılıyor. E artış yıl sonunda. A geri tepme yok.",
  61: "\"employees at the bottom of the pay range with high ratings will get a LARGER increase\": E. C ve D tam tersi. A genç çalışanların sevdiği bir sistem. \"percentage\" kelimesi metindeki \"expressed as a percentage\" ile örtüşüyor.",
  62: "\"The difficulty is that this system is not supported by all employees\" = herkes beğenmez: D. drawback = difficulty. Soruyu metinde eş anlamlısıyla ara. A yanlış; hedefler birlikte konabiliyor. C ve E metinde yok.",

  // Diyalog
  63: "Öğretmen \"Exactly! Bir noktada çabaya değmez\" diyor: öğrenci az ışığın sonucunu söylemiş: enerji yapacak zamanı azalır: A. \"In other words\" öğretmenin sözünü açıyor. B, C ve E soru; Exactly ile karşılanmaz.",
  64: "Muhabir \"demek erken tanı çok önemli\" diyor: doktor belirti vermeyen hastalıkları ve geç kalmayı anlatmış: C. B güçlü çeldirici ama göz DIŞI hastalıklardan söz ediyor; muhabir göz hastalığı diyor. D sıklık veriyor.",
  65: "Daisy \"dev anten bunu açıklıyor\" diyor: uzaktan kumanda: A. Sonra \"bekçi yalnızca bakıma gider\" geliyor. B ışığa, E amaca bakıyor; anten bunları açıklamaz. Cevabı that ile neyin gösterildiğinden bul.",
  66: "Jane \"demek aynı öğüt herkeste işe yaramaz\" diyor: sebepler kişiden kişiye değişir: D. Amanda'nın \"more complicated\" sözünü de açıyor. B tek sebep diyor, ters. C ve E çözüm anlatıyor.",
  67: "Luke \"önemli gelişme, engelden kendi kaçan drone\" diyor: başarıyı ve nasılını anlatan A. C ve E başarısızlık ya da kuşku içeriyor; \"key development\" ile uyuşmaz. D çarpma alışkanlığı, B varsayım.",

  // Anlamca en yakın cümle
  68: "\"Tek bir olay değil, bir dizi gelişmeye bağlı\" = kendi başına ortaya çıkmadı, yenilikler götürdü: C. A \"ayrı bir olay gibi görünse de\" ekliyor. B ve D \"olağanüstü olay\" diyor. E gelişmeleri icattan önemli sayıyor.",
  69: "\"remained unaltered UNTIL the 19th century\" = ancak 19. yüzyılda değişmeye başladı: C. until ve not until'i birbirine çevirmeyi öğren. E \"19. yüzyıldan BERİ değişmedi\" diyor, ters. D sebep uyduruyor. A sırayı değiştiriyor.",
  70: "neither purely ... nor purely = yalnızca biri sayılamaz; combined = ikisi birden: D. A ikiye ayrılabilir diyor. B \"ya da\" diyor. E psikoterapi daha sık diyor. C \"hangi sınıfta olursa olsun\" diyerek sınıflandırıyor.",
  71: "Halk istedi, üretici karşıladı, yakıt ekonomisi zarar gördü: D. at the expense of = pahasına. C üretici halkı ikna etti diyor, yön ters. A halk tasarruflu istedi diyor. E \"öngöremediler\" ekliyor. B koşul kuruyor.",

  // Paragraf tamamlama
  72: "Sonraki örnek: anne baba düzeltse de çocuk bringed demeyi sürdürür. Öncesinde bu kural: nadiren düzeltilir, düzeltilince de direnirler: C. A, B, D düzeltmenin işe yaradığını söylüyor, örnekle çelişir.",
  73: "Sonra \"However ... X-ışınlarıyla tanınır\". Öncesinde başka alanlar olmalı: birçok konu çalıştı: C. many areas ↔ best known for. B ve D X-ışınını önceden söylüyor, however boşa düşer. A ve E kişiliği.",
  74: "Sonraki cümle: \"But is THAT really true?\". that bir iddia ister: üreticiler bunları makul seçenek diye sunuyor: B. E zaten However ile başlıyor. C ve D bilgi; sorgulanacak satıcı iddiası değil.",
  75: "\"Another difficulty: az kaynak var\" → boşluk → \"Because of THESE difficulties\". Arada zorluk sürmeli: az ve dağınık malzemeden resim çıkarmak: B. C yeni kaynak ekliyor, ters. E giyime sapıyor.",

  // Anlatım bütünlüğü
  76: "I, III, IV, V Dünya benzeri gezegenleri bulmayı anlatıyor. II bizim gezegenin ne kadar uygun olduğunu tartışıyor. III'teki \"Earth-like twins\" I'deki twins'e bağlı; arası açılmamalı.",
  77: "Paragraf bitkilerin geçmişi, bilimin doğrulaması, yararı ve geleceği. II ise kime danışılacağını söyleyen bir öğüt. III'teki \"Today\" I'deki \"thousands of years\" ile karşılaşıyor; ikisi yan yana.",
  78: "II'den V'e su ve elektrik: iletkenlik, tuz, ölüm tehlikesi. I su kaynağı ve kirlilik. Kelime aynı (water) ama konu başka. II'deki \"Water itself\" yeni bir paragrafın başı gibi; ilk cümleden kuşkulanmaktan çekinme.",
  79: "Soru: öğrenciler ve öğretmenler dil bilgisi kitabına NEDEN bakar? II öğrenci, III öğretmenin yönlendirmesi, V öğretmenin kendisi. IV kitapların sayısını ve eleştirileri anlatıyor; neden sorusuna cevap vermiyor.",
  80: "Paragraf oyunların kültürünü ve bugünkünden farkını anlatıyor; V bunu din töreniyle tamamlıyor. IV yalnızca yerini tarif ediyor. Bu tür yakın sorularda hangi cümlenin başka bir soruya (nerede?) cevap verdiğine bak.",
};

const DENEME_7: Record<number, string> = {
  // Kelime
  1: "Yiyecek enerji verir ve büyüme gibi süreçleri SÜRDÜRÜR: maintenance. deterioration (bozulma) ve suspension (askıya alma) ters yönde. elaboration: ayrıntılandırma, persistence: ısrar; süreçler için yiyeceğin yaptığı iş bu değil.",
  2: "Sahte haber ve şiddet yayılıyor: yeni tehditler: threats. Örnekler olumsuzsa boşluk da olumsuzdur. measure: önlem, adjustment: ayarlama, incentive: teşvik, obligation: yükümlülük.",
  3: "\"differ from each other\" = birbirini tutmuyor; kesin sonuca varmıyor: inconclusive. Although'un öteki yanında daha net bir bulgu var. unavailable olsaydı farklı olduklarını bilemezdik. unprecedented: benzeri görülmemiş.",
  4: "Temeller bir şeyin içine SAĞLAMCA oturur: lie firmly in. foundation (temel) ile sağlamlık birlikte gider. eligibly: uygun biçimde, instantly: anında, adequately: yeterince, convertibly: dönüştürülebilir biçimde.",
  5: "Serotonin kaygıyı azaltıyor, yani iyi bir şey: ruh hâlini YÜKSELTİR: boosts our mood. hinder (engellemek) ters. initiate: başlatmak, detect: saptamak, reveal: ortaya çıkarmak. mood ile boost sık yan yana gelir.",
  6: "Hastalık hücre ölümünden KAYNAKLANIR: stem from. Sebep sağda duruyor. take over: devralmak, make up: oluşturmak ya da uydurmak, pin down: kesin olarak belirlemek, get through: atlatmak.",

  // Dil bilgisi
  7: "\"In its early stage\" bitmiş geçmiş: was regarded. \"however, today\" bugüne ulaşan değişim: has become. İki zaman ifadesi iki boşluğun cevabını ayrı ayrı veriyor. A'daki was going to \"yapılacaktı ama olmadı\" havası katar.",
  8: "no longer had to go = artık gitmek zorunda değillerdi; evde eğlenebiliyorlardı: could enjoy. Geçmişte zorunluluk had to, yetenek could. C'de \"no longer used to\" iki kez eskiyi anlatır, kullanılmaz.",
  9: "Başarı geçmişten bugüne sürüyor: has been. \"cultural means to overcome\" = aşmanın yolları; means'ten sonra to gelir. İkinci boşluk daha net: yalnızca A ve E'de to var, E'deki gelecek zaman ise uymaz.",
  10: "Dünya dilleri ARASINDA benzersiz: unique among. Birçok iş İÇİN kullanılır: used for. Üç ve daha çok şeyin içinden birini öne çıkarırken among gelir. unique to \"yalnızca ona özgü\" demek, burada anlam bozulur.",
  11: "Belli bir yerde: at a location; kısa bir süre boyunca: over a period of time. over burada \"üstünde\" değil \"boyunca\". period görünce over, during, for düşün; nokta gibi yerde at.",
  12: "\"Ortak ilkelerden doğdu\" ↔ \"ama çok yöne gitti, değişti\": but. common ile many directions karşı karşıya. so seçersen ortaklık çeşitliliğin sebebi olur. for = çünkü, o da uymaz.",
  13: "\"Hâlâ tartışmayı seviyorlar\" ↔ \"aslında pek gizem kalmadı\": Although. still ve really birbirine karşı duruyor. Given that ve As sebep verir; tartışma, gizemin bitmesinin sebebi olamaz.",
  14: "Adı neden alanla eş anlamlı? ÇÜNKÜ öncüsü oydu: as. \"it was she who\" vurgu yapıyor ve sebebi açıklıyor. so sonuç verirdi; oysa öncü olması adından doğmuyor. even if, while, yet zıtlık ister.",
  15: "as many ... as = ... kadar çok: kaç kimlik varsa o kadar biçim. many'nin önünde eşitlik kuran as gelir. such many denmez (so many denir). not only'den sonra but also'lu ikinci parça yok, düz cümle var.",
  16: "Kayıplar neden olur? Otlar ve böcekler YÜZÜNDEN: losses due to weeds. Arkasında isim var. despite \"rağmen\", in terms of \"bakımından\", along with \"birlikte\". Zarar + sebep görünce due to düşün.",

  // Cloze
  17: "Hastalık yalnızca dört ülkede kaldı; bu Salk'ın çığır açan çalışması SAYESİNDE: thanks to. Olumlu sonuç, olumlu sebep. except for \"hariç\", such as \"örneğin\", along with \"birlikte\"; hiçbiri sebep vermez.",
  18: "protect against = -e KARŞI korumak. Aşı, hastalık ve zarar ile hep against gider. protect from de olur ama şıkta yok. for seçersen hastalığı korumuş olursun.",
  19: "Felç oldular ve BÖYLECE nefes alamadılar: thus. Nefes alamama felcin sonucu. conversely: tam tersine, instead: onun yerine, otherwise: yoksa, even so: yine de; hepsi zıtlık yönünde.",
  20: "\"Medical opinion held that\": yalnızca canlı virüs bağışıklık SAĞLAYABİLİR sanılıyordu: could prompt. Geçmişteki genel bir görüşte can, could olur. would have ve should have gerçekleşmemiş olay anlatır.",
  21: "Başarı onu kendisinde denemeye İKNA etti: convinced him to. Kalıp: convince + kişi + to. prohibit ve deter \"engellemek\", ters; ayrıca from alırlar. neglect: ihmal etmek, oppress: baskı altında tutmak.",
  22: "Hindistan'da yaşam getiren ↔ İncil'de aldatıcı: while = oysa. Önceki cümledeki wisdom ve evil bu iki yarıya dağılıyor. because bir kültürü ötekinin sebebi yapardı. therefore ve otherwise bağlaç gibi bağlayamaz.",
  23: "Yılanın en GÖZE ÇARPAN özelliği bacaksız olması: prominent. the most + characteristic bunu çağırıyor. sceptical: kuşkucu (insan için), tolerable: katlanılır, variable: değişken, misleading: yanıltıcı.",
  24: "Evrimle kazanmışlar ve hâlâ sahipler: have developed. Geçmişte başlayıp bugün sonucu süren iş. are developing \"şu an geliştiriyor\" olurdu. Çevredeki cümleler geniş zamanda; geçmişte kapalı bir zaman beklenmez.",
  25: "Zehir bezlerden dişe, dişten ava: FROM their glands. Zehrin depolandığı yer (where the venom is stored) çıkış noktası. to seçersen zehir kendi bezine gider. inject ... from: kaynaktan.",
  26: "Sürekli büyüdükleri İÇİN deri değiştirirler: As a result of. Büyüme sebep, deri değiştirme sonuç. In spite of \"büyümelerine rağmen\" ters. With the help of araç verir; büyümek bir araç değil.",

  // Cümle tamamlama
  27: "\"Bazı çalışmalar mavi ışık riskli diyor\" ↔ \"ama kanıt çok güçlü değil\": C. this claim ilk yarıyı gösteriyor. A ve D başka zararlar ekliyor, aynı yönde. B kaygıyı destekliyor. E satış.",
  28: "While \"babası olarak bilinir\" ↔ \"tek kişiye mal edilemez\": A. father ile a single person karşı karşıya. E cazip: başka teknolojiler de vardı. Ama unvanı açıkça çürüten A. B, C, D tarih bilgisi.",
  29: "Ana cümle: hastalıklar yaşamlarını zorladı. \"ALSO brought\" önce başka bir şeyin getirildiğini söylüyor: teknoloji ve ticaret: B. Yarar ↔ zarar. Küçük also kelimesi cevabı tek başına bulduruyor.",
  30: "Although \"yaratıcılığı zekâyla bir tutarlar\" ↔ \"eş anlamlı değiller\": C. equate ile not synonymous tam karşıt. D zekâ testini, E yaratıcı insanı anlatıyor; ikisi de eşitliği çürütmüyor.",
  31: "Since: bütün kültürlerde fal var → demek ki geleceği bilme isteği insan zihninin kalıcı özelliği: D. all cultures'tan genel sonuca gidiliyor. A ilgisiz kaldılar diyor, ters. E görüş ayrılığı; sonuç değil.",
  32: "\"Çoğu kişi yaşamıştır\" ↔ \"gerçi adını bilmez, gribe bağlar\": even though: D. it ve such hastalığı gösteriyor. C sayı veriyor ama although ile karşıtlık kurmuyor. E \"düşününce\" hastalanılmaz.",
  33: "Yazın OKUL tedavilerini anlatır ↔ oysa zorluk okulun ÖTESİNDE de var: though: A. school-based ile beyond such settings eşleşiyor. such settings önceki school'u gösterir. C ve B başarıdan söz ediyor.",
  34: "Beceriler eskiyor → BU YÜZDEN çocuğa doğrudan etkileri azalır: so: E. obsolete = eskimiş. C sonucu while ile bağlamış, bağlaç yanlış. D beğeni farkı. Anlamı uyan ama bağlacı uymayan şıkka dikkat.",
  35: "Neden tehdit? ÇÜNKÜ türleri yok edebilir, balığı engeller: because: C. threats'in örnekleri geliyor. E \"enerji üretsinler diye tehdit\" olur, saçma. B ve D zararı zıtlıkla bağlıyor; tehditle aynı yönde oldukları için düşer.",
  36: "\"They rely on EACH OTHER\" için çoğul bir topluluk gerekir: members of a group: C. Ne zaman? Birlikte iş yaptıklarında: whenever. A gruba ilgisiz kişiler, birbirine güvenmez. E whereas zıtlık ister, yok.",

  // Çeviri
  37: "which is = olan; so that ... could = kurabilmeleri için; was designed ana fiil: A. B \"olsa da\" ve \"ilk olarak\" ekliyor. C dönüm noktası olmayı sonuç yapıyor. D ana fiili tasarlanan diye sıfata indiriyor. E \"sebebi\" ekliyor.",
  38: "Solving ... = çözerek; ana fiil created = yaratmışlardır: D. A yer değiştiriyor: yaratarak çözdüler. B \"ve\" ile iki ana fiil yapıyor. C ve E cümlenin öznesini değiştiriyor. -ing ile başlayan cümlede ana fiili bul.",
  39: "\"and\" iki tam cümleyi bağlıyor: sahiptir VE öğrenir: A. B ve C ilk cümleyi sıfata indiriyor. D \"için\" ekliyor. E \"en iyi yolu\" diyerek yapıyı bozuyor. \"when it is delivered\" = verildiğinde.",
  40: "\"bunun aksine\" = in contrast; \"çok daha fazla\" = a MUCH wider range; \"kapsayan\" = which involves: C. A ve B'de much yok. D \"since\" ile sebep ekliyor ve \"can\" koyuyor. E much'ı atlıyor, kapsamayı tanıma çeviriyor.",
  41: "\"karar vermek için gerekli olan ... bilgi ve hizmetler\": required, services'i niteler: D. A karar vermeyi kapasiteye ekliyor. B ve C \"gerekli\"yi okuryazarlığa veriyor. E tanımı ters çeviriyor. \"gerekli olan\" neye bağlı, ona bak.",
  42: "\"senkronize eden\" = which keeps; ana fiil takes; beyin iki amaç için kullanır: to transmit AND to tell: B. A \"-arak\" ile bağlıyor. C amacı tek, ötekini sonuç yapıyor. D edilgen. E \"It is ... that\" vurgusu ekliyor.",

  // Paragraf
  43: "\"We are BORN to judge others by how they look ... hardwired\" = doğuştan yatkınız: C. innately = born. B \"birkaç kez görünce\" diyor, metin saniyenin onda biri. A bebekler ayırt edebiliyor. E asık yüze daha az bakıyorlar.",
  44: "\"Unfair or unethical, it may be, but it makes good evolutionary sense\" = ahlaken yanlış olabilir ama işe yarar: D. B ters: dikkatli değerlendirmeyi yok sayıyoruz. C geçmişten daha iyi diyor, metin tersine yakın.",
  45: "\"we meet many more strangers than our prehistoric ancestors\" = çok fazla yüz görüyoruz: C. Soru Todorov'un SEBEBİNİ istiyor. A yanılgıyı söylüyor ama sebebi değil. B \"tehlikesiz dünya\" uydurma. E onun açıklaması değil.",
  46: "Metin insanları yüzüne bakıp yargılama eğilimini anlatıyor: E. B yalnızca sondaki sorun. C \"nasıl reddedilir\" öğüt yok. A atalar ve D yetişkinlik küçük parçalar. Başlık ilk cümleyle örtüşmeli: \"born to judge\".",
  47: "\"what the consumer WANTS and what the consumer NEEDS\" = istek ve ihtiyaç davranışı nasıl etkiler: C. A satıcının işi. D memnuniyet, E çatışmadan kaçınma yok. B psikologların zorluğu yok.",
  48: "Mont ihtiyaç; ama hangi renk, hangi biçim ihtiyaçla açıklanmaz: ihtiyaç ayrıntıyı açıklamaya yetmez: D. E \"latter\" ihtiyacı gösterir; oysa \"desires rule over needs\". B ve A da ihtiyacı öne koyuyor.",
  49: "Son cümle psikoloji, ekonomi ve kültürü sayıyor: birçok etken var: A. B parayı tek başına öne alıyor. C ve E ihtiyacı üstün tutuyor. D reklamcıların niyeti metinde yok. Birden çok etken sayılıyorsa şık da çoğul olmalı.",
  50: "İlk cümle tanım, sonra nasıl açıkladığı: bu alanın ne yaptığını anlatmak: E. A yalnızca ekonomi. B ürün bolluğu tek cümle. C reklam, D zaman içindeki değişim. Tanımla başlayan metnin amacı çoğunlukla \"açıklamak\"tır.",
  51: "\"focuses the plant's remaining resources into growing ... to reach sunlight\" = kalan enerjiyi ışığa ulaşmaya harcar: A. B sürekli karanlıktan etkilenmez diyor, yanlış. D çimi örnek diye en uyumlu yapıyor. E fotosentez gereksiz diyor.",
  52: "\"get all their nutrients by parasitically attaching to the roots\" + konak güneşten besleniyor: C. D \"never depends on sunlight\" diyor; metin dolaylı olarak bağımlı. B hiç fotosentez yapmıyor. E besini alan kendisi.",
  53: "Mantar ölü bitkiyle beslenir, bitki mantarla; ölü bitki biterse yiyecek biter: A. C mantara yardım ettiğini söylüyor, oysa onu yiyor. D mantarı asalak yapıyor, yer değişmiş. B ve E metne ters.",
  54: "Uyum örnekleri + \"would eventually run out\" = karanlığa dayanırlar ama sonsuza dek değil: B. C cazip ama fazla genel. A bitkiler birbirine muhtaç diyor. İyi ana fikir hem yarıyı hem sonu içine alır.",
  55: "\"cutting the supply of water and nutrients to the leaves\" = yaprak gerekenden yoksun kalır: C. D bakteri emiyor diyor; oysa yolu tıkıyor. A 2013 İtalya'nın yılı. B \"already devastated\" fazla. E karşılaştırma yok.",
  56: "359 tür, zeytin, asma, narenciye, kahve: etkisi geniş: D. A \"symptoms\" diyor; bazıları belirti göstermiyor. B yalnızca asma diyor, narenciye de var. C başa çıkamadı diyor, oysa denetliyor. E Amerika'da başladı.",
  57: "\"cold winters slow the spread ... as the planet warms, ranges could increase\" = sıcak yayılmayı artırabilir: D. A kışın zirve diyor, ters. C çoğu belirti gösterir diyor, yok. E su vermek çare değil; yol tıkalı.",
  58: "Asma, zeytin, şeftali; milyon ağaç; çaresi yok: birçok türe tehlike: B. A para ayrıntı. C takma ad ayrıntı. D böcek sayısı değil. E \"çare yakında\" diyor; metin çare yok.",
  59: "\"have investigated how age affects athletic performance. While looking at MIDDLE-AGED athletes\": D. Soru \"initial\" diyor: 100 yaş merakı sonradan doğdu. A ve E sonraki aşama. C bulgu, amaç değil.",
  60: "\"compared each athlete with the WORLD RECORD HOLDER in their discipline\": C. B yarıya kadar doğru, \"birbirleriyle\" diyerek düşüyor. E orta yaşlılarla diyor. Karşılaştırma sorusunda neyin neyle kıyaslandığını iki kez oku.",
  61: "\"declined much more slowly ... extraordinary muscular and cardiorespiratory function\": A. B 10 ortalamanın, 8 onun sayısı; ikisini karıştırıyor. E hızlı diyor, ters. D Wiggins'in düşüşü anlatılmıyor.",
  62: "70'ini geçmiş, 40'larında başlamış; \"It's never too late to be active\": her yaşta olur: E. Örneğin amacı yanındaki cümlededir. D Marchand'la yarıştırmıyor. C ünlü olmak, A süre; konu dışı.",

  // Diyalog
  63: "Johanna \"them\" için \"saldırganlık ve bağımlılık yapar sanırdım\" diyor: oyunlar: A. \"the exact same thing\" Stan'in yararı söylediğini gösteriyor. C satranç, saldırganlık yapmaz. B hücre; them ile uyuşmaz.",
  64: "Debby \"işimi seviyorum AMA şirket çok şey istiyor\" diyor: hem memnuniyeti hem sorunu karşılayan soru: B. C yeni teklifin çekici yanını soruyor; cevap eski işten. A pazarlık, E sınır; cevap bunlara uymuyor.",
  65: "Sonra \"o BİLGİYLE ne yapıyorsun?\" ve \"LİSTEYE bakarım\": yazıp liste yapmış: C. D de bilgi toplamaktan söz ediyor ama liste yok, insanlardan topluyor. Sonraki iki cümlede geçen kelimeyi ara: list.",
  66: "Kelsey \"aslında bu çocukları daha bağımlı yapar\" diyor: this = baskı ve yoğun program: C. Jill'in son sözü overparenting de bunu doğruluyor. A geçmiş, B yetenek, E kararsızlık; bağımlılık yapmaz.",
  67: "Robert \"iki su altı kayıt cihazı kullandılar\" diyor: NASIL gözlemlediler? B. A hangi tür, C tehdit, D iletişim, E neden. Soru tipini cevaptan bul: yöntem anlatılıyorsa soru how'dur.",

  // Anlamca en yakın cümle
  68: "Üç parça: algılar ve yer bildirir; hepsine bakılamaz; hepsi yangın çıkarmaz: A. B \"ÇOĞU yangın çıkarmaz\" diyor; not every = hepsi değil. C yangın çıkaranları sayıyor. D ve E üçüncü parçayı atlıyor.",
  69: "\"little more than a century\" = yüzyıldan biraz fazla; ilişki ÇOK daha eski: D. E \"a bit older\" ve \"until\" ile iki hata yapıyor. B \"less than a century\" diyor. C ilişkinin eskiliğini söylemiyor. A sırayı bozuyor.",
  70: "Biliniyordu, ticari kullanımı az görünüyordu, 1853'te Kier gazyağı yaptı: B. D ve A \"ilk ticari kullanım\"ı tartışıyor; aslında \"az\" deniyor, \"hiç\" değil. C \"ticari kullanımlarını biliyorlardı\" diyor. E ihtiyaç uyduruyor.",
  71: "Yaşlanma üç şeyi içeriyor; hangisi EN çok etkiler bilinmiyor: C. D sebep sonucu çeviriyor: yaşlanma DNA'yı bozar. E hangisi daha karmaşık yapar diyor. A hepsinin etkisi bilinmiyor. B ilişkiyi bilinmez yapıyor.",

  // Paragraf tamamlama
  72: "\"YET even today, when objective evidence is valued highly\" çoğu kişi inanır: öncesinde \"bilim gelince azalmalıydı\": D. should have receded = azalması gerekirdi ama olmadı. A ve E batılı sürdürüyor, yet'e zıtlık vermiyor.",
  73: "Sonra \"each of the DIFFERENT FORMS\" ve \"one or two of those\": önce çeşitler tanıtılmalı: B. D ve E yalnızca bir çeşit anlatıyor; \"each\" için hepsi gerekir. A ve C öğrenen ve okul.",
  74: "Sonra \"None of THESE FEATURES\": özellikler sayılmalı: sivri kemer, kaburgalı tonoz, payanda: A. these + isim görünce önceki cümlede o isimlerin listesini ara. C, B ve D'de sayılan yapı özelliği yok.",
  75: "Önce \"Afrika az kıpırdadı\", sonra \"Afrika'nın VE KOMŞULARININ değişen coğrafyası\": arada komşular: By contrast, çevredeki kıtalar çok hareket etti: D. A ve C Pangea; komşuların ayrılmasını anlatmıyor.",

  // Anlatım bütünlüğü
  76: "Paragraf Yunan biliminin doğuşu, kurumları ve sonu. II ondan ÖNCEKİ Mısır ve Mezopotamya. III'teki Academy ve Lyceum, IV'te yeniden geçiyor; zincir bu. Tuzak: II'de de Greek civilisation yazıyor.",
  77: "I, II, III, V belgenin İÇERİĞİ: haklar, evlilik, adalet, vergi. IV dili ve mühürlenme tarihi. V'teki \"There were ALSO restrictions\" önceki maddelere ekleniyor; araya tarih girmemeli.",
  78: "Paragraf resiflerin gördüğü zarar: tehdit, kayıp, beyazlama, sebebi. III mercanın hayatta kalma becerisi; olumlu yönde. IV'teki \"the damage being done\" II'ye bağlanıyor.",
  79: "II'den V'e alerjinin tanımı ve vücutta adım adım nasıl olduğu. I ise alerjiyi kötüleştiren şeyler. II tanımla başlıyor (is defined as) ve gerçek bir paragraf başı gibi duruyor; bu, I'in fazla olduğunu gösterir.",
  80: "Keşifler → ticaret fırsatı → ham madde → yerleşme. V köle emeğine bağlı tarlalar; daha sonraki bir konu. II'deki new worlds ve III'teki these new lands zinciri kuruyor; IV'teki They de ona bağlı.",
};

const DENEME_8: Record<number, string> = {
  // Kelime
  1: "\"Several different models\" → böyle bir ÇEŞİTLİLİK: such diversity. such öncekini tek kelimeyle özetler; önceki cümlenin özeti ne, onu sor. elimination: eleme, regulation: düzenleme, clarity: açıklık, disruption: aksama.",
  2: "Sanayi çağından beri insanın doğayı SÖMÜRMESİ kötüleşti: exploitation. \"a turn for the worse\" olumsuz yönü veriyor. contradiction: çelişki, deprivation: yoksunluk, termination: sona erdirme, allocation: ayırma.",
  3: "Uzun ömürlü ve bir sistemin parçası: ticari olarak UYGULANABİLİR, tutunabilir: commercially viable. Sık geçen bir ikili. reactive: tepkisel, urgent: acil, excessive: aşırı, peculiar: tuhaf; iyi bir ürünü anlatmaz.",
  4: "İnternet yeni bir çağın HABERCİSİ oldu: herald a new era. era ile giden kalıp. jeopardise: tehlikeye atmak, reverse: tersine çevirmek, enforce: zorla uygulamak; yeni bir çağ bunlarla anlatılmaz.",
  5: "Devrimler ve savaşlar insanları DERİNDEN etkiledi: profoundly affected. affect ile en sık giden zarflardan. decently: düzgünce, recklessly: pervasızca, offensively: kırıcı biçimde, arbitrarily: keyfî olarak.",
  6: "Yeni kanallar için eski frekansı BIRAKMAK: give up. old ile new karşı karşıya; eskisi gider. take on: üstlenmek, work out: çözmek, turn down: reddetmek, go through: yaşamak, geçirmek.",

  // Dil bilgisi
  7: "\"In recent years\" present perfect ister: have pondered. Etkilerin başlaması da bugüne ulaşıyor: have begun. C'nin ilk boşluğu da olur, ama will have begun gelecekte biter. Her iki boşluğu da dene.",
  8: "Bugüne kadar karşılaştı: has faced. \"if humankind DISAPPEARED\" hayalî koşul: would be leaving. if + geçmiş zaman, öteki yarıda would ister. Yalnızca B'de would var; tek ipucu yetiyor.",
  9: "After + -ing = -dıktan sonra: emerging. Kriz 1930'ların ortasına kadar SÜRDÜ, bitti: lasted. emerge edilgen olmaz (kendi çıkar), B ve E düşer. would have lasted \"sürecekti ama sürmedi\" der.",
  10: "Verimli bölgenin içinde: within the area. İki nehir arasında: between the Tigris and Euphrates. \"A and B\" görünce between düşün; among üç ve fazlası için. İkinci boşluk cevabı tek başına bulduruyor.",
  11: "With rapid advances = ilerlemelerle birlikte. impact ON = üzerinde etki. impact, effect ve influence hep on ister. İkinci boşluktaki on yalnızca C'de; oradan başla.",
  12: "Bilim insanları daha bilinçli oldu, TIPKI halkın da daha bilinçli olduğu GİBİ: just as. more aware ile more conscious aynı yapı, aynı yön. but ve unless karşıtlık ya da koşul ister; burada koşutluk var.",
  13: "\"Küçük ve yeni OLSA BİLE\" ↔ \"bilmek önemli\": Even if. Küçük olması önemsiz gösterir, ama önemli deniyor: zıtlık. Once \"olur olmaz\", Until \"-e kadar\", Unless \"olmadıkça\" anlamı bozar.",
  14: "Dönüşüm ne ZAMAN olur? Kültürler sürekli temas edince: when. occurs fiili zaman bekler. even though ve whereas zıtlık ister; temas dönüşümün sebebi. in case: olur diye, as if: sanki.",
  15: "Yalnızca hastalığı önlemeye değil, sağlıklı yaşamı yaymaya DA: not only on ... but also on. on iki yanda tekrar ediyor. whether / or kararsızlık, such / that sonuç ister. İki çaba toplanıyor.",
  16: "Batıya yayılma YÜZÜNDEN yerlilerle çatışma çıktı: Due to. Yayılma sebep, çatışma sonuç. Arkasında isim var. Rather than, As opposed to ve Unlike karşılaştırır; Along with yalnızca ekler.",

  // Cloze
  17: "Ucuzluk ve dayanıklılık şişenin yaygınlaşmasına YOL AÇTI: led to its popularity. \"it was ... that\" sebebi öne çıkarıyor. wear out: yıpratmak, bring down: düşürmek, sell off: elden çıkarmak, call back: geri aramak.",
  18: "Neredeyse on yıl BOYUNCA çalıştı: for almost a decade. for + süre, since + başlangıç noktası. by a decade \"on yıl farkla\" olurdu. Süre sözü (a decade, two years) görünce for.",
  19: "Gazlı içecekler, ÖRNEĞİN kola: such as coke. Kola gazlı içeceğin bir örneği. rather than seçersen kola gazlı içecek olmaktan çıkar. Genel sözden sonra tek örnek geliyorsa such as.",
  20: "\"if the molecules WERE made up together\" hayalî koşul: would have been strengthened. O sırada plastik zayıftı, güçlenmesi bir varsayım. must have been \"kesin güçlenmiştir\" olurdu. if + were, would ister.",
  21: "\"İlk sonuçlar kötüydü, 10.000 deneme sürdü\" ↔ \"sonunda başardı\": Although. far from successful ile finally karşı karşıya. Once \"bir kez olunca\", In order that \"-sin diye\", In case \"olur diye\".",
  22: "Çözüm olarak kablo fikrini BULDULAR: come up with. \"as a way to help\" bir fikir olduğunu gösteriyor. live up to: beklentiyi karşılamak, catch up with: yetişmek, grow out of: bırakmak, keep up with: ayak uydurmak.",
  23: "decide + to: to take. decide'dan sonra -ing gelmez; C ve E düşer. to have taken geçmişte bitmiş bir iş olurdu; karar önce, iş sonra. Geleceğe bakan fiiller (decide, plan, hope) to ister.",
  24: "Kablo ve güçlendirici ARACILIĞIYLA bağladı: By means of. Araç söyleniyor. Because of sebep, As regards \"ile ilgili olarak\", In terms of \"bakımından\" verir. using sözü araç anlamını doğruluyor.",
  25: "Evlere sinyal bıraktı ve BÖYLECE ilk sistemi kurdu: thus creating. thus + -ing kalıbı sonucu gösterir. though ve but zıtlık ister. until ve after zaman; burada iki iş aynı anda oluyor.",
  26: "Avrupa'nın HER YERİNDE: throughout Europe. \"60 per cent of homes\" ile yan yana, yaygınlık anlatılıyor. beneath: altında, besides: yanı sıra, opposite: karşısında, between iki şey ister.",

  // Cümle tamamlama
  27: "Although \"çok ortak yanı var\" ↔ \"ama onu ayıran etkenler de var\": A. in common ile set it apart karşı karşıya; these öteki radarları gösteriyor. C bir özellik veriyor ama farkı söylemiyor.",
  28: "Although \"bağımsız karar verdiğimizi SANSAK da\" ↔ \"grup bizi derinden etkiler\": A. think gerçek olmayan bir inancı, research shows gerçeği veriyor. B, D, E bağımsızlığı destekliyor.",
  29: "While \"oran aynı kaldı\" ↔ \"kabul görmesi çok arttı\": A. consistent ile increased dramatically karşı karşıya. this lifestyle vejetaryenliği gösteriyor. E tarih, B tanım, D amaç; değişmezliğe zıt değil.",
  30: "Because \"yaygınlaştı\" → \"sağlık sistemine ağır yük bekleniyor\": C. Sebep zamanda önce, sonuç sonra gelir. E şişmanlığın SEBEPLERİNİ sayıyor; yön ters. B aynı şeyi rakamla söylüyor.",
  31: "As = -dıkça: nüfus arttıkça gürültü de ARTAR: D. increase ile grow birlikte yürüyor, also bunu pekiştiriyor. B geçmişte bitmiş. A, C ve E gürültüden söz ediyor ama nüfusla bağlamıyor.",
  32: "\"Çoğu zaman yaşlılara uygun değil\" ↔ \"üreticiler kolay yapmaya ÇALIŞSA da\": Even though: B. Çaba ile sonuç zıt. A güçlüğü tekrar ediyor. D Whereas ile yaşlıları etiketliyor; aygıtla karşıtlık yok.",
  33: "Neden kesin sayı yok? ÇÜNKÜ belirtiler gelip geçiyor, sağlıklı insanda da var: as: D. Saymayı zorlaştıran tek sebep. C artıştan kaygı; sayı olmamasını açıklamaz, hatta bir sayı olduğunu sezdirir.",
  34: "Neden gizemli? ÇÜNKÜ karanlık ve soğuk, keşfi zor: because: D. mysterious ile difficult to explore aynı yönde. C'deki as da sebep ama ışığın canlılar için önemini anlatıyor. B ve E canlıların yaşamı.",
  35: "Gelişen ülkelerde çocuklara DAYANMAK ↔ Batı'da BAĞIMSIZ kalmak: While: E. developing countries ile Western cultures, reliance ile autonomy eşleşiyor. A ve C yalnızca tanım veriyor.",
  36: "Neden deniz suyu içebilmeli? ÇÜNKÜ günlerce denizde kalıyor: C. \"these birds\" albatros. must = olmalı, sonuç çıkarıyor. A zarafet, B yön bulma, E uzun yaşam; içmeyle ilgisi yok.",

  // Çeviri
  37: "As a result of = sonucu olarak (başta); ana fiil \"yaşıyoruz\"; where = -dığı: E. A \"arttı ve\" ile iki cümle yapıyor. C sebep sonucu çeviriyor. B \"sonucudur\"u ana fiil yapıyor. D \"özgü\" diyor; confined sınırlı demek.",
  38: "yet = ancak, cümlenin ortasında: \"görülür ve hatta tavsiye edilir ANCAK\": E. A \"her ne kadar\", D \"rağmen\" ile ilk yarıyı yan cümle yapıyor. B Asya'yı başa alıyor. C iki fiili de sıfata çeviriyor.",
  39: "designed to arouse = uyandırmaya yönelik; if ... arouses = yaratırsa; may lead = yol açabilir: B. A if'i \"yaratan\" yapıyor. C ve D \"uyandırırsa etkilidir\" diye koşul ekliyor, sonda da \"-ebilir\" yok. E de koşul ekliyor.",
  40: "\"etkisiz hâle getiren BİR BİLEŞEN üretmektedir, ancak\" = produce a compound which neutralises, but: D. A ana fiili \"etkisiz hâle getirir\" yapıyor. B edilgen. C yürüyüşü başa alıyor. E ancak yerine because koyuyor.",
  41: "Ana fiil \"kapsama eğilimindedir\" = tend to cover; \"odaklanarak\" = concentrating; \"bu nedenle\" = therefore: B. A ve E odaklanmayı ana fiil yapıyor. C \"so\" ile bağlıyor. D sahneleri sebep, odaklanmayı amaç yapıyor.",
  42: "\"bir sistemdir VE bu sistem ... oluşmaktadır\" = is a system that ..., and this system consists of: C. A tanımı tersten kuruyor. B oluşmayı başa alıyor. D ikinci cümleyi which ile içeri gömüyor. E \"sistemdir\"i atlıyor.",

  // Paragraf
  43: "\"the Chinese MAY have recognised the benefits ... much earlier than this\" = belki Mısır'dan çok önce: D. possibly = may. A \"hâlâ 200 bitkiyle\" diyor. B \"yok sayılmıştı\" uydurma. E yalnızca psikolojik diyor; metin bedeni de sayıyor.",
  44: "\"wrote extensively on the medicinal value of botanical aromatics\" + herbal text: B. D \"the first\" diyor; Çinliler çok önce yazmış. A Romalılarla karşılaştırma, E esinlenme yok. first, only, best şıkta varsa kanıt iste.",
  45: "1.500 yıl ders kitabı olan bir metin: önemli, seçkin: prominent = noteworthy. Cümlenin devamı kelimeyi açıklıyor. equivalent: eşdeğer, prescriptive: kural koyan, confidential: gizli, consistent: tutarlı.",
  46: "Mısır, Çin, Hindistan, Roma, Yunan: paragraf uygarlıkları sırayla geçiyor: E. D tıbbi değer güçlü çeldirici ama metin \"kimler kullandı\"yı anlatıyor. B tek hekim. Sıralanan şeylerin ortak adı ana fikirdir.",
  47: "\"thanks to the low atmospheric pressure, it boils away almost instantly\" = kaynayıp yok olur: B. A su yazın oluşuyor. C kaynıyor, hatta 20 derecede. D ve E yok. thanks to burada alaycı değil, \"yüzünden\" demek.",
  48: "Suyun yüzeye etkisi yok sanılıyordu; deney kısa süre kaynayan suyun etkisini sınadı: D. A cazip: iki ortam kuruldu. Ama karşılaştırma araç, amaç etkiyi görmek. Why sorusunda aracı amaç sanma.",
  49: "\"leaving a pattern of ridges like the ones seen on Mars\": D. B Dünya koşulundaki sonucu Mars'a veriyor. E görünür etkisi yok diyor, ters. C farklıydı. A tuz ekliyor. Hangi sonuç hangi koşulun, eşleştir.",
  50: "Su oluşuyor (forms) ama hemen kaynıyor (boils away): oluşur, korunamaz: C. A yaşanabilirlik, B basıncı dengelemek, D Dünya gibi yapmak; hepsi metnin dışına çıkıyor. Çıkarım metinden bir adım uzak olabilir, beş adım değil.",
  51: "\"gradually colonized by plants and animals – some evolved into weird forms found nowhere else\" = zamanla eşsiz türlere ev: E. D \"near future\" diyor; metin 26 milyon yıl. A batı adaları etkin. C yalnızca başlangıç.",
  52: "\"almost untouched by the contemporary world\" = modern dünyadan neredeyse etkilenmemiş: C. virtually = almost, modern = contemporary. A kültür, B özellikle bilim insanları, D Güney Amerika'dan; hepsi bir kelimeyle bozulmuş.",
  53: "Verimli toprak ve hayvanlara yiyecek: bitki örtüsü GÜR, bol: abundant. barren (çorak) tam ters. compact: sıkışık, available: bulunabilir, decaying: çürüyen. fertile kelimesi anlamı ele veriyor.",
  54: "İlk cümle \"a fascinating group\"; sonra oluşum, canlılar, turistler: neden ilginç? A. B yalnızca görünüm. C hareket, D tek ada, E bilimsel önem; her biri metnin bir parçası. En geniş soru genelde doğru.",
  55: "\"this was not always the case. In the 1960s, FOR EXAMPLE, ... combating daydreaming\" = eskiden normal sayılmıyordu: E. Örnek kendinden önceki cümleyi destekler. B ve C ters. D ayrıntının kendisi, amacı değil.",
  56: "\"set by biological cycles ... OR triggered by a sensory input\" = bedensel ya da duyusal: D. A 90 dakika SÜRMÜYOR, 90 dakikada bir oluyor. C beş duyu birden diyor. E sebep ekliyor. every 90 minutes'a dikkat.",
  57: "Mutlu hayal → yetişkinde yaratıcılık; korkutucu hayal → kaygı, yetişkinliğe taşınır: C. E on yaşından sonra kaybolur diyor; oysa içselleşir. B ve D metinde olmayan uyarılar.",
  58: "Tanım, sıklık, sebep, çocukluk, yaş: hayal kurmanın genel açıklaması: B. D, E ve C metnin birer parçası. A karşılaştırma değil. Çok sayıda alt konu varsa en genel başlık doğru.",
  59: "\"make avoiding danger our highest priority\" = tehlikeden uzak durmak: B. highest priority = most important thing. C yiyeceği öne koyuyor; metin \"öğle yemeğini kaçır, yemek olma\" diyor. A, D ve E yok.",
  60: "\"learned to eat while keeping a constant eye out for predators\" = yerken av olmamak: C. B yiyecek seçimi değil, çevreye bakmak. A yeterli besin. D hareketsizlik. to be lunch = av olmak.",
  61: "\"UNLIKE bunnies, we humans can describe the past and possible futures\" = daha karmaşık düşünme: E. D şimdiki tehlike diyor, tam ters. A kötü deneyim diyor, oysa olmamış şeyden de kaygılanırız. C ve B söylenmiyor.",
  62: "Dil ve düşünme sayesinde tehlikeyi yaşamadan, oturduğumuz yerde zihnimizde kurarız; böylece denemeden kaçınabiliriz: A. Zor bir soru; eleyerek git: C \"deeply\", D \"more than other species\", E \"accurate\" diyor, hiçbiri metinde yok.",

  // Diyalog
  63: "Adam \"o hâlde kardeşleri de olabilir\" diyor: Rebecca anneyi açıklamış: ölen yıldızlar yenilerini doğurur: D. A kardeşi baştan söylüyor; Adam'ın tahmini boşa düşer. C gelecek, E uydu.",
  64: "John \"Yes, BUT he was the first to explain inductive reasoning\" diyor: Jane bir itiraz sormuş: ondan önce Arap bilginler yok muydu? B. Yes, but itirazı kabul edip savunur. D'de itiraz yok, ek bilgi.",
  65: "Laura örnek olarak market düzeni ve vergi veriyor: toplumun işi: birlikte çözülür: B. D kişinin azmi diyor, örneklerle çelişir. Örneklerin ortak yanını bul: hepsi bireyin dışında.",
  66: "Sue \"daha yaratıcı bir şey istiyorum\" diye ne istediğini söylüyor: koç ne tür bir değişim aradığını sormuş: D. A, B, C ve E genel öğüt; Sue'nun \"I guess I want\" cevabını doğurmaz.",
  67: "Sandy \"harika, konuşacak çok şeyimiz olacak\" diyor: ortak ilgi: öğretmen de felsefe okumuş: E. C övgü, B başvuru, D burs; ortak bir konu kurmuyor. \"We\" iki kişinin paylaştığı bir şey ister.",

  // Anlamca en yakın cümle
  68: "\"Alttakiler idare etse BİLE, tepede toplanan servet birliği bozar\": B. nevertheless → still, undermine → weaken. E \"minimal\" yoğunlaşma diyor. C \"tepe tarafından sağlanan\" ekliyor. A önem karşılaştırıyor.",
  69: "Karizma, önderlik gücü olanların niteliği; kaynağı sıra dışı kişilik: D. due to = as a virtue of. C sebebi ters kuruyor. A önderliği kişiliğin örneği yapıyor. E sıradan insana dönüyor. B kaynağı söylemiyor.",
  70: "Bir yanda ağaçsız kalan yerler, öte yanda Kayapo gibi kabilelerin koruduğu yerler: E. C ve D ağaçları kabilelere kestiriyor. B \"çoğu korunmuş\" diyor. A yalnızca bazı kabileler diyor. Kim korudu, kim kesti, ona bak.",
  71: "Uzun süredir dil yetenekleri inceleniyor, ama sorun çözmek için beceri kullanabiliyorlar da: E. D \"mostly\" ekliyor ve seems'i siliyor. A \"rağmen\" ile bağlıyor. C \"-mış gibi\" diyor. B yararlı, only if diyor.",

  // Paragraf tamamlama
  72: "Önce bütün dikkat Parkinson'da, sonra \"öteki hastalıklar için doktora gitmek ÖNEMİNİ KORUR\": arada \"ama bu odak genel sağlığı unutturmasın\": D. this focus = all emphasis. A ve E hastalığın kendisine dönüyor.",
  73: "Sonraki cümle \"He ALSO had a remarkable gift\" = bir yeteneği daha: önce bir yetenek gelmeli: orkestralama ustası: C. also, cevabı bulduruyor. E eğitim, B etkilendiği kişiler, D depresyon.",
  74: "Önce \"yok edecek teknoloji NADİREN vardı\", sonra \"bütün topluluklar yok oldu\": arada değişim: However, makine çağı: A. D olumlu tepkiyi erken getiriyor; ama sonraki \"but\" zaten onu söylüyor.",
  75: "Önce hayvanlar azaldı, sonra \"kadınlar BİTKİ bilgisini kullandı\": arada bitkiler: çoğaldı: B. A göç, C küçük av, D koruma; bitki yok. Sonraki cümlenin yeni kelimesi (plants) boşlukta tanıtılmış olmalı.",

  // Anlatım bütünlüğü
  76: "Paragraf şunu soruyor: resim yazılarındaki giysiler gerçek mi, süslenmiş mi? II kuşku, IV neden, V kanıt. III giysinin yüzyıllarca değişmemesi. IV'teki \"brighter\" II'deki idealised'ı açıklıyor.",
  77: "I zenginlik, II ve IV ve V tehlikeler. III kuruluş yılı ve yüzölçümü; bu zincire girmiyor. II \"cannot completely protect\" diyor, IV \"is threatened\" ile sürüyor; ikisi yan yana olmalı.",
  78: "Paragraf Akropolis'in Atinalılar için ANLAMINI anlatıyor: kimlik, tanrılar, üstünlük. II ise yapıların zamanla yıpranması. I ve II'de monuments ortak, ama II zarar diyor; konu simge.",
  79: "Boyunbağının kökeni: I tanıtım, II Hırvat alayı, III nasıl bağladılar, IV Fransızlar benimsedi. V \"Nevertheless\" ile başlıyor ama zıtlık kuracağı bir şey yok; moda değerlendirmesi. Boşa düşen bağlaç ipucudur.",
  80: "Seramiğin tanımı ve KULLANIM alanları: II çömlek, III elektrik, V ısıtma. IV kırılganlık ve özen. V'teki \"In addition\" III'teki özelliğe bir özellik ekliyor; araya olumsuz bilgi girince bağ kopar.",
};

const DENEME_9: Record<number, string> = {
  // Kelime
  1: "\"Bırakırsam kilo alırım\" sigarayı bırakmamak için bir BAHANE: excuses. Bırakma baskısına karşı söyleniyor. incentive (teşvik) ters yönde: kilo almak kimseyi bırakmaya özendirmez. attempt: girişim, feature: özellik.",
  2: "\"... are TO process and TO prepare\" = yapılacak işler, yani AMAÇLAR: objectives. Arkasındaki to'lu fiiller amacı tanımlıyor. advancement: ilerleme, compensation: tazminat, obstacle: engel, classification: sınıflandırma.",
  3: "\"even in the face of\" = karşısında bile: olmadığını gösteren kanıt güçlü olmalı: compelling = ikna edici. doubtful, erroneous, refutable, ambiguous hepsi zayıf kanıt demek. Dört şık aynı yöndeyse ayrı duran doğru olabilir.",
  4: "Kuram en çok KABUL edilen açıklama: commonly accepted. explanation ile giden fiil. discover: keşfetmek (açıklama keşfedilmez), regulate: düzenlemek, conduct: yürütmek (araştırma), influence: etkilemek.",
  5: "\"Onlarca yıldır KAPSAMLI incelendi\" ↔ \"yet anlayış hâlâ sınırlı\": extensively. yet, çok çalışma ile az bilgiyi karşı karşıya koyuyor. severely: şiddetle, suspiciously: kuşkuyla, uniquely: eşsizce, instantly: anında.",
  6: "İstenen sonucu ORTAYA ÇIKARMAK, istenmeyenden kaçınmak: bring about ↔ avoid. outcome ile çok sık gider. fill out: form doldurmak, switch off: kapatmak, turn down: reddetmek, hand over: teslim etmek.",

  // Dil bilgisi
  7: "\"For a long time\" bugüne uzanan süre: have been. \"from 1700 onward\" geçmişte belli bir tarih: began. Tarih görünce simple past. A'da have begun tarihle birlikte kullanılamaz.",
  8: "\"Her soruya cevap VERMEYEBİLİR ama hâlâ en iyi aracımız\": might not answer / remains. yet + still geniş zaman ister. D'de cannot olur ama remained geçmişte kalır. Her iki boşluğu da sına.",
  9: "Adalar yutuldu, sonucu bugün görülüyor: have been swallowed. Virgülden sonra ek sonuç: offering = which offers. D'de iki çekimli fiil bağlaçsız yan yana kalır. Edilgen + -ing ikilisine alış.",
  10: "research on = üzerine araştırma. from a perspective = bir bakış açısından; kalıp. İkinci boşluk çok net: perspective, point of view, angle hep from alır. Oradan başla, B kalır.",
  11: "Yüzeyin üstünde: on the surface. Dokuların derininde, içinde: deep within. at ve in surface ile bu anlamda gitmez. surface görünce on, deep görünce within ya da into düşün.",
  12: "\"Çiğ sütün tadı taklit EDİLEMEZ\" ↔ \"ama iyi peynirlerin bir kısmı pastörize sütten\": although. some well-respected cheeses kuralın istisnası. because seçersen istisna kuralın sebebi olur. now that: artık ... olduğuna göre.",
  13: "\"Sıfır için simge KULLANSALAR DA\" ↔ \"yalnızca yer tutucuydu\": even though. merely (yalnızca) küçümseyen bir kelime; zıtlığın işareti. just as \"tıpkı\", as if \"sanki\", in case \"olur diye\".",
  14: "\"10 dakikada hissedilir\" ↔ \"ama doruk 45 dakikada\": but. İki rakam karşı karşıya. since ve as long as sebep ya da koşul verir; doruğun geç olması etkinin erken görülmesini açıklamaz.",
  15: "Yalnız eti için değil, ilaç ve giysi için de: not only for ... but also for. for iki yanda. neither / nor seçersen hiçbir sebeple avlanmıyor olurlar. Eklemeli iki parça + aynı edat = not only.",
  16: "\"Deniz silahı olarak ünlü\" ↔ \"denizi olmayan ülkede geliştirildi\": Despite. naval ile landlocked karşı karşıya. Due to seçersen ünü, denizsiz ülkede doğmasının sebebi olur. landlocked = karayla çevrili.",

  // Cloze
  17: "Kitabı yok ama kurallar konuşanın kafasında VAR: exist. Sonraki cümle doğruluyor: \"We know the rules are THERE\". alter: değişmek, recover: iyileşmek, endure: dayanmak, apply: geçerli olmak.",
  18: "Kuralın orada olduğunu NEREDEN biliyoruz? Konuşma biçimleri yüzünden: because of the way. Arkasında isim (the way). despite ve contrary to zıtlık ister; davranış ise kanıt.",
  19: "Benzer olaylar İÇİN benzer yapılar: use something for. similar ... for similar dengesi. against: karşı, into: içine; kullanma amacına uymaz. Metnin devamı da \"the same pattern FOR\" diyor, oradan kopya çek.",
  20: "\"Aynı kalıbı kullanabilirsin, başka kalıplar olsa BİLE\": even if. \"as well\" ek olasılık veriyor. because seçersen başka kalıpların olması bunun sebebi olur. once: bir kez olunca, in case: olur diye.",
  21: "\"what other people MEANT to say\" = ne demek istediler: mean + to. mean + -ing \"anlamına gelmek\" demektir; A'nın tuzağı. Edilgenler (being said) kişinin kendi sözüne uymaz.",
  22: "Araçlar lityum pile DAYANIR: rely on. Dayandığı için de yeter mi kaygısı doğuyor. call off: iptal etmek, take in: içine almak, go through: geçirmek, cut down: azaltmak; kaygıyla bağdaşmaz.",
  23: "Önce lityum kaygısı, sonra \"ASIL büyük kaygı kobalt\": However. another ve bigger zıtlık kuruyor. Consequently sonuç, In conclusion bitiş, Otherwise \"yoksa\"; metin daha yeni başlıyor.",
  24: "demand FOR = -e talep. need for, demand for, desire for aynı aile. Türkçedeki \"-e\" yüzünden to çekici görünür. İsmin edatını tek kelime gibi ezberle.",
  25: "\"UNTIL 10 or more years after\" = on yıl geçene kadar azaltMAYACAK: will not reduce. Gelecekten söz ediliyor; piyasaya yayılma daha olmadı. not ... until = ancak o zaman.",
  26: "Yeni bileşimler SAYESİNDE kobalt ihtiyacı düşebilir: Thanks to. Önceki cümle \"offer hope\" diyor, yani olumlu. Rather than ve As opposed to karşıtlık, In comparison with kıyas verir.",

  // Cümle tamamlama
  27: "but'tan sonra \"insanda şimdiye dek olmadı\"; öncesinde olumlu bir şey: \"genlerle oynamak yaşlanmayı yavaşlatabiliyor\": B. an organism ile humans karşı karşıya. A, C, E kuşkulu; but ile aynı yönde kalırlar.",
  28: "Because çok enerji harcıyorlar → çok kalori gerekir: D. energy ile calories doğrudan bağlı. A görünüş, B hedef, C ve E tanım. Sonucu bulmak için ilk yarıdaki anahtar kelimenin izini sür.",
  29: "While \"İSTEYEREK öksürebilir\" ↔ \"duman ve toz DA öksürtür\": C. voluntarily ile dıştan gelen sebep karşı karşıya. B, D, A öksürük bilgisi; isteyerek olanla karşıtlık kurmuyor.",
  30: "Üçü BİR ARADA olunca ne olur? Hastane riski çok artar: A. When sonucu bekliyor. C yaşlılar farklıdır, E depresyon doğal değil; ikisi genel bilgi. B olumlu yönde, ters.",
  31: "Unless \"büyük değişiklik olMAZSA\" → daha büyük kayıplar olacak: D. Koşul şimdi, sonuç gelecekte: will. A zaten olmuş bir şey; koşula bağlanamaz. B, C ve E bilgi veriyor.",
  32: "\"Yaşamımız havaya BAĞLI\" ↔ \"soğuk hava rahatsız etse de\": While: C. it = weather. Zarar ile yarar karşı karşıya. A bilim insanlarının çabası, E tahmin zorluğu; yaşamın bağlılığıyla ilgisiz.",
  33: "Ne ZAMAN yarıştılar? İç bölgeye ulaşılınca: D. the continent = Africa. A kıyıda kalındığını söylüyor; yarışın sebebi değil. E \"etkenlere rağmen\" diyor, oysa etkenler yarışı başlatır.",
  34: "Neden mevsimlik giysi? ÇÜNKÜ imparatorluk farklı iklimlere yayıldı: C. climates ile seasonal bağlı. A, D ve E giysiden söz ediyor ama zıtlık bağlacıyla; ilk olmalarına zıt değiller.",
  35: "\"Geleneği iyi korundu\" ↔ \"doğu etkisi çok güçlü olsa da\": Even though: C. Dış etki, korunmanın karşısında. D de etkilerden söz ediyor ama koşul koyuyor. B et, E baharat.",
  36: "\"Yapacak teknolojileri VARDI\" ↔ \"ama yaptıklarına kesin kanıt yok\": but: D. they did so = made rockets. A ve B sonucu Avrupa'ya bağlıyor. C'de sebep sonradan gerçekleşiyor, zaman ters.",

  // Çeviri
  37: "Virgüller arası which'li iki özellik: \"olan VE bu yüzden ... gelen zekâ\"; ana fiil is regarded: görülmektedir: D. A ana fiili değiştiriyor. B \"gelse de\" ekliyor. C özneyi \"olması\" yapıyor. E üç fiili eşitliyor.",
  38: "\"was supposed to\" = zannediliyordu, ANCAK; \", which led\" = ki bu da: C. A \"kalması sonucunda\" diye sebep yapıyor. B ilk cümleyi sıfata çeviriyor. D her şeyi ters çeviriyor. E \"inanılsa da\" ile bağlıyor.",
  39: "Özne \"urban developments\", fiil \"threaten\" = tehdit etmektedir; coupled with = ile birlikte: C. A \"etkisiyle\" ve \"tehdit oluşturmak\". B özneyi alanlar yapıyor. D nüfusu gelişmenin sonucu yapıyor. E \"desteklenmesi\".",
  40: "\"çalışmalı ve fark etmelidir\" = SHOULD work and notice; \"nasıl değiştiğini\" = how the background changes: E. A tekniği özne yapıyor. B \"requires\". C \"may\" (olabilir) diyor. D ışık çeşitleri ekliyor.",
  41: "\"değişmese de\" = Although ... does not change; \"net kanıtlar vardır\" = there is clear evidence that: D. A \"we have\" diyor ve bağlacı yer değiştiriyor. B biraz değişir diyor. C cümleyi ters çeviriyor. E kanıtı iki yarıya yayıyor.",
  42: "\"önlenmesi ciddi bir konudur çünkü\" = Prevention ... is a serious subject because: C. A \"likely\" ve \"önemli\" ekliyor. B koşul kuruyor. D \"okulda başarısız\" diyor. E \"ciddi yapan şey\" vurgusu koyuyor.",

  // Paragraf
  43: "\"Numerous studies ... have come up with CONFLICTING results\" = çelişen bulgular: D. contradictory = conflicting. A araştırma az diyor, oysa 116 deney var. C beklemek yok. E değişim yok diyor, ters.",
  44: "\"due to social interactions being more rewarding\" = oyuncular arası iletişim: D. A şiddet, C beyin bölgesi metnin başka yerlerinden. Soruda multiplayer varsa o cümleyi bul, due to sebebi verir.",
  45: "Bağımlılık riski söyleniyor ama NASIL önleneceği yok: A. Olumsuz soru (cannot): cevabı olanları ele. B 116 deney, C sosyal etkileşim, D beyni geliştirir, E bağımlılık. cannot'un altını çiz.",
  46: "Hem olumsuz (bağımlılık) hem olumlu (eğitim) yan araştırmayla veriliyor: nesnel: Objective. Sceptical kuşku, Pessimistic karamsar, Indifferent ilgisiz demek. İki taraf da anlatılmışsa cevap çoğunlukla nesnel.",
  47: "\"coal-fired power plants spew pollutants that form smog\" + smog ürünü azaltıyor: D. C verim artışı \"dramatically\" diyor; en büyük kazanç başka plandan. A dört ürün diye önemsiz yapıyor. B ve E ters.",
  48: "Üç senaryo; biri \"similar to the Obama plan\", hepsi onunla kıyaslanıyor: A. D \"farklıydı\" diyor; biri benzer. C \"all crops\" diyor; yalnız dört. E eski politikaları dışladı diyor, oysa onlarla başlıyor.",
  49: "Son cümle: en büyük azalma ve en büyük verim Clean Power Plan gibi politikalardan: D. E yalnızca birinci senaryo. A fark yok, B küçülür, C artmaz; üçü de ters. But'lı son cümle ana fikri taşır.",
  50: "Metin planın neden gerekli olduğunu anlatıyor: A. B üç senaryo, C ve D kirlilik, E hukuki durum; hepsi parça. 49'da bulduğun ana fikri başlığa uygula; iki soru birbirini doğrular.",
  51: "Yeni beyin hücresi + bellek ve öğrenme: D. A \"açlığı önler\" diyor; hormon iştahı artırır. B sebep sonucu çeviriyor. C yavaşlatır, E gereğinden çok yedirir; metinde yok.",
  52: "\"further evidence that ghrelin can stimulate neurogenesis\" + \"this could be how ghrelin affects memory\": B. might = could. A rastlantı, C farkındalık, D daha çok araştırma, E insanla fark; hiçbiri yok.",
  53: "Hormon bir geni AÇTI, çalıştırdı: activated. switch on bir aygıtı açmak; gende etkinleştirmek. Devamı doğruluyor: gen hücre üretimini tetikliyor. protect: korumak, maintain: sürdürmek, transfer: aktarmak.",
  54: "İlk cümle \"Fasting could boost your brainpower\"; metin ghrelin'in beyne yararı: B. C tedavi yalnızca son cümle. D Davies bir kanıt. A süreç anlatılmıyor. E toplantı ayrıntı.",
  55: "\"can strike us even after we think we have abandoned them\" = bırakmak sandığımız kadar kolay değil: B. E \"impossible\" diyor; insanlar esnek. A etkisiz, D zamanla biter; ikisi de ters.",
  56: "\"unintentionally these impressions form\" + \"People have some flexibility\" = istemeden oluşur, değiştirilebilir: E. B \"değiştiremeyiz\" diyor. D \"not mindless robots\" sözünü çeviriyor. C kalıcılığı ters veriyor.",
  57: "\"A single piece of negative information undoes a positive first impression\" ama tersi olmaz: B. C yönü çeviriyor. A önemsiz bilgi diyor; böbrek bile yetmedi. D olumlu bakış diyor; \"did not think well of him\".",
  58: "Metin izlenimin nasıl oluştuğunu VE nasıl değiştiğini anlatıyor: D. A denetim yok diyor, yarısı bile doğru değil. B nasıl kurtulunur, E güvenilir; öğüt yok. İki yarıyı da içeren başlığı seç.",
  59: "\"ONE OF the earliest depictions of the Americas\" + Columbus'un da haritası var: tek harita değildi: C. A \"first\" diyor. E \"sanılandan doğru\" diyor. one of the = birkaçından biri; tuzak hep tek ya da ilk yapar.",
  60: "\"a secret closely guarded\" = başkası yolu bulmasın diye saklıyorlardı: B. A bilgi vermeye açık diyor, ters. C \"only\" ekliyor. D Columbus zaten İspanya için çalışıyor. E yalnızca bir örnek.",
  61: "\"Reis SURPRISINGLY placed the New World on the correct longitudinal meridian\": D. Soruda surprising varsa metinde surprisingly'yi bul. C Afrika ve Asya'ya çeviriyor. B ölçek tutarsız. E boylamı ilk çizen diyor.",
  62: "\"The mystery remains as to how Piri Reis gained access to Columbus's discoveries\" = hâlâ bilinmiyor: E. C güçlü tuzak: nasıl KULLANDIĞI değil, nasıl ULAŞTIĞI bilinmiyor. A sebep uyduruyor. D kopya diyor.",

  // Diyalog
  63: "Lee \"Exactly. Yüzde 30'u bu konuyu hiç konuşmamış\" diyor: konu farkındalık: A. B \"insanlar farkında\" diyor, Lee'nin verisiyle çelişir. D ve E de bilinçli diyor. Exactly'den sonraki cümle boşluğu destekler.",
  64: "Psikolog \"insanlar öyle SANIYOR ama doğru değil\" diyor: en büyük yanlış inanç soruluyor: C. myth = doğru sanılan yanlış. B geçecek mi, D nasıl işler, A nasıl ikna; cevap bunlara uymaz.",
  65: "Richard \"kullanılan YÖNTEMLER var\" diyor: nasıl öğreniyorlar? D. methods görünce soru how olur. A neden az, B en az kaç dil, C akıcı mı, E kaç daha; hiçbiri yöntem istemez.",
  66: "Francis \"ne demek istiyorsun?\" diye soruyor, Sarah \"karşı taraf uyumlu değilse yine yapar\" diyor: affetmek geri tepebilir: D. though Francis'in olumlu sözüne karşı çıkıyor. E onu destekliyor.",
  67: "Stacy \"aynı hedefi olan BAŞKA BİRİNİ bulmak\" diyor: önerilen: hedeflerini paylaş: E. B psikolog, C günlük, D alışkanlık; başka kişi yok. Stacy'nin sözü boşluğun özetidir.",

  // Anlamca en yakın cümle
  68: "Hakları var + ölümcül olabilir + yine de: C. entitlement = right, regardless of = even if. A tedavinin ölümcül olduğunu söylüyor; oysa REDDETMEK. D \"farkında olsalar da\" ekliyor. E \"düşünebilir\" diyor. B düşünmeden diyor.",
  69: "\"Kimi boşa vakit diyor\" ↔ \"bazı oyunlar iyi araç\": B. certain games = belirli oyunlar, can be. C \"bildikleri hâlde\" diyor, aynı kişiler değil. E yönü ters. D \"bazı insanlara\" yararlı diyor. A oyunların bir kısmını boş sayıyor.",
  70: "Kamerayı Breathe Project kullanıyor; kamera halkın izlemesini sağlıyor: E. enable = let. B projeyi izleyen yapıyor. A halkı projeye katkı veren yapıyor. C ve D \"kirliliği azaltmak\" ekliyor; yalnızca izliyorlar.",
  71: "Farkındalık artıyor; bunu en iyi araştırma sayısındaki artış GÖSTERİYOR: A. recognition = awareness, demonstrate = illustrate. B etkinin kendisi arttı diyor. C araştırmanın farkındalığı. D sebep yapıyor. E zıtlık.",

  // Paragraf tamamlama
  72: "Sonraki \"They hope that their children may LEAVE the village and go to university\": başka bir aile grubu tanıtılmalı: A. B ve C ilk grubun görüşünü sürdürüyor. D de aynı görüşte. They'in kim olduğunu bul.",
  73: "Sonraki \"THIS makes it likely that children will be with teens ENTHUSIASTIC ABOUT SCHOOL\": this = iletişim ve ders ilgisini beslemek: B. C olumsuz. D kural listesi. A güçlük. E toplum yaşamı.",
  74: "Önce İslam biliminin büyüklüğü, sonra \"HOWEVER ne kadar yersiz, yalnızca köprü saymak\": arada bu haksız görüş: B. conduit = boru, aracı. link to European science sözü de onu gösteriyor.",
  75: "İki yönelim: bilgiyi AKTARMAK, öğrenmeyi KOLAYLAŞTIRMAK. Sonra \"On the other hand\" ile ikincisi; arada birincinin örneği: C. E \"this teacher\" diyor ama daha hiçbir öğretmen anılmadı.",

  // Anlatım bütünlüğü
  76: "Güneş saatiyle su saatinin çatışması anlatılıyor: 12 saat → güneş saati → uzunluk değişiyor → çatışma. V Çin'in su saatine ekledikleri; çatışmayı sürdürmüyor. Tuzak: I'de China var, V'te Chinese.",
  77: "II'den V'e tarımın zinciri: tarım → yiyecek → alet → üretim → uygarlık. I tarih biliminin neyi incelemesi gerektiğini söylüyor. III'teki it, II'deki agriculture; II gerçek başlangıç.",
  78: "I, II, IV, V böceklerin DOĞA için önemi. III tarım ilacına gerek kalmaması; böceksizliğin olumlu yanı, ters yönde. Tuzak: V de \"Without any insects\" diyor, III ile eş gibi duruyor; ama yönü yok oluş.",
  79: "Paragraf televizyonla sinemanın FARKLARI: II, IV, V hep ikisini karşılaştırıyor. III yalnızca televizyonun aile bağına katkısı; sinema geçmiyor. V'teki \"Another distinction\" farkların sürdüğünü gösteriyor.",
  80: "III King'in ilham aldıkları, V \"He ALSO looked up to Gandhi\". also ikisini yan yana istiyor; IV'teki 1963 yürüyüşü araya giriyor. also, bu soru türünde en güvenilir ipucudur.",
};

const DENEME_10: Record<number, string> = {
  // Kelime
  1: "Bir alanın başka bir alan için taşıdığı ANLAM ve etki: have implications for. for ile sabit kalıp. Alan çok yönlü ve önemli; drawback (sakınca) uymaz. division: bölünme, requirement: gereklilik.",
  2: "Hayat kurtaran bir yarar: hastalığı SAPTAMAK: disease detection. progression (ilerleme) ve transmission (bulaşma) kötü şeyler, yarar listesine girmez. Listede hepsi olumluysa boşluk da olumlu. inheritance: kalıtım.",
  3: "Atmosfer bizi neden korur? FAZLA güneş ışınından: excessive. protects from zararlı bir şey ister; azı gerekli, fazlası zararlı. delicate: narin, vigorous: dinç, elaborate: ayrıntılı, swift: hızlı.",
  4: "\"done for its own sake\" = yalnızca kendisi için: SIRF akademik: purely. not only ... but also yapısı \"yalnızca\" anlamını tamamlıyor. mutually: karşılıklı, convincingly: ikna edici, drastically: köklü biçimde.",
  5: "Geniş bir terim birçok hizmeti KAPSAR: encompass. broad term görünce kapsamak, içermek fiilini ara. hinder: engellemek, eliminate: ortadan kaldırmak, suspend: askıya almak. create de uymaz; terim hizmet üretmez.",
  6: "Beyin çözüm BULUR: come up with solutions. idea, solution, plan ile giden fiil. make up for: telafi etmek, get away from: uzaklaşmak, fight back against: karşı koymak, look up to: hayran olmak.",

  // Dil bilgisi
  7: "Araştırmaların vardığı genel gerçek: produces, geniş zaman. \"than previously thought\" = sanıldığından; kısalmış hazır kalıp. İkinci boşluk tek başına cevabı veriyor; than expected, than believed de aynı.",
  8: "\"in the recent past\" bugüne bağlı: has had. İlacı yeniden almadan haber vermeLİ: should let. let + kişi + know. must have let geçmişe tahmin; oysa bu bir öğüt. Sağlık uyarısında should beklenir.",
  9: "begin + making ya da to make ikisi de olur; ayrım ikinci boşlukta: doğayı değiştireBİLECEKLERİNİ anladılar: could alter. used to \"eskiden yapardı\" der. had understood geçmiş olduğu için can, could oluyor.",
  10: "at the centre of = merkezinde; kalıp. collision WITH = ile çarpışma. Çarpışmak için iki taraf gerekir, with bunu kurar. İlk boşlukta on ve over yanlış; centre nokta sayılır, at alır.",
  11: "\"With the problems ... growing\" = sorunlar büyürken; with + isim + -ing kalıbı. treatment FOR = için tedavi. cause of ama treatment for; ikisi yan yana verilip şaşırtılıyor, boşluğa yakın isme bak.",
  12: "\"Uzlaşma yok\" ↔ \"ama genelde şunu anlatır\": While. no consensus ile generally refers karşı karşıya. As sebep yapardı. Once: olur olmaz, Until: -e kadar, In case: olur diye.",
  13: "Yakıtın yüzde 75-80'ini yakıyorlar → SONUÇ OLARAK gazın çoğundan sorumlular: as a result. Çok yakan çok kirletir, düz mantık. however ve on the contrary için beklenmedik bir şey gerekirdi.",
  14: "\"Hâlâ ayakta\" ↔ \"deprem bölgesinde olsa DA\": although. still standing beklenmeyen bir durum. since seçersen deprem bölgesinde olmak ayakta kalmanın sebebi olur. as if: sanki öyleymiş gibi.",
  15: "just as ..., so ... = nasıl ... ise, öyle de. İki yarı aynı kalıpta: \"allows us to see / allows us to estimate\". no sooner / than ve hardly / when zaman anlatır. İki yanda eş yapı varsa just as / so düşün.",
  16: "Felaket DURUMUNDA yedek iletişim olsun diye: in case of. Arkasında isim var. such as örnek verir; yıkım bir iletişim örneği değil. on behalf of: adına, in terms of: bakımından, in addition to: ek olarak.",

  // Cloze
  17: "Yakıt iklimi bozuyor → BU YÜZDEN azaltmalıyız: Therefore. must zorunluluğu bir sonuç. Conversely: tersine, Similarly: benzer biçimde, Otherwise: yoksa. Sorun + must görünce therefore bekle.",
  18: "Yenilenebilir enerjiye GEÇMEK: switch to. to ile giden fiil; respond to (cevap vermek) ve object to (karşı çıkmak) da to alır ama anlam tutmaz. confine: sınırlamak, accommodate: barındırmak.",
  19: "Araba çevreye yük, salım YÜZÜNDEN: due to. Salım yükün sebebi. regardless of ve in spite of seçersen salım önemsiz kalır. rather than ve as opposed to karşılaştırma ister.",
  20: "continue using ya da continue to use. Şıklarda to'lular (to have used, to be used) geçmiş ya da edilgen; kullanan biziz, iş sürüyor. Sade olan doğru: using.",
  21: "choose FROM = arasından seçmek: many models. Nesnesi yoksa choose hemen from alır. onto, towards, over yön ya da üstünlük bildirir. select from de aynı kalıp.",
  22: "trick someone INTO -ing = kandırıp yaptırmak. persuade into, talk into, force into aynı aile. Vazgeçirmekse out of olur. against çekici ama \"bizi kandırmak\" yapmaya iter, karşı durmaya değil.",
  23: "\"Çok çözüm VAR\" ↔ \"ama çoğu keşfedilmeyecek\": Although. many ile undiscovered karşı karşıya. Given that ve Just as aynı yön ister. Unless: olmadıkça; çözümlerin varlığı koşul değil.",
  24: "\"GERÇEKTEN başarılı olması için ömür boyu sürmeli\": truly. Cümle zorluğu vurguluyor. vaguely: belli belirsiz, partially: kısmen, seemingly: görünüşte; bunlar ömür boyu çabayı gerektirmez.",
  25: "Daha çok yemek YERİNE daha az: instead of. less ile more karşı karşıya. due to \"çok yediğimiz için az yeriz\" olur, saçma. with regard to: ile ilgili olarak, together with: birlikte.",
  26: "\"We do NOT need to change our minds, we ---- our surroundings\": gerekeni söylüyor: have to. need to ile have to karşı karşıya aynı anlamda. Ötekiler geçmiş tahmini; metin öğüt veriyor.",

  // Cümle tamamlama
  27: "\"Its power\" kimin gücü? Havanın: the weather: D. Virgülden sonraki özne, its'in sahibi olmalı. A'da özne meteoroloji, B'de meteorologlar. Because of ilginin sebebini veriyor.",
  28: "\"Taze iken toplamalı, ALAN TEHLİKELİ OLSA BİLE\": even if: D. must'ın ne kadar güçlü olduğunu gösteriyor. A tanım, B şüphelinin evi, C mahkeme, E bilim dalları; tazelikle ilgisiz.",
  29: "Although \"altın için BAŞLADI\" ↔ \"kimyaya katkı veren düşünceye OLGUNLAŞTI\": A. began as ile matured into karşı karşıya. D ve E altını sürdürüyor, aynı yönde. C yok oluş, başlangıca zıt değil.",
  30: "Although \"süs kanıtı yok\" ↔ \"ama özenli dokuma görünüşe önem verdiklerini gösteriyor\": B. Süs yok ile görünüş önemli karşı karşıya. A ve D yaş, C dayanıklılık, E yapım.",
  31: "While \"saldırganlık geni yok\" ↔ \"ama yatkınlık kalıtımla geçebilir\": B. gene ile inherit aynı konuda, karşıt yönde. C öğrenme kuramı geni reddetmekle aynı yönde. A tanım, E çocuklar.",
  32: "\"Bitmiş esere dönüşemez, yazar güçlü ve zayıf yanını BİLMEZSE\": Unless: C. not possible + unless = ancak olursa. Even if B'de karakterin zayıf olması bitmemeyi gerektirmez. E olumlu yönde.",
  33: "Yavruyu korurlar, KENDİNE BAKMAYI öğrenene kadar: until: B. they = the young. Korumanın bir bitiş noktası var. A başka hayvanlar, D sincap, E arı; simply kelimesi amacı sınırlıyor.",
  34: "Neden essential? ÇÜNKÜ bedende yapılamaz, yiyecekten alınır: D. they = 9 amino asit. B kaynakları sayıyor, zorunlu olmayı açıklamıyor. essential burada \"gerekli\" değil, \"dışarıdan alınması gereken\".",
  35: "Neden zararlı? ÇÜNKÜ kolesterolü yükseltir: because it increases: A. it = trans fat; özne aynı kalıyor. D de sebep ama sebze anlatıyor. B kaynak, C doymuş yağın kaynağı.",
  36: "\"Kendini bilim dünyasının ÜYESİ görse de\" ↔ \"her şeyden önce mucitti, bilimi ilerletmek ikinci\": While: B. scientific community ile more interested in public karşı karşıya. E ün zaten aynı yönde.",

  // Çeviri
  37: "through the work of educators = eğitimcilerin çalışmaları ARACILIĞIYLA; who have implemented = uygulayan; ana fiil gelişmektedir: B. A programı araca çeviriyor. C \"bugünkü hâline gelmiştir\". D ve E özneyi değiştiriyor.",
  38: "As = -dıkça; complex = karmaşık; came under the influence = etkisi altına girdiler: D. A \"kurarak\" ve \"çeşitli\". C sebep sonucu çeviriyor. B \"denk gelmiştir\". E önce etkiyi veriyor ve \"daha\" ekliyor.",
  39: "\"have shown that there really is\" = olduğunu göstermiştir: D. A ve E \"bulunabilir, olabilir\" diyor; really is kesindir. C \"olup olmadığını\" ekliyor. B edilgen ve \"gerçekliği\". Kesinlik derecesini koru.",
  40: "\"çözemeyebiliriz\" = may not be able to solve; \"gerektirebilir\" = might require: D. A cannot (kesin çözemeyiz). C cannot ve sebep başta. B \"the reason why\" ekliyor. E could not geçmiş gibi ve now that.",
  41: "Ana fiil \"öne sürdü\" = proposed; \"sarsarak, sonlandırarak\" = shaking, ending: A. B ve C sarsmayı ana fiil yapıyor. D öne sürerek sarstı diyor. E kuramı özne yapıyor. Türkçede son fiil ana fiildir.",
  42: "\"olsa da\" = Although; \"Birleşik Devletler'DEKİNDEN\" = than THOSE in the United States: A. B'de those yok, sistemi ülkeyle kıyaslıyor. C ve D iki tarafı da kullanır diyor. E farkı ana cümle yapıyor.",

  // Paragraf
  43: "\"will not lay you low tomorrow\" = hemen etki etmez: A. immediate = tomorrow. B yaşlıda risk artıyor, ters. D suda çok ilaç değil, kişinin ÇOK İLAÇ kullanması. E \"hiç\" diyor. lay low: hasta düşürmek.",
  44: "\"You just had a tiny dose of the pill your neighbour took\" = ilaç kalıntısı var: D. leftovers = kalıntı. C şakayı gerçek sanıyor. B yasadışı ilaç yok. A \"dramatically\", E tehlike yok diyor.",
  45: "\"individually approved but we have not STUDIED what it means when they are together\" = birleşik etkisini bilmiyor: E. unsure = not studied. A \"very hazardous\" kesinleştiriyor. C planlıyor diyor, yok. D all drugs.",
  46: "Suyun içindekiler ve olası risk: okuru uyarmak: D. C \"içmeyin\" diyor; metin vazgeçirmiyor. A suçlama, B akademisyen, E kurumdan çağrı yok. possible kelimesi metnin yumuşak tonuyla uyuşuyor.",
  47: "\"having a 'heavy' stomach means it finds it difficult to run away\" = kaçarken savunmasız: B. vulnerable = kolay av. A sindirim süresi karşılaştırılmıyor. C sindirilemeyen karınca, kertenkele değil. D ters.",
  48: "\"It has CAMOUFLAGE colouring\" + donup kalır = çevreye karışır: A. blend into = camouflage. B kendisi donuyor, avcıyı değil. C küçülmez, şişer. D boğmaz, kötü tatlı. E renk değiştirmez.",
  49: "\"it risks losing up to one quarter of its blood\": A. B kanın tadı kötü (foul-tasting). D yılan ve kuşa diken kullanıyor; kan köpekgillere. C ve E uydurma. Soru \"neden kötü\" diyorsa risk kelimesini ara.",
  50: "\"its habit of freezing means that it is prone to being run over\" = kıpırdamadığı için ezilebilir: C. prone to = likely to. A koleksiyoncu onu karıştırmıyor, bilerek istiyor. B insana saldırmaz.",
  51: "\"know next to nothing about breeding habits; a birth has never been observed\" = pek incelenmemiş: A. next to nothing = neredeyse hiç. E özel ilgi diyor, ters. D en çok incelenen diyor. C \"never measured\".",
  52: "\"usually approach humans with leisurely or undramatic behaviour\" = insana av gibi saldırmaz: D. E 1.000 saldırı deniz aslanlarına, insana değil. A ve B onun \"completely false\" dediği inanç.",
  53: "\"throw humans out ... because humans are too bony\": E. A yanlış inanışın kendisi. B kemiğin tadını değil, ne olduğunu anlamak için ısırır. C seçicidir, ters. D ısırarak inceler, kaçınmaz.",
  54: "\"mysterious\", \"next to nothing\", \"myths\", \"most people do not realise\" = bilinmeyen yanları: B. A yemek, D büyüklük, E av çeşidi; parçalar. C ölümcül saldırı metnin karşı çıktığı görüş.",
  55: "\"folk tales TOLD to them\" ve \"told to the brothers by a young girl\" = sözlü aktarıldı: D. verbally = sözle. A kendileri yazdı diyor, yalnızca kaydettiler. E kimin kime anlattığını çeviriyor.",
  56: "\"gained wide popularity after Humperdinck made it the basis of a children's opera\": D. E üzücü kısım çıkarılmış ama AMACI \"neşeli yapmak\" yazmıyor. A eleştiri, C hikâye ilgi çekmedi; yok.",
  57: "\"most traumatising aspect: the parents' deliberate ABANDONMENT of their children to the wild beasts\": D. B \"farkında değiller\" diyor; deliberate = bilerek. C cadıyı anne babaya bağlıyor. A ve E Fransız sürümü.",
  58: "\"a version in France\" + \"immortalised the tale ... every child should come across\" = birini kaydedip evrensel yaptılar: B. C yeni boyut, A başka sanatlar, E öğretici; hepsi metne eklenmiş.",
  59: "Stratosfere balon, okyanusun en derin yeri: risk almaktan korkmadılar: B. C bilim insanı oldukları yazmıyor. D destek, E çevre kaygısı yok. Çıkarım, anlatılan davranıştan çıkar.",
  60: "\"THIS FEAT, plus an environmentally conscious approach ... spurred\" = önceki başarı + çevre bilinci: C. spur = motivate. A aile geleneği güzel çeldirici ama bu cümlede yok. B maliyet ekliyor.",
  61: "\"lithium batteries that EFFICIENTLY store energy ... first solar-powered plane that can fly through the NIGHT\": C. A \"en çok hücre\" diyor, karşılaştırma yok. D hiç durmadan, E enerjinin tümü; abartı.",
  62: "\"a way to show that those technologies are MATURE\" = hazır: D. mature = ready. B daha çok iş var diyor, ters. A uçağı amaç sanıyor; uçak yalnızca gösterme yolu. E gelecek nesil, ama teknoloji bugünkü.",

  // Diyalog
  63: "Diyetisyen \"True. Kaloriye EK OLARAK daha yeşil\" diyor: gazeteci sağlıktan fazlası var demiş: A. In addition to ipucu. B \"en olumlu yan sağlık\" diyor; ek yarara kapı açmaz. D ters.",
  64: "Cevap \"He wanted to bring an important fact to light\" = amaç: neden açıkladı? D. prompt = harekete geçirmek. C nasıl ikna etti, E eleştiriyle nasıl başa çıktı; cevap amaç veriyor, yöntem değil.",
  65: "\"We ALSO plan to study the microbiology\": başka ne? E. also bir ek gösterir; soru da \"other things\" demeli. A temel soruyu yineliyor; o zaten cevaplandı. B, C ve D yöntem ve kaya.",
  66: "Profesör \"zehirli ve renkleri avcıyı uyarır\" diyor: öğrenci gürültü onu tehlikeye atmaz mı demiş: D. Well itiraza cevap açıyor. A ses türü, B eş, E dişi; zehirle ilgisi yok.",
  67: "Judy oturma düzenini sayıyor: orkestra nasıl düzenlenir? B. \"each group sits together\" düzen. E çalgı var mı diye soruyor, D yalnız vurmalı çalgılar. Cevap bir sıralama ise soru düzen sorar.",

  // Anlamca en yakın cümle
  68: "Hollanda'da bitirdiği ÖNEMLİ ESERLER ününü kurdu: D. foremost = leading. E \"countless\" ve \"one of\" diyor. C \"çoğunu\" ve \"one of\". A karşıtlık kuruyor. B ünü önceden veriyor. \"foremost\" tektir, one of değil.",
  69: "\"is AMONG the oldest\" = en eskilerden BİRİ: C. A ve D \"the oldest\" diyor. B \"en yaşlı yüzü\" temsil ediyor diyor. E 1894'te ne olduğu anlaşıldı diyor; oysa bulundu. among = one of.",
  70: "Uzmanlar gülüyor, halk yaygın ve etkili sanıyor: D. scoff at = laugh at, seems = it appears. A HALKLA alay ettiklerini söylüyor; oysa fikirle. B ve C \"praise\" diyor, ters. E widely'yi atlıyor.",
  71: "1789 sonrası yıllar → büyük kargaşa → giyimde değişim: E. upheaval = turmoil. D değişimi devrimin sebebi yapıyor. A \"çok yıl sonra\" diyor. B \"izin vermek zorunda\". C koşul kuruyor.",

  // Paragraf tamamlama
  72: "Sonra \"THUS the potential may be HEREDITARY\" = kalıtımsal olabilir: önce kanıt: bağımlının çocuğu daha yatkın: E. A cazip: genetik diyor, ama bağımlılığın gende yaptığı değişim, kalıtım değil.",
  73: "Önce \"bırakılıyor\", sonra \"OTHER collections, however, continue\": arada dağılıp kaybolanlar: B. A \"çoğu sürdürür\" diyor, however'a zıtlık kalmaz. C ve E koleksiyonculuğun yararı.",
  74: "Sonra \"For example, HE associated bones with mythical animals\" = yanlış yorum örneği: D, \"he misinterpreted other fossils\". For example genel bir söz ister. E ve B yanlış yorumdan söz etmiyor.",
  75: "Sonra \"In addition, THESE ECONOMIES\": önce aynı ekonomilerin ilk özelliği: sürekli büyüme: D. Such economies zinciri koruyor. A In contrast ile koparıyor. B yoksul ülkeler, C içe dönük.",

  // Anlatım bütünlüğü
  76: "Paragraf savaşın bedelini anlatıyor: en yıkıcı, para, can. III ise başlangıç tarihi. I bitişle açılıyor; başlangıca dönmek zinciri bozar. II'deki \"any measurement\" IV ve V'te açılıyor.",
  77: "Zihnin mahremiyeti: korunuyordu → artık değil → makineler okuyor → etik soru. IV tıbbi aygıtın sabotajı; düşünce okumak değil. V'teki \"these advances\" III'teki makineleri gösteriyor.",
  78: "II 10 metre, III \"THAT IS BECAUSE\", IV \"So\", V güçlü rüzgâr da artırmaz: neden uzağa gitmez? I en iyi koşullar; uçmanın iyi olduğu durum. Zincir II'den başlıyor.",
  79: "İki görüş tartışılıyor: biçim mi, titreşim mi? III kilit anahtar, V \"The trouble is\" ile bu görüşün sorunu. IV molekül tanımı; aralarına girip itirazı koparıyor. the trouble hemen önceki görüşe ait.",
  80: "Örgütün kuruluşu: tarih, yer, amaç, kimden devraldı. II sağlığın TANIMI. V'teki \"Those two organisations\" IV'teki ikisini gösteriyor. II ilginç bilgi ama kuruluş hikâyesinin dışında.",
};

const DENEME_11: Record<number, string> = {
  // Kelime
  1: "Bazı azınlıklar ortalamanın altında; \"however\" Asya kökenliler yüksek: bir İSTİSNA: exception. Kuralı bozan örnek. aspiration: özlem, defect: kusur, influence: etki, complaint: şikâyet.",
  2: "Ürünü EŞİT PAYLAŞTIRSAK bile yetmez: equal distribution. equal ile giden isim. recognition: tanınma, deterioration: bozulma, fluctuation: dalgalanma, reduction: azalma; hiçbiri eşit olunca herkesi doyurmaz.",
  3: "\"incredibly exciting discovery\": beynin değişme gücü MUAZZAM: tremendous. Heyecan verici bir bulgu olumlu kelime ister. frustrating: can sıkıcı, debatable: tartışmalı, redundant: gereksiz, exhausted: tükenmiş.",
  4: "Güçlükler, ÖZELLİKLE şu alanlarda: most notably in. Genelden en önemli örneğe geçerken kullanılan kalıp. subtly: belli belirsiz, urgently: ivedilikle, compulsorily: zorunlu olarak, appropriately: uygun biçimde.",
  5: "Davranış SERGİLEMEK: display behaviour. Sık giden ikili. eradicate: kökünü kazımak, reject: reddetmek, alter: değiştirmek; \"than do children\" karşılaştırması, kimin ne kadar gösterdiğini ölçüyor.",
  6: "Columbus yeni gelişmelerden ve eski bilgiden YARARLANDI: draw on. knowledge, experience, sources ile gider. keep off: uzak durmak, put forward: öne sürmek, give away: bağışlamak, bring about: yol açmak.",

  // Dil bilgisi
  7: "the first person + TO: to suggest. the first, the last, the only'den sonra to gelir. \"it was not until ... that\" geçmişte: began. C'de have begun 18. yüzyılla kullanılamaz; belli tarih simple past ister.",
  8: "Motorlar savaşta KULLANILDI: were used; olmuş bir olay. Savaştan önce pek kimsenin hayal edemeYECEĞİ ölçekte: could have imagined. few = neredeyse hiç kimse. must have been tahmindir, oysa bilinen bir gerçek.",
  9: "a vehicle TO introduce = ulaştırmak için bir araç; amaç. Pahalı meyveyi alaMAYANlar, genel durum: cannot afford. represent geniş zaman olduğu için öteki yarı da öyle. way, means, vehicle'dan sonra to.",
  10: "protection against = -e karşı koruma. spread INTO cooler regions = içlerine yayılmak. B'deki protection from da doğru, ama spread by anlamsız. İlk boşluk iki şıkkı birden kabul ediyorsa ikincisi karar verir.",
  11: "Antlaşma GEREĞİNCE yasak: under the treaty. law, rule, agreement ile under. \"Direnç OLMADAN\": without resistance; but zıtlığı bunu istiyor: yasaktı ama kimse durdurmadı.",
  12: "Neden daha lezzetli? ÇÜNKÜ taze toplanmış: because. Sebep açık. although seçersen tazelik lezzete engel olur. unless: olmadıkça, whether: olup olmadığı, whereas: oysa.",
  13: "\"Onlarca öneri VAR\" ↔ \"HİÇBİRİ kabul görmedi\": Even though. dozens ile none karşı karşıya. Now that ve Once aynı yön ister; öneri çoksa kabul beklenir, beklenen olmadı.",
  14: "Karşılıklı yarar: çiftçi fareden kurtuldu, kedi DE barınak buldu: while = öte yandan. mutual iki tarafı yan yana koyuyor. before ve as soon as sıra kurar; ikisi aynı anda oluyor.",
  15: "Farklar, ÖRNEĞİN görünüş, kişilik, meslek: such as. \"a number of ways\" açılıyor. similar to seçersen fark görünüşe benzer olur. Genel isim + virgüllü liste görünce such as.",
  16: "\"as to WHETHER ... or\" = mi yoksa mı tartışması: whether / or. debate, question, doubt kelimelerinden sonra beklenir. neither / nor iki görüşü de yok sayar; o zaman tartışma kalmaz.",

  // Cloze
  17: "Zenginlik arttı, BUNUN SONUCUNDA müzik endüstri oldu: As a result of. \"this growing affluence\" önceki cümlenin özeti. Regardless of ve Contrary to zenginliği etkisiz sayar.",
  18: "Televizyon yayıldı, BU YÜZDEN akımlar hızla gelişti: so. Sebep solda, sonuç sağda. though zıtlık ister. otherwise: yoksa; instead bağlaç değil. could, so'dan sonra sonucu gösteriyor.",
  19: "lead someone TO do = birini yapmaya yöneltmek: to pay attention. İnsanlar dikkat EDEN, o yüzden edilgen (to be paid) değil. to have paid daha önce olmuş bir işi anlatırdı.",
  20: "around the globe = dünyanın her yerinde. around the world ile aynı. from, toward, into yön bildirir; ün bir yere gitmiyor, her yerde var oluyor.",
  21: "Hayranlık \"mania\" adını aldı: SON DERECE ünlü oldular: immensely popular. such intense devotion gücü gösteriyor. slightly (biraz) ters. steadily (sürekli) hızla uyuşmaz; bir yılda dünyaya yayıldılar.",
  22: "Müzik ve resim yaşamdan AYRI ↔ mimari yaşamı İÇERİYOR: As opposed to = -in aksine. separate from life ile incorporates life karşı karşıya. As well as aynı yönde ekler.",
  23: "İnsan mimarinin VAZGEÇİLMEZ parçası: indispensable. \"not merely as spectators\" onları daha önemli yapıyor. impoverished: yoksullaşmış, immeasurable: ölçülemez, unintentional: kasıtsız.",
  24: "Ressamlar yakınaBİLİR: may complain; genel bir olasılık. Arkadaki fiiller geniş zaman (see, hear). must have complained geçmişe tahmin, used to eskide kalan alışkanlık. However onlara bir karşılık veriyor.",
  25: "control OVER = üzerinde denetim. power over, influence over aynı aile. Türkçedeki \"-i denetlemek\" yüzünden edatsız sanılır. İsim olunca over gerekir.",
  26: "Öteki sanatta öz nesnenin içinde KAPALI ↔ mimaride özü bile insan gerçekleştirir: On the contrary. sealed ile realised by the people karşı karşıya. Therefore sonuç, For instance örnek isterdi.",

  // Cümle tamamlama
  27: "\"THEY İngilizceye hazır sayılana KADAR\": kendi dillerinde ders alırlar: C. they = students. until sürmekte olan geçici bir durum ister; transitional (geçiş) kelimesi de bunu söylüyor. A sayı veriyor.",
  28: "Though \"küçük başladı\" ↔ \"çok büyüdü\": E. small empire ile vast kingdom, began ile over time karşı karşıya. it = China. B ve A toplum, C yazı, D krallar; büyüklük yok.",
  29: "While \"var olduklarından EMİNLER\" ↔ \"hiç görmediler\": A. certain ile never observed karşı karşıya. let alone = bırakın yaklaşmayı. C, D ve E kara delik bilgisi; eminlikle zıt değil.",
  30: "Even though \"zor ve pahalı\" ↔ \"yine de Avrupa'nın gözdesi\": D. it = parchment. Pahalı şeyin tercih edilmesi beklenmez. C ikisini tanımlıyor, zorlukla zıtlık kurmuyor.",
  31: "Although \"genç bir bilim\" ↔ \"gözlemler eski Yunan'a gider\": C. young ile ancient karşı karşıya. A ve B tanım ve genişlik. Zaman zıtlığı bu tür cümlelerin en sık kalıbı.",
  32: "\"Başarısızlığı önlemek topluma katkı demek\" → \"O HÂLDE toplumun öncelikli işi olmalı\": thus: E. common good ile any society eşleşiyor. B ve A'nın zıtlık bağlaçları düşüyor. C tanım değişikliği.",
  33: "\"Parayı açıkça konuşMAYIZ\" ↔ \"ama durmadan iz bırakırız\": Although: D. avoid discussing ile leave traces karşı karşıya; money ile economic standing aynı konu. Unless \"konuşmadıkça\" mantıksız.",
  34: "\"Açıklamaları yoktu\" → \"BU YÜZDEN tanrılara bağladılar\": so: A. no explanation ile attribute to gods sebep sonuç. C ve E onların anlayabildiğini söylüyor, ters. B ve D bugüne atlıyor.",
  35: "\"Her yaşta olabilir\" ↔ \"gençlerde yaygın olsa da\": While: C. teenagers ile any stage of life karşı karşıya. B depresyon, E beyin, A kültür; yaştan söz eden yalnızca C.",
  36: "Her yıl ekimde yapılır VE en büyük etkinlik oldu: and: C. it aynı özneyi sürdürüyor. A'daki so ekimde yapılmayı büyüklüğe sebep yapıyor. D'deki but karşıtlık istiyor ama yok.",

  // Çeviri
  37: "separated from = ayrı OLAN Yeni Zelanda; ana fiil has = sahiptir; which = savunmasız olan türler: D. A, B ve E \"dolayısıyla, olması, için\" diye sebep ekliyor. C \"olsa da\" diyor. Cümlede hiç bağlaç yok.",
  38: "Believing that = inanarak; could be USED = kullanılabileceğine; organised = düzenledi: A. C \"spor aracılığıyla\" diye değiştiriyor. D \"inandığı için\" ve \"sağladı\". B \"düzenleyen kişi\". E düşünceye dayanır.",
  39: "imported in the 12th century = 12. yüzyılda getirilen çay; ever since = o zamandan beri: B. A 12. yüzyılı öteki yarıya taşıyor. C hâlâ getiriliyor diyor. D \"-se de\". E \"getirildiğinden beri\" ile birleştiriyor.",
  40: "\"sadece sembolü değil, aynı zamanda asıl kurbanları\" = not just ... but also; \"terk eden\" = leaving: D. A, B ve C \"zorunda\" ve \"çünkü\" ekliyor. E \"seyrekleşen\"i atıp necessity koyuyor.",
  41: "\"kanunu ... hareket ettiğini göstermektedir\" = law shows THAT objects move: B. C how (nasıl) diyor. A edilgen. D \"sayesinde\". E hareketlerin \"bağlı\" olduğunu söylüyor. En sade karşılık doğru.",
  42: "Özne üç isim: dağılımı, bolluğu, mevsimselliği; fiil etkilemiştir = affected: A. D özneyi besin kaynakları yapıyor. C ve E edilgen. B \"What affected\" vurgusu koyuyor. Önce özneyi bul.",

  // Paragraf
  43: "Öncesinde \"Our online searches have their LIMITS\"; sorular bunun örneği: C. not endless = limits. B ve A tam tersini, internetin gücünü söylüyor. D başkasının sözünü sınamak mümkün diyor metin.",
  44: "\"tap into the CHEMICAL make-up of our world. The technology exists\": A. D yalnızca yiyecek; elma bir örnek. B arama motoruyla diyor. E X-ışını karşılaştırma için anılıyor. make-up = yapı.",
  45: "\"limited to IMMOVABLE pieces of lab kit\" = laboratuvar dışında kullanılamaz: D. drawback'i but'ın arkasında ara. A ışık güvenli, ters. B her madde farklı tepki verir. C yiyecekle sınırlı değil.",
  46: "İnternet yalnızca giriş; asıl konu nesnenin içini gören aygıt: E. A giriş. B güvenlik son cümle. D yiyecek seçmek örnek. İlk cümleye aldanma; but ve though'dan sonra konu değişiyor.",
  47: "\"only 1 in 20 volunteers end up generating USEFUL data\": çoğu işe yarar veri vermiyor: E. B yeniden alındıklarını söylüyor; over-recruit baştan fazla almak. D bilgili diyor, ters.",
  48: "\"kept there by making more effort to INFORM and help them\" = yol gösterilirse azalır: D. A çözüldü diyor; \"have not been eradicated\". C \"soon\" diyor. Metindeki öneri cümlesi (can be) cevabı taşır.",
  49: "İlaç sayısı ve para giriş; asıl anlatılan gönüllü bulma sorunu: D. B pahalılık tuzak: yalnızca gönüllü kısmına götüren bir köprü. A ve E ilk cümle. Metnin çoğu hangi konuda, onu say.",
  50: "\"It is high time they were\" = artık zamanı geldi: C, Time to. Yazarın çağrısı başlıkta. D pahalılık giriş. E nasıl katılınır, rehber değil. B yöntem çeşidi yok. Son cümle başlığı veriyor.",
  51: "\"the mission of moral reform for which he became FAMOUS\" = ün kazandı: A. E \"little is known\" ile ters. D idamına dek taşçı diyor. C sınıf atlamak için asker diyor. certainly sorusu açık kanıt ister.",
  52: "\"arguing about moral subjects ... to inspire them to be VIRTUOUS and honourable\": E. ethical = moral. D yetkililer onu dine saygısızlıkla suçladı. C demokrasiyi tartıştı diyor, yok. A rakip değil, izleyici.",
  53: "\"In spite of, or perhaps BECAUSE of, his defence, he was convicted\" = savunması ona zarar vermiş olabilir: A (might). B \"just because\" diyor. C tümüyle çürüttü diyor. perhaps → might.",
  54: "Taşçılık, askerlik, fikirler, dava, ölüm: yaşam öyküsü: D. B yalnızca son. C suçlama. A başarılar. E askerlik. Metin baştan sona zaman sırasıyla gidiyorsa başlık da yaşamın tümü olmalı.",
  55: "\"people are OVERLY influenced by such depictions\" = kötü etkileyebilir: B. C medyanın iyi niyeti diyor; amaç satmak. A yaşamı zenginleştirir. D farkındalar. E aile medyayı eleştirmiyor.",
  56: "\"Parents who criticise ... negative effect on the development of SELF-ESTEEM\": A. may ile yumuşak. E \"iyileştirir ya da bozar\" diyor; metin yalnızca zarar. D ünlü olmak için istekli, oysa baskıyla.",
  57: "\"too small or too large; too smart or too dumb ...\" = çok çeşitli özellik: E. C olumlu yorum da diyor; metin yalnızca negative. D yalnızca giysi. B kendinden memnun olmayanlar, yok.",
  58: "Medya, aile, arkadaş: üç etken: D, familial and societal. E \"bırakmalı\" diye öğüt veriyor, metin anlatıyor. A eleştiri iyi gelir diyor, ters. C akımlar güçlendirir diyor. Sıralanan etkenleri toplayan şık.",
  59: "\"due to his two well-known books that are STILL influential\": D. works = kitaplar, last = still. Soruda why, metinde due to. C ilk kişi diyor; Aristotle da vardı. B daha başarılı, E uzun süre; yok.",
  60: "\"remained the GUIDEBOOK on medicines for 1,500 years\" = başvuru kitabı: E. B mikroskoptan SONRA da diyor; \"until\" orada bitiyor. C icada katkı, D Çin'e tepki; uydurma. until'in bitiş noktasına dikkat.",
  61: "\"in order to develop better CROPS and create new MEDICINES\" = tarım ve ilaç: B. current için \"today\"li cümleye bak. D 19. yüzyılın konusu. A eski yazarlar. E 17. yüzyıl.",
  62: "MÖ 4. yüzyıldan bugüne zaman sırası: botanik çalışmasının tarihi: D. A Çin yalnızca bir cümle. C ve E son cümlenin parçaları. B ilk cümle. Tarihler sıralanıyorsa konu tarihtir.",

  // Diyalog
  63: "Cevap \"Previously ... thought to be just depictions. This is the first REAL EVIDENCE\": eski algı nasıl değişti? A. traditional ile previously eşleşiyor. B sıklık, D neden yara; cevap bunlara uymuyor.",
  64: "Psikolog \"TIME is crucial. If we increase the INTERVALS\" diyor: aralıklar önemli mi? A. Evet/hayır sorusuna sebep vererek cevap. C kaç kez, B sıra; aralık geçmiyor.",
  65: "Jane \"ilgiyi ARTIRMAK için komediyi kullanıyor\" diye özetliyor: bilim ilgisiz insana ulaşma: C. A paleontolojiyi komediye katıyor, yön ters. D kendine iyi geliyor. Özet cümlesinin yönüne bak.",
  66: "Cerrah 8.000 hasta, yüzde 36 azalma diyor: KANIT: yararlı olduğuna nasıl karar verdiniz? A. C nasıl kullanılır, E ekibi ikna; sayılar bunları cevaplamaz. Rakam varsa soru kanıt ister.",
  67: "Carl \"bilmeden SEBEP hakkında görüş kurmayalım\" diyor: Robert tahmin yürütmüş: kaygı, sabırsızlık: E. We can speculate = tahmin edebiliriz. B tedavi, D zarar, C benzer davranış; sebep değil.",

  // Anlamca en yakın cümle
  68: "Ateşli tartışma, doğuştan mı sonradan mı, ÇÖZÜLMEDİ: D. yet to be resolved = has not ended. B tartışmanın bitmediğini söylemiyor. A \"ne kadarı\" diyor. E ikisi de olabilir diyor. C yalnızca kalıtım.",
  69: "Aşırı beslenen > aç: outnumber = sayıca geçmek: B. D eşit, E ters, C fark az diyor. A \"artış\" diyor; asıl cümle artıştan değil bugünkü sayıdan söz ediyor. more than ile increase aynı değil.",
  70: "imperative = çok gerekli: should immediately; gençken; amaç riski azaltmak: D. A koşul kuruyor. B \"recommended\" zayıf. C sebebi \"kolay olmayabilir\" yapıyor. E \"yoksa azaltılamaz\" ekliyor.",
  71: "Renk ve koku biliniyordu; elektrik alanı YENİ bulundu: E. C \"think\" diyor, oysa discovered. D elektriği de eskiden beri bilinir yapıyor. A önce tersine inanırlardı diyor. B ilgiyi çekiyor diyor.",

  // Paragraf tamamlama
  72: "Önce korkutucu ün, sonra \"VITAL to the seas, not as scary\": arada denizdeki önemli rol: On the other hand: C. crucial role = vital. E ayrıntıya hemen giriyor ve \"Recently\" ile bağ kurmuyor. A tek tür.",
  73: "Sonra \"THEORIES put forward ... back to Roman times\": köken hakkında kuramlar; önce \"kökenini bilmek zor\": B. real origin ile theories bağlı. C eski inanış, D ticaret, E kart; kuram gerektirmez.",
  74: "Önce kısıtlama İYİ, sonra \"In other words, SEVERELY limit ... more aggressive\": arada dönüş: aşırısı geri teper: however: A. backfire'ı in other words açıklıyor. B ve D olumluyu sürdürüyor.",
  75: "Önce zenginlik, sonra \"her yıl kesiliyor\": arada dönüş: However, küçülüyorlar: D. shrinking ile cut down aynı. A küresel ısınma diyor; sonraki cümle ağaç kesimi. B öğüt erken geliyor.",

  // Anlatım bütünlüğü
  76: "II, III, V Yellowstone: fotoğraflar, Jackson, \"THESE LANDMARKS\". IV elli yıl sonraki başka fotoğrafçı. V'teki these landmarks III'teki landmarks; IV araya girince kopuyor.",
  77: "Grupların karar vermesi: önem → örnek → iş yaşamı → Therefore araştırılıyor. V bilgiyi hatırlama yeteneği; yeni bir konu açıyor. \"Another important dimension\" der ama ilk boyut hiç sayılmamış.",
  78: "II Erie en SIĞ göl → IV \"THIS MEANS\" dalgaları en büyük → V dalga büyüyor. III suyun rengi. This means sığlığa bağlı; bulanıklık dalgayı büyütmez.",
  79: "Olumsuz bilgi DAHA AĞIR basar: II, III, sonra V sebebi. IV öğrencilerin hocalarını olumlu değerlendirdiğini söylüyor; ters örnek. V'teki \"this fact\" III'ü gösteriyor. For example'a kanma, neyin örneği diye sor.",
  80: "IV ve V davranış belirtileri, I ve II genel bilgi. III \"for example\" diyor ama önünde örneğini vereceği genel söz yok; II yalnızca oran. Kelime bulma güçlüğü davranış zincirine de girmiyor.",
};

const DENEME_12: Record<number, string> = {
  // Kelime
  1: "\"FROM the young TOWARDS people of older ages\": bir yerden bir yere KAYMA: shifts. from ... towards hareketi gösteriyor. opportunity: fırsat, regulation: düzenleme, assumption: varsayım, conflict: çatışma.",
  2: "Sınıflandırma olmazsa kitaplar \"unusable\"; olursa kütüphane KULLANILIR: utilisation. unusable ile aynı kök, zıt yön. violation: ihlal, justification: gerekçe, abandonment: terk, elimination: yok etme.",
  3: "Bulaşıcı hastalıkta sağlık çalışanı neden korunmalı? Yakalanmaya AÇIK: vulnerable to. Korunma varsa tehlike vardır. committed to: bağlı, entitled to: hakkı olan, adaptable to: uyum sağlayan; hepsi to alır, anlam ayırır.",
  4: "Testler eleştiriliyor: geleceği DOĞRU tahmin edemez: accurately predict. Sık giden ikili. initially: başlangıçta, conventionally: alışılmış biçimde, narrowly: kıl payı, strictly: katı biçimde.",
  5: "Anlayışlı anne baba çocukta empatiyi GELİŞTİRİR: enhance. Olumlu sebep, olumlu sonuç. delay (geciktirmek) ters. acknowledge: kabul etmek, relieve: hafifletmek, surpass: geçmek, aşmak.",
  6: "Savaş sömürge imparatorluklarının sonunu GETİRDİ: bring about = yol açmak. turning point büyük bir sonuç ister. make out: seçebilmek, hand down: kuşaktan kuşağa aktarmak, take over: devralmak, put back: yerine koymak.",

  // Dil bilgisi
  7: "Yeni araştırma, sonucu bugün geçerli: has suggested. Maymunların genel davranışı: turn. Bilimsel gerçek geniş zamanda söylenir. B'deki suggests de olur ama had turned genel gerçek anlatmaz.",
  8: "MRI implantlı hastada KULLANILAMAZ: cannot be examined; çünkü mıknatıs yerinden oynataBİLİR: could move. could burada olasılık. A'daki must move \"kesin oynatmalı\" olur. İkinci boşluk hepsini ayırıyor.",
  9: "\"with new railroads SPREADING\" = yollar yayılırken; with + isim + -ing. begin to find. A'da with'ten sonra to gelmez. having spread de yapı olarak olur, ama yayılma sürüyordu ve to have found uymaz.",
  10: "at a rate = bir hızda; kalıp. to an extent = bir ölçüde; kalıp. İkisi de ezberlik: at the rate, at the speed, at the price; to the extent, to a degree. Biri bile aklındaysa soru biter.",
  11: "around 800 AD = 800 yılı dolaylarında. Nehir boyunca: along the Mississippi. D'deki starting at tarihle pek kullanılmaz ve in the Mississippi \"nehrin içinde\" olur. Nehir, yol, kıyı → along.",
  12: "\"Yüzeyin yüzde 70'i su\" ↔ \"ama bir milyar insan susuz\": yet. Su bolluğu ile kıtlığı karşı karşıya. given that ve thus aynı yön ister. instead virgülle iki cümleyi bağlayamaz.",
  13: "Öğrenmesi kolay, verimli → BU YÜZDEN büyük başarı sayılır: so. Övgüden övgüye, aynı yön. as da sebep verir ama ters yönde: başarı sayıldığı için kolay olmaz. Okun yönünü sor.",
  14: "\"Ne zaman bulunduğunda ANLAŞAMIYORLAR\" ↔ \"ilk çıkaranlara dair kanıt VAR\": Even though. Belirsizlik ile kanıt karşı karşıya. Now that ve As long as sebep ya da koşul verirdi.",
  15: "Zararın iki olası sebebi: YA alerji YA bağışıklık: either because ... or because. because iki yanda. neither / nor sebep bırakmaz. some people'ın bir kısmı bundan, bir kısmı ondan.",
  16: "\"Öteki kentlere BENZESE DE\" ↔ \"eşsizlik kazandı\": Despite. similarities ile uniqueness tam karşıt. Due to seçersen benzerlik eşsizliğin sebebi olur. Arkasında isim var, o yüzden although değil.",

  // Cloze
  17: "Sert havaya DAYANIYORLAR: endure conditions. Despite, zorluğa karşın 3.000 yıl yaşadıklarını söylüyor. avoid (kaçınmak) mümkün değil; bitki yerinde durur. trigger: tetiklemek, influence: etkilemek.",
  18: "adorned WITH = ile süslenmiş. decorated with, covered with, filled with aynı aile. Metinde hemen önce \"covered by\" geçiyor, ona kanma. with süsleyen şeyi gösterir.",
  19: "O kadar sağlam ki üstünde durABİLİRSİN: can stand. so ... that yapısı sonuç olarak olanak veriyor. must zorunlu, had better öğüt, used to eskide. comfortably yapabilmeyi destekliyor.",
  20: "\"Çok sağlam\" ↔ \"ama bunun BEDELİ var: yavaş büyür\": However. comes at a price olumsuz bir yan açar. Therefore seçersen bedel sağlamlığın doğal sonucu gibi bağlanır; burada ton dönüyor.",
  21: "Neden sağlam oldu? Çevre koşulları YÜZÜNDEN: because of a combination. Arkasında isim grubu. contrary to: aksine, except for: hariç, in addition to: ek olarak. Parantez sebepleri sayıyor.",
  22: "\"İkisi de araştırıldı\" ↔ \"ama Mars ÇOK DAHA fazla ilgi çekti\": Nevertheless. Both ile far more karşı karşıya. Furthermore aynı yönde eklerdi. Accordingly: buna uygun olarak, That is: yani.",
  23: "Bu ilgi farkı AKLA YATKIN, çünkü Mars daha elverişli: plausible. Arkadaki because mantıklı bir açıklama getiriyor. coincidental: rastlantısal olsaydı sebep verilmezdi. irreversible: geri dönüşsüz.",
  24: "Gezegenin üstünde: on Mars. on Earth, on the Moon aynı. into ve toward hareket bildirir; su orada duruyordu (pooled). Küçük bir kural ama sık soruluyor.",
  25: "\"once existed\" geçmiş, \"at PRESENT\" bugün: var olABİLİR: may exist. at present bütün geçmiş kalıpları eliyor: must have, could have, used to. Boşluğun yanındaki zaman sözünü mutlaka oku.",
  26: "Sert ortamı YÜZÜNDEN yaşam barındıramaz: due to. but'tan sonra olumsuz sonuç ve sebebi. instead of: yerine, in comparison to: kıyasla, unlike: -in aksine, such as: örneğin.",

  // Cümle tamamlama
  27: "Although \"doğru seçimler\" ↔ \"ama sorunu YOK EDECEKLERİNİ sanamayız\": A. correct choices ile cannot eradicate karşı karşıya. C ve D eylemleri övüyor, aynı yönde. B başka bir çözüm.",
  28: "Since \"dev miktarda veri\" → \"saklama biçimi DEĞİŞMELİ\": C. that data ilk yarıyı gösteriyor. B hiç düşünülemez diyor, abartı. D ve E kaybolmaz diyor; miktarın sonucu değil.",
  29: "Even though \"İLK DEĞİLDİ\" ↔ \"yine de devrim yapan sayılır\": C. D ve A ondan önceki kişiler; ilk olmamayı destekler, aynı yönde. Zıtlık cümlesinde destekleyen şık en sık tuzaktır.",
  30: "Although \"uzama DURUR\" ↔ \"yetişkinlikte de beslenme şart\": B. teens ile adulthood, stop ile right through karşı karşıya. them = bones. E de yetişkini anlatıyor ama hastalıktan söz ediyor.",
  31: "Just as \"yazar anlatmaktan fazlasını yapMALI\" = \"iyi anlatıcıdan da betim değil DENEYİM beklenir\": B. must ile is expected to, tell ile description, visualise ile experience eşleşiyor. Koşut yapı ara.",
  32: "Okuma arttı ama TELEVİZYON geldi → bu yüzden boş zamanda kitabın PAYI küçüldü: so: D. proportionately = oranla; sayı artsa da pay azalır. C televizyonu değil ucuz kitabı açıklıyor. A'daki but zaten bilineni söylüyor.",
  33: "Neden çok kullanıldılar? ÇÜNKÜ ucuza çalışıyorlardı: since: C. D de sebep (as) ama \"fabrika işçisi yaygın değildi\" diyor, çok kullanılmayı açıklamaz. A ve E oranlar.",
  34: "Ne ZAMAN bağlı olurlar? Yöneticiler teşekkür edince: when: A. Olumlu sonuç olumlu koşul ister. B para artsa BİLE diyor; bağlılığa engel gibi duruyor. C az yönlendirme, ters.",
  35: "Neden zıplamak verimli? ÇÜNKÜ hafifler, kolay sıçrarlar: E. A'daki bilgi doğru ama but ile bağlı; karşıtlık yok. B ağaç, C ağır kuşlar. Bilgisi uyan ama bağlacı uymayan şık: A.",
  36: "Ne zamana KADAR görmezden geliriz? Ciddi sorun çıkana kadar: until: B. overlook = gözden kaçırmak. C \"iyi olmaya çalışmalıyız\" görmezden gelmenin sebebi olamaz. A amaç, D artık.",

  // Çeviri
  37: "Özne \"arrival\"; iki fiil: transformed AND turned = değiştirdi VE dönüştürdü: C. B bölgeyi özne yapıyor (dönüştü). E \"değiştirerek ... neden oldu\". A nedeni öne alıyor. D Batı Afrika'yı özne yapıyor.",
  38: "has found out = ortaya çıkarmıştır; \", which is promising\" = ki bu ümit vericidir: E. Virgüllü which bütün cümleyi gösterir. A ana fiili \"ümit vericidir\" yapıyor. B \"için\" ekliyor. C ve D \"çalışma yapılmıştır\".",
  39: "regarded as = kabul edilen; ana fiil is a vibrant city = canlı bir kenttir: A. D ana fiili yer değiştiriyor. C \"canlı olduğu kadar\" ekliyor. B ve E sebep kuruyor. Sıfat nerede, ana fiil nerede, ona bak.",
  40: "\"yöntem SEÇERKEN\" = When choosing; \"bulundurmalıdırlar\" = should take into account: C. B \"follow\", D \"implementing\" (uygularken). A \"What teachers need to do\" vurgusu. E edilgen.",
  41: "İki cümle VE ile bağlı: \"azalıyor VE ... geliştikleri için ... olası görünmüyor\": C. A ve B azalmayı yavaş üremeye bağlıyor. D azalmayı yan cümle yapıyor. E \"significant\" artış diyor; metin \"hızlı\".",
  42: "\"tahrip EDEREK hızlandırdı\" = speeded up BY destroying: C. B tahribi ana fiil yapıyor. A \"tehdit altında\" diyor; oysa tükendi. D özneyi alanlar yapıyor. E insanları niteliyor. -arak genelde by + -ing.",

  // Paragraf
  43: "\"quicker than a blink of an eye\" + \"inflate airbags RAPIDLY\": çok hızlı çalışsın diye: E. A 1950'lerde ilgi görmedi. B ve C görünüş ve satış, yastığın değil üreticinin derdi. D torpido kazara fırladı.",
  44: "\"more interested in STYLE than safety\" = görünüşe önem: C. physical appearance = style. D standart olması 1990'lar. A sıkıştırılmış hava Hetrick'in. B ve E güvenliği önemsediklerini söylüyor, ters.",
  45: "\"soft materials and columns that can ABSORB ENERGY during impact\" = tasarım enerjiyi yönetmeli: E. A tümüyle önler diyor; \"not always sufficient\". B hemen zorunlu diyor. C yastığın verimi için diyor, yok.",
  46: "Fikrin doğuşu, patent, gelişmesi, standart oluşu: hava yastığı teknolojisinin ilerleyişi: E. D \"kazaları önler\" diyor; yastık yaralanmayı azaltır. A fazla geniş. B fazla belirsiz. C kural değil.",
  47: "\"had picked up the pronunciation of their Scottish hosts\" = onlara benzer ses: D. B sıklık DÜŞTÜ (932 → 708). E ani diyor, metin gradual. A değişen Hollandalılar. C eskisi gibi diyor, ters.",
  48: "\"LIKE US, chimps can learn foreign language to fit in with new neighbours\": A. like us görünce benzerlik cevabı orada. B ve C çürütülen eski görüş. D ses sıklığı bize özgü değil.",
  49: "Arkadaşlık arttıkça telaffuz değişti: toplumsallaşarak öğrenme: D. C insandan FARKI diyor; metin farkı sorguluyor. B üç yıl ayrıntı. A iki grubun farkı azalıyor. E eski kuram.",
  50: "\"The general ASSUMPTION was that animals do not have control\" + \"this may be wrong\" = bilerek değiştirebilirler: B. unlike what is commonly accepted = yaygın görüşün tersi. A, C, E yaygın görüşün kendisi.",
  51: "\"FATHER of the modern fire extinguisher\" + \"actually PREDATE Manby's invention\": C. although iki bilgiyi birleştiriyor. D 1729'daki Godfrey'in aygıtı. B insanları aygıtı kurtardı, kendisi değil.",
  52: "\"portable, allowing firemen to reach otherwise INACCESSIBLE areas\": B. D doğru bilgi ama asıl sebep değil; onu icada iten şey üst katlara ulaşamamaktı. main reason sorusunda ihtiyaca bak. C Godfrey.",
  53: "\"could also be used with WATER\" ve sıkıştırılmış hava: birden çok maddeyle çalışabilir: D. Şık tam temiz değil; eleyerek git: A itfaiyeciler yardım etmedi, B ve E karşılaştırması yok, C kurtarma aygıtı.",
  54: "1723, 1818, bugünkü aygıtlar: söndürücünün GELİŞİMİ: C. B karşılaştırma metnin ortası. D taşınabilirlik bir özellik. A maddeler ayrıntı. E sınırlar anlatılmıyor. Tarihler dizilmişse konu gelişimdir.",
  55: "\"perform consistently BETTER in the tests after receiving the young blood\": A. B 18 aylık olanlar kanı ALAN. C yeni bağlantılar oluştu. D insanda kesin diyor; \"as yet unclear\". E benzer çalışmalar yok.",
  56: "Tanım: etken UYGULANMAYAN grup. Etken genç kan; yaşlı kan alanlar karşılaştırma grubu: B. A etkeni alan grup. Soru tanımı sana veriyor; yapman gereken yalnızca metinde eşini bulmak.",
  57: "\"plays a huge role in memory, particularly SPATIAL patterns\"; spatial = yer ve büyüklük: C. Metin spatial'ı önceden açıklıyor. D yaşla güçlenir diyor, ters. E durur diyor; yalnızca hızla zayıflar.",
  58: "Fareler üzerinden bellek iyileştirme: D. B hipokampus bir parça. C belleğin nasıl çalıştığı değil, nasıl düzeldiği. E \"elveda\" abartı. A öğüt. Başlık hem deneyi hem amacı içermeli.",
  59: "\"For many years PRAISE was awarded\" + \"neither could provide definitive proof\": B. conclusive = definitive. C Cook'un reddini sebep yapıyor, uydurma. D incelemeyi onun istediğini söylüyor, yok. E kabul edilmiş.",
  60: "\"CONSISTENT with his expedition getting within eight kilometres of the true pole\" = verileri gerçek kutba uyuyor: E. B inandırıcı değil diyor, ters. A ve C Cook; topluluk Peary'yi inceledi.",
  61: "\"first UNDISPUTED expedition ... did not achieve until 1968\" = o ana dek doğruluğu tartışmasız tek karadan yolculuk: C. Şaşırtan, bu kadar geç olması. A kar motoru ayrıntı. B yürüyerek giden Herbert.",
  62: "İddialar, tartışmalar, övgü: kutba ulaşmak maceracılar için ün getiren bir hedef: D. A Plaisted'inki tartışmasızdı. B Cook'un iddiası kuşkulu. C destek, E nisan; iki tarihten kural çıkarıyor.",

  // Diyalog
  63: "Christopher \"araştırma için bir platform\" diye AMACINI anlatıyor: neden gerek var? A. Well sorgulamaya cevap açıyor. B güç türü zaten söylendi. C, D ve E reklam, yer, sıklık; cevap bunları vermiyor.",
  64: "Muhabir \"korkunç!\" diyor: ölümlerin kanseri geçmesi: D. Soru da neden TEHDİT. A sebep, B çözüm, C mekanizma, E iyi haber. Son tepkinin duygusu boşluğun tonunu verir.",
  65: "Daisy \"AMA güneş almazlarsa\" diye itiraz ediyor: güneşsiz bir yer önerilmiş: iç mekân: C. D güneşli pencere, B güneşli alan; itiraz boşa düşer. A zaten güneşi söylüyor. But'a ne sebep oldu?",
  66: "Defne örnek istiyor, Beren boşanmada iyi anıların ZARARINI anlatıyor: kötüleştirir: C. A ve D de karşı ama kendi yöntemini anlatıyor; örnek zararı gösteriyor. B destekliyor.",
  67: "William \"disparity kötü olmayabilir, inequality olumsuz\" diye özetliyor: biri tarafsız, öteki yargı: E. B yerlerini değiştiriyor. A konu, C eskilik, D büyüklük farkı. Özetle birebir eşleşeni seç.",

  // Anlamca en yakın cümle
  68: "Egzersiz iki iş yapar: kası güçlendirir, endorfini artırır; endorfin iyi hissettirir: A. it = exercising. D ve E kası endorfine güçlendirtiyor. C kas güçlenmesi üretir diyor. B \"yapmalıyız\" diyor.",
  69: "Isı üretemezler → ısınmak için renkleri koyulaşır → daha çok ısı alırlar: D. C \"bu yüzden üretmeleri gerekmez\" diye çeviriyor. A önce koyulaşır sonra üretir diyor. B denetim, E \"yoksa\" ekliyor.",
  70: "\"not just by conquering but also by assimilating\" = ikisiyle de: A. D birini öne alıyor. B koşul kuruyor (olmasaydı olamazdı). C yalnızca özümseme. E ötekiler dünya gücü olmak istiyordu diyor.",
  71: "Ana dili olan çok; yabancı dil olarak öğrenen DAHA çok: C. outnumber = surpass. E eskiden tersiydi diyor, yok. D fark var diyor ama hangisi çok, söylemiyor. A ve B sayıyı karşılaştırmıyor.",

  // Paragraf tamamlama
  72: "Sonra örnek: apartheid \"defended publicly as respect for cultural differences\" = önyargı SAVUNULUYOR: önce: kurumlaşsa bile bahaneyle örtülür: D. For example'dan geriye çalış. B ve E çözüm.",
  73: "Önce kendine soracağın sorular, sonra \"hepimiz hata yaparız\": arada: bu soruları dürüstçe düşünmek payını görmeni sağlar: A. these issues = sorular. B arkadaştan kuşku, E bitirme; ters yön.",
  74: "Sonra \"However, as the quality of the film IMPROVED\": önce kalite kötüymüş: yavaş ve uygunsuz: D. However'ın karşıtı olumsuz bir başlangıç. B ün kazandı diyor, zıtlık kalmaz. A ve E tarih.",
  75: "Sonra \"IN OTHER WORDS, öğretmek değil KULLANMAK\": öncesinde aynı düşünce: okumayı öğrenmek, öğrenmek için okumaya döner: C. \"At this point\" de bir zaman istiyor: third grade. A, B, D eşanlam kurmuyor.",

  // Anlatım bütünlüğü
  76: "I çevre tehditleri, III \"ONE OF ITS newest satellites\" SMAP, IV görevi, V sonucu. II deprem; listede yok ve gelecekte (will be). III'ün its'i NASA; I'den doğruca geliyor.",
  77: "İtalya'nın parçalı yapısı → sanat bölgeden bölgeye değişir → başka yerlerde de ürün var. IV Vasari'nin Rönesans'ın kökeni hakkındaki fikri. V \"other areas\" III'teki region to region'ı sürdürüyor.",
  78: "Deney: müzisyen ve olmayan → fark → V \"Musicians can do THIS\". IV disleksiye yararı. V'teki this, III'teki yavaş müziğe uyum; IV araya girince neyi gösterdiği kaybolur.",
  79: "Paragraf savaş SONRASI hızlı artışı anlatıyor: I, II, IV, V'te tarih var. III genel bir özellik; zaman ve artış yok. II'deki örnekten sonra IV yeni örnek veriyor, zincir sürüyor.",
  80: "Paragraf metalin taşa üstünlüğünü anlatıyor: II metal öğrenildi, III şekil, IV bakır balta, V altın. I demirin EN SON kullanılması. II genel bir giriş cümlesi gibi; ilk cümlenin fazla olabileceğini unutma.",
};

const DENEME_13: Record<number, string> = {
  // Kelime
  1: "\"There is new ---- THAT dinozorlar sıcakkanlıydı\": yeni KANIT: evidence that. Arkasındaki that bir iddia getiriyor; iddiayı kanıt taşır. compulsion: zorlama, frustration: hayal kırıklığı, significance: önem, fulfillment: tatmin.",
  2: "Fiyatlarda BÜYÜK ve ani düşüş: a dramatic fall. rise, fall, increase ile en sık giden sıfat. Bir eğilimi başlatacak kadar güçlü olmalı; subtle (belli belirsiz) zayıf. empirical: deneysel, hectic: telaşlı.",
  3: "\"thus birçok model kurulmuş\": demek ki anlamı TAM açıklanamamış: does not completely clarify. Sonuç cümlesinden geriye git. eventually: sonunda, jointly: ortaklaşa, arguably: denebilir ki, desperately: umutsuzca.",
  4: "detect AND ---- küçük farkları: fark edip AYIRT etmek: discriminate differences. and iki yakın anlamı bağlar. hinder: engellemek, undermine: zayıflatmak, tackle: üstesinden gelmek, protect: korumak.",
  5: "Güvenle bağlanan çocuk yeni deneyimlerle BAŞA ÇIKAR: cope with. better equipped (daha donanımlı) olumlu bir beceri ister. turn down: reddetmek, refrain from: kaçınmak, carry out: yürütmek.",
  6: "Reklamın başarısı davranışı etkileyip etkilemediğine BAĞLI: rest on = depend on. Arkadaki whether güçlü ipucu: depends on whether. dispose of: elden çıkarmak, give away: bağışlamak, tear apart: parçalamak.",

  // Dil bilgisi
  7: "Kant yaşamadığı için belli geçmiş: introduced. Terimin yaygınlığı bugün sürüyor: is. Yazar geçmişteki kişiyi simple past ile, bugünkü durumu geniş zamanla verir. C'deki iki past perfect'in dayanacağı başka geçmiş yok.",
  8: "\"UP TO more recent times\" = yakın zamana kadar: have survived. İpucu bulaBİLİRİZ: may find. survived / would find koşul gibi durur. up to, until now, since gibi süre sözleri present perfect çağırır.",
  9: "enable + nesne + TO; ürünler geliştiriLİR: to be developed. it is possible TO test. İkisi de kalıp. B'de to develop etken: ürün kendini geliştiremez. Özne işi yapıyor mu, görüyor mu diye sor.",
  10: "a role IN improving = -de rol oynamak. information ON / about a disease = hakkında bilgi. C'de about doğru ama role at yanlış. İlk kalıbı bilmek yeter: play a role in.",
  11: "Kadınlar ARASINDA en yaygın: among women. based upon = based on = -e dayanarak. E'deki based of diye bir şey yok. Bir grup içinde yaygınlık: common among.",
  12: "Bazılarının teri kokulu OLDUĞU İÇİN sivrisineği çeker: As = because. Koku sebep, çekicilik sonuç. Whereas zıtlık ister ama iki yarı aynı yönde. they = some people.",
  13: "\"Isınmayla savaş aracı\" ↔ \"ama kurmak pahalı\": Although. Olumlu ile olumsuz karşı karşıya. Just as benzetme, Unless koşul, Until süre kurar. can be very expensive yönü değiştiriyor.",
  14: "Kod her istasyona ne yapacağını söyler Kİ mesaj ulaşaBİLSİN: so that + can. Amaç cümlesi; can, could, may ile gider. in case: olur diye önlem, even if: olsa bile, now that: artık.",
  15: "O KADAR doğru Kİ mühendisler yapabilmiş: so accurate that. so + sıfat + that = sonuç. as ... as eşitlik kurar, arkasından tam cümleyle sonuç gelmez. İkinci boşluktan sonraki cümleye bak.",
  16: "\"Umut verici\" ↔ \"ama daha çok araştırma gerek\": In spite of. promising ile still requiring karşı karşıya. Owing to seçersen umut vermesi yeni olmasının sebebi olur. Arkasında isim var.",

  // Cloze
  17: "Yeni enerji kaynaklarını KULLANMADA öndeydi: utilising sources. Arkasında \"for making textiles\" kullanma amacını veriyor. eliminate: ortadan kaldırmak, recruit: işe almak, challenge: meydan okumak, accelerate: hızlandırmak.",
  18: "Fabrika üretimi arttı, bireysel ve ilkel yolların AKSİNE: as opposed to. factories ile individual karşı karşıya. due to ve by means of ilkel yolları sebep ya da araç yapar; mantıksız.",
  19: "ways TO mass-produce clocks: -menin yolları. Nesne var (clocks), o yüzden etken; D edilgen. way, means, method'dan sonra to. E'de to yok, iki fiil çarpışır.",
  20: "Dünyanın HER YANINA yayıldı: across the world. spread across sık gider. towards yön bildirir, dünyaya doğru gidilmez. beyond the world: dünyanın ötesine. Yayılma görünce across, around, throughout.",
  21: "\"Güney'de geride kaldı\" ↔ \"gerçi hiç yok da DEĞİLDİ\": though. Cümle sonunda yumuşatan bir ek. in case: olur diye, only if: ancak, as if: sanki. fell behind ile not unknown birbirini dengeliyor.",
  22: "BİR KEZ öğrenilince unutulmaz: Once learnt. once + V3 kısaltılmış hâl: once it is learnt. Unless seçersen öğrenilmedikçe unutulmaz olur. Before ve Until sırayı bozar.",
  23: "Unutulmuyor, çünkü belleğe SAĞLAMCA yerleşmiş: firmly established. Sık giden ikili. scarcely: neredeyse hiç, ters. moderately: orta derecede, severely: ağır biçimde, coincidentally: rastlantıyla.",
  24: "\"Kalıcı bellekte\" ↔ \"okurken TÜMÜYLE BAŞKA bir bellek gerekir\": Despite. permanent ile entirely different karşı karşıya. Thanks to sebep kurar; kalıcı bellek sayesinde başkası gerekmez.",
  25: "\"Some ... ---- to long-term memory BUT much\": bir kısmı geçeBİLİR: may be committed. Genel olasılık. must hepsi zorunlu olur, used to eskide kalır. commit to memory = belleğe yerleştirmek.",
  26: "be associated WITH = ile ilişkilendirilmek. linked to, related to ile karıştırma; associated hep with alır. connected with de aynı. Fiille edatı tek parça olarak ezberle.",

  // Cümle tamamlama
  27: "Deniz neden yükselir? ÇÜNKÜ buzullar erir, su genleşir: since: D. A önlem alınırSA yükselir diyor, ters. C yükselmeyi kendine koşul yapıyor. E kıyıların alçak oluşu yükselmenin sebebi değil.",
  28: "\"Nüfusun yarısından çoğu\" → BU YÜZDEN büyük baskı: so: A. they = cities. C ve D yatırım ve proje; nüfusun orada olmasının ne sebebi ne amacı. Kalabalık → baskı en doğal sonuç.",
  29: "\"Neşelen\" demek neden daha kötü hissettirir? Duygularının beklenmedik olduğunu hatırlattığı için: because: C. it = telling, them = üzülen kişi. B destek iyi gelir diyor, ters. A ve E genel söz.",
  30: "\"Yedi ülke hak iddia ediyor\" ↔ \"ama dünya TANIMIYOR\": however: E. claimed ile not recognized karşı karşıya; their = yedi ülke. B soğuk, C büyüklük, D buz: hak iddiasıyla ilgisiz.",
  31: "\"Bazı yalanlar hoş görülür\" → ÖRNEĞİN beğenmediği hediyeye sevinmek: A. for example, types of lying'i açıyor. C ve E yalanı kötülüyor, sonuç olamaz. D on the contrary diyor ama aynı şeyi savunuyor.",
  32: "Although \"standart TANIMI yok\" ↔ \"temelde gelişmiş işlevli bir cep telefonudur\": A. definition ile in its basic sense eşleşiyor. B ilk telefon, C uygulama, E kullanıcı sayısı; tanımla ilgisi yok.",
  33: "Although \"16. yüzyıla dayanır\" ↔ \"asıl YAYILMASI 1800'lerde\": C. date back ile began to proliferate karşı karşıya; they = railroads. A, B, D ve E demiryolu bilgisi ama başlangıçla zıt değil.",
  34: "While \"bugün bile VAR\" ↔ \"çağı on bin yıl önce BİTTİ\": B. exist ile ended karşı karşıya. C hepsi Paleolitik'te yaşadı diyor; ilk yarıyla çelişir. A ve D yaşam biçimi.",
  35: "\"Kolay değil\", satış NE KADAR para getirirse getirsin: no matter how much: A. Paraya karşın zor. B ve D sebep ya da koşul gibi ama zorluğu açıklamaz. C çalışan duygusu, satıştan sonra.",
  36: "\"After securing... overcoming\": bu işi yapan kim? Virgülden sonraki özne ÜLKE olmalı: Thailand: C. A'nın öznesi işgücü, B'ninki ekonomi, D'ninki nüfus. E'de özne doğru ama konu dışsatım. recover ipucu.",

  // Çeviri
  37: "\"a climatologist at Columbia University\" = üniversitede iklim bilimci OLAN; as long as = sürece: C. E \"oldukları için\" diyor. B üniversitede ifade etti yapıyor. A \"ettiğinde\". D \"Hansen'dı\" vurgusu.",
  38: "\"There ARE over 100 trillion\" = vardır; most of which = çoğu; \"and they\" = ve bunlar: D. B ve C \"vardır\"ı atıp ana bilgiyi bağırsak yapıyor. A işlevi sıfat yapıyor. E de öyle.",
  39: "Although zarar ↔ ana cümle \"özel bir endişe kaynağıdır\": E. B although'u öteki yarıya koyuyor. C \"en çok\" ekliyor. D \"ancak\" ile iki ana cümle yapıyor. A \"artık\" ekliyor. Bağlaç hangi yarıda, ona bak.",
  40: "\"ortaya koyduğu İÇİN kazanmıştır\" = won ... FOR introducing: E. B \"and\" ile yalnızca sıralıyor. D \"when\". A kazanmayı özne yapıyor. C \"therefore\"; ana fiil ortaya koymak oluyor.",
  41: "\"basit tabirle ... anlamına gelir VE tabidir\" = simply means ... and it obeys: C. D \"because\" ekliyor. E simply means'i yanlış yere bağlıyor. A \"What is meant\". B \"in addition to\".",
  42: "\"ilk duyDUĞUNDA\" = When ... first heard; \"hemen\" = immediately; \"elektrik aracılığıyla\" = via electricity: C. B ana fiili ressam yapıyor. D \"duyduktan sonra\". A \"As soon as\" ile hemen'i yineliyor. E vurgu.",

  // Paragraf
  43: "\"the ability to be more CREATIVE and SKILLED than anyone else\" = yenilikçi ve yetenekli: A. innovative = creative, talented = skilled. B makale, E çok alan, C anlayış; tanımda yok.",
  44: "\"in Newton's time, not many people doing science\" ↔ \"even AMONGST them, Einstein was special\": rakip çokluğu: B. A ve D Newton'ı küçültüyor, yazar öyle demiyor. C birlikte çalıştıklarını söylüyor, yok.",
  45: "\"when we talk about the possibility of a BIG IDEA CHANGING SCIENCE\": C. Son cümle birebir. D, A ve E Einstein'ın eski buluşları; söz ise gelecekteki bir fikir için söyleniyor.",
  46: "\"greatest ideas ever\", \"changed forever\", \"considered special\": hayranlık: appreciating: D. impartial tarafsız; oysa yazar onu seçiyor. satirical: alaycı, indifferent: ilgisiz, disappointed: hayal kırıklığına uğramış.",
  47: "\"increase the international COMPETITIVENESS ... by putting resources into education\": C. B bütünleşme, D küreselleşmeyi durdurmak; metin buna yanıt verildiğini söylüyor. A denetim, E kaçınmak.",
  48: "\"developing countries where LABOUR COSTS are far lower\": orada işçi ucuz: A. there = gelişmekte olan ülkeler. B eskimiş fabrika, D yabancı etki; mantıklı ama metinde yok.",
  49: "\"inequality will be more related to the level of education THAN EVER BEFORE\": C. never more ... than now = than ever. A el işçisi kazanır diyor, ters. D büro işi için de kayıp. E ilk cümleyle çelişir.",
  50: "İlk cümle iki kavramı kuruyor: eğitime yatırım + küreselleşmeye yanıt: B. A yalnızca yarısı. E yalnızca sanayi toplumları. D gelişmekte olanlar yan konu. Başlık iki ana kavramı da taşımalı.",
  51: "\"sheep population dropped by 50 percent, rice and cotton production COLLAPSED\" = hayvan ve üründe düşüş: E. livestock = hayvan varlığı. D iklimi yangın değiştirmedi. B nehir denize bile ulaşamadı. C plan yok.",
  52: "\"BOTH Australia and the US have dry regions\" = benzerlik: B. both benzerlik sorusunun işareti. C daha ağır olacak diyor, kıyas yok. A önlem almış diyor; metin almalı diyor. D daha şanslı, yok.",
  53: "\"a WAKE-UP CALL for residents\" = insanları uyandırabilir: E. Kötü olayın iyi yanı. A planlama etkileri azaltabilir. B iş birliği değil, ders almak. C umursamaz denmiyor. D daha kötü iklim yok.",
  54: "\"pay attention to Australia's experience and LEARN THE RIGHT LESSON\": C. D yalnızca ilk yarı. A nehirler bir örnek. B eleştiri değil uyarı. E nasıl kurtarılır anlatılmıyor.",
  55: "Buzul eriyip denize dökülüyor, deniz yükseliyor: C. A yavaşladı diyor, ters. B önce Jakobshavn başladı, sonra onlar. D erime kenarlardan. E hâlâ fiyortlardalar. \"followed by\" sırayı veriyor.",
  56: "\"it's unstable and it's going to RETREAT EVEN MORE\": D. presumably = büyük olasılıkla. A 2012 belli. C unstable'ın tersi. E 2012'de durmadı, başladı. B tümünü döktü diyor, abartı.",
  57: "\"moving towards the sea FASTER\" aynı düşüncenin önceki hâli: accelerated = hızlandı, yani akış arttı: B. emerge: ortaya çıkmak, alter: değişmek, expire: süresi dolmak. Yön söylemeyen alter yetmez.",
  58: "Her bölüm erime → deniz yükselmesi: C. İlk ve son cümle aynı şeyi söylüyor. A önlem yok. E sahanlık ayrıntı. B buzullar karşılaştırılmıyor, sıralanıyor. D araştırma yalnızca kaynak.",
  59: "\"a single sheet of PAPER\" + \"easily PORTABLE\": C. easy-to-carry = portable. B merceksiz diyor, oysa mercek ve LED tutuyor. D daha iyi diyor, metin \"close to\". E çocuklar yapabilir, söylenmiyor.",
  60: "\"ORIGINALLY saw the Foldscope as an INEXPENSIVE way to diagnose diseases\": B. initially = originally, cheap = inexpensive, detect = diagnose. C sonradan fark ettiği yarar. Üç eşanlamı tek cümlede gör.",
  61: "\"11,000 applicants from 130 countries, from six-year-olds to scientists\": B. variety = çeşitlilik. A sonuç bildirilmiyor. D birbirlerine yardım etmediler. C en güvenilir, yok. E deneyler yapılmadı.",
  62: "\"If only every biology book had a Foldscope\" + \"inspire students\": eğitim aracı: E. If only yazarın dileği. D okul için tasarlandı diyor, ters. A geliştirilmeli diyor. C \"just because\".",

  // Diyalog
  63: "Cevap \"It is the ONLY ONE where\" diye AYRICALIĞINI söylüyor: sizinkinin farkı ne? E. It = beyin bankası. B bağışçıların kim olduğu, D süre; cevap bunları vermiyor. only one kıyas ister.",
  64: "Cevap \"PREPARATION is provided by schools\": muhasebeci olmak için ne gerek? D. What does it take = ne gerekir. C başarılı olan; nitelik sorar, okul değil. A önem, E ilkeler.",
  65: "Nergis \"bana mantıklı gelmiyor; doğru bilmenin keyfi onu DENGELER\" diyor: demek ki keyfi kaçıran bir şey söylenmiş: yanılma korkusu: B. D oyunculara baskı, E para; dengelenecek şey bu değil.",
  66: "Bilge \"Yes, I do\" diyor: katılmıyorsun, öyle mi? E: you disagree. I can't believe zaten katılmadığını gösterdi. D'nin eki de do you? ama dinlenmeyle ilgili; cevap çalışma saatini anlatıyor.",
  67: "Onur \"OK. If you have...\" diye daha BASİT anlatıyor: halk diliyle ne demek? A. in layman's terms = uzman olmayanın diliyle. D inanıp inanmadığı, B gelecek; açıklama istemez.",

  // Anlamca en yakın cümle
  68: "Suç arttı → yaşı 12'ye indirmeyi DÜŞÜNÜYORLAR: B. thinking of = considering, localities = districts. D anlaşmaya vardılar diyor. A amaç \"önlemek\" ekliyor. C 14 yaşındakiler; oysa altı. E gelecekte.",
  69: "Su yeterli, ama kirlilik yüzünden TEMİZ su az: C. in spite of = even though, contamination = pollution. A tüketim. B gereklilik. D yönleri karıştırıyor. E \"bulmalıyız\" diyor.",
  70: "Önlenebilir ölüm ve hastalık sebebi OLDUĞU HÂLDE obezlik artıyor: B. avoidable = preventable, along with smoking = after smoking'i karşılıyor. D sigara içen de artıyor diyor. C sayıları kıyaslıyor. A ölen sayısı.",
  71: "ANCAK placebo'dan güçlüyse etkili sayılır: C. Provided that = only if. A eşit diyor. B placebo güçlü olsa BİLE diyor. D de even if. E zaten olabilir diyor. Koşul cümlesinde koşul bağlacını ara.",

  // Paragraf tamamlama
  72: "Önce bir bilim dalı, sonra \"Instruments are NOW so precise ... THESE technical observations\": arada radar ve izleme: E. This science = aeroecology. B ve D canlılar; aygıta götürmüyor.",
  73: "\"güdünün gücü kişiden kişiye DEĞİŞİR\"; sonra özgüven; son cümlede \"ALSO connected\": arada ilk etken: kişinin başarıya verdiği değer: A. it = strength. D dış ödül, özgüvene bağlanmıyor.",
  74: "Sonra \"The PROGRESS THEY make ... old harmful habits\": they = tedavideki insanlar: C. rehabilitation programs ile program bağlı. A ve E kurtlar, B yapı; they onlara gider, anlam bozulur.",
  75: "Önce \"kültürel etkiler var\", sonra \"modern Batı'da İNCE\": arada karşıtı: geleneksel toplumda KİLOLU: B. traditional ile modern, heavier ile slimmer çift. E gelenekselde de kilo kötü diyor, karşıtlık kalmaz.",

  // Anlatım bütünlüğü
  76: "Tehdit ve kötü anılar → devre bulundu → \"THIS FINDING\" kaygıyı iyileştirebilir. IV Alzheimer ilacı. V'teki this finding III'ü gösteriyor; ikisi yan yana durmalı. Beyin ortak diye aldanma.",
  77: "Gizlenme → Harvard ekibi, askerî kamuflaj → V \"As well as military camouflage, THE TEAM\". IV derinin yapısı; III ile V arasındaki bağı kesiyor. the team III'teki a team.",
  78: "I'den IV'e tek bir yapay kalp: ağırlık, pil, yararı. V önceki denemeler; üstelik nakli azalttı diyor. \"a similar device\" başka bir aygıta geçiyor. Aynı konu ama başka özne.",
  79: "ŞEKER kamışı: Columbus, ilk ekim, değirmenler, Brezilya'da tonlarca şeker. IV tütün ve pamuk. Kölelik ortak olduğu için göze batmıyor; ürünü izle: her cümlede sugar var, IV'te yok.",
  80: "Dinlenme dönemi → az ışık → \"at THIS TIME\" fazla su büyütür → ışık yoksa kötü büyür. III az sulanan toprağın kuruması. IV'teki this time II'deki dönem; III araya girip bağı koparıyor.",
};

const DENEME_14: Record<number, string> = {
  // Kelime
  1: "Öğrendikçe zekâyı geliştirme OLASILIĞI artar: prospects for. \"become more likely\" gelecekten söz ediyor; prospect = beklenti, umut. precaution: önlem, substitution: yerine koyma, necessity: gereklilik, permission: izin.",
  2: "ÇOK BÜYÜK miktarda veri: immense amounts of. amount ile büyüklük sıfatı gider. Geleceğin bilgisine yol açtıysa çoktu. relevant: ilgili, equivalent: eşdeğer, sustainable: sürdürülebilir; miktarı nitelemez.",
  3: "Yaşlanmayı ÖNEMLİ ÖLÇÜDE yavaşlatır: slow considerably. Artma ve azalma fiilleriyle considerably, significantly, dramatically gider. doubtfully: kuşkuyla, externally: dıştan, obscurely: belirsizce.",
  4: "Ölçü birimi, alınan miktarın doğru olduğunu GARANTİLER: ensure that. Ölçünün işi güven vermek. pretend: gibi yapmak, estimate: tahmin etmek, disapprove: onaylamamak, realise: farkına varmak.",
  5: "Yüzden çok görevi YÜRÜTTÜ: carry out a mission. carry out'un ardından mission, research, task, plan gelir. stand for: simgelemek, run into: rastlamak, call for: gerektirmek, put aside: bir yana koymak.",
  6: "Deney yapıp yeni malzeme BULMAK: come up with = ortaya çıkarmak. new kelimesi üretmeyi gösteriyor. do away with: kurtulmak, cut down on: azaltmak, get along with: anlaşmak, make up for: telafi etmek.",

  // Dil bilgisi
  7: "Tarımın gelişmesi geçmişte belli bir dönem: began, lived. İki olay da aynı dönemde, o yüzden ikisi de simple past. A'da past perfect ister istemez daha sonraki bir olay arar, yok.",
  8: "Dört yılını HARCAMIŞ olan: has spent; sonucu bugün: anlayaBİLİR: can appreciate. Deneyim present perfect ister. B'de spends / has to zorunluluk olur; kimse anlamak zorunda değil.",
  9: "the first place TO look = bakılacak ilk yer. the first, the last, the only'den sonra to. Bilgi henüz bulunmadı, sonra bilgilendireCEK: will inform. B'deki looking sıra sözünden sonra gelmez.",
  10: "Nehir körfeze DÖKÜLÜR: flow into. Kullanım İÇİN elektrik: for use in Canada. A'daki through körfezin içinden geçip gitmek olur. Nehir + deniz → into; amaç + use → for.",
  11: "focus attention ON: kalıp. Mikroskop ARACILIĞIYLA görünen: through a microscope. focus, concentrate hep on ister. İlk kalıbı bilmek tek başına A'yı verir.",
  12: "\"Binlerce yeni üye\" ↔ \"ama çoğu ÖNEMSİZ\": however. İki virgül arasına girebilen zıtlık sözü. Büyük sayı önem bekletiyor, cümle beklentiyi kırıyor. therefore ve accordingly aynı yön ister.",
  13: "\"Kurması PAHALI\" ↔ \"uzun vadede KAZANDIRIR\": Even if. cost ile save karşı karşıya. Once ve After yalnızca sıra kurar. Unless \"pahalı olmadıkça kazandırır\" yapar; tam tersi.",
  14: "Olağan dalgada YALNIZCA yüzey ↔ tsunami bütün su sütunu: though = ise, öte yandan. İki virgül arasında though = however. similarly ters. namely: yani, hence: bu yüzden. only farkı haber veriyor.",
  15: "O KADAR basit Kİ on kelimeye sığar: so simple that. D'de such'tan sonra isim gerekir ve that gelir, as değil. Sıfat tek başına → so; sıfat + isim → such.",
  16: "Kına farklı kurallara GÖRE uygulanır: according to rules. rule, plan, law ile gider. due to: yüzünden, except for: hariç, unlike: -in aksine, prior to: önce.",

  // Cloze
  17: "\"POTENTIALLY negative side effects\" → toksin gibi davranaBİLİR: may act. potentially ile may aynı kesinlik. must act hepsi zehirli olur. could have acted geçmişte olmamış bir olasılık.",
  18: "Tek tek maddeler YANI SIRA bütün besinler: as well as. including listeyi açtı, boşluk listeye ekliyor. despite: karşın, thanks to: sayesinde, in terms of: açısından.",
  19: "Onay ANCAK güvenli olduğu gösterilirse verilir: only if. mandated sıkı bir süreç; koşul şart. unless seçersen güvenli olmadıkça onaylanır. in case: olur diye önlem.",
  20: "Değiştirilmiş ürün geleneksel KARŞILIĞIYLA kıyaslanır: counterpart = öteki taraftaki eşi. comparing ... with iki denk şey ister. provision: sağlama, consumption: tüketim, distribution: dağıtım.",
  21: "effects ON people: -in üzerindeki etkisi. effect, impact, influence hep on alır. Araya \"of the use of ... plants\" girdiği için gözden kaçıyor; edatın bağlı olduğu ismi geriye doğru ara.",
  22: "Çiftçiler bitkilerine UYGUN toprağı ARARDI: look for. favoured those plants aranan özelliği veriyor. pay for: ödemek, bring in: getirmek, keep on: sürdürmek, take away: götürmek; yer seçmeyi anlatmaz.",
  23: "Yöntemler, ÖRNEĞİN toprağı sürmek, gübre: such as. approaches genel isim, ardından örnekler. on account of: yüzünden, on behalf of: adına, in the light of: ışığında.",
  24: "Yıllar İÇİNDE, zamanla: over the years. Yavaş yavaş olan gelişmeyle gider; metindeki eventually de destekliyor. in the years arkasına \"of / after\" ister. for the years kullanılmaz.",
  25: "\"19. yüzyılda BAŞLAYARAK\": Starting in. Başlayan bir dönem sabit bir kalıp: starting / beginning in. To start: başlamak için, amaç olurdu. Edilgenler (A, C) uymaz; başlatılan bir şey yok.",
  26: "\"Verimi EN ÜSTE çıkardı\" ↔ \"bazı alanlar GERİ kaldı\": Even though. maximized ile underperform tam karşıt. Because seçersen verim düşüklüğün sebebi olur. Önekler ipucu: under- olumsuz.",

  // Cümle tamamlama
  27: "\"Yeni yollar bulmak ZORUNDA kalacağız\", ne olursa? Böyle tüketmeyi sürdürürSEK: if: C. will have to ile if + present birinci koşul. A araştırmacı zaten çalışıyor; zorunluluğun sebebi değil.",
  28: "\"Vitaminler gerekli\", AŞIRI tüketilmedikçe: unless: A. they = vitamins. B ve E'de although / even if, aynı yöndeki bilgiye zıtlık kuruyor; yararlı olması gerekliliğe ters değil.",
  29: "\"Zararlıyı çıkarıyorlar\" ↔ \"oysa BASKI yok\": even though: A. Baskısız yapmak şaşırtıcı. do so = çıkarmak. C bağ varsa BİLE diyor; bağ çıkarmanın sebebi olurdu. B zarar yoksa çıkarmak anlamsız.",
  30: "\"he is WELL KNOWN\" ↔ \"kısa yaşamında büyük iş yapamadı\": While: C. short life ile well known karşı karşıya. he = Tutankhamun. D ölüm sebebi ün getirmez. B özne grave goods.",
  31: "\"Arızalandı, durdu\" ↔ \"ama KISA ömründe çok şey buldu\": yet: D. it = telescope. B titiz çalıştılar diyor; because ile arızaya bağlanamaz. C \"so\" arızadan sonra aramaya başlamış yapıyor.",
  32: "Whereas \"1980'lerde HIZ\" ↔ \"ŞİMDİ sessizlik, hafiflik, yakıt\": A. İki dönem, iki amaç. B hırsın aynı olduğunu söylüyor; whereas fark ister. C çok eski, D ve E yolcu ile havaalanı.",
  33: "\"Artan turistle BAŞA ÇIKMAK İÇİN\": hükümet yatırım planlar: C. To + fiil ile başlayan cümlenin öznesi işi yapan olmalı. A öncelik değil diyor, ters. D otel fazlalığı.",
  34: "\"ÇÜNKÜ akademisyenler ilaç hedeflerini herkesten iyi bilir\" → şirketler ONLARA yöneliyor: E. academicians = scholars. A yönü çeviriyor: bilim insanı şirkete gidiyor. D yetersizlik.",
  35: "\"Doğru bilgiyi ARTIRMAK İÇİN\" ne yapmalı? Tanıklarla görüşmek: B. so as to amaç; information tanıktan gelir. A dosyayı kapatmak ters. E yöntemin kendini kanıtlaması bir amaç taşımaz.",
  36: "Although \"hâlâ SIRLARLA dolu\" ↔ \"en KABUL gören kuram var\": B. mysteries ile widely accepted karşı karşıya; konu insanın yayılması. E \"kimse bilmiyor\" aynı yönde, zıtlık yok.",

  // Çeviri
  37: "\"a procedure for...\" = prosedürü OLAN algoritma; \"familiar to the Greeks\" = tarafından bilinmekteydi: A. B \"döneminde\" ve \"yani\". C \"bugün olduğu gibi\" diyor. D ana fiil görülebilir. E ana fiil prosedürdür.",
  38: "\"no need ... BECAUSE, unlike mammals\" = çünkü memelilerin AKSİNE: B. E \"memelilerde olduğu gibi\" diyerek tersine çeviriyor. D \"memeliler gibi\". A ve C özneyi memeliler yapıyor.",
  39: "\"only EQUALLY SHARED power can create\": özne eşit paylaşılan güç: E. C ve B \"paylaşıldığı takdirde\" diye koşul kuruyor. D edilgen, yaratılabilir. A'da güç besleyen \"şey\" oluyor.",
  40: "\"Çok az insan BİLİR\" ana fiil; olmadığını ANCAK sonucu olduğunu = not ... but: B. D renkleri ana cümle yapıyor. A \"Despite\". C \"Realizing\". E edilgen. Türkçede ana fiil sonda, önce onu bul.",
  41: "Ana fiil \"basıldı\" = was issued; özne pul; arası niteleme: D. C \"became\" ekliyor, ana fiili yenilik yapıyor. A \"and it is\". B posta sistemini özne yapıyor. E \"as its reform\".",
  42: "\"sesinizi yükselttirecek KADAR gürültü\" = loud ENOUGH to make you; yüzde 50 kalp krizine ait: C. B yüzde 50'yi sese veriyor. A ve E \"and\" ile iki ayrı sonuç yapıyor. D \"işte ve evde\"yi öne alıyor.",

  // Paragraf
  43: "\"MAY have discovered the physical roots: a tree shrine that PREDATES all known sites\": D. possibly = may, very first = predates. E Ashoka ile Buddha bağı yeni değil. A hiçbir şey sanılmıyordu, yok.",
  44: "\"enthusiastically EMBRACED the religion\" + \"three centuries EARLIER\": C. firm believer = benimsemiş. A ve E aynı dönemde diyor; arada üç yüzyıl var. D yerini aradı, B mezar; yok.",
  45: "\"strangely FREE of the debris usually left by human occupation\" = insan atığı yok: E. unusual = strangely. A ağaç kökü var ama şaşırtan o değil. free of = -sız, bu kalıbı ezberle.",
  46: "\"regularly cleaned, JUST AS ... are cleaned today\": aynı biçimde bakılıyor: D. take care of = temizlemek. just as benzerlik. C saklanmadı, üstüne yapıldı. E ağaç yapı ile taş ayrı dönemlerden.",
  47: "\"With more floods INEVITABLE, Europe needs to ADAPT\": E. unavoidable = inevitable, be ready = adapt. A'daki \"especially\" yanlış; \"just as important\". B 1501'deki kıyası uyduruyor. C kar tek sebep değil.",
  48: "\"WETLANDS are being RESTORED ... can absorb extra water\": B. reconstruct = restore, take in = absorb. D suyu yönlendirmek, E haber ağı, C kentleri azaltmak; metinde yok.",
  49: "\"has IMPROVED its flood responses, BUT there comes a point where you can't defend\": önlem var, yetmiyor: D. A hiç çaba yok diyor. B şiddet azaldı diyor. C tehlike geçti diyor.",
  50: "Önce sebepler (kar, yağmur, kötü arazi), sonra çözümler (sulak alan): C. B \"acil önlem alın\" uyarısı tuzak; yazar açıklıyor. E yalnızca toprak. A katkı, iklimi bozan taraf; yok.",
  51: "\"It PROMPTED the United States to join the Allied forces\" = savaşa soktu: E. provoke into = prompt. D ABD'yi almak değil, üç eyaleti Meksika'ya önermek. C Meksikalı kuşkusu yok.",
  52: "\"communication CONFUSION and mistrust\" Rus çarı ile Alman kayzeri arasında: B. heads of state = çar ve kayzer. A iyi kullanıyorlardı diyor, ters. C teknik arıza değil; insan hatası. E mesajlar gitti.",
  53: "Meksika'ya ittifak önerisi ve Rusya'ya not, ikisi de TELGRAFLA: C. B ötekilerden kötü diyor; herkes yetersizdi. D İngilizler izinsiz ele geçirdi. A genelleme. E karşı değillerdi.",
  54: "İki örnek de Almanya'nın telgrafları ve diplomasi: E. B savaş sırasında kullanım değil. A gelişimi, D ilk günler, C çeşitli kullanım; aygıtın kendisi anlatılmıyor. İlk cümle: technology on diplomacy.",
  55: "\"dental analysis REVEALS she also ate...\": ne yediği ortaya çıktı: B. Soru \"dental\" diyor, cevabı o cümlede ara. D neden et, A neden erken öldü; bunlar açıklanmıyor.",
  56: "\"meat made up about 80 PERCENT of her diet\": B. mainly = çoğunlukla. D yalnızca beslenme için diyor; mantarın amacı \"unknown\". A büyük porsiyon, C öteki kadınlar; yok.",
  57: "\"longer life?\" sorusuna cevap: 35-40'ta öldü, \"better stick to a BALANCED diet\": uzatmıyor: D. B yalnızca et diyor; balık ve bitki de var. A nişasta az. Yazarın sorusuna kendi verdiği cevabı bul.",
  58: "Kırmızı Leydi bir ÖRNEK, konu Paleo diyeti: B. A başlatmaya çalışıyor, ters. D sonuçlarıyla uyarmıyor, yumuşakça öneriyor. C okuru eleştirmiyor. E ölüm sebebi verilmiyor.",
  59: "\"Hungry participants asked for 70 percent MORE clips than those who had just eaten\": tersinden: C. B pasta ghrelin artırmaz, azaltır. D amaç yiyecek DIŞI. Cevap kıyası ters çevirerek veriyor.",
  60: "\"had a look at the RECEIPTS of 81 customers\": B. check = have a look at. A onlardan alışveriş istenmedi. E yüzde 64 kişi değil, para farkı. C bulgular aynı yönde. Sayının neye ait olduğuna bak.",
  61: "Ghrelin yalnızca yiyecek değil, \"buying OTHER THINGS\" de istetiyor: E. not restricted to = ile sınırlı değil. A alışveriş ghrelin salgılatır diyor; yön ters. C ilişki yok diyor.",
  62: "\"consumers better FEED themselves BEFORE they go shopping\": aç gidersen çok harcarsın: D. on an empty stomach = aç karnına. B aç insanı çekmez diyor, ters. A gereksinim, E kalori.",

  // Diyalog
  63: "Defne karıştırma ile soğuma arasındaki BAĞI açıklıyor: Beren bağı görememiş: B. relation = ilişki. A nasıl azaltılır; cevap nedenini veriyor. E kaşık diyor, cevap moleküller. D başka sebep.",
  64: "Cahit \"It MUST BE about hormone levels\" diye sebep tahmin ediyor: açıklaması ne? B. must be = olsa gerek. A ve C hangi durumda, D ve E kendi bilgisini soruyor.",
  65: "Önce \"nasıl etkilediği kişiden kişiye değişir\", sonra \"Probably. But I ALSO know people who suffer from EATING disorders\": ben uykusu bozulanlardanım: A. those bağlıyor. C iştahı da söylüyor; also boşa düşer.",
  66: "Hazal \"MÜDÜRÜN memnun olmayacağından korkuyorsun\" diye özetliyor: izin ve biriken iş: D. B sigorta, A yan etki, E geçici iyileşme; hiçbirinde iş yok. So ile başlayan özet cevabı verir.",
  67: "Profesör \"doğmadan üç ay önce SABİTLENİR ... yeniden çıkar\" diyor: yaşam boyu değişir mi? E. They = parmak izleri; What about aging da sürdürüyor. A kişiden kişiye fark, B tedavi.",

  // Anlamca en yakın cümle
  68: "\"more confident than EVER\" + ÇOĞU insan yüzünden: E. most confident so far = more than ever. C \"partially\" diyor. A küçümsedi. B convincing (inandırıcı) ve kanıtladı. D \"most\" ve \"ever\" kayıp.",
  69: "\"NOT MERELY for entertainment, but draw lessons\" = yalnızca eğlence için değil: D. alone = merely. C eğlence hiç olmamalı diyor. E tek sebep ders. A ters. B \"Instead of\" eğlenceyi siliyor.",
  70: "\"IN CASE it disappears\" = yok olabilir diye; struggling = uğraşıyor: C. B yok olmaya BAŞLADI diyor. A kesin yok olacak. D about to. E şaşılacak olan uğraşmaları. in case yalnızca olasılıktır.",
  71: "\"by thought ALONE has preoccupied\" = yalnızca düşünceyle iletişim fikri uzun süredir akıllarında: D. B \"not only by words\" diyor. A kanıtlamaya çalışıyor. E kanıtladı. C soruna cevap arıyor.",

  // Paragraf tamamlama
  72: "Sonra \"For example, if you have a JOB\": önceki genel söz sosyoekonomik özellik: C. respond iki cümlede de var. D işe yaramadığı, B görüntüleme, A para; işi olmanın örneği değil.",
  73: "Sonra \"For instance, Welsh and English ... ACCENT and LANGUAGE\": dil en belirgin işaret: Nevertheless: C. distinct ile distinctive eşleşiyor. A Therefore, önceki cümlenin sonucu değil.",
  74: "Önce okuma (zihinsel fark), sonra \"unambitious and stubborn\" (kişilik): arada köprü: zihinselin YANI SIRA duygusal fark: D. In addition to iki tarafı bağlıyor. C iyi baba diyor, metinle çelişir.",
  75: "Önce yıldız sayısı, sonra \"IN FACT, more PLANETS than sand grains\": arada gezegenlerin yıldızdan çok olduğu: D. In fact aynı bilgiyi güçlendirir. A, C ve E yaşam; o konu Yet ile sonra açılıyor.",

  // Anlatım bütünlüğü
  76: "Kuram: insan yararı ve zararı AKILCI tartar; III, IV, V sürdürüyor. II akılcılığa uymaz diyor, tam ters yön. III'teki They, I'deki individuals; II araya girince özne kararlar oluyor.",
  77: "Bitkide BİLİNÇ var mı: II soru, III cevap, IV ve V açıklama. I et yememe sebebi. consciousness ortak kelime diye yerinde sanılır; III'teki It de II'yi gösteriyor. Paragraf II ile başlar.",
  78: "Samurayların yükselişi: I güç, II merkez, III egemenlik, IV ün. V intihar töreni ve bir film. also portrayed sinemaya geçiyor; tarihsel anlatım orada kopuyor.",
  79: "Yarasa neden mağarada: tehlike ve enerji; sıcaklık neden önemli; dinlenirken ısısını düşürür. IV kış uykusunun genel TANIMI; özne \"the animals\". Tanım cümlesi akış içinde göze batar.",
  80: "Paragraf 3D'nin seri üretimdeki yerini tartışıyor: II hızlı gelişti → III Nevertheless rakip olmaz → IV küçük işler → V But artacak. I fikrin eski oluşu; tarih sonra hiç sürmüyor.",
};

const DENEME_15: Record<number, string> = {
  // Kelime
  1: "\"$1.63 trillion\" bir para miktarı: askerî HARCAMA: military expenditure. Rakam ve dolar işareti cevabı veriyor. diversity: çeşitlilik, requirement: gereksinim, dimension: boyut, influence: etki.",
  2: "Ağacın kıpırdaması, duman, hasar: kolayca GÖZLENEBİLEN şeyler: observable. such as'ten sonraki örneklere bak. misleading (yanıltıcı) ve irrelevant (ilgisiz) ile ölçüm yapılmaz. hostile: düşmanca.",
  3: "Temizlik ve beslenme erken ölümleri ÖNEMLİ ÖLÇÜDE azalttı: significantly reduced. rarely kill büyük bir düşüş gösteriyor. favourably: olumlu biçimde, separately: ayrı ayrı, cautiously: temkinle.",
  4: "İnsanlık krizle KARŞI KARŞIYA: confronted by. with + isim + V3 = -mişken. crisis, problem, danger ile gider. surpass: geçmek, initiate: başlatmak, allow: izin vermek, respond: yanıtlamak.",
  5: "Teleskop yokken çıplak göze GÜVENMEK zorundaydılar: rely on. just (yalnızca) başka araç olmadığını söylüyor. put off: ertelemek, take up: başlamak, look up: sözlükte aramak, bring back: geri getirmek.",
  6: "Kimin hastalığa YAKALANACAĞI: end up with = sonunda -e sahip olmak. Arkasında illness var, istenmeyen sonuç. run out of: tükenmek, make up for: telafi etmek, cut down on: azaltmak.",

  // Dil bilgisi
  7: "İLK ülke OLDU: geçmişte bitmiş olay: was. \"for the LAST 100 years\" = son 100 yıldır: has been. A'da is, for the last ile kullanılmaz. Süre sözü present perfect'in en güçlü işareti.",
  8: "Dil birden ORTAYA ÇIKMADI: did not appear. Öyleyse aşama aşama evrilMİŞ OLMALI: must have evolved. Geçmişe güçlü çıkarım. should have evolved \"evrilmeliydi ama olmadı\" demek. İlk yarı gerekçeyi veriyor.",
  9: "Uzay çalışmaları BAŞLADI ve sürüyor: have begun; \"plans are under way\" bugünü gösteriyor. plans TO see: plan to ile gider. E'deki had begun geçmişte başka bir olay ister, yok.",
  10: "concerned WITH = ile ilgilenen. the problem OF maintaining = sürdürme sorunu. concerned about da olur ama şıklarda yok. problem, danger, risk, idea + of + -ing sık geçen kalıp.",
  11: "OVER time = zaman içinde; tutarlılık zamanla ölçülür. differentiate one FROM another = ayırt etmek. distinguish, differ, separate da from alır. İkinci fiili bilmek yeter.",
  12: "Kuleler çok kullanılan yere kurulur, BU YÜZDEN seyrek yerler hak etmez: so. Kural ve sonucu. although zıtlık ister; kullanım azsa kule olmaması beklenen şey. qualify: koşulu karşılamak.",
  13: "Film gösterilDİĞİNDE korkup kaçtılar: When. was first shown + 1895: tek bir an. Since seçersen gösterildiği için olur, ama korkunun sebebi tren. Before: filmden önce tren yok ki korksunlar.",
  14: "\"Çok KANIT var\" ↔ \"ama kesin iddialar ERKEN\": but. evidence ile premature karşı karşıya. premature = vakitsiz, aceleci. since seçersen kanıt olması iddianın erkenliğinden doğar.",
  15: "YALNIZCA buluş için DEĞİL, insana yarasın DİYE DE: not only / but also. İki amaç üst üste konuyor: for the sake of + to use. whether / or seçersen bilim insanı kararsız kalır.",
  16: "Çöp gömülmek YERİNE geri dönüştürülsün: instead of being put. recycled ile landfill iki seçenek. in case of: durumunda, for the sake of: uğruna, in terms of: açısından.",

  // Cloze
  17: "\"Yakıt boşa gidiyor\" → BU YÜZDEN yeniden tasarlanıyor: Therefore. Sorun ve ona verilen yanıt. However zıtlık ister; çözüm aramak sorunun tersi değil, sonucu. In short: kısacası.",
  18: "\"RECENTLY\" + sonucu ortada (\"final design seems\"): have redesigned. Recently, lately, so far present perfect çağırır. could have redesigned yapabilirdi ama yapmadı olur; oysa tasarım var.",
  19: "Tasarım kuşlardaki öğeleri İÇERİYOR: incorporate elements. combining daha önce aynı düşünceyi vermiş. rehearse: prova etmek, convert: dönüştürmek, threaten: tehdit etmek, review: gözden geçirmek.",
  20: "\"a plane WHAT it is\" = uçağı uçak yapan şey. make something what it is kalıbı. Boşluktan sonra is'in tümleci eksik; eksik isim yerine what gelir. how ve why tam cümle ister.",
  21: "in turn = sırayla. Üç parça arka arkaya incelendi. on turn ve with turn diye kalıp yok. in turn bazen \"bu da\" anlamında da geçer; burada all three sırayı gösteriyor.",
  22: "\"researchers ATTEMPTING to understand\" = anlamaya çalışan araştırmacılar; who attempt'in kısa hâli. Ana fiil find. İşi yapan onlar, o yüzden -ing; attempted (D) edilgen olurdu.",
  23: "Dilin kuralları olması SAYESİNDE gelişmiş iletişim: due to the fact that. Sebep açık. in spite of seçersen kural iletişime engel olur. the fact that'ten önce due to ve despite sık gelir; yönü sor.",
  24: "\"difficult FOR researchers\" = onlar için zor. easy, difficult, important, possible + for + kişi. from ve about zorluğun kime olduğunu göstermez. prove difficult = zor çıkmak.",
  25: "Dili ediniLİRKEN incelemek: while it is being acquired. Süren zaman (is being) while'ı çağırıyor. after bitmiş bir iş isterdi. Önceki cümledeki \"during periods\" de aynı düşünce.",
  26: "Araştırmacılar bu gerçeği KULLANDI: utilized this fact to help. Arkada amaç var: anlamaya yardım. weaken: zayıflatmak, eliminate: yok etmek, demand: istemek, expand: genişletmek.",

  // Cümle tamamlama
  27: "\", WHICH açları %15 azaltabilir\": önceki cümle olumlu bir çözüm olmalı: verimi artırmak: C. which bütün cümleyi gösterir; could da iki yanda. A talep artarsa açlık azalmaz. D hükümet bir şey yapmıyor.",
  28: "\"Işığı incelemek İÇİN\": kim inceler? Gökbilimciler: A. In order to'nun öznesi virgülden sonraki özne. B'nin öznesi ışık, D gezegenler, E ışık. C'nin öznesi it; amaçla bağ kurmuyor.",
  29: "\"Zaman baskısı + tehlikeli iş\" → GÜVENLİK geri planda kalır: C. hazardous ile injury, safety aynı alan. D Amerika'daki ölüm sırası, E genel söz; baskının sonucu değil.",
  30: "Although \"ANTROPOLOJİNİN konusu\" ↔ \"BAŞKA dallar da ilgileniyor\": A. anthropology ile other disciplines karşı karşıya. E de aynı konu ama önemini destekliyor; zıtlık yok.",
  31: "While \"BİYOLOJİ dalı\" ↔ \"YERYÜZÜ tarihiyle bağlı gelişti\": B. its = paleontology. Alanı bir, beslendiği yer başka. A, C ve D fosil bilgisi; biyoloji dalı olmasıyla zıt değil.",
  32: "Neden partileri bilmeli? ÇÜNKÜ iktidara gelen tüketimi DEĞİŞTİREBİLİR: since: A. marketer için önemli olan tüketim; them = partiler. B küçük partilerden söz ediyor; cümle \"major\" diyor.",
  33: "\"Neden gerektiği BİLİNMİYOR\" ↔ \"oysa her yanımızı ETKİLİYOR\": yet: B. it = sleep. A'daki as bilinmezliğe sebep olamaz. C uykusuzluk, D uyku niteliği; başka konular.",
  34: "\"SOME are spirals\" ↔ \"but OTHERS are clouds\": B. some ... others çifti. many shapes sözü de çeşit istiyor. A ve C yalnızca bizimkini anlatıyor; E biçimle ilgisiz.",
  35: "Although \"para ÖNEMLİ\" ↔ \"TEK etken değil\": C. it = money. \"not the only incentive\" ifadesinin öznesi bir etken olmalı. A'da it tutunacak tekil isim bulamıyor (rewards çoğul).",
  36: "\"Tropikalde ağaç SIK\" ↔ \"ılımanda ağaç AZ\": whereas: B. tropical ile temperate, frequently ile very little. C kısa büyüme dönemi ağacın sıklığına sebep olamaz. E ağaç yok diyor, ters.",

  // Çeviri
  37: "It is noteworthy that = dikkat çekicidir; \"in Leonardo's art\" = sanatındaki; was expressed = ifade edilmiş olması: A. D dikkat çekiciyi atıyor. B ifade ettiği. E \"Leonardo tarafından\" ve görülmesi kayıp.",
  38: "can work THROUGH changing A, B or C = üçünü değiştirerek işe yarayabilir: A. B can'i atıp \"sağlar\" diyor. E ve D çevreyi araç yapıyor; oysa çevre de değiştirilen şey. C özneyi değiştiriyor.",
  39: "İki ana cümle + however: düşünÜR ANCAK eskidir: D. \"in its broadest terms\" ikinci yarıda. B onu ilk yarıya koyuyor. A ve C tek cümleye sıkıştırıyor. E \"düşünmekten ziyade\" ile tersini söylüyor.",
  40: "\"krizden bu yana ... uğradı\" = have suffered SINCE the crisis: A. B krizi özne ve sebep yapıyor. C \"The reason why\". E \"caused by\". Türkçe yalnızca zaman veriyor; sebep ekleyen şıklar düşer.",
  41: "\"yargıladığımızDA ... olaBİLİRİZ ve bu nedenle\" = when ... can be ... and thus: A. E \"Because\" diyor. D \"If\" ve can yok. C \"at times\" ve warn ekliyor. B \"unless\" tersine çeviriyor.",
  42: "\"yol açar VE BU DA sağlar\" = leads to ..., and this makes: C. A \"When\" ile koşula bağlıyor. B esnemeyi özne yapıp sıkıntıyı araya atıyor. D \"if\". E \"When bored\". İki eşit ana cümle ara.",

  // Paragraf
  43: "\"feeling POWERLESS offered to pay MORE\": D. low status = powerless, tendency = offered. B tersine, güçlü hisseden ödedi diyor. E ikisi de savurgan. C \"reasonable\" miktar değil, fazla.",
  44: "\"desire for a quick FIX may put ... at risk of enormous DEBT\": duyguyu onarma çabası para kaybettirir: A. financial loss = debt. E güçlü olan öder diyor, ters. C farkında olmak, yok.",
  45: "\"big things may signal higher status, and thus POWERLESS people buy more\": büyüğü almak değersizlik duygusunu hafifletir: B. A küçük porsiyon yüksek statü diyor, ters. D bağ zayıf diyor.",
  46: "Düşük statü duygusu önce harcamayı, sonra yemeyi etkiliyor: E. C yatırım yalnızca bir ayrıntı. B çelişki yok, iki çalışma aynı yönde. D seçimler sağlıklı değil. A pahalı ürün yarısı.",
  47: "\"ever more huge scale ... CHEAP vegetable fat\" + orman yok oluyor: A. C hükümet durduruyor diyor; \"backed by the government\". E dünyanın en ucuzu, kıyas yok. D özel alan sağlamadı.",
  48: "\"industry being BACKED by the government even in PROTECTED areas\": koruma çabası yok: B. E türler dayanabilir diyor, ters. A Malezya'da tür yok oluşu söylenmiyor, duman ulaşıyor. C kıyas yok.",
  49: "Orangutan, orman, yangın, duman: hepsi palmiye yağının ÇEVREYE etkisi: A. D yalnızca yangın kısmı. B sanayinin geleceği. E hükümet denetlemiyor, destekliyor. Ayrıntıları toplayan şık.",
  50: "\"destroyed\", \"damaged\", \"serious pressure\": ONAYLAMIYOR: disapproving: D. dis- olumsuz yapıyor. impartial: tarafsız, tolerant: hoşgörülü, favouring: yana olan, superficial: yüzeysel.",
  51: "\"may be only a TEMPORARY setback\" + \"likely to continue\": uzun sürede etkisiz: C. temporary ile long-term karşıt. D karar yasakla çelişmiyor, destekliyor. A Clapham kuşkulu. B başka yer yok.",
  52: "\"but it ALLOWED the killing of SOME whales for research\": kapsam dışı bıraktı: E. exclude = dışarıda tutmak. B durdurmadı; 10.710 balina avlandı. C ve A güvenli oldu, azaldı; tersi.",
  53: "\"trivial WINDOW DRESSING to make it LOOK LIKE they are complying\" = kılık değiştirerek sürdürme: B. in disguise aynı düşünce. D gerçekten uyacak diyor. E koruyacak diyor; yazar kuşkulu.",
  54: "Araştırma adıyla ticari av, mahkeme, sürdürme niyeti: Japonya'nın kabul edilemez avı: C. B Birleşmiş Milletler yalnızca bir bölüm. E katkı diyor; yazar eleştiriyor. A yarış yok, tek ülke.",
  55: "Son cümle: \"In spite of PROBLEMS OF DEFINITION ... data are few\": ölçmek zor, çünkü tanım belirsiz: C. Soru \"at the end\" diyor, yalnızca oraya bak. A başta. E oranlar verilmiyor.",
  56: "\"lacto ... milk and eggs RESPECTIVELY\" = sırasıyla: lacto süt, ova yumurta: A. B ve D veganlar. E et yiyen yok. respectively görünce iki listeyi birinci-birinci eşleştir.",
  57: "\"refuses flesh, but also abstains from ALL animal products\": kesin karşı: A. E sabun ve deri kullanır diyor; reddediyorlar. C sağlık, D ilerleme; metinde yok. B ötekiler de et yemiyor.",
  58: "Lacto, ova, vegan, yumurta yiyen, balık yiyen: herkesin anlayışı BAŞKA: A. B, C ve E \"all vegetarians\" diyor; bu kadar çeşit varken all tutmaz. D ilgi azaldı, yok.",
  59: "\"era of PROSPERITY ... strong CENTRALIZED rule\": A. wealthy = prosperity. E din ile siyaseti ayırdı diyor; \"closely combined\". C piramitler o dönemde yapıldı. B üstünlük sırası yok.",
  60: "\"believed to be earthly REPRESENTATIONS of the gods\": B. A seçmek zorunda değildi, ikisini de yaptı. C başka dünyadan geldiği yok; et ve kemikten oldukları biliniyordu. E törenin yeri verilmiyor.",
  61: "uphold = ayakta tutmak, korumak: adalet düzenini SÜRDÜREN: keepers: C. up + hold: yukarıda tutmak; parçalara böl. admirer: hayran, punisher: cezalandıran. Adalet geçince punisher'a atlama.",
  62: "\"CENTRAL to life, politics, and religion was the pharaoh\": D. Aynı kelime: central. A demokrasi diyor, ters. C birleştirmek zordu diyor; zaten iç içeydi. B kararlılığı bozdu diyor, ters.",

  // Diyalog
  63: "Taylan \"Exactly\" deyip kısa ve UZUN cümleyi karşılaştırıyor: daha çok KELİME mi gerekir? A. more thought'tan more words'e geçiş. C itiraz ediyor, Exactly uymaz. D ne zaman kullanılmalı.",
  64: "Gülsüm \"Yes, it's everything a CULTURE LOVER could dream of\" diyor: opera, klasik müzik, bale: A. it = etkinlik. D doğa, C tren, B kamp; kültürsevere uymuyor.",
  65: "Erkan \"18'e kadar annem, büyüyünce babam\" diyor: DÖNEME göre değişir: C. stage in life = yaş dönemi. B beklenti değişir diyor, yakınlık değil. E tercih yapmaz diyor, kendisiyle çelişir.",
  66: "Harun \"NOT EXACTLY\" deyip düzeltiyor: Gizem yanlış tahmin etmiş: çok işlevli ürün mü? A. D bilmiyorum derse Not exactly uymaz. C ziyaret etmiş. Düzeltme varsa önce yanlış bir tahmin vardır.",
  67: "Orhan \"Definitely! Kendi kararlarını VERMEK zorundalar\" diyor: çekirdek aile çocuğu bağımsız mı? E. dependent'in karşıtı independent. They = onlar. C geniş ailede özsaygı; sırtını dayayacak birini bulamamak uymaz.",

  // Anlamca en yakın cümle
  68: "admit = acknowledge; destekler SAYESİNDE ayakta = destekler olmasaydı ayakta kalamazdı: B. A bütün doğal afetlere genişletiyor. C argue diyor. D \"main reason\" ve believe. E hiç hasar yok diyor. Sebep cümlesi if'le ters çevrilebilir.",
  69: "Bugün sanat; yakına dek yalnızca HAZIRLIK, ne kadar ayrıntılı olsa da: C. not so long ago = until recently. A bugün değil diyor, ters. B hep sanattı diyor. E hazırlık rolü yeni anlaşıldı diyor.",
  70: "Yetki ZAYIFLADI, ama kararı hâlâ devletler alıyor: A. carry out = implement. B eliminated (yok edildi) abartı. C yalnızca etkilendi. E kararı Birlik alıyor diyor. D de özneyi karıştırıyor.",
  71: "Yakıt açısından en iyisi deniz, AMA uzun sürer: C. time-consuming = long. A pahalı diyor, ters. B zamanı atıyor. E en hızlı diyor. D ötekiler daha verimli diyor. İki bilgi de kalmalı.",

  // Paragraf tamamlama
  72: "Önce \"dünyayı EYLEMLE anlar\", sonra \"THESE ACTIONS\": arada eylemler: itmek, atmak, ağza almak: C. D yapılar diyor ama eylem yok. these + isim görünce o ismi boşlukta ara.",
  73: "Önce \"SOME machines produce\", boşlukta OTHERS simplify: D; sonra bilgisayar ağları: şıktaki computers oraya bağlıyor. A ve B yine some düzeyinde. C korku açıyor, sonrası sürdürmüyor.",
  74: "Sonra \"energy LOST along the wires\" ve \"The challenge\": ilk cümle büyük olanak ama bir sınır: DAĞITIM: C. distribution aşağıda da geçiyor. B ışığın yararı, D adın kökeni.",
  75: "Sonra \"To some extent, THESE RULES\": boşlukta kurallar geçmeli: standards and conventions: A. C denetim kurumları, D müzik tanımı; rules'a karşılık vermez.",

  // Anlatım bütünlüğü
  76: "II yöntemler → III öncelikler → IV \"THOSE priorities\" kazananı seçer → V örnek. I hükümet desteği; sonra hiç dönmüyor. II tek başına güçlü bir giriş: konuyu kuruyor.",
  77: "Toplumsal destek sağlığa iyi gelir: I ve II yarar, IV \"Indeed\" yokluğu risk, V riskler. III kavramın TANIMI üzerinde anlaşma yok. IV'teki Indeed II'yi güçlendiriyor; arası kapanmalı.",
  78: "II kadın doktoralı az → III sebep ayrımcılık değil, ANNELİK → IV aile sorumluluğu. V yine ayrımcılığa dönüyor; III onu geride bırakmıştı. Geri giden cümle akışı bozar.",
  79: "Paragraf ünlülerin ADINI taşıyan yiyecekler: II tarih, III adlar, IV örnek, V de. I İngiltere'de bisküvi tüketimi. biscuit ortak kelime ama konu tüketim değil, ad.",
  80: "Güneşin GÖZE zararı: I bakmak acıtır → III \"can ALSO damage the eye\", katarakt → IV ne olduğu → V ameliyat. II az güneşin D vitamini zararı. III'teki But ona yakışıyor gibi durur; göz zincirine bak.",
};

const DENEME_16: Record<number, string> = {
  // Kelime
  1: "İkna etmenin ZORLUĞUYLA karşı karşıya: face the challenge of. face fiili ardından güçlük ister. appreciation: takdir, consciousness: bilinç, assurance: güvence, designation: atama.",
  2: "Although \"çok engel VAR\" ↔ \"ödüller bunu DEĞER kılar\": worthwhile. rewards, benefits olumlu yönü veriyor. questionable: kuşkulu, ters. legitimate: yasal, obligatory: zorunlu, implicit: örtük.",
  3: "Uzun bir hastalık listesi: ETKİLEYİCİ derecede geniş: impressively wide range. Boşluk wide'ı güçlendiriyor. accurately: doğru olarak, eventually: sonunda, unbearably: dayanılmaz derecede, exclusively: yalnızca.",
  4: "Nüfus bir düzey ÇEVRESİNDE inip çıktı: fluctuate around a level. Sonra \"climb steadily\" ile karşıtlık kuruyor: önce dalgalı, sonra sürekli artış. expire: süresi dolmak, qualify: hak kazanmak.",
  5: "Nükleere DÖNÜYOR: yeni reaktör yapılmasını İSTEYEREK: call for = çağrıda bulunmak. put off (ertelemek) ve take apart (sökmek) dönüşün tersi. turn over: devretmek, pull up: durmak.",
  6: "Görkemli yapılarla güçlerini GÖSTERİŞ yaparak sergilediler: show off. impressive buildings ipucu. put on: giymek, lay out: düzenlemek, give in: boyun eğmek, pass over: görmezden gelmek.",

  // Dil bilgisi
  7: "\"1984\" belli geçmiş: returned. O ana dek on dört yıl GEÇMİŞTİ: had been. Geçmişteki bir noktadan daha geriye past perfect gider. B'de has been bugüne bağlanır; 1984 bugün değil.",
  8: "Genel gerçek: is. \"a few years ago\" geçmişte yapılamazDI: could not have been built. without which = o olmasaydı; gerçekleşmemiş geçmiş. need not have been: gereksizdi ama yapıldı, anlam ters.",
  9: "Roma dönemi, edilgen ve geçmiş: was admired by. \"for its emphasis ... and DOING one's duty\": for'dan sonra -ing. B'de is admired bugün olur; Romalılar yok. İlk yarıdaki did not play da geçmiş.",
  10: "critical OF = eleştiren. involved WITH / IN = -e karışmış. D'de involved in doğru ama critical from yok. critical of kalıbı tek başına cevabı verir. critical to ise \"için çok önemli\" demek.",
  11: "goal FOR medical profession = tıp için hedef. repair WITH healthy cells = hücreyle onarmak, araç. A'da goal of olur ama repair over olmaz. İlk boşluk iki şıkka uyunca ikinciye geç.",
  12: "Neden farklı? ÇÜNKÜ yeni etkileşim biçimleri sunuyor: since. differs'ın gerekçesi. although seçersen yenilik farka engel olur. only if ve even if koşul kurar; burada yalnız açıklama var.",
  13: "Yemek çiğnenir Kİ yutulaBİLSİN: so that + can. Amaç. can, could, may gördüğünde so that'i dene. since seçersen yutulabildiği için çiğnenir olur; sıra ters döner.",
  14: "Ateş neden gerekliydi? ÇÜNKÜ pişirdiler, ısındılar: as = because. Arkadaki uzun liste gerekçe. whenever her kullandıklarında gerekli olur; unless ve even if koşul, yönü bozar.",
  15: "Yalnız hükümeti DEĞİL, borsayı ve şirketleri DE barındırır: not only / but also. centralized her şeyin orada olması demek, o yüzden ekleme. neither / nor bunun tersini söyler.",
  16: "Önyargı, sert ailede büyümenin SONUCU olabilir: as a result of being raised. perhaps bir sebep tahmini getiriyor. rather than: yerine, in contrast with: karşıt olarak, in place of: yerine.",

  // Cloze
  17: "\"A study that SCANNED\" bitmiş çalışma: found. İki fiil aynı zamanda. had found daha önceki bir geçmiş isterdi. Araştırma geçmişte yapıldıysa yan cümledeki zamana uy.",
  18: "specialised FOR = -e özgü, için uzmanlaşmış. Beynin bölgeleri işler İÇİN. Kişi için specialise in kullanılır; burada for görev gösteriyor. from ve away ayrılma anlatır.",
  19: "Sağ elini kullananların yüzde 95'inde ANA dil bölgeleri solda: main language areas. Arkadan \"ikisi birlikte çalışır\" deniyor; demek hepsi değil, başlıcaları. immense: devasa, total: toplam.",
  20: "\"Bölgeler ayrı işe bakar\" ↔ \"ama İKİ yarı birlikte çalışır\": However. \"It is true that\" ile başlayan paragraf hep bir ama getirir. Thus sonuç, For instance örnek isterdi.",
  21: "Ressam matematikten DE, görselden DE yararlanır: as well as. whole-brain process ikisini birleştiriyor. contrary to seçersen görselliğin tersine olur. for the sake of: uğruna.",
  22: "Avrupa sınırları İÇİNDE: within borders. within a limit, within a border kalıbı. among: aralarında, çoğul kişiler ister. into hareket; burada serbestlik bir alanın içinde.",
  23: "Demokrasiyi güçlendirdi, barış görevini sürdürmenin YANI SIRA: in addition to. Birlik için iki olumlu iş. in spite of barışı engel yapar. except for: hariç, such as: örneğin.",
  24: "Kurallar daha küçük bir birlik için TASARLANMIŞTI: were designed. \"founding\" (kuruluş) geçmişi, \"now risks\" bugünü gösteriyor. are being designed hâlâ yapılıyor olur; oysa eski.",
  25: "28 üyeli birlikle BAŞA ÇIKACAK yeni anlaşma: deal with. complex güçlük anlatıyor. rely on: güvenmek, agree upon: uzlaşmak, hand over: devretmek, hold up: geciktirmek.",
  26: "Genişleme neden tartışmalı kalacak? ÇÜNKÜ yeni üyeler sindiriliyor, adaylar tartışmayı besliyor: as. Sebep ya da aynı anda olma. unless ve although sürtüşmeyi azaltırdı.",

  // Cümle tamamlama
  27: "\"Established ... to make chocolates\": KURULAN nedir? Fabrikalar: A. Virgülden sonraki özne kurulan şey olmalı. C ve D'de özne çikolata, B'de yöntemler. Dört şıkta da konu çikolata; özneye bak.",
  28: "While \"araba KOLAY\" ↔ \"kurallar KARIŞIK\": A. easily ile confusing karşı karşıya; ikisi de sürücülükle ilgili. B nazik sürücü ve D heyecan olumlu, aynı yönde. C yürümek, zıtlık zayıf.",
  29: "\"Doğduğu yere DÖNMEDİKÇE\" kim, ne yapmaz? Yoksul ülkeye taşınmaz: C. they ve heading back taşınmayı gösteriyor. unless bir kurala istisna koyar. A para, D hükümet; istisna uymuyor.",
  30: "Even though \"akıl YETERSİZ\" ↔ \"ama ÖNEMLİ rolü var\": B. it = reason. insufficient ile essential karşı karşıya. A, C, D ve E ahlakın tanımları; aklın değerine dönmüyor.",
  31: "Although \"sektör ÇÖKTÜ\" ↔ \"özellikleri YAŞIYOR\": B. collapsed ile survive karşı karşıya; its = industry. C inci bulunur diyor ama sektörü değil, doğayı anlatıyor. D çöküşü pekiştiriyor.",
  32: "\"Büyük tehdit VE bilim insanları onu yenmeye çalışıyor\": and: E. it = malaria. A so ile koku; tehdidin sonucu değil. C ölümler azaldı diyor, as ile tehdide sebep olamaz. D but karşıtlık kurmuyor.",
  33: "Uydular izleyecek Kİ kirletenler uzaydan GÖRÜLSÜN: so that: A. monitoring ile spotted from space eşleşiyor. B küçük uydu fikri sebep değil. C zaten benzer ekip var diyor; in spite of uymaz.",
  34: "\"Otuz oyun YAZDI\" ↔ \"ama yarısından azı KALDI\": B. thirty ile less than half, them = plays. A hâlâ etkili diyor; yazmasıyla zıt değil. C ve D oyunların konusu ve adı.",
  35: "While \"BÜTÜN yaşamı etkileyen\" ↔ \"TEK TEK türleri tehdit eden başka\": B. entire life ile individual species, \"OTHER changes\" önceki değişiklikleri istiyor. A'da insan değişikliği yok.",
  36: "\"Sanatta ÖZNEL\" ↔ \"bilimde NESNEL\": whereas: A. subjective ile objectivity, the emphasis is on iki yanda aynı. E ikisi de değil diyor. B nesnelliği sanatın koşulu yapıyor.",

  // Çeviri
  37: "Since = olmadığı İÇİN; ana fiil are aware = farkındadırlar; tercihler anlamı şekillendiriyor: A. B doğal olmamayı da farkındalığa katıyor. E tercihi anlama göre şekillendiriyor, yön ters. C ve D farkındalığı atıyor.",
  38: "\"constitute\" = teşkil etse de; \"NOW claim\" = artık; \"has EMERGED\" = ortaya çıktığını: C. B emerged'i atıyor. D \"ancak\" ve edilgen. A \"düşünülse de\" ekliyor. E artık'ı atıyor. Küçük kelimeleri say.",
  39: "Ana cümle: bakteriler temel bir PARÇASIDIR; because = beslendiklerinDEN: A. B ve D because'u atıp sıfat yapıyor. C beslenmeyi amaç yapıyor. E parçası olanı maddeler yapıyor.",
  40: "\"yaygın olarak inanılıyor\" = It is widely believed; \"daha iyi\" = better predictors: A. B ve E özneyi people yapıyor; Türkçede inanan söylenmiyor. C \"yerini alacak\". D \"gerek yok\" ekliyor.",
  41: "\"sadece ... kalmayıp ... de veren İLK uygarlıklardan BİRİ\" = one of the first to not only ... but: A. D ad vermeyi öne alıyor. B tek uygarlık yapıyor. C \"gelişmişti\". E koşul.",
  42: "\"-den -e varıncaya kadar\" = From ... to; \"imkân sağlar\" = allow: E. B \"contribute\" (katkı). A ve C vurgu cümlesi. D \"can become more\" ve \"thanks to\" diyor. Özne ulaşım bağlantıları kalmalı.",

  // Paragraf
  43: "\"grow these plants and that they are NOT EXPENSIVE ... contagious but wonderful OBSESSION\": kolay ve ucuz olduğunu öğrenince doğan tutku: A. D pahalı diyor. B yaşam değişimi. E açık artırma.",
  44: "\"Because of NEW TECHNIQUES ... available to EVERYONE at prices lower than ever\": C. recently-developed practices = new techniques. A buketi ucuzlatmıyor, kıyas için anılıyor. E ödül kalitesi başka.",
  45: "İlk cümle: \"could CHANGE YOUR LIFE\" + evde yetiştirmenin kolaylığı: D. E Victoria dönemi yalnızca kıyas. A teknik bir ayrıntı. C atatürkçiçeği tek cümle. Yazar tanıtım yapıyor.",
  46: "Yazar okuru orkide almaya çağırıyor: yaşamınıza buyur edin: C. D nasıl yetiştirilir, yöntem verilmiyor. A köken, B özellik, E seçim. Sen diliyle (you) yazılmış metin çağrı başlığı ister.",
  47: "\"Materials ideal for kite building ... were PLENTIFUL in China, AND kites were soon used for many purposes\": D. abundantly = plentiful. B ve E kullanım amacı, yayılmanın sebebi değil.",
  48: "\"kites are lucky, SO they fly them to WARD OFF evil spirits\": E. protection = ward off. Soru lucky'ye bağlı; so'dan sonrası cevap. A, B ve D doğru bilgi ama başka cümlelerden.",
  49: "\"In modern times ... Franklin's experiment, Wright brothers\": buluşlarda işe yaradı: A. B \"solely\" diyor. C ve D \"mainly\" ile daraltıyor. E uzaklık ölçmek eski kullanım. solely, only görünce kuşkulan.",
  50: "3.000 yıl öncesinden Antarktika'ya: gelişimi ve kullanımı: B. E yalnızca bugün. D yalnızca Çin. C şenlik ve A süs birer ayrıntı. Geçmişten bugüne giden metin başlığı da geniş ister.",
  51: "\"allows the surgeon to be SEATED, for greater COMFORT\": C. E oturan klasikte diyor, ters; orada ayakta. D daha az yorucu diyor, ters. B süre kıyası yok. A robotlar onaydan önce de vardı, yol açtı denmiyor.",
  52: "\"greater range of movement than permitted by human HAND and WRIST\": klasikte hareket KISITLI: E. Robotun üstünlüğünü ters çevir. A eller girmiyor. D dinlenemez, ayakta. B kesi kıyası yok.",
  53: "\"HAND and FOOT controls\" = iki el, iki ayak: dört uzuv: D. limb = kol ve bacak. A tek başına yapar diyor; cerrah yönetiyor. C ayakta diyor, ters. E yaygın, söylenmiyor.",
  54: "Geniş hareket (kesinlik) + başka ülkeden ameliyat (yer sınırı yok): D. B doktorsuz diyor. C ABD yatırımı yok. E \"soon most\" abartı. A stres yok, yalnızca rahatlık. İki ana yararı birleştiren şık.",
  55: "\"little INCENTIVE to innovate\" + \"harmful drugs\": D. Metnin iki yarısı tek şıkta. B ve E yükselen ekonomiler uyar diyor, ters. C basitleştirmek değil, stable. A korumak zarar verir diyor, ters.",
  56: "Ucuz ilaca sevinmek başka, NİTELİĞİNE dikkat etmek başka: D. \"initially welcomed ... subsequently scares\" aynı karşıtlık. B ve C olumlu yaklaşım. it is one thing ... another: iki şey aynı değil.",
  57: "\"little incentive ... if his invention will be SEIZED\" tersinden: korunursa üretir: E. D düzeni bozar diyor, ters. B görünür maldan önemli diyor; metin ikisi de. A yalnızca tartışma.",
  58: "\"great scrutiny in RECENT years thanks to the rise of emerging economies\" + Batı araştırmasına dayalı ucuz ilaç: A. C uyulur diyor, ters. E \"trustworthy\" diyor. D yalnızca şirketlerin gündemi.",
  59: "\"truly a LANDMARK ... not born in the usual way\": türünün ilki: E. D ikizi olması haber değeri katmazdı diyor. A yerel değil, dünya. C süt ineklerin konusu. B annesi için zor, yok.",
  60: "İnekler, insanlar, hastalıklar: bundan SONRA gelecekler: B. pave the way = yol açmak. D insan kopyalandı diyor; \"matter of time\". A kötümser değiller. C bilimkurgu değil, dönüm noktası.",
  61: "\"INFERTILE couples could be helped to bear children\": A. D hastalık HİÇ kalmaz diyor; metin perhaps. B ineğin sütü artmaz, iyi inek kopyalanır. C cerraha gerek kalmaz diyor, ters.",
  62: "\"potential BENEFITS\", \"fascinating\", \"extraordinary\": yanında: favouring: E. Zararı hiç anmıyor. neutral olsaydı iki yanı da verirdi. sarcastic: alaycı, uncertain: kararsız.",

  // Diyalog
  63: "Nuray \"kitapçı için RAF ve YER işi\" diyor, sonra \"örneğin klasik, aşk, korku bölümleri\": neyi nereye koyacağın: A. pragmatic = işe dönük. B satış, D müşteri; bölüm örneğine bağlanmıyor.",
  64: "Sami \"I didn't know about THAT. Will they be SUCCESSFUL in doing so?\": they bir şey deniyor: yaşam destek sistemi: A. C yalnızca yazılar okumuş. E hayal. Son sözdeki food da buna bağlı.",
  65: "Fevzi \"WHY NOT? Profesyonelden ders alacağım\" diyor: kuşku dile getirilmiş: çevrimiçi dersle mi? A. B kutluyor, Why not uymaz. E başka meslek; cevap dersi savunuyor. D zaten olumlu.",
  66: "Hayri \"YET, köleleşiyoruz da\" diyor: önce olumlu bir yan söylenmiş: ÖZGÜRLÜK: E. freedom ile enslaved karşıt. B ve C zaten olumsuz, yet boşa düşer. A televizyonu azaltmak.",
  67: "Cemil \"OH, I SEE. Vergiye kullanıcı ücreti diyorlar\": kelime SEÇİMİ örneği: E. No ile Cemil'in kibar soru sanısı düzeliyor. B tabu konular; vergi tabu değil. C aşırı kibarlık. A kiminle konuştuğun.",

  // Anlamca en yakın cümle
  68: "Regardless of = no matter how; may quickly develop ideas = çabuk fikir ediniriz: A. D \"generally\" diyor ve çok yakın; ama A yapıyı birebir izliyor: önce koşul, sonra rather quick. B eleştirme, C bağlılık.",
  69: "Since hem FAİL hem KURBANIZ; varlığımız doğayı korumaya bağlı: D. rest on = depend on. C yönü ters: koruma insanlığa bağlı. A failliği tam vermiyor. E kurtaramaz diyor. B yok etmeye sebep arıyor.",
  70: "from ... to = -den -e uzanan; çok yenilik: C, ranging from. A iki tanesi önemli diyor. B ve D en önemlisi bunlar diyor. E \"büyük sıçrama\". from ... to üstünlük değil, aralık anlatır.",
  71: "While = in spite of; kent eğilimi, ama kırda HÂLÂ çok kişi: C. continue to = still, large number = significant proportion. E kırdakiler daha çok diyor. B zorunda kalıyor. A ve D kırdakini atıyor.",

  // Paragraf tamamlama
  72: "Önce \"umutsuz arayış, sinyal YOK\", sonra \"saniyeler içinde TAHMİN edebiliyorlar\": arada dönüş: Nevertheless, umut bitmedi: A. B ve C this ile başlıyor ama gösterecekleri olumlu şey yok.",
  73: "Sonra \"HOWEVER, AUTOMATICALLY, without awareness\": önce karşıtı: istemli denetim: D. voluntary ile automatic çift. A iki bölüm, B ve C hücre bilgisi; However'a karşıt vermiyor.",
  74: "Önce \"ışık hızı DEĞİŞMEZ\", sonra \"örneğin zaman yavaşlar, uzunluk kısalır\": arada: onun YERİNE uzay ve zaman değişir: Instead: A. B yine ışık hızı; örnek zamanla ilgili olduğu için uymaz.",
  75: "Sonra \"he should not have WORRIED\": boşlukta kaygı: kimse inanmaz diye KORKTU: C. fearing ile worried eşleşiyor. E eleştiriyle karşılaştı diyor; kaygı değil, olay. A sonrası.",

  // Anlatım bütünlüğü
  76: "BRITANYA'da düşüncenin kökeni: I terim, II kökü önceki yüzyılda, III 1850'ler, IV Mill. V birkaç BAŞKA ülkede ve savaş arasında. Hem yer hem zaman değişiyor.",
  77: "Süpermen'in zamana UYMASI: 1938, savaş sonrası, 1970'ler, 21. yüzyıl. III Yunan ve Roma mitleriyle benzerliği; tarih sırasında yeri yok. Dört cümlede zaman sözü var, III'te yok.",
  78: "Çocukların KORKUSU olağan: I, III neden korkarlar, IV \"ALSO afraid\", V anne baba. II fobi tedavisi. IV'teki also III'e ekleniyor; I'deki konu III'te doğrudan sürüyor.",
  79: "Eski görüş: ömür büyüklüğe bağlı → II \"daha KARMAŞIK\" → IV örnek: yarasa → V Moreover. III çalışmaların uzun sürmesi. IV'teki for instance karmaşık tabloya örnek, sürenin değil.",
  80: "Maglev TRENİN çalışması: II mıknatıslar, IV yükselme, V hız. III gemilere uygulama. Aynı kavram ama başka araç; IV, II'deki mıknatısı sürdürüyor, III araya giriyor.",
};

const DENEME_17: Record<number, string> = {
  // Kelime
  1: "Enerji üretmek, su ve rüzgârdan YARARLANMAKLA başlar: exploitation of resources. resource ile giden isim. termination: sona erdirme, perception: algı, estimation: tahmin, elaboration: ayrıntılandırma.",
  2: "\"Onsuz yaşayamaz\" → AYRILMAZ parça: inseparable part. in- olumsuz, separate ayırmak. intact: zarar görmemiş, unavailable: bulunmayan, unbearable: dayanılmaz, infrequent: seyrek.",
  3: "Uzaklığı DOĞRU bilmezsen plan zor: knowing accurately. Haritanın işi doğru bilgi vermek. rapidly (hızla) bilmenin niteliği değil. suspiciously: kuşkuyla, controversially: tartışmalı biçimde.",
  4: "D vitamini sağlıklı kemiği DESTEKLER: promotes growth. growth, health, development ile gider. deteriorate: kötüleşmek, declare: ilan etmek, articulate: açıkça söylemek, differentiate: ayırt etmek.",
  5: "Stresle BAŞA ÇIKMA biçimi, sayısından önemli: cope with stress. Sabit ikili. rely on: güvenmek, lead to: yol açmak, put aside: bir yana koymak, pertain to: ile ilgili olmak.",
  6: "Kan KESİLİNCE hücre oksijensiz ölür: cut off the supply. supply ile giden fiil. lack of oxygen sonucu veriyor. set up: kurmak, put down: bastırmak, leave out: atlamak, take over: devralmak.",

  // Dil bilgisi
  7: "Yapıtlar o KADAR iyiYDİ ki: were (son yapıtlar, geçmiş); müzeler sergi AYIRDI, sonucu bugün: have dedicated. so ... that iki ayrı zamanı bağlayabilir. C'de bugünden sonra past perfect olmaz.",
  8: "Geçmişte olmayan koşul: teslim olSALARDI: had surrendered; taşınMIŞ OLABİLİRLERDİ: might have been transported (edilgen). if + past perfect → might / would have V3. B'de if'ten sonra would gelmez.",
  9: "\"LATELY\" = son zamanlarda: has been built. Amaç: to detect. lately ve recently present perfect çağırır. E'de is built alışkanlık olur; to be detected ise tarayıcıyı bulunan şey yapar.",
  10: "critical TO = için çok önemli. cures FOR diseases = hastalığa çare. critical of eleştirmek demekti; edat anlamı değiştiriyor. cure, treatment, remedy for alır.",
  11: "Kargaşa SIRASINDA: during + isim. make deals WITH = ile anlaşma yapmak. C'de deals off yok. B'de After olur ama upon olmaz. İkinci boşluktaki kalıp kesin cevap veriyor.",
  12: "\"Beyin neredeyse TAM\" ↔ \"kas ve kemik GELİŞMEMİŞ\": but. fully grown ile underdeveloped karşıt. since seçersen kasların zayıflığı beynin gelişmesine sebep olur. unless ve once koşul.",
  13: "Dünya hızla değiştiği İÇİN çalışanlar daha iyi olmalı: Because. must sonucu söylüyor. Although zıtlık ister; değişim varsa çaba beklenen şey. In case: olur diye önlem, As if: sanki.",
  14: "\"Kanıt HER YERDEYDİ\" ↔ \"AZ şey biliniyordu\": Although. apparent everywhere ile little was known karşı karşıya. Since ve Given that sebep kurar; kanıt çoksa az bilinmesi şaşırtıcı.",
  15: "Asıl soru: iğne mi azaltıyor YOKSA telkin mi: whether / or. question is whether kalıbı. either / or iki seçenek sunar ama soru kurmaz; \"One question is\" ardından mi yoksa ister.",
  16: "Ekonomi ve coğrafya AÇISINDAN önemli: in terms of aspects. Bir şeyin hangi yönden olduğunu söylerken kullanılır. in spite of, regardless of önemle çelişir. rather than ve instead of yerine demek.",

  // Cloze
  17: "Kaldırılan taşın ALTINDAKİ karıncalar: beneath a stone. upturned = ters çevrilmiş; altı görünür. against: dayalı, through: içinden, towards: doğru, off: üstünden ayrılmış.",
  18: "BİZİM GİBİ yapı kurar, yiyecek bulur: Like us. Önce \"strangely similar\" denmişti. Despite ve Instead of benzerliği bozar. Due to: yüzünden. like + isim = gibi.",
  19: "Bunları yapmak için düzenli OLMALILAR: must be; kanıta dayalı güçlü çıkarım. Arkadaki For example kanıtı veriyor. might zayıf kalır. used to be eskide, should have been olmadı demek.",
  20: "Aynı sonuca başka yoldan ULAŞIRLAR: achieve a result. result, goal, success ile gider. defeat: yenmek, regret: pişman olmak, select: seçmek, host: ev sahipliği yapmak.",
  21: "İnsanda MERKEZÎ denetim ↔ karıncada MERKEZSİZ: in contrast. centralized ile decentralized karşıt. in addition aynı yön, for instance örnek. Önceki cümlede But de dönüşü haber verdi.",
  22: "İyi öğretim SÜREÇ ↔ etkili öğretim SONUÇ: while = ise. İki tanım yan yana. difference kelimesi karşılaştırmayı bekletiyor. because seçersen biri ötekinin sebebi olur.",
  23: "Zorluk düzeyini KORUR: maintains a level. Sıralamadaki öteki fiiller olumlu iş: provides, states, engages. dispute: tartışmak, conquer: fethetmek, renew: yenilemek, claim: öne sürmek.",
  24: "Öğrenciyi katar, önemli noktaları vurgulamanın YANI SIRA: as well as. İyi öğretmenin listesine son ekleme. except for ve instead of listeden çıkarırdı. in spite of zıtlık.",
  25: "Sürecin bir adım ÖTESİNE gider: go one step beyond. Sonra \"öğrenip öğrenmediğine bakar\" deniyor; bu süreci aşmak. go beyond = aşmak. without: -sız, against: karşı.",
  26: "Öğrenciler kendilerine öğretilMİŞ olanı öğrenir: have been taught. learn geniş zaman, önce olan iş present perfect. C was: they ile were gerekir. should have been taught öğretilmedi demek.",

  // Cümle tamamlama
  27: "Although \"TEHLİKELİ olabilir\" ↔ \"çoğu insan YARARLI kullanıyor\": A. threats ile enhance, well-being karşı karşıya. B, D ve E olumsuz yanları sürdürüyor; zıtlık kurmuyor.",
  28: "Even if \"DNA etkili OLSA DA\" ↔ \"ÇEVRENİN ürünü sayılırız\": A. Doğuştan ile sonradan karşı karşıya. B yasaklar, C ve E ahlakın tanımı; DNA'ya karşıt koyan yalnızca A.",
  29: "\"Yeterince VERİ olduğu SÜRECE\" makine KOLAY öğrenir: As long as: A. information ile learn bağlı. C ve D genel sözler. E gizlilik korkusu; bol verinin sağladığı bir olanak değil.",
  30: "\"Çocuk büyüyüp bakım azaldıkça\" anne TAM güne geçebilir: D. gradually, rises ile eşleşiyor. A okul öncesi, küçük çocuk. B iki çocuk; C tercih. Azalan bakım → artan zaman.",
  31: "In spite of \"Japonya'nın ÜSTÜNLÜĞÜ\" ↔ \"ÇİN yeni merkez oluyor\": B. dominance ile new centre karşı karşıya. E Japonya'yı övüyor, aynı yönde. C deprem, D din.",
  32: "Başkasına harcamak mutlu eder, KENDİ kazandığın parayla BİLE: even when: A. hard-earned zorluğu vurguluyor. C içimizde var diyor; although ile zıt değil, destek. B ve D sıra kuruyor.",
  33: "Anne babalar denge arar, NE KONUDA? Çocuk büyütürken: when it comes to: A. C başardıkları için diyor; struggle ile çelişir. B \"causes\" belirsiz. D komşu, E sevgi; dengeye sebep değil.",
  34: "\"Enerjin ARTACAK\" ne olursa? Sebzeye alışINCA: Once: D. will + once koşul cümlesi. B ve C olumlu eyleme karşın diyor. E \"çalışmadıkça enerji artar\" yapıyor; ters.",
  35: "\"Asalaklar canlılarda yaşar VE insanda 1.000'den çok türü var\": and: A. that = types of parasites. B, C, D ve E hayvan bilgisi; asalakla ilgisi yok. Konuyu sürdüren tek şık.",
  36: "\"Değerini UNUTURUZ\" ve ancak turistin gözüyle YENİDEN değer veririz: C. revalue, forget the value'ya yanıt. only when ile devrik do we. E so diyor; unutmak öğrenmeye yol açmaz.",

  // Çeviri
  37: "are viewed AS a means = araç olarak görülür; özne ders kitapları: A. D \"sunan ders kitapları bir araç\" diyor; aracın işi kayboluyor. B, C ve E görülmeyi atıp doğrudan bilgi yapıyor.",
  38: "\"half of medicines BOUGHT from a drugstore are obtained from plants\" = eczaneden alınanların yarısı bitkiden: B. C yarıyı bitkisel ilaca veriyor. A yapıyı çeviriyor. D sırayı değiştiriyor. Yarı neyin yarısı?",
  39: "\"HOW MUCH vision is affected ... depends on\" = ne kadar etkilendiği ... bağlıdır: E. D \"etkilenip etkilenmediği\" = whether. A ve B ana fiili etkilemek yapıyor. C \"belirler\" ve yön ters.",
  40: "\"kaçınılması gereken ŞEYLERDEN BİRİ, haşlamaktır\" = one of the things ... is boiling: B. C \"the only way\". A \"you should\". D \"must\" ve şeylerden biri yok. E zıtlık kuruyor.",
  41: "\"ortaya çıkarmıştır\" = revealed; \"düzenli\" = regularly; özne araştırma: A. B suggests diyor. E \"periodically\". C ana fiili araştırma yapıldı yapıyor. D özneyi kişiler yapıyor ve düzenliyi atıyor.",
  42: "Özne \"artış\", yüklem \"sayesindeydi\" = The increase ... was due to: B. A bakımı özne yapıyor, katkı diyor. C yüzyılı özne yapıyor. D ve E \"meydana geldi\"yi ana fiil yapıyor.",

  // Paragraf
  43: "\"a structurally DEFICIENT eight-story building\" = düzgün yapılmamış: C. deficient = eksik, kusurlu. B fazla işçi vardı denmiyor. D hükümet önem verdi, ters. A ilgi: zaten küresel yankı.",
  44: "\"responsible for nearly 80% of the country's EXPORTS\": en büyük pay: D. A 4 milyon kişi zaten çalışıyor. C üretim durmadı. B nitelik kıyası yok. Yüzde 80 ile yüzde 13'ü karıştırma.",
  45: "\"crucial but POORLY REGULATED\" = denetim az: E. few controls = poorly regulated. A yetkililer değil, fotoğrafçı ve muhabir araştırdı. D altı hafta sonra insanlar değil, onlar gitti.",
  46: "\"What sets them APART is that they LOSE THEIR LIVES with depressing frequency\": ölüm oranı yüksek: B. differ = set apart. A ve D herkeste ortak (common pattern). Ayıran cümleyi ara.",
  47: "\"personality shifts were more closely TIED to life satisfaction\": B. A hiç değişmez diyor, ters. C yaşlanınca azalır, yok. E hangisi daha çok değişir, söylenmiyor. D iş doyumu, yok.",
  48: "\"those who became more OPEN reported greater CONTENTMENT\": C. happiness = contentment. B yönü çeviriyor: mutluluk açıklığı getirir diyor. Sebep hangisi, sonuç hangisi, ona bak.",
  49: "Kişilik değişimi + dış olaylar (travma, iş, evlilik): ikisi de etkili: C. A askerler daha uyumlu olur diyor, ters (decreases). B \"main reason\" diyor; yalnızca örnek. E durağan, ters.",
  50: "İlk cümle: \"changing CHARACTER can influence LIFE SATISFACTION\": iki kavram da başlıkta: D. E değişimin sebepleri; çalışma buna bakmadı. C ekonomi yalnızca kıyas. B nasıl değiştirilir, yok.",
  51: "\"Both BEGINNERS and SPECIALISTS often ask why\": B. novice = beginner, expert = specialist. A Cumhuriyet sonunu bekledi diyor; o zaman zaten gelenekti. E kurum mecaz. D köyde de aynıydı, yok.",
  52: "Keyif (beden, zihin), sağlık, ekonomi: üç sebebin BİRLEŞİMİ: B. C yalnızca sağlık. E yalnızca ucuzluk. A başka eğlence yoktu diyor. Metin First, Another, Finally diye sayıyorsa birleşim doğrudur.",
  53: "\"WHY did bathing become a daily habit?\" + sebepler: C. Soru metnin içinde. B işletme yöntemi, E sağlık tek sebep, A bugüne kalması, D ne zaman. Yazarın kendi sorusunu bul.",
  54: "Neden sevildiği: yıkanma kültürünün ünü: C. B törenler ve etkinlikler anlatılmıyor. D mimari, E köy ile kent yok. A gelişim değil, sebep.",
  55: "\"the surprising WISDOM of their decision\" ve anlattıkları keyifli anı: kararlarından memnunlar: C. D banyo yaptırsak derlerdi, ters. A fazla harcadılar ve E yeni davetler, yok.",
  56: "\"more happiness from buying EXPERIENCES than material things\": B. C yazar karşı diyor, ters. D eşya kalıcı mutluluk verir diyor, ters. A fiyat kıyası yok.",
  57: "\"a more SURPRISING story than having a new bathroom\" + anlatıyorlar: paylaşılacak alışılmadık an: A. D konuşmaya daha az değer diyor, ters. B safariyi sevmelerinin sebebi denmiyor.",
  58: "Yaşantı eşyadan üstün: A. E eşyanın etkisi, tam ters odak. C çiftlerin tercihi bir örnek. D evlilik. B kârlı alışveriş. superiority = üstünlük.",
  59: "\"It detects NOT LIES, but PHYSICAL changes that are the results of specific EMOTIONS\": C. B yalanı bulur diyor, ters. A güvenilir diyor, \"highly unreliable\". not X but Y kalıbında cevap Y.",
  60: "\"misclassifying the innocent and letting the guilty get away\": kesin kanıtlayamaz: A. D yalanı da bulur diyor; not lies. B bağımlılar değil, sinir sistemini bastıran ilaç alanlar. C kıyas yok.",
  61: "\"unreliable\", \"counterproductive\": kullanılacaksa çok GELİŞMELİ: E. D insanlar yalanı bulmaya değil, testi yenmeye eğitiliyor. C ilaç sayısı artışı yok. B yer belirleme ayrıntısı yok.",
  62: "İlaç, eğitim, yanlış sınıflama: yazar neden KUŞKULU olduğunu açıklıyor: A. C ve E destekliyor diyor. D tek başına doğru saptar diyor. B mahkeme adı geçmiyor; tuzak.",

  // Diyalog
  63: "Martin \"NO, NOT NECESSARILY\" diyor: boşlukta evet / hayır sorusu: yaşamı şaşırtmaya mı dayalı? D. the unexpected ile surprising bağlı. B de başkalarını memnun etmek diyor ama cevap kendini yinelememek.",
  64: "Kemal \"QUITE AGREE with you, umarım düzelirsin\" diyor: Ceyhun öneriyi benimsemiş: köye yerleşeyim: A. D karşı çıkıyor. C \"karar veremiyorum\". B psikolog soruyor; agree cevap olmaz.",
  65: "Jill \"the LATTER ... a LANGUAGE, İngilizceden sonra ikinci\" diyor: iki dil sayılmış, sonuncusu İspanyolca: E. latter = ikinci söylenen. C iki ülke. A hangi dil olduğunu vermiyor.",
  66: "Ebru \"düşünmedim\", sonra \"Wow, TELL ME MORE\": Yavuz ilginç şeyler öğrendiğini söylüyor: E. Me neither olumsuza katılmak. B ve D azarlıyor; wow gelmez. C düşünmek istemiyor.",
  67: "Dilek \"HİÇ ÖYLE düşünmemiştim, demek dijital çağı destekliyorlar\" diyor: kütüphane bilgi ve internet merkezi: E. D yok olur ya da değişir diyor. B emin değil. A fare kullanmak.",

  // Anlamca en yakın cümle
  68: "not UNIQUE to = not peculiar to = yalnızca kente özgü değil; şiddet evde DAHA çok: A. C sokağı öne alıyor. B kentte yok diyor. D suçun kaynağı aile diyor. E kıyası atıyor.",
  69: "Yutması kolay OLDUĞU İÇİN yemekte zorlanana ÖNERİLİR: A. advised iki yanda da var. C \"should\" ve başka sebep. D üstesinden gelir diyor, öneri yok. B genel hastalar. E çözüme katkı.",
  70: "not only ... but also: iletişim VE kimlik; kimlik olmasa kim olduğumuzu bilemezdik: E. B \"not that ... but that\" ilkini siliyor. A iletişimi araya sıkıştırıyor. C kimliği atıyor. D önemini bilmek diyor.",
  71: "The way ... is by counting = karşılaştırmak İÇİN sayarlar: C. D herkese öğüt. B birçok yol var diyor. A \"put forward\" ekliyor. E bilgi verir diyor, amaç yok.",

  // Paragraf tamamlama
  72: "Sonra \"whether we can achieve consensus that allows us to do THIS\": this = etkileri AZALTMAK: B. A ve E salım, C ilgi; hiçbirinde yapılacak bir iş yok. D latter iki şey ister, yok.",
  73: "Önce \"COMPOUND microscope\", sonra \"THE MAGNIFIED view\": iki merceği nasıl büyütüyor: A. bigger ile magnified. Önceki one lens ile karşıtlık da var. B ve D genel övgü.",
  74: "Önce \"sel ve KURAKLIK\", sonra \"once THIS TECHNOLOGY was developed\": baraj ve su deposu: C. D \"such schemes\" diyor; önünde onu tanıtan cümle yok. this technology somut bir yapı ister.",
  75: "Önce \"değişim YAVAŞTI\", sonra \"altı buçuk saatte uçuş\": arada dönüş: however, HIZLANDI: E. slowly ile fast rate karşıt. C uzaklık, D hız sınırı, A talep; hız kıyası yok.",

  // Anlatım bütünlüğü
  76: "KOŞUDA sürelerin gelişmesi: 11 saniye, bugünkü ölçü, ne değişti, beden biçimi. V yüzücülerin enerjisi. However ile başlıyor ama karşı çıktığı bir şey yok; spor ortak diye aldanma.",
  77: "I çocuklar üç ipucu kullanır → III \"THEY ... THESE traits\" → IV ama aksan da → V. II sonraki araştırma adımı; daha araştırma tanıtılmadan geliyor. next step ikinci cümlede erken.",
  78: "UZUN süreli bellek: depo, kodlama, kanıt, beyin hasarı. III bir kelimeyi yineleyip KISA süreli bellekte tutmak. Her cümlede short mu long mu dendiğini izle.",
  79: "Oyuncu KİM: I genç erkek sanılır → II kadınlar → IV Furthermore yaş 30 → V 35 üstü. III etkileşim özelliği. Furthermore IV'ü doğrudan II'ye bağlıyor.",
  80: "EV tozu: II bileşimi, III öğeleri, IV ve V hobiler. I yollardan gelen hava kirliliği, dışarıda. İlk cümle tozdan söz ettiği için giriş sanılır; paragraf II ile başlar.",
};

const DENEME_18: Record<number, string> = {
  // Kelime
  1: "Alzheimer'da beyin dokusu zamanla BOZULUR: deterioration. impairment (bozukluk) ile aynı yön. clarification: açıklama, examination: inceleme, realisation: farkına varma, prevention: önleme.",
  2: "\"huge investment, intense competition\": DEV bir sektör: massive industry. Büyüklük sıfatı aranıyor. constant: sürekli, repetitive: yinelenen, complementary: tamamlayıcı, challenging: zorlayıcı.",
  3: "Benzinle KIYASLANINCA hidrojen GÖRECE temiz: relatively clean. When compared with doğrudan relatively'yi çağırıyor. severely: ağır biçimde, promptly: hemen, gradually: yavaş yavaş.",
  4: "E-posta kişiliği bile İLETİR: convey characteristics. \"says so much about them\" aynı düşünce. eliminate: yok etmek, overcome: üstesinden gelmek, abandon: terk etmek, receive: almak.",
  5: "Deneyimi anlama gücü dile BAĞLI: depend on. ability iki yanda: biri ötekine dayanıyor. look into: araştırmak, comply with: uymak, bring about: yol açmak, send out: göndermek.",
  6: "Ekonomistlikten sonra fotoğrafçılığa BAŞLADI: take up + uğraş. hobby, sport, career ile gider. give off: yaymak, call for: gerektirmek, pull over: kenara çekmek, hand in: teslim etmek.",

  // Dil bilgisi
  7: "GÖRÜNCE iyi hissedeCEKSİN: will feel; when + present + will. Görülen fark o ana dek olmuş: has made. B'deki had made geçmişte bir başlangıç noktası ister, see ise şimdiki. when'den sonra will gelmez.",
  9: "Girit önce Romalılarca ELE GEÇİRİLDİ, sonra fethEDİLDİ: ikisi de edilgen: Taken over / was conquered. by görünce edilgen ara. 17. yüzyıl belli geçmiş. B'de had conquered etken; Girit fetheden olur.",
  10: "attribute TO = -e bağlamak: be attributed to. true FOR = için geçerli. İlk kalıbı bilmek yeter. attribute, contribute, lead, due hep to alır. attribute by diye kalıp yok.",
  11: "Devletin BÜTÜN rolleri İÇİNDEN hiçbiri: Of all ..., none. of + çoğul + none / one / most. in the modern world = çağdaş dünyada. From all de denebilir gibi gelir, ama upon the world olmaz.",
  12: "\"Kalsiyum ÇOK ilgi gördü\" ↔ \"magnezyumu ÇOK AZ kişi biliyor\": Whereas. enormous ile very few karşı karşıya. Since seçersen ilgi bilgisizliğin sebebi olur. Whenever ve Once zaman kurar.",
  13: "Gereksinim kanıtlanMADIKÇA otel yapılmamalı: unless. Olumsuz kural + unless = tek istisna. because seçersen gerek VAR diye yapılmamalı olur; tam ters. in case: olur diye önlem.",
  14: "İki akciğer, iki böbrek GİBİ iki beyin: just as. Üç tane \"two\" yan yana benzetmeyi gösteriyor. so long as: sürece, even though: karşın, until: -e kadar.",
  15: "Yalnız hastayı DEĞİL, ailesini DE etkiler: not only / but also. illness etkiler, etki genişliyor. neither / nor kimseyi etkilemez yapar. less / than için less patients'a bir kıyas gerekir.",
  16: "Çocuk ve yaşlı EVDE ↔ genç İŞTE yaralanır: In contrast to. at home ile in the workplace karşı karşıya. Instead of çocuğun yerine genç yaralanır olur. Due to ve Thanks to sebep kurar.",

  // Cloze
  17: "Beceri öğretmek YERİNE hapa güvenmek: rather than. \"relying too heavily\" eleştiri; doğrusu öteki. owing to ve by means of hapı beceriyle aynı tarafa koyar. with regard to: ile ilgili.",
  18: "Üç küme BELİRTİ: indicators for ADHD: dikkatsizlik, aşırı hareket, dürtüsellik. İki noktadan sonrası örnek. Sonra symptoms da diyor, eşanlamı. treatment: tedavi, prescription: reçete.",
  19: "Dürtüselliği açıklıyor: çocuk çok çabuk cevap verEBİLİR: may give. Genel olasılık. ought to give öğüt olur. used to eskide, should have given geçmişte yapılmadı demek.",
  20: "\"En az altı belirti\" + \"YEDİ yaşından önce\": koşullara bir yenisi EKLENİYOR: In addition. Nonetheless ve Still zıtlık, Therefore sonuç, Otherwise yoksa demek. Madde madde giden metinde ekleme.",
  21: "En az iki ORTAMDA: in two settings. school, home birer ortam; setting, environment, situation in alır. at school'a kanma; edat settings'e bağlı. Kelimenin kendi edatına bak.",
  22: "\"Florida deyince TATİL\": zihindeki ÇAĞRIŞIM yeni değil: association. sum up in one word bunu kuruyor. achievement: başarı, invention: buluş, application: uygulama.",
  23: "\"EĞER bir ad varsa, o Flagler'dır\": If there is one ..., it is ... Vurgu kalıbı. Unless ve Although ikinci yarıdaki it is ile bağ kurmuyor. Whether mi yoksa mı ister.",
  24: "Kararlılığı, düşüyle BİRLİKTE Florida'yı değiştirdi: together with. İki güç yan yana. despite düşü engel yapar. as opposed to: aksine. Fiil determination'a bağlı kalır.",
  25: "Demir yolu YAPARAK kolay erişim sağladı: By constructing. by + -ing yol, yöntem gösterir. Arkadaki he provided sonucu. About ve From yöntemi anlatmaz.",
  26: "struggle TO live = yaşamaya çabalamak. struggle, manage, try, afford to ile gider. Zaten had struggled geçmişi verdi; to have lived gereksiz. struggle living diye kullanılmaz.",

  // Cümle tamamlama
  27: "\"Evin var ama sürekli oturMAK istemiyorsan\": KİRAYA ver: A. it = property. B kısa sezon caydırıyor. D yerel kültüre alış, oturmayana gereksiz. C some people konuyu başkasına geçiriyor.",
  28: "\"Yepyeni bir grip virüsü ÇIKINCA\" hızla YAYILIR: C. it = virus, evolves ile can spread aynı zaman düzeni. A ve B present perfect ile başka konular. D genel aşı çalışması.",
  29: "\"Birkaç kelime öğrensen BİLE\" Türkler SAYGI duyar: C. only a few ile any attempt eşleşiyor: az çaba da yeter. D yayınlar, E telefon, A güvenlik; öğrenmenin karşılığı değil.",
  30: "\"THEY süreğen hastalığa yatkın olduğu İÇİN\" çok sağlık hizmeti kullanır: E, older people. they kim, onu bul. A sağlıkçılar, C varlıklılar, D Batı'daki çoğunluk; hasta olan onlar değil.",
  31: "\"ÇELİŞKİLİ öğüt çıktıkça\" insanlar TARTIŞIR: yararlı mı zararlı mı: A. contradictory ile beneficial or harmful eşleşiyor. B, C ve E tek yanlı bilgi; D alerji.",
  32: "\"Avlanma yüzünden TÜKENİYOR\" ↔ \"ama bazı yerlerde KORUNUYOR\": yet: B. extinct ile protected karşı karşıya. D başka bir zarar, zıt değil. C av kirliliğe yol açmaz. E genel tanım.",
  33: "While \"UYKUYA etkisi kişiden kişiye DEĞİŞİR\" ↔ \"UYARDIĞI kesin\": D. may vary ile surely known karşı karşıya; its = coffee. B araştırılmalı diyor; surely ile çelişir. C zararlar, aynı yön.",
  34: "\"Kötü olmak iyi olaBİLİR\" ↔ \"ama NE ZAMAN, işte sır orada\": but: A. dark side = being bad. B yalan ve hile zaten aynı düşünce; whereas ile zıt değil. E sonuç ters yönde.",
  35: "\"Öfke ve üzüntü önemli\" VE araştırma da ruh sağlığına GEREKLİ diyor: E. such emotions = anger, sadness; vital = important. C aynı düşünce ama while zıtlık kuruyor. A so ters sonuç.",
  36: "Although \"kent DAĞINIK\" ↔ \"gezilecek yerler YAKIN\": A. spread out ile close karşı karşıya. E yürümeye uygun diyor; yakınlıkla aynı yönde, Despite uymaz. B otel fiyatı.",

  // Çeviri
  37: "Özne uzun soru cümlesi: \"nasıl etkilediği ... tartışmalardan BİRİDİR\"; rely on = bel bağlayan: C. B aynı bilgiyi ters dizmiş; özneyi tartışma yapıyor. A \"olmuştur\". D \"oluşturmaktadır\" ve gelir elde eden.",
  38: "on the verge of hem breaking hem making'i alır = kurtulUP girmek ÜZERE: C. D kurtulmuş bile. E kurtuluyor, girmek niteleme. A \"olduğu gibi\" ekliyor. B \"göstermekte\". -up iki eylemi eşitler.",
  39: "\"difficult ..., AND virtually all drugs WILL produce\" = zordur VE doğuracaktır: A. B ve C and'i \"çünkü\" yapıyor. E \"bu yüzden\". D \"kaçınılmaz\" diyor, neredeyse bütün kayıp.",
  40: "\"sadece ... ortaya ÇIKMAZ, aynı zamanda ... GÖSTERİR\": iki fiil: not only appears but also reveals: E. A \"mostly\". B ve D tek fiil. C \"çeşitli başka şeylerin sembolü\" diyor, anlam başka.",
  41: "\"kesin olarak BİLMESE DE\" = no one knows FOR SURE; \"birkaç\" = a few: D. A hiç bilinmiyor diyor. B çok az biliniyor. C kesinliği atıyor. E zıtlığı öteki yarıya koyuyor.",
  42: "\"TEMEL SEBEBİ ... ALGISIDIR\" = The main reason ... is the perception: B. C algıyı gerçek yapıyor (the fact). D \"can be a good reason\". A temel sebebi atıyor. E \"has been resulting\", yapı ayrı.",

  // Paragraf
  43: "\"For FIFTY YEARS, scientists have been trying ... has been a PROBLEM\": B. half a century = elli yıl, challenge = problem. E piller küçüldü ama aygıt yüzünden değil. C hastaneler, yok.",
  44: "\"found strong evidence that they DO PASS THROUGH\" human tissue: C. penetrate = geçmek. A verici bedenin DIŞINDA. B uzun süredir kullanılıyor diyor; fikir eski, kullanım değil. do vurgusu: gerçekten geçiyor.",
  45: "\"prototypes that can PROPEL THEMSELVES ... the distance still needs IMPROVEMENT\": D. self-moving = kendini iten. C piller yeterince küçülmedi. A hastada denenmedi, sığır eti kullanıldı.",
  46: "\"DETECTING and even FIXING diseases\" + ilerleme: teşhis ve tedavi kolaylaşabilir: D. E başarısız olacak diyor, ters. B zarar, A çıkarma, C önce insan; yok. may yumuşaklığı doğru şıkta sık olur.",
  47: "\"a definite environmental consciousness has arisen ONLY SINCE THE 1960s\": örgütlü çaba yeni: A. B eskiden hiç yoktu diyor; ilk cümle \"not a modern innovation\". E geri dönülmez, C en tehlikeli; abartı.",
  48: "\"individuals, civic alliances, governments, businesses, scientific community\": her kesimden: E. C bireyin işi değil diyor, ters. D parayı unutmalı diyor; metin uzlaşma diyor. A ne pahasına olursa.",
  49: "\"initiatives by governments meet with only HESITANT acceptance in society\": E. suspicion = hesitant. D sebebi siyasi bulmaları diyor, yok. C çoğu destekler diyor, ters. A tümüyle durdurmalı, yok.",
  50: "Para, siyaset, toplum araya giriyor: korumak ZOR: C. intervening conditions = araya giren koşullar. D uzlaşma olmadan da olur diyor, ters. B zararın sebebini çıkar çatışması yapıyor. E verimli oldu diyor.",
  51: "Son cümle: \"ONE THIRD of East Asia's economic miracle was associated with DEMOGRAPHIC change\": D. demographic = nüfusla ilgili. B en gelişmiş olacak, C ortak yan; yok. A tanım tartışmalı değil.",
  52: "\"insufficient attention to EMPLOYMENT opportunities for young people\": iş alanı açmalı: A. D gençlik herkesin işini engelliyor diyor, abartı. B devlet desteği yok diye genelliyor. C en kalabalık, yok.",
  53: "\"remarkable and rapid growth has often been NON-INCLUSIVE\": büyük ama gençleri kapsamıyor: E. B hızlı değil diyor, ters. C sonucu diyor, nüfus iş gücüne katılmadı. D yatırıma yarıyor, henüz değil.",
  54: "\"seize the OPPORTUNITIES ... or a ticking TIME-BOMB?\": hem fırsat hem tehdit: A. B Afrika'da başarıldı diyor. C dividend gerçekleşmedi. E örnek alsın öğüdü yok. Metindeki iki uçlu soru ana fikirdir.",
  55: "\"his belief in the STRENGTH of ORDINARY people\": B. A bağımsızlıktan SONRA verildi. C yüksek katılım istedi diyor; \"not extraordinary\". E kast sınırlarını reddetti.",
  56: "\"participate in politics ... NONE required a break with DAILY lives\": siyaset günlük yaşama girdi: C. E gücü sınırladı diyor, ters. A merkez ahlaki gerçek. B siyasetçileri denetlemek istemezdi, metin tersini gösteriyor.",
  57: "\"CUT ACROSS castes, classes, religions and regional loyalties\": A. irrespective of = bakmadan. D kastı KALDIRDI diyor, abartı. B Batı örneğine karşıydı. E var olan düzenle uyumlu, ters.",
  58: "Sıradan insana dayandı, ulusu harekete geçirdi: katılım sonuç verir: E. A olağanüstü istekler diyor; \"not extraordinary\". D sorgusuz kabul, B Batı hayranlığı; yok.",
  59: "\"if this is ALL you thought fingernails were good for, THINK AGAIN\": başka değerleri de var: D. B yakında bütün parmak diyor; metin yalnızca uç. A \"substantial amount\", metin \"some\". E organ üretmek, yok.",
  60: "Farede tırnak altındaki kök hücreler, zincirleme tepki: yenilenmeyi AÇIKLADI: A. insight = kavrayış. C tepki başlamadı diyor, ters. E insanda olmaz diyor; \"same mechanism\". B kesin yer bütün bedende değil.",
  61: "\"a pharmacological approach MIGHT BECOME AVAILABLE\": gelecekten UMUTLU: hopeful. pessimistic ters. sceptical: kuşkucu. If we could ... might: koşullu ama olumlu bir bekleyiş.",
  62: "Tırnak ve yenilenme, iki ana kavram: E. A fare yöntem. D birçok hastalık diyor, yalnızca parmak. B nasıl yetiştirilir, rehber değil. C fazla geniş.",

  // Diyalog
  63: "Aday \"FİNANSAL sorunlarda deneyimim yok\" diye düzeltiyor: görüşmeci bu beceriyi var sanmış: C. D halkla ilişkiler deneyimi; cevap oraya uymuyor. Cevaptaki konu kelimesi boşlukta geçmeli.",
  64: "Fahri \"İDDİANI destekle\" diyor; örnek kimyasalın YARARI: evet ama yararları da var: B. A ve E zarar örneği. D kirlilik önlenir. Sure'dan sonraki örnek iddianın yönünü verir.",
  65: "Salih \"iyi bir YOL olabilir, denerim\" diyor: bir öneri: sesi kapat, aralıklarla bak: E. why don't you öneri kalıbı. right away takıntısı da buna yanıt. B ve D müşteriyle ilgili.",
  66: "Hakan \"BU, daha hızlı tepki, daha iyi dikkat demek mi?\" diyor: bilişsel beceriyi keskinleştirir: A. D hata, E stres, C zararlar; yarardan söz eden yalnızca A.",
  67: "Dr. Watson \"HER YERDE ve her kültürde var\" diye açıklıyor: evrensel derken ne demek istiyorsunuz? D. universal = everywhere. B algı farkı, E gelecek plan; cevap bunlara değil.",

  // Anlamca en yakın cümle
  68: "Yaşla iki şey değişir: stresi ele alışımız VE etkilenişimiz; kanıt var: D. E kötüleşir diyor; metin yalnızca değişir. B yaşa bağlı stres diyor. A ve C kanıtın yerini karıştırıyor.",
  69: "Uyku rahatlatıcı GÖRÜNÜR, ama belirtileri ARTIRABİLİR: A. tempting = cazip, result in more = lead to increased. B yalnızca en iyi yol değil diyor; artışı atıyor. C iyi gelir diyor, ters.",
  70: "Durgunluk olursa harcayarak ÇIKMAYA artık izin yok: C. permissible = allowed, way out = çıkış yolu. A kısmak zorunda diyor; izin olmaması kısmak değil. B vergi. D izin var, ters.",
  71: "Göç dayanıklılık sporuna BENZER, ama en iyi insan çabası bile SÖNÜK kalır: E. akin to = similar to. A hiç benzetilemez diyor. B insan üstün, D spor üstün; ters. C üstünlüğü atıyor.",

  // Paragraf tamamlama
  72: "Önce \"bilinçdışı isteklerle ilgili DEĞİL\": sonra onun YERİNE: yakındaki sınav kaygısı: Instead: A. Sonraki even more complex dreams ve everyday concerns bunu büyütüyor. C Freud'un görüşü.",
  73: "Sonra \"many of THESE EXPECTATIONS ... in some societies women are expected\": ilk cümle: toplumdan topluma beklenti farkı: B. A cinsiyet farkı, C kadınların beklentisi; toplumlar kıyası yok.",
  74: "Önce jargon yayılır, sonra \"THIS is true of ordinary French word, ONCE a slang\": argo özel yerini yitirip olağan olur: D. C hâlâ argo diyor, ters. B ve E genel bilgi.",
  75: "Önce ARILAR, sonra \"hive or in OUR OWN society\": arada insana köprü: A. This change = bakıcılığa dönüş. C olumsuz, E eleştiri; kuram ise olumlu sürüyor. B ilk cümleyle çelişiyor.",

  // Anlatım bütünlüğü
  76: "Bowling'in tarihi ve kuralı: I eski, II nasıl oynanır, IV göçmenler, V onuncu lobut. III \"If YOU learn\" okura seslenen övgü. Nesnel anlatımda birden you gelirse kuşkulan.",
  77: "Klonlama tekniği: tanım, yöntem, elektrik, V \"it was used\" Dolly. IV \"For THIS REASON\" insan klonuna izin yok; önünde bir sebep anlatılmadı. this reason havada kalıyor.",
  78: "San Francisco: az yapı kaldı → yangın → en eski yapı Mission Dolores → IV aynı zamanda bir mahalle adı. V BÜTÜN mahalleler; yapılardan kopuyor. IV This ile III'e bağlı, V hiçbir şeye.",
  79: "Devlet şirketlerinin DEĞİŞİMİ: I değişti, II eskiden, III Also kuşku, V However bugün dev. IV uyarı: dikkat edilmezse yük olur. Geçmişten bugüne giden zincirde geniş zamanlı öğüt.",
  80: "Sosyal psikolojinin ne İŞE yaradığı: II anlayış, III konusu, IV also haberler, V bugün daha yararlı. I öğrenciler arasında ünü. İlk cümle fazla olabilir; II tek başına iyi bir giriş.",
};

const DENEME_19: Record<number, string> = {
  // Kelime
  1: "Sabırlı olmak, kötü davranışa KATLANMAK demek değil: put up with. being patient aynı anlam alanı. do away with: kurtulmak, look down on: küçümsemek, get up to: yaramazlık yapmak, come out of: çıkmak.",
  2: "Bulundu ama TAM OLARAK nasıl işlediği sır: precisely how. how, what, why önünde exactly, precisely gelir. adversely: olumsuz biçimde, increasingly: gitgide, mistakenly: yanlışlıkla.",
  3: "Kuramlar farkı AÇIKLAMAYA çalışır: account for = explain. theory ile giden fiil açıklamak. carry out: yürütmek, take over: devralmak, refer to: değinmek, give away: bağışlamak.",
  4: "Ayakkabıya bakıp yaş ve geliri TAHMİN etmek: make estimates of. make ile birlikte gider. based on neye dayandığını veriyor. regularity: düzenlilik, incentive: özendirici, requisite: gerek, tendency: eğilim.",
  5: "Yayılma tartışmaları BAŞLATTI, canlandırdı: stimulate discussion. rapid growth bir hareket; sonucu da hareket. postpone: ertelemek, weaken: zayıflatmak, confirm: doğrulamak, distinguish: ayırt etmek.",
  6: "Ticaret önemli OLDUĞU İÇİN ülkeler satmaya İSTEKLİ: eager to. Önemli olan şey istenir. entitled to: hakkı olan, vulnerable: savunmasız, insufficient: yetersiz, inconsistent: tutarsız.",

  // Dil bilgisi
  7: "Haritayı çıkardılar, resim bugün elimizde: have mapped. Virgülden sonra aynı öznenin işi: painting = böylece çizerek. being painted edilgen olurdu; oysa resmi çizen onlar. Sonuç bildiren -ing sık gelir.",
  8: "Strateji öğrenilMEDEN ÖNCE belli bir gelişim düzeyi gerekir: Before. must önkoşulu gösteriyor. Unless seçersen öğrenilmedikçe düzeye ulaşılmalı olur; sıra ters. Now that: artık.",
  9: "2011 geçmişte; öngörüleBİLİRDİ ama olmadı: could have been foreseen; revealed da geçmiş. B'de should have olur ama can reveal (ortaya koyabilir) yazılmış bir rapora uymaz. in 2011'e will ve must gelmez.",
  10: "Olumlu bakış HEM doğruluğu artırır HEM olumsuz tonu azaltır: both enhance and diminish. İki yararlı iş, iki yalın fiil. rather / than için kıyas, so / that için sıfat gerekir.",
  11: "\"Vietnam ve Avrupa AKLA gelir\" ↔ \"ama çekim yeri ABD\": but. we think ile generally is karşı karşıya. as ve given that sebep, thus sonuç kurar; beklenti bozuluyor.",
  12: "Eğitim verilir Kİ az hatayla uygulayaBİLSİNLER: so that + can. Amaç. can gördüğünde so that'i dene. because seçersen zaten yapabildikleri için eğitilmiş olurlar; yön ters.",
  13: "Uyku SIRASINDA: during sleep. on the lookout FOR = -i kollamak, gözetmek. B'de in sleep denebilir ama lookout by yok. Kalıptaki edat kesin karar veriyor.",
  14: "Evren bugün de GENİŞLİYOR: is expanding; ödülü KAZANDIRDI, sonucu sürüyor: has earned. Süren bir gerçek geçmişe atılmaz. must have earned tahmin olurdu; ödül bilinen bir şey.",
  15: "Bütün amino asitler İLE, peynir besleyici: With ... = içerdiği için. include IN = -e katmak. Cümle başındaki with sahip olmayı anlatır. included to ve included by bu anlamda kullanılmaz.",
  16: "Zenginin suçu da aynı güdüler AÇISINDAN açıklanır: explain in terms of. explained ile sık gider. prior to: önce, apart from: dışında, in spite of: karşın, instead of: yerine.",

  // Cloze
  17: "TÜMÜYLE mantıksız: utterly irrational. Aşırı sıfatları utterly, completely, totally güçlendirir. Sonra \"foolish exchange\" diyor. competitively: rekabetçi biçimde, compulsorily: zorunlu olarak, incidentally: bu arada.",
  18: "open TO = -e açık, savunmasız: open to illnesses. vulnerable to, exposed to ile aynı edat. leave someone open to = açık bırakmak. open with ve open in bu anlamı vermez.",
  19: "\"ŞİMDİ ve burada\" ↔ \"YILLAR sonra\": as opposed to = -in aksine. the latter ile the former karşılaştırılıyor. as a result of ve owing to sebep kurar; biri ötekinin sebebi değil.",
  20: "\"... olarak BİLİNEN bu şey\": Known as, edilgen kısaltma. Özne it = temporal discounting; bilen değil bilinen. Having known etken olurdu. To be known amaç: bilinmek için.",
  21: "at a time WHEN = öyle bir zamanda ki. time, day, year'dan sonra when. if ve unless koşul; although ve but zıtlık. at a time kalıbını görünce when'i işaretle.",
  22: "Yeni kanıt eski gözlemi DESTEKLİYOR: back up. common traits gözlemin aynısı. give in: boyun eğmek, get through: atlatmak, leave out: atlamak, fight down: bastırmak.",
  23: "diagnosed WITH an illness = hastalık tanısı almak. Sabit kalıp. diagnosed for ya da in denmez. infected with da aynı edat. Hastalık adından önce with bekle.",
  24: "Belirtileri bilmek çocuğu geç tanıdan KURTARABİLİR: can save. Genel olanak. could have saved ve should have saved olmadı demek. must zorunluluk; bilmek garanti etmez.",
  25: "Önce genel: belirtileri bilmek kurtarır; sonra otizm bir ÖRNEK: for example. İki virgül arasında örnek sözü. consequently sonuç, otherwise yoksa; unfortunately olumsuz haber ister, kılavuz iyi haber.",
  26: "Sorunlar, ÖRNEĞİN göz temasından kaçınma: such as. possible problems genel isim, arkası liste. unlike: -in aksine, besides: yanı sıra; listeyi sorunların dışına atardı.",

  // Cümle tamamlama
  27: "\"150 yıldır BİLİNİYOR\" ↔ \"ama ilk kalıntılar AZ bilgi verdi\": D. they = scientists; kalıntıyı çıkaranlar onlar. A'da they tutunacak kişi yok. E penguen tuhaflığı, B köken.",
  28: "\"Bugün durdurSAK BİLE\" sıcaklık ARTARDI: C: would continue. were to + would ikinci koşul; kipi izle. A might var ama salımı sıcaklığa bozduruyor. B ve D sebep anlatıyor.",
  29: "\"İster resmî program OLSUN, ister kişisel çaba\" çeşitli beslenme işe yarar: E. Whether ... or = ister ister. they = diets. C zıtlık kuruyor ama aynı yönde. A yağ tüketimi.",
  30: "\"Anlamaya ÇALIŞIRKEN\" kim çalışıyor? BİLİM İNSANLARI: E, scholars. In trying'in öznesi virgülden sonraki özne. A dil, B dil bilgisi, C merak, D dil; hiçbiri anlamaya çalışamaz.",
  31: "\"Aşı ve temizlik SAYESİNDE\" artık genç değil YAŞLI ölürüz: B. Thanks to olumlu sonuç ister. C çocuk ölümü yüksek ve D şanslı değil diyor, ters. A risk, yararın sonucu değil.",
  32: "\"Kusursuz BULURUZ\" ↔ \"ama duygusunu SÖYLEYEMEYİZ\": though: B. they = sorts of music. A as herkes aynı zevki almaz; etkilenmeye sebep olamaz. C reggae tek tür.",
  33: "While \"ÇOĞU kişi beslenmeyi bilir\" ↔ \"AZ kişi uykuyu fark eder\": E. most ile few karşı karşıya; \"as well\" öteki etkeni istiyor. A, B, C ve D zaten uykuyu anlatıyor; as well boşa düşer.",
  34: "\"Karmaşık ve HIZLI değiştiği için\" hızlı, uzman yayın gerekir: E. rapidly ile swift, changes ile latest developments eşleşiyor. C fiyat, D biçem. A geçmişte kalıyor.",
  35: "\"Konuşmadan ÖNCE\" sözsüz iletişim kurarlar: D. they = children; language ile non-verbal karşıt. C düşünceyi içselleştirmek. E etkileşim yoksa iletişim nasıl olsun; çelişir.",
  36: "Sorumluluklar değişiyor, yeni teknoloji YÜZÜNDEN: due to: A. changing bir sebep arıyor. B ve C zıtlık kuruyor ama karşıt bilgi yok. D alıcılarla kıyas, E yalnızca satıcılar.",

  // Çeviri
  37: "\"an economist with an interest in science\" = ilgi duyan bir iktisatçı OLAN; left his mark BY designing = tasarlayARAK iz bıraktı: D. A katkısıyla, B ilgisi sayesinde, C ilgisiyle tanınan diyor. E iki ana fiil.",
  38: "\"keşfeden bilim insanları ... çalışıyorlar\": özne bilim insanları = Having discovered ..., scientists are studying: E. A, C ve D özneyi inek yapıyor. B \"it was discovered ... so\" diye ikiye bölüyor.",
  39: "\"emriyle\" = upon the order of; \"yapılmıştır\" = was carried out: D. C ve E özneyi padişah yapıyor. A \"as he ordered\" ve \"just\" ekliyor. B 1455'i özne yapıyor ve iki yılı atıyor.",
  40: "\"en verimli araştırma ... Bernstein'İNKİDİR\" = is that of: C. that araştırmayı yineliyor. A incelemenin konusunu dil eğitimi yapıyor. E \"was done by\". B ve D en verimliyi atıyor, kişiyi özne yapıyor.",
  41: "prepare ... for the stage TO effectively reflect = yansıtmak İÇİN hazırlar: A. C \"kişilerdir\" diye tanıma çeviriyor. B \"yansıtılmasını sağlar\". D ve E effectively'yi hazırlamaya bağlıyor. Zarf neyin yanında?",
  42: "Ana yapı: \"People who apply ... ARE individuals whose strategies ...\" = başvuranlar ... kişilerdir: B. A ve D başvurmayı ana fiil yapıyor. C \"geliştiren\" diyor. Türkçede sona hangi fiil gelecek, onu bul.",

  // Paragraf
  43: "\"provoked mass movements seeking a return to their OWN TRADITIONAL values\" yabancı etkiye karşı: E. D Hint filmleri \"as common\" diyor, ters. C medya karşı diyor; medya kolaylaştırıyor.",
  44: "\"OPTIMISTS ... increase mutual TOLERANCE\": C. those in favour = optimists. D ve E karşı çıkanların görüşü. A küreselleşmenin zararına hoşgörü diyor; hoşgörü birbirine. Kimin görüşü, önce onu ayır.",
  45: "\"rich nations FORCE their Western model ... for their OWN economic ADVANTAGE\": A. C yalnızca para etkisi diyor. B medya öğretir, iyimser. E bilgi eksikliği sebep değil. critics sözcüğünden sonrası.",
  46: "Optimists ve In contrast, critics: yanı da karşısı da var: TARTIŞMALI: B. C tek yanlı tepki diyor, ters. A ve E eşit etkiler diyor. D \"itself\"; metin yalnızca \"partly\".",
  47: "\"ensure that the teams move forward in the SAME DIRECTION\": uyumu sağlar: C. D bağımsız çalışır diyor, ters. E yavaşlatır; metin bozmasınlar diye önlem alıyor. B müşteri geri bildirimi yok.",
  48: "\"installing temporary ROADS in order to provide ACCESS to an event\": ulaşım yolları bile: B. venue = etkinlik yeri. A asıl görev davetiye diyor; yalnızca bir örnek. E liderleri o seçti denmiyor.",
  49: "\"often have their OWN VISION ... Therein lies the CHALLENGE\": B. preference = vision. Therein (işte orada) önceki cümleyi gösteriyor. D iletişimi zor, C aşılamaz, A zaman; yok.",
  50: "\"One of the greatest CHALLENGES, yet one of its most REWARDING aspects\": seviyor: D. A genel fikir liderin diyor; planlayıcının işi. E takvimi lider belirler diyor. C ekip değişimi yok.",
  51: "\"beneficiaries ... giving a MORAL MASK to a system that is UNJUST\": D. privileged = beneficiaries. B toprak sahibini destekliyor diyor, ters. C işsizliği kucaklamak. A işçiye gereksiz, abartı.",
  52: "\"SWEPT AWAY with RIGOROUS THINKING\" = derin düşünceyle değişir: C. A eski moda diyor; boş inanç demek o değil. D gerçekçi diyor, ters. E ülkeye özgü, yok.",
  53: "\"the economic chaos was itself the RESULT of mistaken attitudes about WORK\": A. C işsizlik kaygısı değil, çalışma anlayışı. B \"no obvious reason\" diyor. D politika, E rahatlatma; amaç değil.",
  54: "\"should prompt us to RE-EVALUATE the ethics of work\": C. re-assess = re-evaluate. B hâlâ geçerli diyor, ters. D iyi yaşattı diyor; yalnızca hayatta kalacak kadar. E rahipler ayrıcalıklı taraftı.",
  55: "\"approximately 80 percent are BOYS\": D. prone to = yatkın. B \"erkeklerin yüzde 80'i\" diye çeviriyor; oysa tanı alanların yüzde 80'i. Yüzdenin neyin yüzdesi olduğunu sor.",
  56: "\"Poor IMPULSE CONTROL ... rash decisions, irrational actions, MOOD swings\": B. C alışıldık yerde diyor; metin yeni ortamda olağan diyor. E TV keyifli olduğu için dikkatli. A bedensel çaba yok.",
  57: "\"NO definite diagnosis can be made in those first THREE years\": 3'ten sonra: B. A yetişkinlikte sürerse demiyor. E saldırganlık ergende. Olumsuz cümleyi ters çevirince cevap çıkıyor.",
  58: "\"occur at all ages but with considerable DISPARITY\"; ergende huzursuzluk azalır, başkaları çıkar: A. vary = disparity. B kız erkek farkı belirtide değil sayıda. E kalıtım yok.",
  59: "\"the ANGRY candidate was rated as more COMPETENT\": E. skilful = competent. B sorumluluk almak kazandırır diyor, ters. A başkasını suçlamak kaba; beklenen ama metnin tersine çevirdiği.",
  60: "\"used OCCASIONALLY, targeted CAREFULLY, expressed APPROPRIATELY\" = ne zaman, kime, nasıl: E. Üç zarf üç soruyu karşılıyor. D \"excessively\" diyor, ters. B yalnızca birini alıyor.",
  61: "\"WESTERN: expression of dominance, whereas in ASIA: loss of control\": kültüre göre değişir: D. C Batı'da onaylanmaz ve B Asya'da yararlı diyor; ikisini yer değiştirmiş.",
  62: "Öfke ara sıra ve dikkatle kullanılırsa işe yarar: DENETİMLİYSE: A. C üzüntü daha iyi diyor, ters. D iki bulgu çelişir diyor; birbirini tamamlıyor. B ve E metinde yok.",

  // Diyalog
  63: "Doruk \"YES, ama planlamanın yanında ŞANS\" diyor: Ender hedef koyamamaktan söz etmiş: E. planning ile set goals bağlı. A da hedef diyor ama kendiliğinden olur görüşü, sonra I disagree ile çelişir.",
  64: "Uğur \"NO, not really. Daha BİLGİLİ olmalıyım\" diyor: hiç okumadın mı? B. D önlem alalım mı, buna hayır bilgiyle bağlanmaz. Tarık eleştiriye de karşı çıkmalı; B ikisini de yapıyor.",
  65: "Cevap \"It WILL play an important role\": GELECEĞİ sorulmuş: C. outlook = görünüm, beklenti. it = health psychology. A gençler, E eğitim içeriği, D yeni çalışanlar.",
  66: "Serap \"UNUTMA, araştırmacılar her zaman nesnel değil\" diye uyarıyor: Hakan onlara güvenmekten başka çare yok demiş: A. E zaten kuşkulu; uyarıya gerek kalmaz. D \"katılıyorum\" ama tersini savunuyor.",
  67: "Öğrenci 3 yaşındaki bir çocuğu anlatıyor: belirli bir ÖRNEK istenmiş: D. C sonuç soruyor; cevap sonuç değil, olay. A ve E bahçenin niteliği. Cevap kişi öyküsüyse soru örnektir.",

  // Anlamca en yakın cümle
  68: "should be formed = GEREKLİ; amaç gelecekte sağlıklı birliktelik: B. closely connected = strong alliance. C zaten bağlılar diyor. A başarı geleceğe bağlı. D \"only\" ekliyor. E healthy yerine keyifli.",
  69: "most = almost all; yalnızca ekran; düşünce KIRILMA eğilimi: B. C \"kötü biçimde düşürürsen\" diyor; nasty eğilimi niteliyordu. E kolay kırılmaz, ters. D most'u atıyor. A ekranın çoğu diyor.",
  70: "As well as = In addition to; destekledi ve öğretti, ikisi örnek: A. C öğretmek besteci yaptı diyor. D \"of his time\" ekliyor. B destek yerine tanışıklık. E yalnızca iki kişi ve ünleri.",
  71: "second ONLY to petroleum = petrolden sonra İKİNCİ: D. A kahve geçer, C petrol ikinci; ters. B talep sebep diyor. E en değerli diyor ama sırayı vermiyor. second only to kalıbını ezberle.",

  // Paragraf tamamlama
  72: "Sonra \"THE MEAT is not cooked properly\": the bir eti gösteriyor: tavuk: C. E ve B belirtiler, sonra ete dönülmez. the + isim, o isim daha önce geçmiş demektir.",
  73: "\"6,7 milyon kişi çalışmak istiyor\" → BU İNSANLARI ekonomiye katmak uzun iş: B. these people doğrudan onlar. D işsizliğin türleri, yeni konu. E ve C Avrupa; Likewise'ın benzeteceği bir şey yok.",
  74: "Önce biçem kimliğin aracı, sonra \"HOWEVER, BEDEN biçemi en güçlüsü\": arada öteki türler: ev, araba, mutfak: B. all aspects ile most powerful kıyaslanıyor. C ve D zaten görünüş; however uymaz.",
  75: "Önce çocuk ve yabancıyla KISA, yalın; sonra karşıtı: resmî ortamda UZUN, karmaşık: However: B. speech style bağlama göre; iki uç tamamlanıyor. A dil edinimi, C kadın erkek.",

  // Anlatım bütünlüğü
  76: "KONUŞMADAN kişiyi tanımak: I bölge, II ipuçları, III toplumsal kimlik, V sınıf ve yaş. IV hayvanlar. V, III'teki social identity'yi açıyor; hayvan araya girince kopuyor.",
  77: "Alerji NEDİR ve örnekleri: I tanım, II yaygın şeyler, IV saman nezlesi, V yiyecek. III ilk yardım gerekmez. IV'teki for instance II'deki polene örnek; ilk yardıma değil.",
  78: "Uçuş artışı ve ÇEVRE bedeli: I, II neden, III However çevre, IV iyileşme yetmiyor. V bakım ekibi ve mühendisler. Uçak ortak ama çevreyle ilgisi yok.",
  79: "Bisikletin ünü ve GELİŞİMİ: I, II yaygın, III mucitler, IV \"THEY were uncomfortable\" ve bugünkü hâli. V hafif gereçten yapılması. Tarih bugüne varmıştı; V taşımaya geçiyor.",
  80: "Tat ALGIMIZ: II tabak etkisi → III \"THIS is because\" → IV renk → V şarap deneyi. I menü türleri. restaurant ortak diye giriş sanılır; algı II'de başlıyor.",
};

const DENEME_20: Record<number, string> = {
  // Kelime
  1: "Politika obeziteyle BAŞ ETMEK için uygulandı: cope with. Sorunla birlikte gelen fiil. look over: gözden geçirmek, run through: hızlıca bakmak, put out: söndürmek, take down: indirmek, not almak.",
  2: "\"such an extent THAT ...\" = o kadar ki: such a/an + isim + that. extent bir isim, önünde an var; so ise sıfat ister (so expensive that). more / than kıyas kurar ama burada kıyaslanan bir şey yok.",
  3: "Şirketler şikâyet EDEGELDİ, bugün de sürüyor: have complained. Yasa gelişmeyi yavaşlatABİLİR: could slow, bir olasılık. C'deki would have slowed olmayan bir geçmiş ister; E'de will slow kesinlik bildirir, şikâyete uymaz.",
  4: "Üstünlükte \"dünyadaki BAŞKA HERHANGİ bir nehirden\": faster than any other + tekil isim. Kalıbı ezberle. the other iki şeyden ötekidir; other tek başına çoğul ister; each other birbirini demek.",
  5: "protection AGAINST = -e karşı koruma. infected WITH = ile enfekte. İki kalıp da sabit. protection from de denir ama infected on olmaz; ikinci boşluk B'yi eler. infected with ile diagnosed with aynı edatı alır.",
  6: "Teknolojinin rolü büyüdüğü İÇİN yeni bir uzmanlık doğdu: As = since, sebep. Virgülden sonraki cümle sonuç. Besides arkasından isim ister. As though: sanki. Unless: -medikçe, ters anlam.",

  // Dil bilgisi
  7: "Evrim kuramı insan kökenini açıklıyor, bu yüzden toplumlarda derin bir ETKİSİ oldu: have a profound impact on. dismissal: reddetme, recovery: iyileşme, recognition: tanınma, distrust: güvensizlik.",
  8: "Yaşam düzeyini artıran şey bir BÜYÜME oranı: rate of growth. \"increase in living standards\" yönü veriyor. recession: durgunluk, ters. turmoil: kargaşa, severity: şiddet, commitment: bağlılık.",
  9: "Gezegen yıldızın yanında küçük, bu yüzden onu doğrudan SAPTAMAK zor: detect = bulmak, fark etmek. difficult görünce görmeyi zorlaştıran şeyi düşün. allocate: ayırmak, harvest: hasat etmek, exceed: aşmak.",
  10: "transition FROM ... TO = -den -e geçiş. rely ON = -e dayanmak. İki kalıbı da tanırsan soru biter. between ... and olur, between ... to olmaz. rely ile depend aynı edatı alır: on.",
  11: "Karar doktorun alışkanlığından ve hastanenin kültüründen ÖNEMLİ ÖLÇÜDE etkileniyor: significantly influenced. Derece zarfı aranıyor. previously: önceden, conveniently: rahatça, accurately: doğru biçimde.",
  12: "Müzelerin bütün eserleri sergilemeye YETERLİ yeri yok: sufficient space. \"not have\" ile birlikte doğal duran sıfat. deficient zaten yetersiz demek; not deficient anlamı tersine çevirir. sparse: seyrek, grateful: minnettar.",
  13: "Uzmanlar BUGÜN inanıyor: believe. by 2050 gelecek gösteriyor: will head. Ana cümlede geniş zaman, yan cümlede gelecek. A ve E'de by 2050 ile uyuşmayan geçmiş zaman var; C'deki are headed bugünü anlatır.",
  14: "Gelişmekte olan ülkeler en çok ZARAR görecek ↔ sanayi ülkeleri YARAR bile görebilir: whereas, zıtlık. hit hardest ile benefit karşı karşıya. because sebep kurar; if ve unless koşul.",
  15: "Kalıntılar kanıt SUNUYOR: providing = which provide, etken kısaltma. Uygarlık bölgeyi bir zamanlar YÖNETTİ: once + geçmiş zaman: dominated. A'daki provided edilgen olur; kalıntı kanıt sunan taraf.",
  16: "Kötü toprak ve yöntem YÜZÜNDEN çiftçi fazla ürün alamıyor: Because of + isim. \"even in years with enough rain\" sebebin gücünü vurguluyor. In spite of yapsan kötü toprağa rağmen olur; mantık ters.",

  // Cloze
  17: "Mamutlar ısınınca ÖLMÜŞ OLABİLİR: may have died, geçmişe dönük tahmin. Sonraki cümle \"may also\" diye başka bir olasılık sunuyor. would have died bir koşul ister; ought to have died olması gerekirdi demek.",
  18: "\"Mamut sözü DEV anlamına gelse de\" aslında Afrika fili BOYUNDAYDILAR: Although. Beklenti bozuluyor. Because yapsan büyüklük sebep olur; tam tersi. Now that: madem, Once: -ince.",
  19: "Kulakları bugünkü fillerinKİLERDEN küçüktü: those of = the ears of. Çoğul isim tekrarlanmasın diye those, tekil için that. ears çoğul olduğu için that olmaz. which ve whose ilgi zamiri, burada yan cümle yok.",
  20: "Küçük kulak, soğuğa bir UYUM: adaptation to the cold climate. \"kept them warmer\" bir yarar anlatıyor. extinction: yok oluş, affliction: dert, explosion: patlama, opportunity: fırsat.",
  21: "Çoğunlukla ot, ama BAŞKA türde bitkiler de: other + çoğul isim (types). another tekil ister; others kendinden sonra isim almaz; every other bir atlayarak demek; each other birbirini.",
  22: "Toplu iğne başı yaklaşık bir milimetre ÇAPINDA: a millimetre across = eninde. Ölçü + across bir şeyin genişliğini verir. about ölçüden önce gelir (about a millimetre). along: boyunca, among: arasında.",
  23: "Çubuk bakteriler 2-4 mikron UZUN ↔ yuvarlaklar 1 mikron: while, karşılaştırma. İki tür yan yana konuyor. so that amaç, in case önlem, unless koşul; just as benzerlik kurar, oysa boylar farklı.",
  24: "\"if you enlarged ... it WOULD BE\": ikinci tip koşul, hayalî durum. enlarged geçmiş görünür ama anlam şimdiki hayal. Sonraki cümle de \"would be over a mile\" diye aynı yapıyı sürdürüyor.",
  25: "100 kat büyütmede bakteri zor görünür, yapısını SEÇEMEZSİN: make out = görüp ayırt etmek. barely visible ipucu. take up: yer kaplamak, use up: tüketmek, break out: patlak vermek, take place: olmak.",
  26: "Kamçılar döner, bakteriyi suyun İÇİNDEN iter: through the water. Bir ortamın içinde ilerlemek through. above: üstünde, by: yanında, ile; at bir noktayı gösterir.",

  // Cümle tamamlama
  27: "\"Konum, altyapı ve para EKSİKLİĞİ yüzünden\" en büyük su açığını EN YOKSULLAR çeker: B. as a result of bir zararın sebebini söylüyor. A ve C çözüm arıyor. D kimse korunamaz diyor; sebep bir gruba işaret ediyor.",
  28: "has been governed present perfect: süre ya da başlangıç ister: since 1959: B. A'da was impeached ve D'deki just as ile bağ kurulmuyor. E nonetheless ile zıtlık kuruyor ama zıt bir şey yok.",
  29: "\"..., but YÖNTEMLER değişti (has)\": has, has changed'in kısaltması. Önce DEĞİŞMEYEN bir şey olmalı: amaç değişmedi: C. not changed ile has karşı karşıya. D ve E sorunun büyüklüğünden söz ediyor.",
  30: "Tanrı insanı kendi suretinde yarattı, BU DA herkesin bedenine saygı göstermesi gerektiği ANLAMINA gelir: which means. Önceki cümlenin tamamına bağlanan which. C'de özne yok; A'da but ters bir şey ister.",
  31: "Yükümlülüğümüze, ÖTEKİLER anlaşmaya uyduğu SÜRECE bağlı kalırız: as long as. will continue ile geniş zaman uyumlu. C geçmiş (was written). D \"ihlal sürdükçe\" der; mantık ters. B ve E bağlaç değil.",
  32: "\"Neden eksikler konusunda\" bir SEBEP görüşü gelmeli: kötü okuma ve hata korkusu: D. On the issue of why sebep istiyor. B, C ve E farkı anlatıyor, nedenini söylemiyor. A neyin tersi belli değil.",
  33: "Bütçe artırıldı, her sınıfa bilgisayar ALMAK İÇİN: in order to, amaç. Para artınca ne için olduğu sorulur. B ve E zıtlık kuruyor ama zıt bir şey yok. A or else: yoksa, tehdit anlamı verir.",
  34: "\"; therefore, aynı tedavi HER ZAMAN uymaz\": önce birden çok sebep olmalı: kuru cilt BİRÇOK durumun belirtisi olabilir: D. different conditions ile same treatment karşıt. E sistemli yayılım tersine aynı tedaviyi destekler.",
  35: "\"Çatışma çıkar DİYE\" hazırlanın: in case, önlem. Hükümet halkı hazırlanmaya çağırdı: D. C had taken geçmişin geçmişi; break out ile uyuşmaz. E gerilim anlatıyor, önlem değil.",
  36: "Portakal bağışıklığı güçlendirir, ÇÜNKÜ C vitamini çok: Due to + isim. E \"zengin olsa da\" der; zıtlık yanlış. A yaprak şekli, C meyve türü, D içiliş biçimi; yararla ilgisi yok.",

  // Çeviri
  37: "Ana cümle \"temperatures ... reach up to 50 degrees\": özne SICAKLIKLAR, fiil ULAŞIR: E. A, C ve D \"Sahra en büyük çöldür\" diye özneyi değiştiriyor. B \"en sıcak ve en büyük\" diyor; metin en büyük sıcak çöl der.",
  38: "Özne \"Michelangelo's famous painting on the ceiling\", yüklem \"is the perfect embodiment\": tablo ... mükemmel bir ÖRNEĞİDİR: A. B tablo tavandadır diye yüklemi değiştiriyor. E tablo Michelangelo'ya aittir diyor.",
  39: "Yüklem \"are one example of healthy food\": sebzeler ... yiyeceklerin bir ÖRNEĞİDİR; lezzet ve vitamin o yiyeceği niteler: B. A ve C \"dolup taşar\" yüklemi yapıyor. E \"çünkü\" ekliyor. D lezzeti ayırıyor.",
  40: "\"Büyük bir yanılgı, ... OLDUĞUDUR\" = A major misconception is that ...: B. A yanılgıyı tersine çeviriyor (değildir). D mutluluğu yanılgı yapıyor. E \"ulaşılınca\" der, \"common\" büyük değil.",
  41: "Özne \"... ülkelerde YAŞAYAN insanlar\", yüklem \"kabul etmek zorunda kalıyorlar\" = are forced to: E. A yaşayan'ı atıyor. C tek bir ülke diyor. B ve D özneyi uygulama ya da ülke yapıyor.",
  42: "Özne \"tipi DOĞRU şekilde belirlemek\", yüklem \"önemlidir\", sebep \"yardımcı olduğu için\" = because it helps: E. C correctly ve \"önemli\" yerine \"helpful\". B must. A ve D önemli olanı tedavi seçimi yapıyor.",

  // Paragraf
  43: "\"still RISING. Experts have NO EXPLANATION as to why it is so much more prevalent\": D. inexplicably = açıklanamaz biçimde. E metin önlenebilir demiyor; \"unexplained\" diyor. A ve D'deki cure: tedavi bile yok.",
  44: "\"the recent rise has also been ATTRIBUTED to increased awareness and effective DIAGNOSTIC methods\": B. to some extent = also. A çevre koşullarını kesin bağ yapıyor; metin \"some believe\" diyor. D erkek nüfusu, yok.",
  45: "\"likely present at the time of BIRTH, although it is very DIFFICULT to form an EARLY diagnosis\": bebekte tanı zor: C. A yetişkinlikte gelişir diyor, ters. B topluma uyamaz, abartı. E aşılar, metinde yok.",
  46: "Kimde görülür, ne zaman, belirtiler, tedavi yok, artış: otizm hakkında TEMEL bilgiler: D. C tanı zorluğu yalnızca bir cümle. B kimde görüldüğü de yalnızca giriş. E tedavi edilecek diyor; metin tersini söylüyor.",
  47: "\"with the rapid spread of INDUSTRIALIZATION and the concomitant increase in human POPULATIONS ..., pollution has become a UNIVERSAL problem\": D. A çaresiz diyor, yok. C metin üç başlık der, en yaygın demez.",
  48: "\"industrialization and the CONCOMITANT increase in populations\": sanayiyle BİRLİKTE gelen artış: accompanying. Paragrafın ilk kelimesi \"accompanied\" aynı kökten ipucu. rampant: kontrolsüz yayılan, oppressive: baskıcı.",
  49: "Yerleşik hayat → kirlilik; şehirler → salgın; sanayi ve nüfus → evrensel kirlilik: toplum büyüdükçe kirlilik büyür: A. B teknoloji çözer, C göçebeydiler; yok. E eskiden daha etkili diyor, ters.",
  50: "İlk yerleşimden sanayiye, toplum geliştikçe kirlilik de adım adım arttı: PARALEL ilişki: B. D yalnızca ilk kısım. A ve C uyarı ya da talep içeriyor; metin bilgi veriyor. E yalnızca teknoloji diyor.",
  51: "Baharat çok aranıyor ama taşıması pahalı; kara yolu tehlikeli; deniz yolu servet getirebilir: kârlı ama YENİ YOL gerekiyor: E. D kalabalık değil tehlikeli. C servet azaldı demiyor. B tersine birçok kullanım var.",
  52: "Zincirin ilk halkası: \"As the Mongol Empire COLLAPSED, it became too dangerous to travel overland\": B. A pahalılık bunun sonucu. the first cause sorusunda zincirin başına git. E ve C metinde sebep değil.",
  53: "Kullanım listesi: flavour (B), preserve meats (E), medicines (A), perfumes (C). Bitki büyütmek yok: D. NOT sorusunda metindeki listeyi şıklarla tek tek eşle; kalanı seç.",
  54: "\"in HIGH DEMAND\" ama \"very EXPENSIVE\"; yine de alınıyor: insanlar baharata çok para vermeye razıydı: A. D Moğol döneminde tehlikeli diyor; metin tersine koruma sağlandı der. C deniz yolu başarısız, yok.",
  55: "\"A vaccine is a dead or VERY WEAK form of such a virus\": B. feeble = weak. A yalnızca grip aşısı her yıl. D \"can only be injected\" diyor; ağızdan ve solunarak da alınır. C ve E metinde yok.",
  56: "\"Most people already have a certain amount of immunity. It is passed to them from their MOTHER\": D. E bağışıklık hiç çalışmıyor diyor; metin biraz var der. C hazır doğar, abartı; antikorlar uzun korumuyor.",
  57: "\"the body gets USED TO these weaker viruses and can PRODUCE ANTIBODIES\": B. C birçok biçimde alınabilir doğru ama nasıl işlediğini anlatmıyor. D \"sonsuza dek\" diyor; bazıları süreli. A virüs karışımı, yok.",
  58: "Aşı nedir, nasıl işler, nasıl alınır, ne kadar korur: aşılar ve bağışıklığı güçlendirmesi: D. A farklı türler değil, alınış biçimleri. C virüslere odaklanıyor. B yan etki yok.",
  59: "Son cümle: \"disease, loss of land, and loss of identity SHAPED the aborigines' history\": B. D tamamen silindi diyor, abartı. C sözlü aktarım, metin yalnızca halk anlatısı der. A en zengin, yok.",
  60: "\"This is the FIRST evidence of SEA TRAVEL by prehistoric humans\": E. A tarım yapmadılar ama sebebi göç değil. C 300.000, 1788'deki nüfus. D teknolojik üstünlük, yok.",
  61: "\"NO ONE KNOWS how long it took aboriginal people to reach Australia\": C. A kalıntı bulunamadı diyor; metin fossilized remains der. D çok bilgi derlemişler, abartı; hâlâ arıyorlar.",
  62: "Nereden, ne zaman, nasıl geldiler; göçebe yaşam, av, törenler: Aborjin göçü ve yaşamı: B. A yok olmadılar. D Batı yalnızca son cümle. E fazla geniş. C öyküler yalnızca bir sözcük.",

  // Diyalog
  63: "Dilara \"İYİ FİKİR, gözün sen fark etmeden değişebilir\" diyor: Paul sorun yok ama reçeteyi kontrol ettirmek istiyor: B. E görme sorunu var der; o zaman \"fark etmeden\" uymaz. D göz doktorunun sözü.",
  64: "Sally \"İNEĞİN içinde insan BÖBREĞİ yetiştirmek\" diye örnek hatırlıyor: hayvanda organ yetiştirildi: D. two go hand in hand = hayvan ve insan klonlama iç içe. A insan klonu olmuş diyor; örnek ona değil.",
  65: "Neil \"FRANSIZLAR yaptı, HEDİYE etti\" diyor: Özgürlük Heykeli NEREDEN geldi? E. D zamanı soruyor; cevap yer ve kişi. A onarım, B neden kadın; cevapla eşleşmiyor.",
  66: "John \"ÖNERMEM, takasla değiştir\" diyor: Arthur yeni model almayı düşündüğünü söylemiş: E. A onarım, B uyarı; öneri istemiyor. D borç yüzünden zorunlu diyor; o zaman takas çözüm olmaz.",
  67: "Jennie \"BELKİ YAPABİLECEĞİMİZ bir yere taşınmalıyız\" diyor: burada evde eğitim YASAK: B. can = evde eğitim verebileceğimiz. E online eğitim olur diyor; o zaman taşınmaya gerek yok.",

  // Anlamca en yakın cümle
  68: "Even though: oyunlar GELİŞİYOR ama Monopoly gibi eskiler hâlâ SEVİLİYOR: D. A \"always\" ve E \"all the time\" geleceğe kesinlik ekliyor. C rekabet edecek diyor. B tek yarıyı veriyor.",
  69: "Paradan ÖNCE yiyecek zenginlik, onu denetlemek güçtü: D. A yiyeceği para birimi yapıyor; metin bunu demiyor. C para yoktu diye sebep kuruyor. E \"tek güç\" ve \"bütün insanlık\" diyor. B \"bol miktar\" ekliyor.",
  70: "Kaynak bir doktor kurulu, sebep kötü el yazısı, sonuç yanlış ilaç: A, üçünü de koruyor. B hastaların yanlış okuduğunu ekliyor. D hasta okuyamıyor diyor. E çoğu reçete kötü ve kaçınılmaz diyor; abartı.",
  71: "Cisim hareket etsin diye DIŞ bir kuvvet gerekir: D. C \"Contrary to\" diyerek yasayı tersine çeviriyor. A kuvvet önemsiz, B önce hareket eder diyor. E yalnızca hareket edenler etkilenir diyor.",

  // Paragraf tamamlama
  72: "Önce \"yük miktarı aynı, İŞARETİ ZIT\": sonra hangisi eksi, hangisi artı: B. opposite in sign doğrudan bunu çağırıyor. Sonraki cümle atomlara geçiyor. A ve E elektriğin kullanımı, konuyu kaydırıyor.",
  73: "Önce \"sıcaklıklar arttı\", sonra \"THESE ABNORMAL CHANGES\": arada değişiklikler sayılmalı: canlılar öldü, buzullar eridi: C. This rise önceki cümleye bağlanıyor. A ve B ölçüm, D ve E başka konu.",
  74: "Sonra \"THESE PROGRAMS beyne zarar veriyor\": önce program sözü geçmeli: eğitici programlar akıllı yapmıyor: D. E ve A olumlu örnek; sonraki olumsuz cümleyle çelişir. C şikâyet, programdan söz etmiyor.",
  75: "Önce \"bir yerde mutlu renk başka yerde hüzünlü\": sonra bir ÖRNEK: beyaz Batı'da saflık, Japonya'da yas: A. Sonraki however herkeste aynı renklere geçiyor. C ve E mor ve krallık; tek anlam, ters.",

  // Anlatım bütünlüğü
  76: "Kıbrıs'ın tarihi: I eski ülke, II ilk halklar, III fethedildi, IV hangi güçler yönetti. V İskender'in kim olduğunu anlatıyor; IV'te geçen bir ada takılıp Kıbrıs'tan kopuyor.",
  77: "Ozon tabakası: I tanım, III incelme, IV sebep, V sonuç. II troposferi anlatıyor; \"In addition\" ile katılmış ama ozonla ilgisi yok. III'teki this protective layer I'e bağlı.",
  78: "Roma'nın çöküşü ve Praetorian Muhafızları: II sebep, III güç, IV örnek, V tahtı açık artırma. I halkın umutsuz yaşamı ve erken ölüm; çöküş sebebi değil, giriş gibi duruyor ama konuya bağlanmıyor.",
  79: "Kalp ve Alzheimer bağı: II kan akışı azalır, III bu bulgu, IV araştırmacılar, V hafıza bölgeleri. I yalnızca Alzheimer'ın korkutucu olduğunu söylüyor. III'teki This finding II'ye bağlanıyor; I kalpten söz etmiyor.",
  80: "Dinozorlar: I ne zaman yaşadılar, II sürüngen, IV 135 milyon yıl, V fosiller. III paleontoloğun tanımı. IV'teki They dinozorlara gider; III araya girince They paleontologlara bağlanıyor gibi olur.",
};

const DENEME_21: Record<number, string> = {
  // Kelime
  1: "Ürün ilaca DAYANIKLI olunca daha çok ilaç kullanılır: resistant to herbicides. resistant to kalıbı. reluctant: isteksiz, reliable: güvenilir, convenient: elverişli, inevitable: kaçınılmaz.",
  2: "Büyüme kalkınmayı, kalkınma büyümeyi besliyor: BİRBİRİNE bağlılar: dependent on each other. İki şey karşılıklıysa each other. the others ötekiler; another tekil ve başka; any other üstünlük kalıbında gelir.",
  3: "İnsanlar hayvanları evcilleştirerek yiyeceğe ERİŞİMLERİNİ denetledi: access to food. access to kalıbı. exposure: maruz kalma, susceptibility: yatkınlık, indifference: ilgisizlik, attention: dikkat.",
  4: "function IN doing = bir işte görevi. balance BETWEEN A and B = iki şey arasındaki denge. and görünce between'i düşün: gelen ışınım ve giden ışınım. by / against ve of / from bu yapıyı kurmaz.",
  5: "Hükümet DEFALARCA değişti ↔ HEP laik cumhuriyete döndü: Although. many times ile consistently karşı karşıya. As ve Since sebep kurar; Now that: madem. Just as benzerlik, oysa iki yarı zıt.",
  6: "20. yüzyıl, diğer bütün yüzyılların TOPLAMINDAN fazla ilerleme görmüş OLABİLİR: may have seen, geçmişe tahmin. all the other centuries combined = hepsi bir araya gelse. C'deki having combined ve D'deki combining bu kalıbı kurmaz.",

  // Dil bilgisi
  7: "Şirket işini yabancı pazarlara GENİŞLETMEK istiyor, satış 500 milyona çıkacak: expand into. raise its annual sales yönü veriyor. contract ve reduce küçültmek, ters. extract: çıkarmak, settle: yerleşmek.",
  8: "Mısırlılar Nil taşkınındaki dalgalanmalarla BAŞA ÇIKMAK için sistem geliştirdi: deal with. fluctuations bir sorun. look after: bakmak, keep up: sürdürmek, get off: inmek, put aside: bir kenara koymak.",
  9: "Ticarete odaklanıyorlar, eski kavgalara DEĞİL: rather than. closer ile ancient disputes karşı karşıya. besides ve as well as ikisini birlikte yapar; by means of: aracılığıyla; so that arkasından cümle ister.",
  10: "Despite efforts: çabalara RAĞMEN kirlilik sağlığı hâlâ ÇOK etkiliyor: dramatic impacts. Despite olumsuz bir sonuç bekletir. beneficial: yararlı, ters. redundant: gereksiz, empirical: deneysel, previous: önceki.",
  11: "Doğal bir gerçek: hasar volkanla OLUŞUR: occurs. İnsanlar da bir süredir buna KATKIDA BULUNUYOR: have been contributing, süren etki. A ve D'de had occurred geçmişin geçmişi; burada genel bir gerçek var.",
  12: "concerned ABOUT = -den kaygılı. measures AGAINST = -e karşı önlem. İki kalıp da sabit. concerned with \"ile ilgili\" demektir, kaygı değil. take measures against kalıbını birlikte öğren.",
  13: "Su HEM içecek olarak, HEM DE yiyeceklerin parçası olarak alınır: not only ... but also. İlk yarıda zaten \"as ... and as\" var, iki büyük grubu bağlayan kalıp gerekli. both / as kalıp değil; either / or seçim bildirir.",
  14: "Gökbilimciler ŞU SIRALAR fark etmeye başlıyor: are beginning, keşifle süren süreç. Yutma, yıldızın gelişimini etkiliyor OLABİLİR: might have, olasılık. C'deki should have had olmadı demek; E'deki had had zamanı geriye atar.",
  15: "Taşımacılığın enerji kullanımı DÜZENLİ olarak azaldı, ama uzun dönem yine kötü: declined steadily. Eğilim fiiline uyan zarf. daringly: cesurca, respectfully: saygıyla, incautiously: dikkatsizce, incidentally: bu arada.",
  16: "Travma anıları zihinde SABİT kalır ↔ sıradan anılar zamanla SİLİNİR: whereas. fixed, unaltered ile disintegrate karşı karşıya. as if: sanki; likewise: aynı biçimde, benzerlik kurar.",

  // Cloze
  17: "Kara Ölüm Ekim 1347'de, 12 gemi limana yanaştığında geldi: when. Bir zamanı açıklayan yan cümle. which ve what cümleyi isim yapar; in case önlem, so sonuç bildirir.",
  18: "Gemilerdeki denizcilerin çoğu ölmüştü: the sailors aboard the ships = gemide. Araçta bulunmak aboard. abroad yurt dışı demek; sık karıştırılır. among: arasında, along: boyunca.",
  19: "Denizcilerin çoğu ölü, hâlâ yaşayanlar ise ağır hasta: those who = the people who. Çoğul kişiler için those who. were alive çoğul fiil: one tekil kalır. none ise kimse demek, devamıyla çelişir.",
  20: "Yetkililer ölüm gemilerinin limanın DIŞINA çıkmasını emretti: order sth out of the harbour. away kendi başına of almaz (away from). around: çevresinde, during zaman bildirir.",
  21: "Geçmişte anlatılan bir olayın ARDINDAN gelecek: önümüzdeki beş yılda öldürecekti: would kill, geçmişin geleceği. Over the next five years ipucu. had killed sırayı tersine çevirir; has killed bugüne bağlar.",
  22: "Radyasyonun, çocuklara geçen genetik mirası DEĞİŞTİRDİĞİ haberi hoş karşılanmaz: altered. Sonra \"measurable mutations\" diyor. pursued: peşine düşmek, delivered: teslim etmek, countered: karşı koymak.",
  23: "\"İşte TAM DA ekibin vardığı SONUÇ bu\": that is precisely WHAT they concluded. what = the thing that. concluded'in nesnesi yok, onu what karşılıyor. that bu boşluğu dolduramaz, çünkü cümle eksik kalır.",
  24: "Rapor, Nature'da YAYIMLANMADAN önce bile eleştiri almaya başladı: before it appeared. began geçmiş, before'dan sonra da yalın geçmiş. had appeared mantığı bozar: yayımlanmadan önce yayımlanmış olur.",
  25: "ON the eve of = -in arifesinde. Belli bir güne ve onun arifesine on gelir: on Monday, on the eve of the anniversary. by: -e kadar, from: -den, to: -e.",
  26: "Radyasyona maruz kalan ebeveynler, üreme hücrelerinde ölçülebilir mutasyon EDİNDİ: acquired. Bir şeyi sonradan kazanmak. conducted: yürütmek, disposed: elden çıkarmak, enforced: uygulatmak.",

  // Cümle tamamlama
  27: "İlaçlar vitamin engelleyicisidir, günlük stres DE ÖYLE: as are + özne = ve ... de öyle. Devrik yapı aynı yüklemi yineler. C despite ile zıtlık kuruyor ama zıt bir şey yok. A ve E bağlamdan kopuk.",
  28: "\"Malzemeler asıl işine yaramayınca\" yeniden kullanılır: geri dönüşümün TANIMI: A. once = -ince, bir zaman sınırı. B tür listesi, C ev, D ham madde; once ile bağlanmıyor.",
  29: "\"..., they are becoming MORE dramatic TODAY\": önce geçmişte de değiştiler denmeli: Although buzullar 12.000 yılda büyük değişti: B. they = changes. E While ile değişim var ama \"devastating\" geçmiş-bugün zıtlığı kurmuyor.",
  30: "\"Belirtileri KABUL ETMEK ZOR\" ↔ ama erken tedavi işe yarar: B. While zıtlık istiyor; ikinci yarı olumlu olmalı. A, D ve E yine zorluk anlatıyor; aynı yön. C brought geçmiş zaman.",
  31: "Mikrop tedaviye karşı savunma geliştirir, BU YÜZDEN başka tedavi gerekir: therefore requiring. Virgül + -ing sonuç bildirir. C \"savunma geliştirmesine rağmen\" der; aynı şeyi zıt gibi sunar.",
  32: "\"Denizler ısındığı HER SEFERDE\" kitlesel yok oluş yaşandı: B. Whenever tekrarlanan bir olayın sonucunu ister. A ve E'de they kim belli değil. C \"yeniden\" der; neyin olduğu hiç söylenmemiş.",
  33: "Göller küçüldü, ÇÜNKÜ besleyen nehirler kurudu: because, sebep. shrunk ile dried up aynı yönde. C nevertheless zıtlık kuruyor ama sonuçtan söz ediyor. E since ile sonucu sebep yapıyor.",
  34: "\"Daha sert önlem ALINMADIKÇA\" yolsuzluğun zararı SÜRECEK: Unless + will. E gelecekle bitiyor. A çağ bitti diyor; ters. B ve C geçmiş zaman, koşulun sonucu olamaz. D yolsuzlukla ilgisiz.",
  35: "Sanayi toplumları ekolojik körlük çekiyor; BU körlük doğayla bağ duygusunu azaltır: that reduces. that = blindness. B ve C zıtlık kuruyor ama zıt bir şey yok. E rüzgâr ve güneşe geçiyor.",
  36: "\"Stalin ACIMASIZ bir liderdi\" ↔ \"ama Ruslara YARARLI şeyler de yaptı\": D. Although zıt yönü ister. C ve E yine olumsuz; aynı yön. A çocukluğu, B kıtlık; zıtlık yok.",

  // Çeviri
  37: "Özne \"the Altamira Cave\", sıfat \"Discovered in the late 19th century\", yüklem \"was the first cave\": keşfedilen ... mağara, İLK MAĞARAYDI: C. A keşfi özne yapıyor. B ve D yüklemi değiştiriyor. E \"Altamira'dır\" şimdiki zaman.",
  38: "\"not only to ... but survival\" = yalnızca ... için DEĞİL, aynı zamanda ... için; vital = çok önemli: C. A \"gerek gerekse\" diyor, vurgu kayıyor. B \"yaşatmak\" ekliyor. D \"ya da\". E yapıyı bozuyor.",
  39: "\"In addition to\" = -e ek olarak; özne \"automated devices\", yüklem \"have become available to farmers\" = çiftçiler için kullanılabilir hâle geldi: C. A ve B makineleri de cihazla birleştiriyor. D yüklemi değiştiriyor.",
  40: "Üç neden sayılıp \"aşırı nüfusa yol açan NEDENLERDEN BİRKAÇIDIR\": D, listeyi koruyor ve \"few of the causes\" diyor. C \"one of the reasons\" tek neden. A, B ve E nedenleri kesin ya da tek sebep yapıyor.",
  41: "\"ZATEN çok fikir var, ANCAK keşfedilmeyi BEKLEYEN çok daha fazla gen\": already, but, waiting to be discovered: A. D \"önemli\"yi ikinci yarıya taşıyor. C \"in the future\" ekliyor. B already'yi atıyor.",
  42: "Zaman, özne, yüklem ve amaç: \"1980'lerin sonunda Zambiya ... geliştirdi ... başa çıkmak İÇİN\": D. A \"effective\" ve treat ekliyor. B ve C vurgu yapısı. E amacı sebebe çeviriyor.",

  // Paragraf
  43: "\"There are some kinds of cells whose main job is to MAKE hormones. When many of these cells are together in one place, it is called a GLAND\": D. C hormon alan hücre, o hedef hücre. E bezi hormon yapıyor.",
  44: "\"Endocrine means secreting DIRECTLY INTO THE BLOOD\": D. C kanal yoluyla salgı ekzokrin; tam tersi. B dışarı salgılamak da ekzokrin. Paragrafta iki zıt terim varsa hangisinin sorulduğuna dikkat et.",
  45: "\"The cell or tissue that GETS THE MESSAGE is called the 'target'\": C. receives = gets. A ekzokrin bezin işi. B hormonların işi. D ve E hedef hücre hormon üretmez, savaşmaz.",
  46: "\"MANY glands make hormones\": önemli sayıda bez hormon üretir: A. C tek hücre diyor; metin \"many of these cells together\" der. D ve B metinde yok. E çoğu salgı kana gider.",
  47: "\"Such disorders are often COPING MECHANISMS for other personal or psychological problems\": E. dealing with = coping. A ve D ters: çoğu kadın, otuzda bir. B ilişki yiyecekle, insanlarla değil. C \"serious\" diyor.",
  48: "\"many cases go UNREPORTED, so the actual figure for men is probably HIGHER\": A. B \"hiçbir zaman kanıtlanmayacak\" diyor; abartı. D tersine erkekler için kabul görmüyor. C yalnızca Kanada örneği.",
  49: "40 milyar dolarlık diyet sektörü var ama \"90% REGAIN the lost weight within 5 years\": diyetler işe yaramıyor: C. E zor geri alınır diyor, ters. D yüzde 90 bedeninden mutsuz, hasta değil.",
  50: "Yeme bozukluğu nedir, türleri, kadın ve erkekte ne kadar görülür: ne olduğu ve KİMİ etkilediği: C. A çözüm, B tedavi yok. D tersine yaygın. E düşünceye bağlıdır der.",
  51: "Uygarlık yükselince yeni teknoloji ve sanat, çökünce kayıp; Karanlık Çağ ve Rönesans örnek: A. D korumanın önemi, yargı yok. C Orta Çağ'da gelişme değil gerileme var. E Rönesans acı getirmedi.",
  52: "\"constant turmoil, war, poverty and hunger ... terrible conditions\": geri kalmış, gerileyen bir dönem: B. A aydınlanma tersi. E rahat yaşam Roma ve Yunan dönemi. D şık bir dönem değil, olgu.",
  53: "\"advancements ... had been FORGOTTEN due to the decline of living conditions ... constant turmoil, war\": E. B güneş, D lider, A süre; metinde yok. C iş bulmak yalnızca bir ayrıntı.",
  54: "\"People began AGAIN to discover the arts and technologies of the Romans and Greeks\": D. readopted = again discover. B tersine yeni değil eski bilgiler. A Rönesans 250 yıl, Karanlık Çağ yüzlerce yıl.",
  55: "\"human sources of emissions have UPSET the natural BALANCE by adding extra CO2 without removing any\": D. disturbed = upset. C \"will eventually\" diyor; metin zaten tehlikeli düzeye ulaştı der.",
  56: "\"Human sources ... are much SMALLER than natural emissions\": doğal kaynaklar daha çok: D. E petrol ve gaz çoğunluk, yok. B büyük kısmı demek fazla; metin yalnızca artış der. A tamamen yok olacak, abartı.",
  57: "Doğal kaynak ve yutak dengedeydi; insan salımı bu DENGEYİ BOZDU: C. D kaynakları sayıyor ama bu yalnızca giriş. A insan doğası, E evrim; metinde yok.",
  58: "\"concentration has been RISING extensively SINCE the Industrial Revolution\": bugün o zamankinden yüksek: B. A atmosfer temizliyor demez; yutaklar doğal salımı dengeler. C ve D metinde yok.",
  59: "\"the body isn't decaying as long as it is kept in DRY and COOL conditions\": D. B tersine kimyasal da korur. A ve E organ çıkarma, yok. C çürüme korumanın tersi.",
  60: "İlk cümle: \"preserved either ACCIDENTALLY or INTENTIONALLY\": B. Mısır kasıtlı, Asya kazara örneği. A yer adları tür değil. E embalmed bir yöntem, decayed korunmamış demek.",
  61: "\"buried in just the right place so that the ENVIRONMENT acted as an AGENT OF PRESERVATION\": E. A çöl bir örnek ama sebep ortam. B ve C Mısır'a ait. D mezardan çıkınca çürümeleri, sebebi değil.",
  62: "\"Mummies have been discovered on ALL CONTINENTS\": C. A ve B \"only\" diyor; ters. D kasıtlı mumyalama 3.400'de BAŞLADI. E nemli iklim yalnızca bazı Asya mumyaları.",

  // Diyalog
  63: "Jane \"HAKLISIN, çekmecede gizli çikolata buldum\" diyor: Charles biz bakmazken şeker yiyorlar demiş: E. A ve C öneri; haklısın ve gizli çikolata onlara bağlanmaz. D kendi annesi.",
  64: "Kandis \"günde EN AZ BEŞ SAAT, ÖYLE DE DİYEBİLİRSİN\" diyor: bu çok zamanını alıyor mu? D. A bir tanesi ne kadar sürer diye sorar; \"öyle diyebilirsin\" evet-hayır sorusuna cevap.",
  65: "Araştırmacı \"demir yolu, buhar ve elektrikle KESİN zaman kavramı geliştirdiler\" diyor: insanlar zamanı bu kadar KESİN ölçmeye NE ZAMAN ihtiyaç duydu? E. precise iki yanda da. A atom saati, D neden; cevap zaman veriyor.",
  66: "Seda \"KAÇ KAT kaldırabilir?\" diye soruyor, sonra \"insanlar o kadar güçlü olsa\" diyor: bir sayı verilmeli: 5.000 kat: B. E bilinmiyor diyor; o zaman şaşkınlık uymaz. A grup hâlinde, sayı yok.",
  67: "Marie \"EVET, katılıyorum; kâğıt kullanımını AZALTMANIN yolunu bulduk\" diyor: Tim önlemeyi önermiş: C. preventative = reduce waste. D geri dönüşüm soruyor; azaltmak önleme yöntemi. Don't you think evet bekletir.",

  // Anlamca en yakın cümle
  68: "Küba'da şeker BİRİNCİ ürün, ardından tütün; tütünden dünyanın en iyi purosu yapılıyor: E. second only to = ondan sonra ikinci. D sırayı ters çeviriyor. A en iyi purolar tütün yüzünden diye sebep kuruyor. C üne geçiyor.",
  69: "Zorluklara RAĞMEN artan sayıda insan, modern yaşamın OLANAKLARINDAN yararlanmak İÇİN büyük şehri seçiyor: B. A ve C olanaklar zorluğa çare diyor. D ve E zorluğu sebep yapıyor; metinde zorluk engel.",
  70: "Üretim arttı; yine de yetersiz beslenme sürüyor ve hastalıkların yüzde 15'i: D. E \"ölümcül\" hastalık diyor. B \"drastically\" ekliyor. C yetersiz beslenmeyi hastalık yapıyor. A azalmalı diye yargı katıyor.",
  71: "Hasarın derecesi iki şeye bağlı: yer hareketinin gücü ve zeminin davranışı: B. bear on = ilgili olmak. E sebep-sonucu ters çeviriyor. A zemin verimli mi diyor. C deprem türü, D \"is\" ile eşitliyor.",

  // Paragraf tamamlama
  72: "Boşluk başta; sonraki cümleler BUĞDAY, PİRİNÇ, MISIR verimi ve gıda güvenliği: giriş ürün üretiminin etkilenmesi olmalı: B. A deniz seviyesi, C yangın, D ekoloji; metin tarıma odaklı.",
  73: "Önce \"tutulmalar ÇOK SIK\" iddiası, sonra \"Lunar eclipses, BY CONTRAST\" sıklık: arada güneş tutulmasının sıklığına bir ÖRNEK: her beş altı ayda: C. For example iddiayı destekliyor. A ve B ay tutulması; by contrast'ı boşa çıkarır.",
  74: "Sonra \"SOMETIMES annenin sağlığından kaynaklanır\": önce \"OFTEN sebep bilinmiyor\" gelmeli: E. Often ve Sometimes sırası. A \"Other times\" ile başlıyor; önünde sebep yok. C ve D bakım, sebep değil.",
  75: "Destek çözüme katkı SAĞLAR, AYRICA iklim değişikliğinin bu kötü ikizini kontrol eder: In addition: A. evil twin = asitlenme. B ve E zıtlık kuruyor ama zıt bilgi yok. C ormansızlık, yeni konu.",

  // Anlatım bütünlüğü
  76: "İnsan ve kuş: I ilişki, II kuş gözlemi, IV kuşları kutlama günleri, V tanınan günler. III \"THE celebration day\" diyor; kutlama günü henüz anlatılmadı. IV'ten sonra gelse uyardı; yerinde değil.",
  77: "Afrika sanatının Batı'ya etkisi: I ahşap heykel, II türleri, III Matisse ve Picasso etkilendi, V böylece Batı sanatını etkiledi. IV üslup çeşitliliği; III ile V arasındaki \"In this way\" bağını koparıyor.",
  78: "İkinci dil ÖĞRENMENİN yararları: I değerli birey, III iş, IV kültüre uyum, V kariyer. II dilin uygarlığın parçası olduğunu söylüyor; genel tanım, yararlardan değil.",
  79: "Kaygı bozuklukları: I türleri, II yaygınlığı, III tanı, V çocukluktan beri. IV depresyon ilaçları; başka bir hastalığa geçiyor. Benzer konu kanmasın: kaygı ile depresyon ayrı başlık.",
  80: "Yaşam alanlarının DEĞİŞİMİ: I değişir, II sebepler, IV \"THESE CHANGES\" sonuçlar, V mikro alanlar. III canlıların uyum gücü; IV'teki These changes II'ye bağlanmalıyken araya giriyor.",
};

const DENEME_22: Record<number, string> = {
  // Kelime
  1: "Zarf o üniversitenin; demek ki başvuruma verilen CEVAP: reply to my application. reply to kalıbı. principal: müdür, object: nesne, mention: anma, guess: tahmin.",
  2: "Sözlüğü fırlattı ama onu incitmek İSTEMEDİ: didn't mean to = kasıtlı yapmadı. but bir yumuşatma getiriyor. launch: başlatmak, insist: ısrar etmek, enable: olanak vermek, upset: üzmek.",
  3: "Dünya ısındıkça kutuptaki buz alanı KÜÇÜLÜYOR: shrinking. as = -dıkça; artış ile azalış eşleşiyor. convicting: mahkûm etmek, rejecting: reddetmek, discounting: indirim yapmak.",
  4: "Hayatlarını iyileştirdiği için çiftçiler ona MİNNETTARDI: grateful to sb for sth. Kalıptaki to ve for ipucu. pleasurable: keyifli, precious: değerli, selfish: bencil.",
  5: "\"Artık hoşlanmıyorum\" diyor, ama Linda başka erkekle konuşunca onlara KISKANÇLIKLA bakıyor: jealously. but sözünün yalan olduğunu gösteriyor. skillfully: ustaca, blindly: körü körüne.",
  6: "Alex, Tristan'ın sözünü KESTİ: cut sb off = sözünü kesmek. \"In the middle of the lecture\" ve \"to shout\" ipucu. put away: kaldırmak, turn on: açmak, hold out: uzatmak, give up: vazgeçmek.",
  7: "Biyografi yazarı çok sayıda mektup ve günlüğü İNCELEMEK zorunda: go through = gözden geçirmek. pass out: bayılmak, see off: uğurlamak, look down: aşağı bakmak, work for: için çalışmak.",

  // Dil bilgisi
  8: "Planlı bir gelecek: pasaporta BAŞVURACAK: is going to apply. Önce fotoğrafçıya GİTMESİ GEREKİYOR: has to visit, zorunluluk. first sıralamayı veriyor. A ve B geçmişe kayıyor; D'deki must have visited çıkarım olur.",
  9: "usually = geniş zaman: pick up. yet + olumsuz = present perfect: haven't turned up, bugüne kadar gelmediler. today ve yet birlikte bugünün sonuna kadarki süreyi gösterir. C'deki didn't turn yet ile uyuşmaz.",
  10: "Bir yetenek: herkesten uzağa ATLAYABİLİR: can jump. Gelecek ay şampiyonaya KATILMAYACAK: won't be taking part. next month gelecek ister. A ve B'de taken edilgen; take part etken bir kalıp.",
  11: "Sunucu haberleri OKURKEN bir minibüs duvara ÇARPTI: While + past continuous, kısa olay past simple. Süren iş ve onu kesen olay. B'deki had crashed sırayı bozar; E present perfect, geçmişte bitmiş bir anla uyuşmaz.",
  12: "Ever since + past simple (moved), ana cümle present perfect (has performed): o günden bu yana. B'deki had moved geçmişin geçmişi; present perfect ile birlikte kullanılmaz. A has moved ever since'ten sonra gelmez.",
  13: "IN ADDITION TO = -e ek olarak. Sabit kalıp: in + addition + to. Arkasında isim gelir (Latin and Greek). in addition tek başına cümle başında, to ile birlikte isimden önce kullanılır.",
  14: "Bugün küçük bir ülke ↔ bir zamanlar dev krallık: Although + cümle. In spite of zıtlık verir ama arkasından cümle değil isim ister. Whether: -ip -mediği, So long as: -dıkça, Seeing that: madem.",
  15: "on her own = kendi başına; Brigit tek kişi, kadın: her own. Yardım istemiyor; konuşanların yardımı: our assistance. on itself ve on oneself kalıp değil. your own'dan sonra isim gelmez; burada isimli yapı our assistance.",
  16: "be named AS = olarak adlandırılmak. Bir sıfatla seçilmek: named as one of the best. like benzerlik bildirir: gibi, ama olarak değil. the same as olurdu; the same tek başına eksik kalır.",
  17: "stories sayılabilir ve çoğul; fiil have been çoğul: Many of. Much sayılamayana gelir. Each ve Every tekil ister (Each of ... has). Whole of olmaz. of'tan sonraki ismi ve fiili kontrol et.",
  18: "Gökyüzü teleskop kullanılamayacak kadar PARLAK, bu yüzden taşındı: too + sıfat + for sb to do. so bright that olurdu; so ... for to kalıbı yok. bright enough tersini söyler: yetecek kadar parlak.",

  // Cloze
  19: "Öğrenci bir robot GELİŞTİRİYOR: is developing a robot. Sonra \"his invention\" diyor. concerning: ilgili, existing: var olan, retreating: geri çekilen, causing: neden olan; robota uymaz.",
  20: "a robot THAT is able to ...: robotu niteleyen ilgi zamiri, özne yerinde. whose arkasından isim ister. whichever ve whatever: hangisi olursa. how ilgi zamiri değil.",
  21: "BAŞKA basit işler: other + çoğul isim (tasks). another tekil ister. every tekil. much sayılamayan. anything arkasından isim almaz. other ve another farkını isim çoğul mu, ona bakarak bul.",
  22: "Ucuz, ÇÜNKÜ hurdalardan yaptı: because + cümle. Ucuzluğun sebebi. despite arkasından isim ister ve zıtlık bildirir. whereas ve while karşılaştırma, however cümle başında zıtlık.",
  23: "once = -ince, bir zaman bağlacı; ana cümle gelecek (will go on sale). Zaman bağlacından sonra will gelmez; bitmiş bir iş için has produced. D'deki will have produced zaman bağlacından sonra kullanılmaz.",

  // Cümle tamamlama
  24: "\"..., as = çünkü dün ödünç almaya kütüphaneye gitti\": demek ki kitabı VAR OLMALI: must have, güçlü çıkarım: B. A bulamadı der; kütüphaneye gitmesi bulamamayı kanıtlamaz. one = a copy.",
  25: "\"for people WHO ...\": kişiyi niteleyen yan cümle: bulaşık yıkamaktan nefret edenler: A. Ekmekten kâse, kâse de yenince bulaşık çıkmıyor. C which kâseyi niteler ama people'dan sonra gelmiş olur. B where yer ister.",
  26: "When + past simple (collapsed) ana cümle de geçmiş ister: suyun seviyesi çok yüksekti: B. A ve D present perfect; geçmişte bitmiş bir anla uyuşmaz. C şimdiki zaman. E \"both end parts\" yapı ve zaman tutmuyor.",
  27: "Oyun yazmayı bıraktı, büyük güldürü ustalarını İNCELEYEBİLMEK İÇİN: so that + could, amaç. gave up geçmiş, could uyumlu. D has used şimdiye bağlanıyor. C karısı destekleyebildiği HALDE der; mantık ters.",
  28: "had looked = önce birçok yere baktı; SONRA birini seçti: before she finally chose: D. Geçmişin geçmişi ile geçmiş sırası. finally de bunu destekliyor. A ve E şimdiki zaman, had looked ile uyuşmaz.",
  29: "\"nobody inside IT is likely to be hurt\": genel bir gerçek, birinci tip koşul: If + geniş zaman; it = a car: D. A ve C geçmiş zaman; is likely ile uyuşmaz. B'de inside it'in gönderdiği tekil araç yok.",
  30: "wish + geçmiş zaman = şimdiki bir dilek: were given better clothing: C. wish'ten sonra geniş zaman (A, D) ya da can (E) gelmez; could olmalıydı. B haven't committed; geçmiş pişmanlık hadn't committed ister.",
  31: "\"Onur espressonun o kadar küçük olduğunu BİLMİYORDU\", ta ki garson getirene KADAR: Until: A. didn't know + until = getirince öğrendi. C as soon as \"bakar bakmaz\" bilmiyordu der; mantık ters. D ve E zaman uyumsuz.",
  32: "succeed IN + -ing: succeeded in beating: E. Kalıbı bilmek yeter. A'da in eksik. B ve C'de to ya da yalın fiil var; succeed to doğru değil. D his dream bir isim; succeeded in his dream olurdu.",

  // Soru bulma
  33: "Cevap \"Bazen, ama asla BİLEREK değil\": sıklık ve kasıt soruluyor: telefonun sinemada açık kalıyor mu? C. D sıklık soruyor ama \"intentionally\" kuzeni ziyarete uymaz. A neden sorusu; bazen ile cevaplanmaz.",
  34: "Cevap \"Emin değilim, ama Serkan biraz önce ONU kullanıyordu\": tekil bir eşyanın YERİ soruluyor: kalemim nerede? A. B gözlük çoğul; them gerekirdi. D izin sorusu; \"emin değilim\" uymaz.",
  35: "Cevap \"Onun YANLIŞ YÜZÜNE bakıyorsun\": iki yüzü olan bir nesne: kartvizitte neden e-posta yok? B. Adres arka yüzde. A otobüsün tarafı; bakmakla ilgisi yok. D ayna, yüzü yok.",
  36: "Cevap \"Yalnızca BİR KEZ, çocukken\": hiç ... oldu mu, kaç kez: kutup ayısı gördün mü? D. Have you ever deneyim sorar. B ne zaman başladın; bir kez cevabı uymaz. A ilk anı, C özlem.",

  // Çeviri
  37: "\"According to world tourism experts\" = uzmanlarına GÖRE; \"one of the most rapidly developing\" = en hızlı gelişen ülkelerden BİRİ: C. B \"ileri sürmektedir\" ve \"en\" yok. E \"kesin gözüyle\" ekliyor. D en gelişmiş diyor.",
  38: "\"Because he regretted\" = pişman olduğu İÇİN; \"swore never to\" = asla yazmamaya YEMİN ETTİ: A. B yemini \"hiç imzalamamıştır\" diye olguya çeviriyor. C sırayı ters çeviriyor. D ve E yemini atıyor.",
  39: "Ara söz \"a language spoken mostly in only one village\" Palenquero'yu niteler; yüklem \"faces the threat\": B. A ve E yüklemi \"konuşulan bir dildir\" yapıyor. D sebep kuruyor. C dili çoğullaştırıyor.",
  40: "Özne \"turistin ziyaret ettiği ... Şatosu\" = Castle, which tourists visit; yüklem \"esin kaynağı olmuştur\" = inspired: A. B özneyi turistler yapıyor. E esin yönünü ters çeviriyor. C ve D esini atıyor.",
  41: "\"Deprem SONRASINDA ... enkaz ORTAYA ÇIKMIŞTIR\" = After an earthquake, a shipwreck emerged: E. A \"spotted\" görüldü der. B özneyi deprem yapıyor. C resifi buluyor. D \"deprem olmasaydı\" koşulu ekliyor.",
  42: "\"BAZI eserlerinde ... etkisi VARDIR\" = In some works, there is the influence: B. A ve D \"all\" diyor. C \"later paintings\". E genel olarak tabloları diyor. Niceleyiciler (some, all) çeviride atlanmaz.",

  // Paragraf
  43: "\"Rubingh READ an Enki Bilal STORY and brought the concept to life\": Bilal öykü yazarı: D. fiction = kurgu. A ona yap dedi, B hayranı, C 2003'te yenildi; metin yalnızca öyküsünün okunduğunu söylüyor.",
  44: "\"the sport PROVES that a boxer CAN ALSO be smart\": genelde boksörler zeki sanılmaz: B. Bir şeyi kanıtlamak, ters bir inanç olduğunu ima eder. A satranç daha zor, C yalnızca Almanya; yok.",
  45: "\"if the opponent's 12 minutes of TOTAL chess time runs out\": E. A eşit antrenman ve B zihin daha önemli; metin ikisi de önemli der. C nakavt daha olası, yok. D okumayı Rubingh yapmış.",
  46: "Kışın oteller \"further SEASONAL advantages such as FREE breakfasts\" sunuyor: yazın kahvaltı ücretli: A. seasonal = yalnızca o mevsime. C rezervasyon, E park; metinde yaz bilgisi yok.",
  47: "\"it seems NOBODY visits Chicago WITHOUT taking a picture of Cloud Gate\": çok ziyaretçi gelir: D. A tersine herkes fotoğraf çekiyor. B tekneler kışın çalışmıyor. C ve E metinde yok.",
  48: "\"may sound pretty dull, but is QUITE THE OPPOSITE\": müze görülmeye değer: C. Yazarın kişisel yargısı \"but\" sonrasında. A soğuktan kaçın, D park abartılı; tersine parka övgü var. B en iyi şehir, abartı.",
  49: "\"once students had learned how to FIND their own INFORMATION correctly, there was much LESS copying\": bilgiyi bulamadıkları için kopyalıyorlar: E. D yalnızca bir öğretmenin örneği. C hiç düşünmediler, ters.",
  50: "\"ALREADY OVERWORKED teachers\": işlerine çok zaman harcıyorlar: E. A en çok iyi öğrenci kopyalar demiyor. B kolayca bulur der; iyi öğrencide araştırma gerekir. C ve D metinde yok.",
  51: "Zayıf öğrencide yazım biçimi değişir, kolay fark edilir; iyi öğrencide öğretmen araştırmak ZORUNDA: kopyayı daha iyi gizliyorlar: B. A öğretmene yardım, D kopya verme; metinde yok.",
  52: "\"hundreds are NOMINATED by the GENERAL PUBLIC each year\": sıradan Amerikalılar film öneriyor: A. average Americans = general public. B yalnızca 475 iyi film, abartı. D kaybolan filmler kurulun değil.",
  53: "\"more are being LOST with each passing year\": yakında daha az eski film kalacak: C. A kayıt 20. yüzyıl filmi az içerecek demek yok. E seçimi durdurmak, yok. Süren bir kaybı geleceğe taşı.",
  54: "\"this film had a TREMENDOUS INFLUENCE on later filmmaking\": sinema tarihinde önemli bir film yaptı: C. A tek filmi var, kesin değil. E ilk filmi, yok. D \"legendary\" yönetmeni niteler, efsane çekmesini değil.",
  55: "\"After the book's publication, Gaboriau gained a HUGE FOLLOWING\": bir dönem çok popülerdi: E. C üç romanda Lecoq var, toplam üç değil. A yazmayı bıraktı, yok; ilgi azaldı. B ve D tanışıklık, yok.",
  56: "\"the success of the Holmes stories led to a DECLINE of interest in Monsieur Lecoq\": Doyle daha popüler oldu: B. A Lecoq'u kullanmadı, karakterden esinlendi (drawn on). C beğenmedi, ters. E ünlü yapmadı.",
  57: "\"He has been described as the Edgar Allan Poe of France\": Poe'ya bir yönden BENZİYORDU: E. D aynı ülkeden diyor; \"of France\" demek Poe'nun Fransız OLMADIĞINI gösterir. A, B ve C ilişki kuruyor, yok.",
  58: "\"brain imaging studies show that NO AREA of the brain is completely INACTIVE\": beynin her yerini kullanırız: A. D efsanenin kendisi. B daha az su iç, yalnızca çok fazlası tehlikeli. C meyve suyu yeterli, daha çok değil.",
  59: "\"Some are completely untrue and HAVE BEEN PROVEN so, while others simply have NO EVIDENCE\": hepsi yanlışlığı kanıtlanmış değil: C. not all ile some ... others eşleşiyor. D zarar, E halk; ayrım bu değil.",
  60: "\"drinking HUGE amounts of water CAN BE DANGEROUS\": D. may put at risk = can be dangerous. A beyin hasarı, yok; beyin başka efsane. E etkisiz der, ters. C kafeinden iyi, yok.",

  // Anlamca en yakın cümle
  61: "Altı ay sonra İLK KEZ aradım ama numarayı HÂLÂ hatırlıyordum = yarım yıldır aramamıştım, numarayı unutmamıştım: D. E \"ilk kez altı ay önce aradım\" diyor; anlam değişir. B şimdiki zaman. A ve C sebep kuruyor.",
  62: "Son maçı KAYBETTİ ama ligi YİNE DE kazandı: A, came top = won the league. B \"had lost\" ile hayalî koşul yapıyor. C ve D son maçı kazandı diyor, ters. E son rakip hariç hepsini yendi diyor; fazla bilgi.",
  63: "İkinci tip koşul gerçeğin TERSİDİR: broşürler okunaklı DEĞİL, bu yüzden YENİDEN basıyoruz: B. E \"okunmazsa basılırdı\" diye yine hayalî yapıyor. A, C ve D okumayı konu ediyor; okunaklı değil okunmak.",
  64: "Etiket soru \"..., is it?\": bozuk olan fare senin değil, değil mi = bozuk fare senin mi? D. Konuşan sahibini soruyor. A hangisi bozuk, B kimde, C kimin; hepsi bilinmeyeni değiştiriyor. E iki ayrı fare diyor.",

  // Paragraf tamamlama
  65: "Sonra \"INSTEAD, it is caused by the very PROCESS of shopping\": önce zevkin artık ÜRÜNDEN gelmediği söylenmeli: C. no longer ile instead eşleşiyor. B ve E reklam ve kredi; instead ile çelişir. D gereksiz alım.",
  66: "Sonra \"THEY felt it insulted THEIR NATION'S history\": they kim? Bir ulus: İngiliz eleştirmenler: B. Kral Arthur İngiliz efsanesi. C ve D olumlu; insult ile çelişir. A ve E kitabın içeriği; they için kişi yok.",
  67: "Sonra \"The family brought Karsch to HIM to PROVE she was the poet\": him kim, neyi kanıtlıyorlar? İnanmayan bir akraba: D. A ve B kanıtlama gerektirmez. C ve E konuyu kaydırıyor, him için erkek yok.",
  68: "Soru \"pişman mısın?\", sonra \"WHY? Because işim büyüleyici ve doyurucu\": cevap HAYIR, doğru seçim: B. C pişmanım diyor; sonraki övgüyle çelişir. D emin değilim, A ve E soruya cevap değil.",

  // Durum
  69: "Teklife TEŞEKKÜR ediyorsun ama kitabın neden UYGUN OLMADIĞINI nazikçe anlatıyorsun: cevaplar işaretli, kendim çalışamam: A. D ve E kırıcı. B arkadaşın yanlışları, C eski kitap sevmem; asıl sebep cevaplar.",
  70: "Margarin yok, yağmurda dükkâna giden yok ama keki de bırakmak istemiyorsun: bir ÇÖZÜM: komşuya soralım: C. A kekten vazgeçiyor. B ve D dükkâna gitmek. E suçlama, çözüm değil.",
  71: "10 lira var, kapıya kadar gitmek istiyorsun, şoföre adresi ve paranı söyledin: YETER Mİ diye soruyorsun: E. B şoför kabul etmiş gibi teşekkür ediyor; daha sormadın. A para üstü, C ve D konudan sapıyor.",
  72: "Arkadaşı SAKİNLEŞTİR ama ÇALIŞMAYA devam et: kibarca, yarın konuşalım mı: A. C ve E kızdırır. D çalışmayı bırakıyor. B pazarlık; sakinleştirmez. Durum sorusunda iki koşulu birden sağlayanı seç.",

  // Diyalog
  73: "Cleo \"ÇOĞU, onun zamanından bugüne KAYBOLDU\" diyor: Thalia bu kadar çok oyunsa neden yalnızca yedi tane buluyorum demiş: E. lost sayının azlığını açıklar. B ve C sayıyla ilgisiz.",
  74: "Timothy \"EVET, ama İŞE YARAMIYOR GİBİLER\" diyor: they = ilaçlar: ilaç aldın mı? B. Yes, but ve they çoğul bir şey ister. C müzik tekil. A ve E iyileşmeyi soruyor; they ile bağlanmaz.",
  75: "Arnold \"O HALDE iki dakikalığına alabilirsin\" diyor: Dawn kısa bir iş söylemiş: yalnızca maç sonuçlarına bakacağım: C. In that case koşulu ister. D ne kadar okuyacaksın diye sorar; cevap ona uymaz.",
  76: "Justin \"Muhtemelen SYLVIA'NINKİ, en mantıklısı o\" diyor: iki öğütten HANGİSİNE uyacaksın: A. whose = kimin öğüdü; Sylvia's buna cevap. B ne önerdiler, C Sylvia'dan aldın mı; cevap uymaz.",

  // Anlatım bütünlüğü
  77: "Bir olay: I köpekbalığını görüp panik, II vurmaya başladılar, IV cankurtaran gördü, V kurtardı. III köpekbalıklarının 400 milyon yıldır var olduğu; olayın akışını kesiyor. IV'teki what was going on II'ye bağlı.",
  78: "Manet'in tablosu: I kalabalık, II arkadaşları, III Baudelaire'i görebilirsin, V boş zaman konulu ilk tablo. IV şairin ölümüne üzülmesi; therefore ile bağlanmış ama tablodan değil kişiden söz ediyor.",
  79: "Oprah'ın Kitap Kulübü: I ne olduğu, II ilk kitapla başladı, IV o yıldan beri sürdü, V popülerliği. III ilk kitabın çok satanlara girmesi; kulüpten kitaba geçiyor, IV'teki it ise kulübe gönderme yapar.",
  80: "Chichewa dilinin tarihi: I kökeni, III sömürge döneminde yaşadı, IV resmî dil, V kültürün parçası. II Malavi adının kökeni; dilden söz etmiyor. III'teki it ancak I'deki dile bağlanabilir.",
};

const of = (test: string, why: Record<number, string>) => Object.entries(why).map(([n, w]) => [`${test}-${n}`, w] as const);
export const WHY = new Map<string, string>([...of("d1", DENEME_1), ...of("d2", DENEME_2), ...of("d3", DENEME_3), ...of("d4", DENEME_4), ...of("d5", DENEME_5), ...of("d6", DENEME_6), ...of("d7", DENEME_7), ...of("d8", DENEME_8), ...of("d9", DENEME_9), ...of("d10", DENEME_10), ...of("d11", DENEME_11), ...of("d12", DENEME_12), ...of("d13", DENEME_13), ...of("d14", DENEME_14), ...of("d15", DENEME_15), ...of("d16", DENEME_16), ...of("d17", DENEME_17), ...of("d18", DENEME_18), ...of("d19", DENEME_19), ...of("d20", DENEME_20), ...of("d21", DENEME_21), ...of("d22", DENEME_22), ...Object.entries(KONU)]);
