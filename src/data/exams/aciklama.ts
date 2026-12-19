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

const of = (test: string, why: Record<number, string>) => Object.entries(why).map(([n, w]) => [`${test}-${n}`, w] as const);
export const WHY = new Map<string, string>([...of("d1", DENEME_1)]);
