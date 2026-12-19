// YDS'nin 10 soru tipi, sınavdaki sırayla. Yazım biçimi temel.ts ile aynı; ek olarak:
// ~ paragraf ya da diyalog satırı (sonraki sorular bu metni kullanır)   ? soru @ konu
// Anlatım bütünlüğünde + satırı konu dışı cümlenin numarasıdır
export const TIP = `
# kelime | Kelime bilgisi
> Cümle bir yapboz, boşluk da eksik parçadır. Eksik parçanın şeklini yanındaki parçalar belli eder. Önce boşluğun şekline bak, sonra seçeneklere. Seçeneklere önce bakarsan beş parça da sana uygun görünür.
## İpucu cümlenin içindedir
Cümle, boşluktaki kelimeyi çoğu zaman bir kez daha, başka kelimelerle söyler. Sen o ikinci söyleyişi ararsın.
*The lake is so ---- that you can see the stones at the bottom.*
Dipteki taşlar görünüyor. Demek ki göl berrak: *clear*. Boşluğu aslında *you can see the stones* doldurdu.
## İpucunu gösteren işaretler
| İşaret | Boşluk için ne söyler? |
| *because, since, as, so* | Öteki tarafın sebebi ya da sonucu |
| *although, but, despite* | Öteki tarafın tersi |
| *and*, virgül | Öteki kelimeye benzeyen, aynı yöndeki bir kelime |
| *by* + -ing | Bu işin nasıl yapıldığı; ne yapıldığını ele verir |
| *such as, for example* | Boşluktakinin örnekleri |
## Artı mı, eksi mi?
Kelimeyi bilmesen de yönünü bul. Boşluk iyi bir şey mi (+), kötü bir şey mi (-)? Yönü uymayan seçenekleri sil. Beş seçenek çoğu zaman ikiye iner.
*Despite its ---- appearance, the spider is harmless to people.*
*harmless* iyi (+), *despite* ters çevirir. Boşluk kötü (-): *frightening*.
## Sınavda nasıl düşünürsün?
1. Seçenekleri elinle kapat. Cümleyi oku ve boşluğa kendi Türkçe kelimeni koy.
2. O kelimeyi sana söyleten parçanın altını çiz. Altını çizemiyorsan henüz anlamamışsındır, yeniden oku.
3. Seçenekleri aç. Kendi kelimene en yakın olanı seç.
4. Bilmediğin kelimeyi hemen işaretleme, hemen de silme. Önce bildiklerini ele.
5. Boşluktan sonraki küçük kelimeye bak. *rely* yanında *on*, *capable* yanında *of* ister.
6. Soru başına en çok yarım dakika ver. Kelimeyi bilmiyorsan bakmak onu öğretmez, geç.
! Konuyla ilgili diye seçme. Deniz cümlesinde *wave* görünce ona atlamak en sık düşülen tuzaktır. Konu değil, cümlenin mantığı seçer.
? The instructions were so ---- that even a child could put the toy together in a few minutes. @ Sıfat
+ straightforward
- ambiguous
- lengthy
- obsolete
- demanding
= İpucu "even a child could": çocuk bile yapıyorsa yönerge kolay ve nettir. ambiguous: belirsiz, lengthy: uzun, obsolete: modası geçmiş, demanding: zorlayıcı.
? Because the old bridge could no longer ---- the weight of modern lorries, it was closed to heavy traffic. @ Fiil
+ bear
- gain
- measure
- exceed
- reduce
= Ağır araçlara kapatıldıysa köprü ağırlığı taşıyamıyordur: bear. exceed: aşmak, gain: kazanmak, measure: ölçmek.
? The sudden ---- of the company surprised everyone, since it had reported record profits only a month before. @ İsim
+ collapse
- expansion
- triumph
- foundation
- reputation
= "surprised" ve "record profits" zıt yönü gösterir: kârlı görünen şirket çöktü. expansion ile triumph artı yönde, kimseyi şaşırtmazdı.
? The witness ---- remembered the colour of the car but could not say anything about the driver. @ Zarf
+ vividly
- hardly
- rarely
- falsely
- reluctantly
= "but could not say anything" ters tarafı gösterir: rengi çok iyi hatırlıyor. vividly: canlı biçimde. hardly ve rarely cümlenin yönünü bozar.
? Scientists have not yet been able to ---- the cause of the disease, although they have several theories. @ Fiil
+ determine
- cure
- prevent
- spread
- forget
= Elde yalnızca kuram var, kesin bilgi yok: sebep belirlenemedi. cure ve prevent hastalık konusuna yakın durur ama "the cause" ile kullanılmaz.
? Some birds build their nests on ---- cliffs, where very few predators can get to them. @ Sıfat
+ inaccessible
- fertile
- crowded
- gentle
- temporary
= "very few predators can get to them" boşluğun açıklamasıdır: ulaşılması zor. in + access + ible: ulaşılamaz.
? The government has decided to ---- the tax on electric cars in order to encourage people to buy them. @ Fiil
+ abolish
- impose
- double
- collect
- announce
= Amaç insanları almaya özendirmek. Bunun için vergi kaldırılır: abolish. impose ve double tam tersi etki yapar.
? We were about to leave the house when the guests finally ----, two hours later than expected. @ Phrasal verb
+ turned up
- broke down
- gave in
- set off
- ran out
= İki saat geç de olsa geldiler: turn up. break down: bozulmak, give in: boyun eğmek, set off: yola çıkmak, run out: tükenmek.
? There is a growing ---- among doctors that patients should take part in decisions about their own treatment. @ İsim
+ consensus
- shortage
- rivalry
- hesitation
- ignorance
= "that ..." bir görüş anlatıyor ve bu görüş doktorlar arasında yayılıyor: fikir birliği. Öteki isimler bir görüşü taşıyamaz.
? The two medicines are ---- effective; patients who took either of them recovered at the same speed. @ Zarf
+ equally
- barely
- formerly
- supposedly
- gradually
= Noktalı virgülden sonrası açıklamadır: ikisi de aynı hızda iyileştirdi. Demek ki eşit derecede etkili.

# gramer | Dil bilgisi
> Her dil bilgisi sorusu bir kilittir ve seçenekler beş anahtardır. Kilide bakmadan anahtar denemek vakit kaybettirir. Önce "bu hangi kilit?" diye sor: zaman mı, bağlaç mı, edat mı? Kilidi tanıyınca anahtarı seçmek kolaydır.
## Önce seçeneklere bak
Kelime sorusunun tersine, burada seçenekler sana konuyu söyler.
| Seçeneklerde ne var? | Konu | İlk bakacağın yer |
| Aynı fiilin zamanları | tense, passive | zaman sözcüğü, öteki fiil |
| *must, might, could have* V3 | modals | zaman ve kesinlik ipucu |
| *which, whose, where* | relative clause | boşluğun sağındaki ilk kelime |
| *although, because, unless* | bağlaç | iki cümlenin yönü |
| *despite, because of* ile karışık | bağlaç | ardından cümle mi, isim mi geliyor? |
| *in, on, at, for* | preposition | yanındaki fiil, sıfat ya da isim |
| *doing, to do, done* | gerund, infinitive, reduction | boşluktan önceki fiil, cümlede ana fiil var mı? |
| *few, much, another, those* | quantifier, pronoun | yanındaki isim sayılır mı, çoğul mu? |
## İki boşluk varsa işin kolaydır
Sınavda birçok soruda iki boşluk bulunur: *---- / ----*. İkisini birden çözmeye çalışma. Emin olduğun boşluktan başla, ona uymayan seçenekleri sil. Öteki boşluğa yalnızca kalanlarla bak.
## Sınavda nasıl düşünürsün?
1. Seçeneklere bak ve konunun adını koy: "Bu bir tense sorusu."
2. Yukarıdaki tablodan ilk bakacağın yere git.
3. Önce yapıya bak: bu seçenek buraya girebilir mi? Giremeyeni sil.
4. Sonra anlama bak: kalanlardan hangisi mantıklı?
5. Seçtiğin sözcükle cümleyi baştan oku. Takılmadan akıyorsa işaretle.
6. Soru başına en çok 45 saniye ver.
! Yalnızca anlama bakıp seçme. *despite* ile *although* Türkçede aynıdır ama biri isim, öteki cümle ister. Yapı kontrolü bir saniye sürer ve sınavda en çok orada puan kurtarır.
? The villagers ---- the well for centuries before a modern water system was installed. @ Tense uyumu
+ had been using
- have been using
- are using
- will have used
- use
= "before ... was installed" geçmişte bir nokta. Ondan önce yüzyıllarca süren iş: had been using. have been using bugüne uzanır, burada uzanmaz.
? The scientist, ---- research changed the way we treat burns, never received a prize. @ Relative clause
+ whose
- who
- whom
- which
- where
= Boşluğun sağında çıplak bir isim var: research. Kimin araştırması? Bunu yalnızca whose kurar.
? ---- the heavy snow, all the trains arrived on time. @ Zıtlık bağlacı
+ In spite of
- Although
- Because of
- Even though
- Due to
= Ardından isim geliyor: Although ve Even though elenir. Yön zıt, kar var ama trenler dakik: Because of ve Due to elenir.
? The factory was fined ---- pouring chemicals into the river. @ Preposition
+ for
- with
- from
- about
- against
= fine somebody for doing something: bir şey yüzünden ceza kesmek. Suçlama ve övme fiillerinde sebep çoğunlukla for ile gelir.
? The bank robber is believed ---- the country with a false passport last week. @ Passive
+ to have left
- to leave
- leaving
- having left
- to be left
= "is believed" bugün, "last week" geçmiş. Önce olan iş to have V3 ile gösterilir.

# cloze | Cloze test
> Cloze, delikli bir hikâyedir. Delikleri tek tek yamamaya çalışırsan hikâyeyi kaçırırsın. Önce hikâyenin ne anlattığını öğren, sonra deliklere dön. Delik küçüktür ama cevabı çoğu zaman bir önceki cümlededir.
## Beş delik, iki ayrı iş
Beş sorunun bir kısmı dil bilgisi, bir kısmı kelimedir.
• Dil bilgisi deliği: cevap boşluğun hemen yanındadır. Yandaki üç dört kelime yeter.
• Kelime ve bağlaç deliği: cevap bütün hikâyededir. Önceki ve sonraki cümleyi okumadan işaretleme.
## Hikâyenin yönünü tut
Metni okurken her cümleye bir ok koy: olumlu (+) ya da olumsuz (-). Bağlaç deliğinde bu oklara bakarsın.
• Oklar aynı yöndeyse *moreover, in addition, also*.
• Oklar ters yöndeyse *however, yet, on the other hand*.
• İkincisi birincinin sonucuysa *therefore, as a result*.
• İkincisi birincinin örneğiyse *for instance*.
## Sınavda nasıl düşünürsün?
1. Delikleri boş bırakarak metnin tamamını bir kez oku. Yarım dakika sürer.
2. Kendine tek cümleyle söyle: "Bu metin ... anlatıyor."
3. Önce dil bilgisi deliklerini doldur. Kolaydırlar ve metni açarlar.
4. Sonra bağlaç deliğine geç: önceki cümle ve sonraki cümle hangi yönde?
5. En sona kelimeleri bırak. Dolu delikler artık sana yardım eder.
6. Hepsi dolunca metni baştan bir kez oku. Bir metne en çok dört dakika ver.
! Zamanı bir cümleden değil, komşulardan oku. Bütün hikâye geçmişte anlatılıyorsa boşluğa present koymak için çok güçlü bir işaret gerekir.
~ Before the invention of the refrigerator, keeping food fresh was a serious problem. In cold countries, people (1) ---- ice from frozen lakes in winter and store it in special buildings. The ice was covered with straw, (2) ---- slowed down the melting. In the nineteenth century, ice became a profitable business and was even sent by ship to hot countries. (3) ----, not everyone could afford it. Most families still (4) ---- on older methods, such as drying or salting. It was only in the twentieth century that refrigerators became cheap enough (5) ---- in ordinary homes.
? (1) @ Modals
+ would cut
- are cutting
- have cut
- will cut
- had better cut
= Geçmişte tekrar tekrar yapılan iş: would + fiil. Bütün metin geçmişte, o yüzden present ve future elenir. "and store" da would'a bağlıdır.
? (2) @ Relative clause
+ which
- that
- what
- where
- whose
= Virgülden sonra ve ardından fiil geliyor: which. that virgülden sonra gelmez, what bir ismi ya da cümleyi etiketlemez.
? (3) @ Zıtlık bağlacı
+ However
- Therefore
- For instance
- Similarly
- In other words
= Önce: kârlı iş, sıcak ülkelere bile gidiyor (+). Sonra: herkesin gücü yetmiyor (-). Oklar ters: However.
? (4) @ Kelime bilgisi
+ relied
- insisted
- blamed
- wasted
- imposed
= Boşluktan sonra on var ve anlam "güvenmek, dayanmak": rely on. insist on "ısrar etmek", burada ısrar yok.
? (5) @ Fiil
+ to be used
- using
- to use
- having used
- used
= cheap enough + to. Buzdolabı kullanmaz, kullanılır: to be used.
~ Laughter is often thought of as a reaction to jokes. Studies of everyday conversation, however, (1) ---- a different picture. People laugh far more often (2) ---- they are with others than when they are alone, and most of the remarks that cause laughter are not funny at all. This suggests that laughter is mainly a social (3) ----. It shows others that we are friendly and that we belong to the same group. (4) ----, it can be difficult to laugh on purpose, and most listeners are quite good at (5) ---- real laughter from false laughter.
? (1) @ Kelime bilgisi
+ paint
- hide
- frame
- steal
- hang
= paint a picture: bir tablo çizmek, yani durumu göstermek. Hazır bir kalıptır. "however" yeni ve farklı bir bilgi geleceğini söylüyor.
? (2) @ Paralel yapı
+ when
- unless
- although
- so that
- whereas
= Cümlenin sonunda aynı kalıp yeniden geliyor: "than when they are alone". Karşılaştırmanın iki yanı aynı biçimde olur.
? (3) @ Kelime bilgisi
+ signal
- barrier
- duty
- conflict
- mistake
= Sonraki cümle açıklıyor: "It shows others that we are friendly". Başkasına bir şey gösteren şey işarettir: signal.
? (4) @ Ekleme bağlacı
+ Moreover
- Otherwise
- In contrast
- As a result
- Instead
= Gülme hakkında yeni bir bilgi ekleniyor. Önceki cümlenin sonucu ya da tersi değil: Moreover.
? (5) @ Fiil
+ distinguishing
- to distinguish
- distinguish
- distinguished
- be distinguished
= good at: at bir preposition, ardından -ing gelir. distinguish ... from ... kalıbı da cümlede duruyor.

# tamamlama | Cümle tamamlama
> Cümlenin yarısı verilmiş, öteki yarısı saklanmış. İkisi bir köprünün iki ayağıdır ve aradaki kiriş bağlaçtır. Kirişe bakınca öteki ayağın nerede olması gerektiğini bilirsin.
## Önce bağlaç, sonra seçenek
Bağlaç sana öteki yarının türünü söyler. Seçeneklere bakmadan önce "şimdi ne gelmeli?" sorusunu yanıtla.
| Verilen yarıda | Öteki yarıda aradığın |
| *Although, Even though, While* | beklenmeyen sonuç, ters yön |
| *Because, Since, As* | doğrudan sonuç |
| *If, Unless, Provided that* | koşula bağlı sonuç, zamanları eş |
| *so that, in order that* | amaç: -sin diye |
| *By the time, When, Until* | zamanca uyan iş |
| *so ... that* | aşırılığın sonucu |
## Üç süzgeç
Seçenekleri sırayla üç süzgeçten geçir:
• **Yapı:** Zamanlar uyuyor mu? *If it had rained* ardından *will* gelmez.
• **Konu:** Aynı şeyden mi söz ediyor? Yeni bir konuya atlayan seçenek düşer.
• **Mantık:** Bağlacın istediği yön mü?
## Sınavda nasıl düşünürsün?
1. Verilen yarıyı oku, bağlacı daire içine al.
2. "Şimdi ... gelmeli" cümlesini içinden kur.
3. Yapı süzgeciyle iki üç seçeneği sil. Bu en hızlısıdır.
4. Kalanlarda zamirlere bak: *it, they, this* verilen yarıda kimi gösteriyor? Gösterecek kimse yoksa seçenek düşer.
5. Seçtiğin yarıyla cümleyi baştan oku ve Türkçeye çevir.
6. Soru başına en çok 75 saniye ver.
! Doğru bilgi içeren seçenek, doğru seçenek demek değildir. Güneş hakkında doğru bir cümle, *although* istediği yönü vermiyorsa yanlıştır.
? Although the actor had never worked in the theatre before, ----. @ Zıtlık bağlacı
+ his first performance on stage was highly praised by the critics
- he did not know how to speak in front of a live audience
- the theatre had been built in the early nineteenth century
- he was extremely nervous on the opening night of the play
- he had always preferred watching films to reading novels
= Deneyim yok (-), although ters yön ister (+): çok beğenildi. Bilmemesi ve gergin olması beklenen sonuçtur, zıtlık kurmaz.
? ----, the rescue team had to wait until the next morning to continue the search. @ Sebep-sonuç bağlacı
+ Since it was too dark to see anything on the mountain
- Although the weather was getting worse every minute
- Unless the missing climbers had sent them a message
- So that they could find the climbers before the night
- Even if the helicopter could land near the camp
= Ana cümle bir sonuç: sabaha kadar beklemek zorunda kaldılar. Sebep gerek: hava karanlık. Havanın kötüleşmesi de beklemeyi açıklardı ama başında although var.
? If the museum had been informed about the fake painting earlier, ----. @ Koşul bağlacı
+ it would not have paid such a high price for it
- the experts will examine it in their laboratory
- the real one is kept in a private collection
- it has already returned the painting to its owner
- many visitors are going to ask for their money back
= If + had V3 ardından would have V3 gelir. Bu tek kural öteki dört seçeneği siler.
? The new airport was built far from the city ----. @ Amaç bağlacı
+ so that residents would not be disturbed by the noise
- as if the planes were quieter than ever before
- unless more passengers started to use it
- whereas the old one had two runways
- until the government decides where to build it
= Uzağa kurmanın amacı soruluyor: sakinler rahatsız olmasın diye. so that + would kalıbı.
? By the time the farmers noticed the insects, ----. @ Tense uyumu
+ half of the crop had already been destroyed
- they will have lost most of their income
- the harvest begins at the end of summer
- new methods have been developed to fight them
- the weather is becoming warmer each year
= By the time + V2 ardından had V3: fark ettiklerinde iş bitmişti. Yalnızca bir seçenek geçmişten bir adım geride.
? The lake is so salty ----. @ Sebep-sonuç bağlacı
+ that almost no fish can live in it
- because no river flows out of it
- as it is located below sea level
- than any other lake in the region
- if tourists swim in it every summer
= so + sıfat bir eş bekler: that. Aşırı tuzlu, sonuç olarak balık yaşamıyor.
? Not until the letters were translated ----. @ Inversion & conditionals
+ did historians understand how important they were
- historians understood how important they were
- nobody had paid any attention to them
- which had been found in an old wooden box
- they were kept in the library of the university
= Not until başta olunca ana cümle devrik gelir: did historians understand. Düz sıralı seçenekler elenir.
? What surprised the researchers most ----. @ Noun clause
+ was how quickly the plants adapted to the new climate
- how quickly the plants adapted to the new climate
- which the plants adapted to the new climate quickly
- that the plants had adapted to the new climate quickly
- they did not expect the plants to adapt so quickly
= Verilen parça bütünüyle öznedir ve cümlenin ana fiili eksiktir. Fiille başlayan tek seçenek was.
? While most cats try to stay away from water, ----. @ Zıtlık bağlacı
+ some breeds actually enjoy swimming
- they can see very well in the dark
- it is necessary for all living creatures
- dogs were domesticated much earlier
- they spend most of the day sleeping
= While burada "oysa": çoğu kedi sudan kaçar, bazıları sever. Karşılaştırma aynı konuda, su konusunda olmalı.
? Children who are read to regularly ----. @ Cümlenin iskeleti
+ tend to learn new words more easily than others
- whose parents enjoy spending time with them
- when they are old enough to go to school
- to have a better understanding of the world
- reading becomes one of their favourite activities
= "who are read to regularly" bir vagon. Özne Children, ana fiil yok. Çekimli fiille başlayan tek seçenek tend.

# ceviri | Çeviri
> Çeviri sorusunda yazar olma, gümrük memuru ol. Bavuldaki her eşya öteki tarafa geçmeli: ne eksik ne fazla. Bir eşya kaybolmuşsa ya da fazladan bir eşya konmuşsa o seçenek geçemez.
## Bütün cümleyi çevirme, yüklemi yakala
En hızlı yol ana yüklemdir. İngilizcede öznenin yanında, Türkçede cümlenin sonundadır. Önce yalnızca onu karşılaştır. Çoğu zaman iki üç seçenek tek bakışta düşer.
*Experts have warned that the ice is melting faster than expected.*
Ana yüklem "uyardı / uyarmıştır". "uyaracak", "uyarılmıştır", "eriyor" ile biten seçenekler hemen silinir.
## Kontrol listesi
| Neye bakarsın? | Örnek tuzak |
| Ana yüklemin zamanı | *will* yerine geniş zaman |
| Etken mi, edilgen mi | *was found* yerine "buldu" |
| Kesinlik | *may* yerine "kesinlikle" |
| Miktar | *most* yerine "bütün" |
| Bağlaç | *although* yerine "için" |
| Karşılaştırmanın yönü | A > B yerine B > A |
| Kim kime | özne ile nesnenin yer değiştirmesi |
## Türkçeden İngilizceye
Türkçe cümle ters dizilir. Önce sondaki yüklemi, sonra özneyi bul. "-en, -an, -diği" ekli parçalar vagondur ve İngilizcede isimden sonra *who, which, that* ile gelir.
## Sınavda nasıl düşünürsün?
1. Ana yüklemi bul: zamanı ne, etken mi, edilgen mi?
2. Yalnızca buna bakarak seçenekleri ele.
3. Özneyi karşılaştır: işi yapan aynı kişi mi?
4. Kalan iki seçeneği yan yana koy ve yalnızca farklı oldukları yeri bul. Cevap o farktadır.
5. O farkı asıl cümlede ara ve karar ver.
6. Soru başına en çok 90 saniye ver.
! Kulağa en güzel gelen çeviri doğru olan değildir. Anlamca yakın ama yapısı başka bir cümle, çeviri sorusunda yanlıştır.
? The number of people who travel by train has risen considerably since the new line was opened. @ İngilizce → Türkçe
+ Yeni hat açıldığından beri trenle seyahat eden insanların sayısı önemli ölçüde arttı.
- Yeni hat açıldığında trenle seyahat eden insanların sayısı önemli ölçüde artacak.
- Trenle seyahat eden insanların sayısı önemli ölçüde arttığı için yeni bir hat açıldı.
- Yeni hat açıldığından beri insanların çoğu trenle seyahat etmeyi tercih ediyor.
- Yeni hattın açılması, trenle seyahat eden insanların sayısını biraz artırdı.
= Yüklem has risen: "arttı". since: "-den beri". İkinci seçenek geleceğe, üçüncüsü sebebe kaydırmış; "çoğu" ve "biraz" asıl cümlede yok.
? Unless the two sides change their attitude, the talks may end without any result. @ İngilizce → Türkçe
+ İki taraf tutumunu değiştirmedikçe görüşmeler sonuçsuz kalabilir.
- İki taraf tutumunu değiştirirse görüşmeler sonuçsuz kalabilir.
- İki taraf tutumunu değiştirmediği için görüşmeler sonuçsuz kaldı.
- İki taraf tutumunu değiştirmedikçe görüşmeler kesinlikle sonuçsuz kalacaktır.
- Görüşmeler sonuçsuz kalmasın diye iki taraf tutumunu değiştirebilir.
= unless: "-medikçe". may: "-ebilir". Dördüncü seçenek yalnızca kesinlikte ayrılıyor: may yerine "kesinlikle".
? The painting, which was thought to be a copy, turned out to be the work of a famous artist. @ İngilizce → Türkçe
+ Kopya olduğu sanılan tablonun ünlü bir ressamın eseri olduğu ortaya çıktı.
- Ünlü bir ressamın eseri olduğu sanılan tablonun kopya olduğu ortaya çıktı.
- Ünlü ressam, kopya sanılan tablonun kendi eseri olduğunu ortaya çıkardı.
- Tablonun kopya olup olmadığı, ünlü bir ressam tarafından ortaya çıkarıldı.
- Kopya olduğu sanılan tablo, aslında ünlü bir ressamın eserine çok benziyordu.
= İki vagonu yerinde tut: sanılan şey kopya, gerçek olan ünlü ressamın eseri. İkinci seçenek ikisinin yerini değiştirmiş.
? Araştırmacılar, balinaların birbirleriyle nasıl iletişim kurduğunu yıllardır anlamaya çalışıyor. @ Türkçe → İngilizce
+ Researchers have been trying for years to understand how whales communicate with each other.
- Researchers tried for years to understand how whales communicated with each other.
- Researchers have understood for years how whales communicate with each other.
- It took researchers years to understand how whales communicate with each other.
- Researchers are trying to understand why whales have communicated with each other for years.
= "yıllardır ... çalışıyor" geçmişte başladı ve sürüyor: have been trying. Son seçenek "yıllardır" sözünü balinalara bağlamış ve nasıl yerine why koymuş.
? Yağmur ormanlarında yaşayan türlerin çoğu henüz bilim insanları tarafından tanımlanmamıştır. @ Türkçe → İngilizce
+ Most of the species living in rainforests have not yet been described by scientists.
- Scientists have not yet described all of the species living in rainforests.
- Most scientists have not yet described the species that live in rainforests.
- Most of the species that have not been described by scientists live in rainforests.
- Most of the species living in rainforests will soon be described by scientists.
= Yüklem "tanımlanmamıştır": edilgen, have not yet been described. "çoğu" türlere ait; üçüncü seçenekte bilim insanlarına geçmiş. Dördüncü seçenek vagon ile yüklemin yerini değiştirmiş.
? Doktor, ilacı düzenli kullanmış olsaydı hastanın çok daha çabuk iyileşeceğini söyledi. @ Türkçe → İngilizce
+ The doctor said that the patient would have recovered much sooner if he had taken the medicine regularly.
- The doctor said that the patient would recover much sooner if he took the medicine regularly.
- The doctor said that the patient had recovered much sooner because he had taken the medicine regularly.
- The doctor told the patient to take the medicine regularly in order to recover much sooner.
- If the patient takes the medicine regularly, he will recover much sooner, said the doctor.
= "kullanmış olsaydı": geçmişe ait hayal, If + had V3, would have V3. İkinci seçenek "kullansaydı", son seçenek "kullanırsa" demek.

# paragraf | Paragraf
> Paragraf bir evdir, soru da "anahtar nerede?" der. Bütün evi ezberlemen gerekmez. Anahtarın hangi odada olduğunu bilmen ve o odaya gidip bakman yeter. Cevap her zaman evin içindedir, senin kafanda değil.
## Önce soruyu oku
Paragrafı okumadan önce dört sorunun kökünü oku, seçenekleri okuma. Böylece ne aradığını bilerek okursun. Sorular çoğu zaman metindeki sırayı izler: ilk soru başlarda, son soru sonlarda ya da bütünde.
## Doğru seçenek kılık değiştirir
Doğru seçenek metindeki cümleyi olduğu gibi söylemez. Aynı şeyi başka kelimelerle söyler.
| Metinde | Doğru seçenekte |
| *two-thirds of the neurons* | *most of the neurons* |
| *prices fell sharply* | *became much cheaper* |
| *is unable to fly* | *cannot fly* |
Metindeki kelimeleri aynen taşıyan seçenek çoğu zaman yemdir: kelimeler tanıdık, söylenen şey yanlıştır.
## Beş yanlış türü
• **Ters:** metnin söylediğinin tersi.
• **Fazla:** *all, only, always, never* ile abartılmış.
• **Yok:** doğru olabilir ama metinde geçmiyor.
• **Karışık:** A'ya ait bilgi B'ye verilmiş.
• **Dar:** ana fikir sorusunda yalnızca bir ayrıntı.
## Soru köküne göre ne yaparsın?
| Soru kökü | Ne istiyor? | Nereye bakarsın? |
| *According to the passage ...* | Ayrıntı | Anahtar kelimenin geçtiği cümle |
| *because, the reason ...* | Sebep | *because, since, due to* çevresi |
| *It can be understood / inferred ...* | Çıkarım | Bir cümle ve onun doğal sonucu, bir adım öteye gitme |
| *The passage is mainly about ...* | Ana fikir | İlk ve son cümle, bütün paragraf |
| *The author thinks / attitude ...* | Yazarın görüşü | *fortunately, however, should* gibi duygu sözcükleri |
## Sınavda nasıl düşünürsün?
1. Dört soru kökünü oku, her birinde bir anahtar kelimenin altını çiz.
2. Paragrafı bir kez, durmadan oku. Bilmediğin kelimede takılma.
3. Soruya dön, anahtar kelimeyi metinde bul. O cümleyi ve bir sonrakini dikkatle oku.
4. Cevabı kendi sözlerinle söyle, sonra seçeneklere bak.
5. Seçtiğin her seçenek için metinde parmağını bir cümleye koy. Koyamıyorsan o seçenek yanlıştır.
6. Ana fikir sorusunu en sona bırak. Öteki üçünü çözünce metni zaten öğrenmiş olursun.
7. Bir paragraf ve dört sorusuna en çok on dakika ver.
! Kendi bilginle yanıtlama. Bir seçenek gerçek hayatta doğru olabilir. Soru "doğru mu?" demiyor, "metin bunu söylüyor mu?" diyor.
~ For centuries, lighthouses were looked after by keepers who lived inside them, often with their families. The work was lonely and demanding. Keepers had to light the lamp every evening, keep it burning all night and clean the glass in the morning. In bad weather, a lighthouse on a rock could be cut off from the land for weeks, so keepers had to store enough food to last. During the twentieth century, electric lamps and automatic systems gradually made their job unnecessary, and today almost all lighthouses work without anyone living in them. Some have been turned into hotels or museums. Ships now find their way mainly with the help of satellites, yet many captains say that they still feel relieved when they see the light on the coast.
? According to the passage, keepers in some lighthouses had to store food because ----. @ Sebep
+ they could not always be reached when the weather was bad
- they were not allowed to leave the lighthouse at night
- their families did not live in the same building
- the food sold on the coast was too expensive
- they also had to feed the crews of passing ships
= Metin: "could be cut off from the land for weeks, so keepers had to store enough food". Seçenek aynı şeyi "could not be reached" ile söylüyor.
? It is stated in the passage that lighthouse keepers lost their jobs as a result of ----. @ Sebep
+ developments in technology
- a fall in the number of ships
- the poor conditions in lighthouses
- the opening of hotels and museums
- complaints made by ship captains
= "electric lamps and automatic systems gradually made their job unnecessary". Oteller sebep değil, sonradan yapılan kullanım: karışık türünden tuzak.
? It can be understood from the passage that captains today ----. @ Çıkarım
+ value lighthouses even though they no longer depend on them
- refuse to use satellites when they are close to the coast
- prefer to sail near lighthouses that have been turned into hotels
- think that lighthouses should have keepers again
- cannot find their way without seeing a light
= Son cümlenin iki yarısını birleştir: yolu uydularla buluyorlar, ama ışığı görünce rahatlıyorlar. Son seçenek ilk yarının tersi.
? The passage is mainly about ----. @ Ana fikir
+ how the role of lighthouses and their keepers has changed
- why families enjoyed living in lighthouses
- how satellites help ships to avoid accidents
- the best way of turning old buildings into hotels
- the dangers of working at sea in bad weather
= Metin eskiden başlayıp bugüne geliyor: değişim. Öteki seçenekler ya metinde yok ya da tek bir cümlenin konusu: dar.
~ Corals may look like plants, but they are in fact animals. Tiny algae live inside their bodies and provide them with most of their food as well as their bright colours. When the sea becomes too warm, the corals push these algae out and turn white, a process known as bleaching. A bleached coral is not dead. If the water cools down soon enough, the algae can return and the coral may recover. If the heat continues for many weeks, however, the coral starves. This matters far beyond the corals themselves. Although reefs cover less than one per cent of the ocean floor, around a quarter of all marine species depend on them at some stage of their lives. They also protect coasts from strong waves. Some scientists are now growing corals that can stand higher temperatures, but they warn that this can only buy time unless the warming of the oceans is slowed down.
? According to the passage, corals get most of their food from ----. @ Ayrıntı
+ the algae that live in their bodies
- the small fish that visit the reef
- plants that grow on the ocean floor
- other corals that have turned white
- the strong waves that reach the coast
= "Tiny algae live inside their bodies and provide them with most of their food". Anahtar kelime food seni doğrudan bu cümleye götürür.
? It is understood from the passage that a coral which has turned white ----. @ Çıkarım
+ can survive if the conditions improve in time
- has already been dead for several weeks
- no longer needs any food from algae
- will protect the coast better than before
- becomes stronger than other corals
= "A bleached coral is not dead. If the water cools down soon enough ... may recover." Seçenek: koşullar zamanında düzelirse yaşayabilir.
? The passage points out that coral reefs ----. @ Ayrıntı
+ support a large share of sea life although they cover a small area
- are found in nearly a quarter of the world's oceans
- cover a larger part of the ocean floor than scientists believed
- are visited by every marine species at some stage
- grow faster when the temperature of the water rises
= Yüzde birden az alan, türlerin yaklaşık dörtte biri. İkinci seçenek "a quarter" sayısını alıp yanlış yere koymuş: karışık. "every" ise fazla.
? What do the scientists think about growing corals that can stand higher temperatures? @ Yazarın görüşü
+ It is helpful, but it is not a permanent solution.
- It is the only way to stop the oceans from warming.
- It is useless because such corals cannot live in the sea.
- It is more harmful to the reefs than bleaching.
- It is too expensive to be carried out on a large scale.
= "this can only buy time unless ...": zaman kazandırır ama tek başına yetmez. Para konusu metinde hiç yok.
~ Teenagers are often accused of being lazy because they find it hard to get up in the morning. Research on sleep tells a different story. During the teenage years, the body clock shifts, so that young people do not begin to feel sleepy until late in the evening. Their need for sleep, on the other hand, hardly falls: most of them still require eight to ten hours a night. When school begins early, the result is a constant lack of sleep, which affects memory, mood and even safety on the road. Some schools have responded by starting later. Where this has been tried, students have generally slept longer rather than simply going to bed later, and fewer of them have missed their first lessons. Critics point out that a later start creates difficulties for working parents and for school buses. These are real problems, but they are problems of organisation, and it hardly seems fair to solve them at the expense of children's health.
? According to the passage, teenagers have difficulty in getting up early mainly because ----. @ Sebep
+ their body clock makes them feel sleepy later at night
- they need far more sleep than they did as small children
- they spend their evenings doing too much homework
- they do not enjoy the first lessons of the day
- their parents leave home early to go to work
= "the body clock shifts, so that young people do not begin to feel sleepy until late in the evening". İkinci seçenek yem: uyku ihtiyacı artmıyor, "hardly falls" yalnızca pek azalmıyor demek.
? It is stated in the passage that at schools which start later, students ----. @ Ayrıntı
+ are absent from their first lessons less often
- go to bed later than they used to
- get better marks in all of their subjects
- have more accidents on the way to school
- spend more time with their parents
= "fewer of them have missed their first lessons". İkinci seçenek ters: "rather than simply going to bed later". Notlar metinde geçmiyor: yok.
? It can be inferred from the passage that the author ----. @ Yazarın görüşü
+ is in favour of starting school later
- believes that teenagers are lazy
- thinks that working parents should help schools
- doubts the results of the research on sleep
- finds the critics' worries completely imaginary
= Son cümle: "it hardly seems fair to solve them at the expense of children's health". Yazar öğrenciden yana. "These are real problems" dediği için son seçenek elenir.
? Which would be the best title for the passage? @ Ana fikir
+ Why Teenagers Need a Later School Day
- How to Teach Children to Get Up Early
- The Problems of School Bus Drivers
- The Effects of Sleep on Memory
- Why Some Students Are Lazy
= Başlık bütün metni örtmeli: biyolojik sebep ve geç başlama önerisi. Servis ve bellek birer ayrıntı, tembellik ise metnin karşı çıktığı görüş.
~ The first public museums were very different from those we know today. When the British Museum opened in 1759, visitors had to apply for a ticket in advance, and they were led through the rooms in small groups with little time to look at anything closely. Museums were seen mainly as places where objects were kept and studied by experts. The idea that they should also educate and entertain ordinary people developed slowly. Today many museums measure their success by the number of visitors and spend large amounts of money on interactive displays. Not everyone welcomes this change. Some curators fear that screens and games draw attention away from the objects themselves. Others reply that an object in a glass case says very little to someone who does not already know its story. Both sides may be right: technology works best when it makes visitors look at the object again, not when it takes its place.
? According to the passage, visitors to the British Museum in its early years ----. @ Ayrıntı
+ were not free to walk around as they wished
- were mostly experts who studied the objects
- could stay in the rooms for as long as they liked
- had to wait for a long time at the entrance
- paid more than ordinary people could afford
= "they were led through the rooms in small groups with little time". Yönlendirilmek, serbest gezememek demektir. Para ve bekleme metinde yok.
? It is understood from the passage that the first museums ----. @ Çıkarım
+ did not regard teaching the public as their main duty
- tried to attract as many visitors as possible
- were opened in order to entertain ordinary people
- did not let experts study their collections
- had fewer objects than museums do today
= "The idea that they should also educate and entertain ordinary people developed slowly": başta bu görev öne çıkmıyordu. İkinci ve üçüncü seçenek bugünün müzesini anlatıyor: karışık.
? Some curators are worried about interactive displays because they think that ----. @ Sebep
+ visitors may pay less attention to the objects
- they are more expensive than glass cases
- they give visitors wrong information
- experts will no longer come to museums
- the number of visitors will fall
= "screens and games draw attention away from the objects". Seçenek: daha az dikkat edebilirler. Para geçiyor ama kaygının sebebi olarak değil.
? The author thinks that technology in museums ----. @ Yazarın görüşü
+ is useful as long as it leads people back to the object
- should replace objects that visitors find boring
- has made museums less popular than before
- is the best way to measure a museum's success
- should be used only by experts and curators
= Son cümle yazarın görüşüdür: "works best when it makes visitors look at the object again, not when it takes its place". as long as: koşullu destek.

# diyalog | Diyalog tamamlama
> İki kişi top oynuyor ve bir atışı görmedin. Topun nereden geldiğini ve nereye düştüğünü görürsen aradaki atışı bilirsin. Önceki cümle topun geldiği yer, sonraki cümle düştüğü yerdir.
## Asıl ipucu sonraki cümlede
Çoğu kişi yalnızca önceki cümleye bakar. Beş seçenek de önceki cümleye uyabilir. Onları ayıran, boşluktan **sonraki** cümledir.
*A: ---- / B: Since 2015.*
*Since 2015* "ne zamandan beri" sorusunun yanıtıdır. Demek ki A *How long have you ...?* demiş.
## Sonraki cümlenin söyledikleri
| Boşluktan sonra | Boşlukta ne var? |
| *Yes / No ...* | evet-hayır sorusu |
| *Because ...* | *Why* sorusu |
| *I agree, but ...* | bir görüş |
| *That's a good idea* | bir öneri |
| *I'm sorry to hear that* | kötü bir haber |
| *Really? I didn't know that* | şaşırtan bir bilgi |
## Sınavda nasıl düşünürsün?
1. Konuşmanın tamamını oku. İki kişi kim, ne konuşuyor?
2. Boşluktan hemen sonraki cümleyi bir daha oku ve sor: "Bu söz neye karşılık söylenir?"
3. Sonraki cümledeki *it, that, they* kimi gösteriyor? O şey boşlukta geçiyor olmalı.
4. Seçeneği koy ve üç cümleyi art arda oku.
5. Soru başına en çok bir dakika ver.
! Konuya uyan ama topu yanlış yere atan seçeneğe dikkat et. Seçenek güzel bir cümle olabilir; ardından gelen söz ona yanıt değilse yanlıştır.
~ Elif: I heard that you have started learning Japanese.
~ Can: Yes, about six months ago.
~ Elif: ----
~ Can: The writing, without a doubt. I still have to look up almost every character.
? Boşluğa gelecek cümle: @ Soru bulma
+ What do you find most difficult about it?
- Why did you decide to learn it?
- How often do you practise speaking?
- Have you ever been to Japan?
- Is your teacher from Tokyo?
= Can "The writing, without a doubt" diyor: en zor olanı seçiyor. Neden, ne sıklıkta ve evet-hayır soruları bu yanıtı almaz.
~ Anna: The city council wants to close the main street to cars.
~ Paul: I think it's a great idea. It will be much quieter and safer.
~ Anna: ----
~ Paul: That's what people said in other cities too, but the shops there actually started to sell more.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ Maybe, but the shop owners are afraid of losing their customers.
- You're right. I can't stand the noise of the traffic either.
- When will the council make its final decision?
- I usually go to work by bicycle, so it doesn't affect me.
- They should also plant some trees along the street.
= Paul "but the shops ... started to sell more" diyerek bir kaygıyı yanıtlıyor. Demek ki Anna dükkânların zarar edeceğini söylemiş.
~ Doctor: Your test results are fine. There is nothing to worry about.
~ Patient: That's good to hear, but I still feel tired all the time.
~ Doctor: ----
~ Patient: Five, sometimes six. I usually work on my computer until late.
? Boşluğa gelecek cümle: @ Soru bulma
+ How many hours do you sleep at night?
- How long have you been feeling like this?
- What time do you start work in the morning?
- How many cups of coffee do you drink after dinner?
- Do you take any medicine regularly?
= Yanıt bir sayı: beş, bazen altı. Ardından "until late" geliyor: konu uyku saati. Kahve sorusu da sayı ister ama geç saate kadar çalışmak onu açıklamaz.
~ Guide: We will meet here again at four o'clock. Please don't be late.
~ Tourist: ----
~ Guide: I'm afraid that's not possible. The last boat leaves at half past four.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ Could we have another hour? There is so much to see here.
- Thank you. We have had a wonderful day with you.
- Where is the best place to buy presents?
- Does the boat stop at the other island too?
- Don't worry. We'll be here before four.
= "that's not possible" reddedilen bir istek gösterir. Son vapur gerekçesi de süreyle ilgili: biraz daha zaman istemişler.
~ Deniz: Have you finished the book I lent you?
~ Ece: Not yet. To be honest, I nearly gave up after the first fifty pages.
~ Deniz: ----
~ Ece: I'm glad I didn't. Now I can't put it down.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ I know, it starts slowly, but it gets much better.
- Then you can give it back to me tomorrow.
- I have never read anything by this writer.
- You should have bought your own copy.
- Why don't you watch the film instead?
= "I'm glad I didn't" (vazgeçmediğime sevindim) ve "now I can't put it down": kitap sonradan güzelleşmiş. Deniz'in söylediği de bu.

# yakin | Anlamca en yakın cümle
> Aynı kişi başka bir gömlek giymiş. Gömlek değişir, kişi değişmez. Senden gömleğe değil, yüze bakman isteniyor. Kelimeler başka olabilir, söylenen şey aynı kalmalıdır.
## Değişebilenler ve değişemeyenler
Değişebilir: kelimeler, etken-edilgen, cümlenin sırası, bağlaç ile edat.
Değişemez: kim yaptı, ne zaman, ne kadar kesin, sebep mi zıtlık mı, hangisi daha çok.
## Sık kullanılan gömlekler
| Cümlede | Eşi |
| *Despite the rain, ...* | *Although it rained, ...* |
| *No one is as tall as him* | *He is the tallest* |
| *must have forgotten* | *It is almost certain that he forgot* |
| *needn't have come* | *He came, but it was unnecessary* |
| *Unless you hurry* | *If you don't hurry* |
| *It was not until 1990 that* | *only in 1990* |
| *can't have seen* | *It is impossible that he saw* |
| *the last person to lie* | *would never lie* |
## Sınavda nasıl düşünürsün?
1. Cümleyi en sade Türkçeyle söyle: kim, ne yaptı, nasıl bağlandı?
2. Bağlacı bul ve türünü yaz: sebep, zıtlık, koşul. Türü değişen seçeneği sil.
3. Kesinliğe bak: *may, must, probably*. Artan ya da azalan seçeneği sil.
4. Fazladan bilgi ekleyen seçeneği sil.
5. Kalan ikisini karşılaştır ve farkı asıl cümlede ara.
6. Soru başına en çok 90 saniye ver.
! Asıl cümleyle en çok ortak kelimesi olan seçenek çoğu zaman yemdir. Kelime ortaklığına değil, anlam ortaklığına bak.
? It was not until the old woman died that her neighbours learned how rich she was. @ Zaman
+ Her neighbours found out about the old woman's wealth only after her death.
- The old woman's neighbours had always known how rich she was until she died.
- The old woman became rich shortly before her death, as her neighbours learned.
- Her neighbours did not believe that the old woman was rich even after she died.
- The old woman did not want her neighbours to learn how rich she was when she died.
= not until ... that: ancak ölünce öğrendiler, yani only after. Son seçenek "istemedi" diye yeni bilgi ekliyor.
? The bridge can't have been built by the Romans, since the stones are much more recent. @ Modals
+ The age of the stones shows that it is impossible for the Romans to have built the bridge.
- The Romans were not able to build the bridge because they did not have suitable stones.
- The bridge was probably built by the Romans, but its stones were changed later.
- The Romans should not have used such stones when they built the bridge.
- Nobody knows whether the Romans built the bridge, although the stones are recent.
= can't have V3: yapmış olması imkânsız. Bu bir beceri değil, çıkarım; ikinci seçenek "yapamadılar" diyerek yetenek anlamına kaydırmış.
? The more the company spent on advertising, the fewer products it seemed to sell. @ Comparative
+ The company's sales appeared to fall as it increased its advertising budget.
- The company spent less on advertising because its products did not sell.
- The company sold more products when it spent more money on advertising.
- The company would have sold more products if it had spent more on advertising.
- The company stopped advertising, as it did not help to sell its products.
= Biri artarken öteki azalıyor: "fall as it increased". seemed ile appeared da eş. Öteki seçenekler yönü ya da sebep-sonuç sırasını değiştiriyor.
? Had it not been for the quick reaction of the pilot, all the passengers would have died. @ Conditionals
+ The passengers survived because the pilot reacted quickly.
- The passengers died although the pilot reacted quickly.
- The passengers might have survived if the pilot had reacted quickly.
- The pilot reacted so quickly that nobody understood the danger.
- The pilot reacted quickly, but he could not save all the passengers.
= Hayal cümlesini gerçeğe çevir: pilot çabuk davrandı, yolcular kurtuldu. if'li geçmiş hayalde gerçek hep tersidir.
? She is the last person who would reveal a secret. @ Kalıp
+ It is extremely unlikely that she would tell anyone a secret.
- She was the last person to learn the secret.
- She will finally tell everyone the secret.
- She told the secret after everyone else had done so.
- Nobody has ever told her a secret before.
= the last person who would: bunu yapacak en son kişi, yani yapmaz. "last" kelimesini sıra olarak okumak bu sorunun tuzağıdır.

# partamam | Paragraf tamamlama
> Paragraf bir zincirdir. Her halka bir öncekine ve bir sonrakine takılıdır. Bir halka çıkarılmış. Yeni halkanın iki ucu da tutmalı: önceki cümleye ve sonraki cümleye.
## Boşluğun yeri ne söyler?
| Boşluk nerede? | Ne aranır? |
| Başta | Hepsini örten genel cümle. İçinde *this, however, also* olmaz, çünkü önünde bir şey yok. |
| Ortada | İki yanı bağlayan cümle: örnek, zıtlık, sebep ya da dönüş |
| Sonda | Sonuç ya da özet; yeni konu açmaz |
## Küçük kelimeler büyük ipucudur
• *this problem, these animals, such methods*: önceki cümlede bir sorun, hayvan ya da yöntem geçmiş olmalı.
• *he, it, they*: ismi daha önce söylenmiş olmalı.
• *another, also, the second*: birincisi daha önce söylenmiş.
• *however, yet*: önceki cümle ters yönde.
Bu kelimeleri hem boşluktan sonraki cümlede hem de seçeneklerde ara.
## Sınavda nasıl düşünürsün?
1. Paragrafı boşluğu atlayarak oku, konuyu tek cümleyle söyle.
2. Boşluktan sonraki cümlenin başına bak. *This, They, Such* varsa neyi gösteriyor? Cevap onu söylemiş olmalı.
3. Boşluktan önceki cümleye bak: yön aynı mı sürüyor, dönüyor mu?
4. Seçeneğin iki ucunu da dene: önceki cümle + seçenek, seçenek + sonraki cümle.
5. Soru başına en çok iki dakika ver.
! Yalnızca önceki cümleye uyan seçenek yarım halkadır. Sonraki cümleyi okumadan işaretleme.
~ Some plants have developed unusual ways of spreading their seeds. The seeds of the dandelion are so light that the wind can carry them for kilometres. ---- They stick to an animal's fur and fall off somewhere far from the parent plant. In this way, plants manage to travel without moving at all.
? Boşluğa gelecek cümle: @ Örnek cümlesi
+ Others produce seeds that are covered with tiny hooks.
- Wind, however, can also damage young plants.
- Most people consider the dandelion a weed.
- Animals such as bears usually eat fruit in autumn.
- For this reason, gardeners water their plants in the evening.
= "They stick to an animal's fur": yapışan şey bir önceki cümlede geçmeli. Kancalı tohumlar yapışır. Others da Some ile eşleşir.
~ For a long time, stomach ulcers were blamed on stress and spicy food. In the 1980s, two Australian doctors claimed that the real cause was a kind of bacteria. ---- To prove his point, one of them drank a liquid full of the bacteria and became ill within days. In 2005, the two men were awarded the Nobel Prize.
? Boşluğa gelecek cümle: @ Karşıtlık cümlesi
+ At first, very few of their colleagues took the idea seriously.
- They had both grown up in the western part of the country.
- As a result, people stopped eating spicy food completely.
- Stress is one of the most common problems of modern life.
- The prize is given every year to scientists from many countries.
= "To prove his point" kanıtlama ihtiyacını gösterir: önce kimse inanmamış. Boşlukta inanmama olmalı.
~ ---- Bakers and bus drivers begin their day when most people are still asleep, while nurses and security guards may work through the night. Their bodies are awake at a time when they are programmed to rest. Over the years, this can lead to serious health problems.
? Boşluğa gelecek cümle: @ Giriş cümlesi
+ Not everyone works between nine in the morning and five in the afternoon.
- However, some of them find it hard to sleep during the day.
- Doctors advise people to sleep for at least seven hours.
- This is why nurses are paid more than other workers.
- Baking bread at home has become popular in recent years.
= Örnekler farklı saatlerde çalışan insanlar. Giriş hepsini örtmeli. However ve This ile başlayan cümle ilk cümle olamaz.
~ Glass can be recycled again and again without losing its quality. Making new bottles from old ones also uses less energy than starting from sand. In many places, however, glass is still thrown away with other rubbish. ----
? Boşluğa gelecek cümle: @ Sonuç cümlesi
+ Separate collection is therefore the first step that towns need to take.
- Sand is found mostly on beaches and in deserts.
- Plastic bottles were invented much later than glass ones.
- On the other hand, recycled glass is stronger than new glass.
- The Romans were already using glass in their windows.
= Sorun: cam öteki çöple atılıyor. Doğal sonuç: ayrı toplama. Öteki seçenekler yeni bir konu açıyor.
~ Maps seem to show the world exactly as it is. In fact, every flat map has to distort something, because the Earth is round. ---- Greenland, for example, looks almost as large as Africa on many maps, although Africa is about fourteen times bigger.
? Boşluğa gelecek cümle: @ Örnek cümlesi
+ On some maps, it is the size of the countries that is shown wrongly.
- Africa has more countries than any other continent.
- Sailors used the stars to find their way before maps existed.
- Today most people use digital maps on their phones.
- Very few people live in the northern part of Greenland.
= Sonraki cümle "for example" ile başlıyor ve boyut hatasını anlatıyor. Boşluk, bu örneğin ait olduğu genel sözü söylemeli: boyutun yanlış görünmesi.

# butunluk | Anlatım bütünlüğü
> Beş çocuk el ele tutuşmuş, biri başka bir sınıftan. Onu çıkarınca ötekiler kopmadan yeniden el ele tutuşur. Yabancı çocuk da aynı formayı giymiş olabilir; formaya değil, elleri kimin tuttuğuna bak.
## İlk cümle konuyu verir
Birinci cümle çoğu zaman konuyu koyar. Onu çok dar bir başlığa çevir: "arılar" değil, "arıların dansla haberleşmesi". Başlık darsa yabancı cümle hemen görünür.
## Yabancı cümle nasıl saklanır?
Ortak bir kelimeyle saklanır. Konu "arıların dansı" ise yabancı cümle "bal" der. Kelime tanıdıktır ama dansla ilgisi yoktur. Sık görülen kılıklar:
• aynı nesnenin tarihi
• aynı nesnenin fiyatı ya da satışı
• aynı konunun başka bir yanı
## Halkaları bul
*this, these, such, they, however, for example, as a result* bir cümleyi bir öncekine bağlar. Bağlı iki cümlenin arasına giren cümle yabancıdır.
## Sınavda nasıl düşünürsün?
1. Birinci cümleyi oku, dar bir başlık koy.
2. Her cümleye sor: "Bu, başlığımı anlatıyor mu?" Anlatmayanın yanına işaret koy.
3. Bağlantı kelimelerinden ok çiz: *These* nereyi gösteriyor?
4. İşaretlediğin cümleyi çıkar ve kalanları oku. Akıyorsa buldun.
5. Soru başına en çok iki dakika ver.
! Bilgi olarak doğru ve ilginç olması cümleyi kurtarmaz. Yabancı cümle hemen her zaman doğru bir bilgidir, yalnızca yeri burası değildir.
? (I) Penguins keep warm in very cold weather by standing close together in large groups. (II) The birds in the middle are protected from the wind by those on the outside. (III) After a while, they change places so that no bird stays at the edge for too long. (IV) Penguins are also excellent swimmers and can dive to great depths. (V) Thanks to this system, the whole group can survive temperatures far below zero. @ Konu dışı cümle
+ 4
= Dar başlık: penguenler kalabalıkta nasıl ısınır. V'teki this system, II ve III'teki yer değiştirmeyi gösterir. Yüzme (IV) araya girmiş.
? (I) Reading aloud to children has many benefits. (II) It introduces them to words that they rarely hear in daily conversation. (III) Children's books have become more expensive in recent years. (IV) It also teaches them how stories are built. (V) Above all, it gives children and parents time to enjoy together. @ Konu dışı cümle
+ 3
= Başlık: sesli okumanın yararları. II, IV ve V yarar sayıyor: It, It also, Above all. Fiyat (III) yarar değil.
? (I) The first bicycles were heavy, uncomfortable and difficult to control. (II) Cycling is recommended by doctors as a form of exercise. (III) They had wooden wheels, which shook badly on stone roads. (IV) The arrival of rubber tyres in the 1880s changed this completely. (V) Within a few years, the bicycle had become a popular means of transport. @ Konu dışı cümle
+ 2
= III'teki They, I'deki ilk bisikletleri gösteriyor; ikisi arka arkaya gelmeli. Doktor önerisi (II) bugünü anlatıyor ve zinciri koparıyor.
? (I) Volcanoes are known for the destruction they cause. (II) Yet many people choose to live close to them. (III) One reason is that volcanic ash makes the soil very fertile over time. (IV) Another is that the heat under the ground can be used to produce energy. (V) The word "volcano" comes from the name of the Roman god of fire. @ Konu dışı cümle
+ 5
= Başlık: insanlar neden yanardağın yanında yaşar. One reason ve Another bu sorunun yanıtı. Kelimenin kökeni (V) başka bir konu.
? (I) Chess has been played in many different forms throughout its history. (II) Many people find it hard to remember names but easy to remember faces. (III) One explanation is that a face gives us much more information than a name. (IV) A name, by contrast, tells us almost nothing about the person. (V) Linking a name to something about the person's face may therefore help us to remember it. @ Konu dışı cümle
+ 1
= Yabancı cümle birinci de olabilir. II'den V'e kadar hepsi ad ve yüz belleğini anlatıyor, satrançla hiçbir bağları yok.
`;

// Yedek sorular derste görünmez, yanlış defteri sorar
export const TIP_EK = `
# ceviri
? Not only does regular exercise keep the body fit, but it also helps people to deal with stress. @ İngilizce → Türkçe
+ Düzenli egzersiz yalnızca vücudu zinde tutmakla kalmaz, insanların stresle başa çıkmasına da yardımcı olur.
- Düzenli egzersiz vücudu zinde tutmaz ama insanların stresle başa çıkmasına yardımcı olur.
- Düzenli egzersiz yapan insanlar stresle başa çıkabildikleri için zinde kalır.
- Vücudu zinde tutmanın ve stresle başa çıkmanın tek yolu düzenli egzersizdir.
- Düzenli egzersiz, vücudu zinde tutmaktan çok insanların stresle başa çıkmasını sağlar.
= Not only ... but also: ikisi de var. "tutmaz ama" birini siliyor, "-den çok" birini öne geçiriyor, "tek yolu" ise asıl cümlede yok.
? Few people realised how dangerous the river was until a boat sank in 2012. @ İngilizce → Türkçe
+ 2012'de bir tekne batana kadar nehrin ne kadar tehlikeli olduğunu çok az kişi fark etmişti.
- 2012'de bir tekne batana kadar nehrin tehlikeli olduğunu hiç kimse bilmiyordu.
- 2012'de bir tekne battığında nehrin ne kadar tehlikeli olduğunu herkes fark etti.
- Nehir çok tehlikeli olduğu için 2012'de bir tekne battı ve birkaç kişi bunu fark etti.
- Birkaç kişi, 2012'de bir tekne battıktan sonra nehrin tehlikeli olduğunu fark etti.
= Few: "çok az kişi", neredeyse hiç. "hiç kimse" fazla, "herkes" ters. "Birkaç kişi" a few demektir ve son seçenek zamanı "sonra"ya çekmiş.
? Bu ilacın yan etkileri, hastalığın kendisinden daha ciddi olabilir. @ Türkçe → İngilizce
+ The side effects of this medicine may be more serious than the disease itself.
- The side effects of this medicine are more serious than the disease itself.
- This disease may be more serious than the side effects of the medicine itself.
- The side effects of this medicine may be as serious as the disease itself.
- This medicine may have serious side effects if the disease itself is not treated.
= "olabilir": may. "daha ciddi": more serious than. İkinci seçenek kesinlik katmış, üçüncüsü yönü ters çevirmiş, dördüncüsü eşitlemiş.
? Köprünün bu yılın sonuna kadar tamamlanmış olması bekleniyor. @ Türkçe → İngilizce
+ The bridge is expected to have been completed by the end of this year.
- The bridge was expected to be completed at the end of last year.
- They expect to start building the bridge by the end of this year.
- The bridge has been completed earlier than expected this year.
- It is expected that the completion of the bridge will take more than a year.
= "bekleniyor": is expected. "tamamlanmış olması": to have been completed. "-e kadar": by. Öteki seçenekler zamanı ya da işi değiştiriyor.
# diyalog
~ Receptionist: Good evening. How can I help you?
~ Guest: I booked a room with a sea view, but mine looks onto the car park.
~ Receptionist: ----
~ Guest: That would be fine, as long as I can move there first thing in the morning.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ I'm sorry. We are full tonight, but one will be free tomorrow.
- I'm afraid the car park is only for our guests.
- Breakfast is served between seven and ten o'clock.
- Would you like me to call a taxi for you?
- You can see the sea from the restaurant on the top floor.
= "I can move there first thing in the morning": yarın başka odaya geçecek. Demek ki görevli yarın için bir oda önermiş.
~ Mia: I'm thinking of giving up my job and opening a small café.
~ Leo: ----
~ Mia: Not really, but my sister ran a restaurant for years, and she has promised to teach me.
? Boşluğa gelecek cümle: @ Soru bulma
+ Do you have any experience in that kind of business?
- Why are you so unhappy with your present job?
- Where are you planning to open it?
- When did you come up with this idea?
- How much money do you think you will need?
= "Not really" yalnızca evet-hayır sorusuna verilir. "but my sister ran a restaurant" konunun deneyim olduğunu gösterir.
~ Teacher: Your essay is very well written, but there is one thing you need to change.
~ Student: Is it the introduction? I wasn't quite sure about that part.
~ Teacher: ----
~ Student: I see. I'll add a list of the books and articles I used.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ No, the introduction is fine. You haven't shown where your information comes from.
- Yes, it is far too long. Try to make it shorter.
- No, but your handwriting is rather difficult to read.
- Yes, you should begin with a more interesting question.
- No, you have written about the wrong subject.
= Öğrenci kaynak listesi ekleyecek. Eksik olan şey kaynak: bilginin nereden geldiği gösterilmemiş.
~ Sam: The weather forecast says it will rain all weekend.
~ Julia: ----
~ Sam: We don't have to cancel it. We could go to the caves instead; it's dry in there.
? Boşluğa gelecek cümle: @ Yanıt bulma
+ What a pity! There goes our trip to the mountains.
- I never trust the weather forecast, to be honest.
- The garden needs it. It hasn't rained for weeks.
- Did you remember to bring your umbrella?
- I prefer rainy days to very hot ones.
= "We don't have to cancel it": it iptal edilebilecek bir plan. Planı söyleyen tek seçenek gezi.
# partamam
~ Sharks have a reputation as ruthless killers. ---- In fact, people are more likely to be killed by lightning than by a shark. The real danger runs in the other direction: millions of sharks are killed by humans every year.
? Boşluğa gelecek cümle: @ Karşıtlık cümlesi
+ Attacks on humans, however, are extremely rare.
- They can smell blood from a very long distance.
- Many films about sharks have been very successful.
- Some species of shark live for more than a hundred years.
- For this reason, people should never swim in the sea.
= "In fact" önceki cümleyi güçlendirir: yıldırım bile daha tehlikeli. Demek ki önceki cümle saldırıların az olduğunu söylüyor.
~ Paper money was first used in China more than a thousand years ago. Until then, merchants had carried long strings of metal coins. ---- They began to leave their coins with trusted people and to use the written receipts instead. These receipts slowly turned into the first banknotes.
? Boşluğa gelecek cümle: @ Sebep cümlesi
+ As trade grew, these became too heavy to take on long journeys.
- Silk was one of the goods that they sold to other countries.
- Coins were usually made of gold in other parts of the world.
- Today many people pay by card rather than with cash.
- Paper itself had been invented several centuries earlier.
= Önceki cümle metal paraları, sonraki onları bırakmayı anlatıyor. Arada sebep olmalı: ağırdılar. these, coins yerine geçiyor.
~ ---- Some people draw a map in their heads and always know which way is north. Others remember a series of steps, such as turning left at the bank and right at the school. Both methods work well, but the second fails as soon as a road is closed.
? Boşluğa gelecek cümle: @ Giriş cümlesi
+ People find their way around a city in different ways.
- The second method is therefore more popular with tourists.
- Modern phones show us the shortest way to any address.
- It is easier to get lost in a city than in a forest.
- They also ask other people when they get lost.
= Some people ... Others ...: iki ayrı yöntem. Giriş cümlesi ikisini de örtmeli: "in different ways". They also ile paragraf başlamaz.
~ Bees, butterflies and other insects carry pollen from flower to flower. Without this service, apples, almonds and many vegetables would hardly grow at all. Yet the number of insects is falling quickly in many countries, mainly because of farm chemicals and the loss of wild land. ----
? Boşluğa gelecek cümle: @ Sonuç cümlesi
+ Protecting them is thus not only a matter of nature but also one of food.
- Almonds contain a lot of healthy oil and are easy to store.
- Butterflies, on the other hand, live for only a few weeks.
- Many people are afraid of being stung by bees.
- Farm chemicals were first produced in the last century.
= İki bilgi birleşiyor: böcekler besin üretir ve azalıyorlar. Sonuç cümlesi ikisini toplar. Böcek adı geçen öteki cümleler yeni konu açıyor.
# butunluk
? (I) The human eye cannot see clearly in complete darkness. (II) Cats, on the other hand, need only a sixth of the light that we do. (III) Cats were kept in ancient Egypt to protect grain from mice. (IV) One reason is a layer at the back of their eyes that works like a mirror. (V) It sends the light through the eye a second time and makes the image brighter. @ Konu dışı cümle
+ 3
= One reason (IV), II'deki "az ışık yeter" bilgisinin sebebini veriyor. Araya giren Mısır tarihi (III) yalnızca Cats kelimesiyle saklanmış.
? (I) Many languages borrow words from one another. (II) English, for instance, has taken thousands of words from French. (III) Most of these came in after the Normans conquered England in 1066. (IV) They include common words such as "table", "beef" and "justice". (V) French is spoken as an official language in several African countries. @ Konu dışı cümle
+ 5
= Başlık: kelime ödünç alma. these ve They alınan kelimeleri gösteriyor. V Fransızcanın konuşulduğu yerleri anlatıyor, ödünç alma yok.
? (I) Concrete is the most widely used building material in the world. (II) Many tall buildings are visited by tourists for the view. (III) Producing it, however, releases large amounts of carbon dioxide. (IV) Engineers are therefore looking for ways of making it cleaner. (V) One idea is to replace part of the cement in it with ash from power stations. @ Konu dışı cümle
+ 2
= III'teki it, I'deki concrete yerine geçiyor. Araya turistler (II) girince it boşta kalır.
? (I) Memory does not work like a video camera. (II) Each time we remember an event, we build it again from small pieces. (III) In the process, details can be changed or added without our noticing. (IV) The price of video cameras has dropped sharply in recent years. (V) This is why two people can honestly remember the same event very differently. @ Konu dışı cümle
+ 4
= V'teki This is why, III'teki "ayrıntılar değişebilir" bilgisinin sonucu. Kamera I'de yalnızca benzetme için geçti; IV ona takılmış.
`;
