// Ders yazım biçimi (lib/lesson.ts okur):
// # kimlik | başlık | seviye testindeki konu adları     > konunun özü     ## bölüm başlığı
// • madde   1. adım   | tablo | satırı   ! tuzak   *İngilizce ifade*
// ? soru   + doğru seçenek   - yanlış seçenek   = açıklama
export const TEMEL = `
# iskelet | Cümlenin iskeleti | Paralel yapı
> Cümle bir trene benzer. Lokomotifi fiildir, makinisti öznedir. Geri kalan her şey arkaya takılan vagondur. Vagon sayısı artınca cümle uzar ama lokomotif yine tektir. Uzun cümleyi anlamak, vagonların arasında lokomotifi bulmaktır.
## Önce iki soru
İngilizce cümlede her zaman iki şeyi ara:
1. Kim ya da ne? Bu öznedir.
2. Ne yapıyor, ne oluyor? Bu ana fiildir.
Türkçede fiil sondadır, İngilizcede öznenin hemen ardından gelir. *The cat drinks milk.* Kedi (kim?) içer (ne yapar?) süt (neyi?).
## Vagonları ayır
Uzun cümlede özne ile fiilin arasına ek bilgi girer. Onu parmağınla kapat:
*The results of the study published last year in three countries are surprising.*
*of the study* ve *published last year in three countries* birer vagon. Kapatınca geriye *The results are surprising* kalır: sonuçlar şaşırtıcı.
Vagon başlatan işaretler şunlardır:
| İşaret | Örnek |
| preposition (of, in, with, for) | *the price* of oil |
| who, which, that, whose | *the man* who called |
| isimden sonra V3 ya da -ing | *the book* written in 1900 |
| iki virgül arası | *Ankara,* the capital, *is...* |
## Özne tekilse fiil de tekil
Fiil, kendisine en yakın isme değil, asıl özneye uyar.
*The quality of the photos is poor.* Kötü olan fotoğraflar değil, kalite. Bu yüzden *is*.
## Paralel yapı: aynı boncuklar
*and*, *or*, *but* bir ipe boncuk dizer. İpteki boncuklar aynı cins olmalıdır.
*She likes swimming, reading and cooking.* Üçü de -ing.
! Boşluktan önce ve sonra *and* varsa önce öteki tarafa bak. Oradaki yapı neyse boşluğa da o gelir.
## Sınavda nasıl düşünürsün?
Soru: *The number of people who work from home ---- rapidly in recent years.*
1. Özneyi bul: *The number*. *of people* ve *who work from home* vagon.
2. *The number* tekildir. *have* ile başlayan seçenekler gider.
3. *in recent years* geçmişten bugüne uzanan süre: present perfect.
4. Cevap: *has increased*.
? The houses along the river, which was flooded twice last winter, ---- now being repaired.
+ are
- is
- was
- has
- be
= Özne houses (çoğul). along the river ve iki virgül arası vagon; river tekil olduğu için is tuzağına düşme.
? The company plans to hire new staff, open two offices and ---- its website.
+ redesign
- redesigning
- redesigned
- to be redesigned
- has redesigned
= plans to hire, open and ----: üçü de to'ya bağlı, yalın fiil.
? The main cause of the accidents that happened on this road last year ---- careless driving.
+ was
- were
- are
- have been
- being
= Özne The main cause, tekil. of the accidents that happened ... vagon. accidents'e bakıp were deme.
? The museum is famous not only for its paintings but also ---- its beautiful garden.
+ for
- with
- of
- by
- to
= not only ... but also iki tarafa aynı yapıyı ister: for its paintings, for its garden.
? A report prepared by a group of independent scientists ---- that the lake is slowly drying up.
+ shows
- show
- showing
- to show
- shown
= Özne A report (tekil). prepared by ... vagon. Cümlede henüz ana fiil yok, o hâlde çekimli fiil gerekir: shows.

# tenses | Tenses: zamanı seçmek | Tense uyumu
> Zamanları bir fotoğraf albümü gibi düşün. Simple, çekilmiş tek bir fotoğraftır: olay olur, biter. Continuous, videodur: olay sürüyordur. Önce "fotoğraf mı, video mu?" diye sor, sonra "dün mü, bugün mü, yarın mı?".
## Simple: fotoğraf
| Zaman | Ne anlatır | İşaretleri |
| *She works here.* | alışkanlık, genel gerçek | every day, usually, often |
| *She worked here.* | geçmişte oldu, bitti | yesterday, in 1990, ago, last year |
| *She will work here.* | gelecek, tahmin, söz | tomorrow, next year, soon |
## Continuous: video
| Zaman | Ne anlatır | İşaretleri |
| *She is working.* | şu an ya da bu sıralar sürüyor | now, at the moment, currently |
| *She was working.* | geçmişte bir anda sürüyordu | while, at 8 o'clock last night |
| *She will be working.* | gelecekte bir anda sürüyor olacak | this time tomorrow |
## Video kesilince
Uzun iş sürerken kısa iş onu keser. Uzun iş video, kısa iş fotoğraftır:
*I was sleeping when the phone rang.* Uyuyordum (video), telefon çaldı (fotoğraf).
Kolay kural: *while* yanında genelde -ing, *when* yanında genelde V2.
## Video olamayan fiiller
Bazı fiiller hareket değil durum anlatır; durumun videosu çekilmez: *know, believe, want, need, like, belong, contain, seem, own, understand*.
*I am knowing* olmaz, *I know* olur.
## Yarın için present
Tren, uçak, film saatleri gibi programlı işlerde: *The train leaves at 9 tomorrow.*
Ayarlanmış kişisel planda: *I am meeting my lawyer tomorrow.*
! Zaman bağlacının yanına *will* gelmez. *When I will arrive* yanlış, *When I arrive, I will call you* doğru. Gelecek bilgisini öteki cümle taşır.
## Sınavda nasıl düşünürsün?
Soru: *While the scientists ---- the cave, they ---- paintings nobody had seen before.*
1. Zaman işareti ara: *While*. Yanındaki iş video olmalı.
2. Resimleri bulmak bir anlık iş: fotoğraf.
3. *had seen* geçmişte olduğumuzu söylüyor.
4. Cevap: *were exploring / found*.
? Water ---- at 100 degrees Celsius at sea level.
+ boils
- is boiling
- boiled
- was boiling
- will be boiling
= Her zaman geçerli bilimsel gerçek: present simple.
? When the fire alarm rang, most of the guests ---- dinner.
+ were having
- have
- are having
- have had
- will have
= Alarm (fotoğraf) yemeği (video) kesti: past continuous.
? As soon as the committee ---- a decision, we will inform all the applicants.
+ makes
- will make
- made
- would make
- was making
= As soon as zaman bağlacı; yanına will gelmez. Gelecek anlamını will inform taşıyor.
? This time next week, the athletes ---- in the final race.
+ will be competing
- compete
- competed
- have competed
- were competing
= This time next week: gelecekte bir anda sürüyor olacak, will be + -ing.
? This land ---- to a wealthy family who lives abroad.
+ belongs
- is belonging
- was belonging
- has been belonging
- will be belonging
= belong durum fiilidir, -ing almaz.

# perfect | Perfect tenses: geçmişin bugüne uzanan kolu |
> Dün bir bardak suyu döktün. "Döktüm" dersen yalnızca dünü anlatırsın: past simple. Yer hâlâ ıslaksa ve bunu göstermek istiyorsan "have spilt" dersin: olay geçmişte, izi bugünde. Perfect, geçmişten bir noktaya uzanan koldur.
## Üç kol
| Yapı | Kol nereye uzanır | Örnek |
| *have / has V3* | bugüne | *I have lost my key.* Anahtarım hâlâ yok. |
| *had V3* | geçmişteki başka bir olaya | *The train had left when we arrived.* |
| *will have V3* | gelecekteki bir ana | *By 2030, they will have finished it.* |
## Bugüne uzanan kol: have V3
Üç durumda kullanılır:
• Başladı, hâlâ sürüyor: *She has lived here since 2010.*
• Oldu, ne zaman olduğu söylenmiyor: *He has written five books.*
• Az önce bitti: *They have just left.*
İşaretleri: *since, for, already, yet, just, ever, never, so far, recently, in recent years, over the last decade, until now*.
*since* başlangıç noktası (since 2010, since he moved), *for* süredir (for ten years).
## Geçmişin geçmişi: had V3
İki eski olay varsa daha eski olan *had V3* olur. Fotoğraf albümünde bir sayfa daha geriye gitmek gibi.
*When I got home, I realised that I had left my bag on the bus.* Çantayı önce unuttum, sonra fark ettim.
## Süreyi vurgulamak: been + -ing
*I have been waiting for two hours.* "Bitti" değil, "ne kadar uzun sürdü" demek istiyorsan bunu kullan.
! Belirli geçmiş tarih varsa *have V3* kullanılmaz. *I have seen him yesterday* yanlış, *I saw him yesterday* doğru. *yesterday, ago, last, in 1995* gördüğün an perfect'i ele.
## By the time kalıbı
| by the time + | ana cümle |
| V2 (arrived) | *had V3* |
| V1 (arrives) | *will have V3* |
## Sınavda nasıl düşünürsün?
Soru: *Since the factory ----, the air in the town ---- much cleaner.*
1. *Since* gördün: kalıp *since + V2, ... have V3*.
2. Fabrikanın kapanması bir nokta: *closed*.
3. Temizlik o günden bugüne sürüyor: *has become*.
4. *the air* tekil: *have become* seçeneği de gider.
? The population of the city ---- by half since the new university was opened.
+ has increased
- increased
- had increased
- is increasing
- will increase
= since + V2 (was opened): ana cümle have / has V3.
? The earthquake ---- thousands of homes in 1999.
+ destroyed
- has destroyed
- had been destroying
- will have destroyed
- has been destroying
= in 1999 bitmiş bir tarih: past simple. Tarih varken have V3 olmaz.
? When the archaeologists finally opened the tomb, they saw that thieves ---- everything valuable.
+ had taken
- have taken
- take
- will have taken
- were taking
= Hırsızlık mezarın açılmasından önce: geçmişin geçmişi, had V3.
? By the end of next year, the engineers ---- the longest tunnel in the country.
+ will have completed
- have completed
- had completed
- completed
- were completing
= By + gelecekteki bir an: will have V3.
? So far, researchers ---- more than two hundred species in the forest.
+ have identified
- identified
- had identified
- will identify
- were identifying
= So far (şu ana kadar) bugüne uzanan kol: have V3.

# uyum | Zaman uyumu: geçmişte kalan cümle geçmişte kalır | Tense uyumu
> İki arkadaş el ele yürüyorsa aynı kaldırımda olmalıdır. Ana cümle geçmiş kaldırımındaysa yan cümle de oraya geçer. Biri bugünde biri geçmişte el ele yürüyemez.
## İki kaldırım
| Ana fiil | Yanındaki cümlede olabilecekler |
| *says, thinks* (bugün) | am/is/are, V1, will, have V3, can, may; geçmişi anlatıyorsa V2 |
| *said, thought* (geçmiş) | was/were, V2, would, had V3, could, might |
## Bir adım geri
Ana fiil geçmişe geçince yan cümle bir adım geri gider:
| Önce | Sonra |
| "I *am* tired." | He said he *was* tired. |
| "I *will* call." | He said he *would* call. |
| "I *have finished*." | He said he *had finished*. |
| "I *can* swim." | He said he *could* swim. |
## Adım atmayan bilgi
Her zaman doğru olan bilgi geri gitmek zorunda değildir: *Galileo believed that the Earth moves around the Sun.*
## Zaman sözcükleri de taşınır
*now → then, tomorrow → the next day, yesterday → the day before, ago → before, this → that*
## İstek ve öneri fiilleri: zaman yok
*suggest, recommend, insist, demand, require, propose* ve *It is essential / vital / important that* ardından fiil yalın kalır. Çünkü bu bir olay değil, istek:
*The doctor insisted that he stay in bed.* *stayed* değil, *stays* değil.
! Seçenekleri okumadan önce cümlenin geri kalanındaki fiili bul. Geçmişse *will*, *can*, *has* içeren seçeneklerin çoğu kendiliğinden gider. Bu tek bakış çoğu zaman iki üç seçeneği siler.
## Sınavda nasıl düşünürsün?
Soru: *The spokesman announced that the bridge ---- the following month.*
1. Ana fiil *announced*: geçmiş kaldırımı. *will* ve *has* gider.
2. *the following month*: o günden sonrası, geçmişe göre gelecek.
3. Geçmişe göre gelecek: *would*.
4. Köprü açılır (passive): *would be opened*.
? The manager promised that everyone ---- a copy of the report.
+ would receive
- will receive
- receives
- has received
- will have received
= promised geçmiş; will bir adım geri gider: would.
? The doctor recommends that the patient ---- at least eight hours a night.
+ sleep
- sleeps
- slept
- sleeping
- has slept
= recommend that + özne + yalın fiil. patient tekil olsa da -s gelmez.
? Nobody knew who ---- the painting until a letter was found in the archive.
+ had stolen
- has stolen
- steals
- will steal
- is stealing
= knew geçmiş; hırsızlık bilinmesinden de önce: had stolen.
? She told me that she ---- the keys the day before.
+ had lost
- has lost
- loses
- will lose
- would lose
= told geçmiş, the day before ondan da önce: had V3.
? It is essential that every member ---- the meeting tomorrow.
+ attend
- attends
- attended
- has attended
- attending
= It is essential that + özne + yalın fiil.

# passive | Passive: işi yapan değil, işe uğrayan | Passive
> Top camı kırdı. Kahraman top ise "The ball broke the window" dersin. Ama camın hikâyesini anlatıyorsan cam öne geçer: "The window was broken." Passive, kamerayı işi yapandan işe uğrayana çevirmektir.
## Tek formül
Bütün passive'ler aynıdır: **be + V3**. Yalnızca *be* zamana göre kılık değiştirir.
| Zaman | Active | Passive |
| present simple | makes | *is made* |
| past simple | made | *was made* |
| continuous | is making | *is being made* |
| present perfect | has made | *has been made* |
| past perfect | had made | *had been made* |
| will / can / must | will make | *will be made* |
| modal + have | must have made | *must have been made* |
## Altın soru
Özneyi al ve sor: **bu işi yapar mı, ona yapılır mı?**
*The letter ---- yesterday.* Mektup yazmaz, yazılır: *was written*.
*The author ---- the letter.* Yazar yazar: *wrote*.
## İkinci ipucu: fiilden sonrası
Boşluktan sonra nesne (isim) varsa cümle genelde active'dir. *by*, *in*, *for* ya da nokta geliyorsa genelde passive.
## Dedikodu kalıbı
"Söyleniyor, sanılıyor" demek için:
| Kalıp | Örnek |
| It is said that + cümle | *It is said that he is rich.* |
| Özne + is said to + V1 | *He is said to be rich.* Bugünkü durum. |
| Özne + is said to have V3 | *He is said to have left the country.* Geçmişteki olay. |
Aynı kalıbı *think, believe, know, report, expect, claim* da kurar.
## Yaptırmak
*have / get + şey + V3*: *I had my car repaired.* Arabayı ben onarmadım, onarttım.
! Nesnesi olmayan fiil passive olmaz: *happen, occur, appear, exist, die, arrive, consist of, belong to, rise*. *was happened* diye bir seçenek görürsen hemen sil.
## Sınavda nasıl düşünürsün?
Soru: *The new vaccine ---- on thousands of volunteers before it was approved.*
1. Aşı dener mi, denenir mi? Denenir: passive. Active seçenekler gider.
2. Onay (*was approved*) geçmişte; deneme ondan önce.
3. Geçmişin geçmişi + passive: *had been tested*.
? The old theatre ---- at the moment, so it is closed to visitors.
+ is being restored
- is restoring
- has restored
- restores
- was restoring
= Tiyatro restore edilir (passive) ve at the moment sürüyor: is being V3.
? Many serious accidents ---- because drivers use their phones.
+ occur
- are occurred
- were occurred
- have been occurred
- are being occurred
= occur nesne almaz, passive olmaz. Dört seçenek passive, yalnızca biri active.
? The suspect is believed ---- the country two days before the trial.
+ to have left
- to leave
- leaving
- to be left
- having been left
= is believed to ...; olay geçmişte (two days before the trial): to have V3. Kişi ülkeyi terk eder, active.
? All the documents must ---- before the end of the month.
+ be signed
- sign
- have signed
- be signing
- signed
= Belgeler imzalanır: modal + be V3.
? We had the broken window ---- by a local craftsman.
+ replaced
- replace
- replacing
- to replace
- been replaced
= have + şey + V3: yaptırmak. Pencere değiştirilir.

# modals | Modals: fiilin ses tonu | Modals, Modals & passive
> "Git" başka, "gidebilirsin" başka, "gitmelisin" başka, "gitmiş olmalı" bambaşka. Modal, fiilin ses tonudur: izin mi, zorunluluk mu, tahmin mi? Kelimeyi değil, tonunu duy.
## İki dünya
Her modalın iki yüzü vardır: **kural dünyası** (ne yapmalıyım?) ve **tahmin dünyası** (ne olmuş olabilir?).
| Modal | Kural | Tahmin |
| *must* | zorunda: *You must stop.* | kesin öyledir: *He must be ill.* |
| *should* | iyi olur: *You should rest.* | büyük olasılıkla: *They should be home by now.* |
| *can / could* | yapabilir | *could*: olabilir |
| *may / might* | izin (may) | belki |
| *can't* | yapamaz, yasak | olamaz: *She can't be at home.* |
## Tahmin merdiveni
Yukarıdan aşağı eminlik azalır:
*must* (neredeyse eminim) → *should* → *may, could, might* (belki) → *can't* (eminim ki değil)
## Geçmişe bakan modal: modal + have V3
| Yapı | Anlamı | Aklında kalsın |
| *must have V3* | -mış olmalı | kanıttan tahmin |
| *can't have V3* | -mış olamaz | imkânsız |
| *may / might / could have V3* | -mış olabilir | belki |
| *should have V3* | yapmalıydı, yapmadı | pişmanlık |
| *could have V3* | yapabilirdi, yapmadı | kaçan fırsat |
| *needn't have V3* | gerek yoktu ama yaptı | boşa emek |
| *would have V3* | yapardı, koşul olmadı | hayalî geçmiş |
*The ground is wet. It must have rained.* Yağmuru görmedim, yerden anladım.
*I should have studied harder.* Çalışmadım, pişmanım.
## İki eş sanılan, ters çıkan
| *mustn't* | yapma, yasak |
| *don't have to / needn't* | yapmana gerek yok, istersen yap |
! *must* geçmiş zorunlulukta *had to* olur. *must have V3* zorunluluk değil, tahmindir. *I must have gone to school* "okula gitmek zorundaydım" demek değildir.
## Sınavda nasıl düşünürsün?
Soru: *The streets are empty; everyone ---- home before the storm.*
1. Kural mı, tahmin mi? Sokaklar boş: elde kanıt var, tahmin.
2. Ne zamana ait? Eve gidiş geçmişte: modal + have V3.
3. Kanıt güçlü: *must have gone*.
4. *should have gone* "gitmeliydi ama gitmedi" der, kanıtla çelişir.
? He didn't answer my calls this morning. He ---- asleep.
+ might have been
- should have been
- needn't have been
- must be
- had to be
= Geçmiş hakkında belki: might have been. must be bugünü anlatır; should have been pişmanlık bildirir.
? You ---- an umbrella after all; it didn't rain a single drop.
+ needn't have brought
- mustn't bring
- can't have brought
- must have brought
- should have brought
= Getirdin ama gereksizmiş: needn't have V3.
? Visitors ---- touch the paintings, because even a light contact can damage them.
+ must not
- don't have to
- need not
- might not
- would not
= Yasak: must not. don't have to ve need not "gerek yok, istersen yap" demektir.
? The pilot acted quickly; otherwise, the plane ----.
+ could have crashed
- must have crashed
- should have crashed
- can crash
- had crashed
= Olmamış ama olabilecek bir geçmiş: could have V3. otherwise "yapmasaydı" demektir.
? She ---- the letter, because it is still in its sealed envelope.
+ can't have read
- must have read
- should have read
- may read
- had to read
= Zarf kapalı, kanıt kesin: okumuş olamaz.

# conditionals | Conditionals: gerçek mi, hayal mi? | Conditionals, Inversion & conditionals, Koşul bağlacı
> "Yağmur yağarsa ıslanırız" gerçek olabilir. "Kuş olsaydım uçardım" hayaldir. İngilizce hayali göstermek için zamanı bir adım geriye çeker. Geçmiş zaman burada geçmişi değil, uzaklığı anlatır: gerçeklikten uzaklaştık.
## Dört basamak
| Tip | If tarafı | Sonuç tarafı | Anlamı |
| 0 | V1 | V1 | her zaman böyle |
| 1 | V1 | will, can, may + V1 | olabilir |
| 2 | V2 | would, could, might + V1 | bugünün hayali |
| 3 | had V3 | would, could, might have V3 | geçmişin hayali |
*If you heat ice, it melts.* (0)
*If it rains, we will stay at home.* (1)
*If I were you, I would accept the offer.* (2) Ben sen değilim.
*If she had studied, she would have passed.* (3) Çalışmadı, geçemedi.
## Karma tip
Geçmişteki sebep, bugünkü sonuç:
*If I had slept well last night, I would not be so tired now.*
İşaret *now* ya da *today* sözcüğüdür.
## if yerine geçenler
| Yapı | Anlamı |
| *unless* | -medikçe: zaten olumsuz, yanına not koyma |
| *provided that, as long as, on condition that* | yeter ki |
| *even if* | -se bile |
| *in case* | -ir diye, önlem |
| *otherwise* | yoksa |
| *but for, without + isim* | olmasaydı |
## If düşerse: devrik yapı
| If'li | If'siz |
| If I had known | *Had I known* |
| If I were rich | *Were I rich* |
| If you should need help | *Should you need help* |
## wish ve if only
Hayal oldukları için onlar da bir adım geri çekilir: *I wish I knew* (bugün bilmiyorum), *I wish I had known* (o gün bilmiyordum).
! if'in hemen yanına *will* ya da *would* gelmez. *If it will rain* ve *If I would have known* seçeneklerini gördüğün an sil.
## Sınavda nasıl düşünürsün?
Soru: *The fire ---- so quickly if the building had been made of stone.*
1. Verilen tarafa bak: *had been made*, yani had V3.
2. Had V3 gördüysen karşısı *would have V3*. *today, now* var mı? Yok, karma değil.
3. Bina taş değildi, yangın hızla yayıldı. Hayal tersi: yayılmazdı.
4. Cevap: *would not have spread*.
? If the temperature ---- below zero tonight, the pipes may freeze.
+ falls
- will fall
- fell
- had fallen
- would fall
= Karşı tarafta may + V1: tip 1. if yanına will gelmez, V1.
? If I ---- more free time, I would learn to play the piano.
+ had
- have
- will have
- had had
- would have
= would learn: tip 2, if tarafı V2. have'in V2'si had.
? ---- about the delay, we would have taken a later train.
+ Had we known
- If we knew
- Were we to know
- Should we know
- If we know
= would have taken: tip 3. If düşünce Had we known.
? The tourists will be allowed to enter the cave ---- they are accompanied by a guide.
+ provided that
- unless
- in case
- otherwise
- so as to
= Rehber varsa girebilirler: yeter ki. unless anlamı ters çevirirdi.
? I wish I ---- that message yesterday; it caused a lot of trouble.
+ had not sent
- did not send
- do not send
- would not send
- have not sent
= yesterday: geçmişin hayali, wish + had V3.

# fiilimsi | Gerund & infinitive: -ing mi, to mu? | Fiil
> Bir fiil ikinci bir fiilin yanına çıplak gidemez, bir kıyafet giyer: ya -ing ya to. Hangisini giyeceğini kendisi değil, yanındaki arkadaşı (ilk fiil) seçer. Küçük bir ipucu: to ileriye bakan oktur (yapmak için, yapacak), -ing ise olan ya da olmuş şeydir.
## To giydirenler: gözü ileride
*want, hope, plan, decide, agree, promise, refuse, expect, offer, manage, afford, intend, tend, fail, seem, learn, threaten*
*She decided to leave.* Karar önce, gidiş sonra: ok ileriyi gösterir.
## -ing giydirenler: yaşanan şey
*enjoy, avoid, finish, deny, admit, suggest, consider, mind, keep, postpone, risk, practise, miss, imagine, involve*
*He denied stealing the money.* İnkâr ettiği şey geride.
## Preposition'dan sonra hep -ing
*good at cooking, interested in learning, without saying, before leaving, instead of going*
Bu kuralın istisnası yoktur.
## to'nun iki yüzü
Bazı to'lar ok değil, preposition'dır; ardından -ing gelir:
*look forward to seeing, be used to living, object to paying, be devoted to helping, in addition to working*
## Anlam değiştirenler
| Fiil | to | -ing |
| *stop* | durup yapmak | yapmayı bırakmak |
| *remember* | yapmayı unutmamak | yaptığını hatırlamak |
| *forget* | yapmayı unutmak | yaptığını unutmak |
| *regret* | üzülerek bildirmek | yaptığına pişman olmak |
| *try* | çabalamak | denemek |
*He stopped smoking.* Sigarayı bıraktı. *He stopped to smoke.* Sigara içmek için durdu.
## Araya insan girince
*want / allow / enable / encourage / cause + kişi + to*: *The law allows people to vote.*
*make / let + kişi + yalın fiil*: *She made him apologise.*
*see / hear / watch + kişi + V1 ya da -ing*
## Özne olunca
Cümlenin başında özne gerekiyorsa -ing al: *Learning a language takes time.* Amaç bildiriyorsan to: *To learn a language, you must practise.*
! *used to live* (eskiden yaşardı) ile *be used to living* (yaşamaya alışkın) farklıdır. Önünde *be / get* varsa -ing.
## Sınavda nasıl düşünürsün?
Soru: *The new software enables doctors ---- diseases earlier.*
1. Boşluğun önündeki fiile git: *enables*.
2. Araya kişi girmiş: *enable + kişi + to*.
3. Doktor teşhis eder (active): *to detect*. *to be detected* gider.
? The minister refused ---- any questions about the scandal.
+ to answer
- answering
- answer
- to be answered
- having answered
= refuse to giydirir.
? Most experts suggest ---- the old bridge instead of repairing it.
+ replacing
- to replace
- replace
- to be replaced
- replaced
= suggest -ing giydirir. instead of repairing de paralel ipucu.
? The villagers are not used to ---- so many visitors in winter.
+ seeing
- see
- saw
- be seen
- have seen
= be used to (alışkın olmak) içindeki to preposition'dır: -ing.
? After driving for five hours, we stopped ---- some coffee at a small café.
+ to drink
- drinking
- drink
- drank
- to be drunk
= Kahve içmek için durdular: stop to. stop drinking "içmeyi bırakmak" olurdu.
? The teacher made the students ---- the experiment again.
+ repeat
- to repeat
- repeating
- repeated
- be repeated
= make + kişi + yalın fiil.

# noun-clause | Noun clause: cümleyi kutuya koymak | Noun clause
> Bir cümleyi alıp kutuya koyarsan artık tek bir isim gibi taşınır. "Geldi" cümlesini kutula: "geldiğini". "Geldiğini biliyorum." İngilizcede kutunun kapağı that, what, whether gibi sözcüklerdir.
## Hangi kapak?
| Kapak | Ne zaman | Örnek |
| *that* | bilgi tam, kesin | *I know that he left.* |
| *whether / if* | evet mi hayır mı belli değil | *I don't know whether he left.* |
| *what* | içeride bir parça eksik (ne, şey) | *I know what he wants.* |
| *who, where, when, why, how* | o bilgi soruluyor | *I know where he lives.* |
| *how + sıfat/zarf* | ne kadar | *I know how hard it is.* |
## that mi, what mı?
Kapaktan sonraki cümleyi tek başına oku:
• Tam bir cümleyse: *that*. *(he left early)* eksik yok.
• Bir parça eksikse: *what*. *(he wants ...)* neyi istiyor? Eksik.
Bu küçük deney *that* ile *what* ayrımını çözer.
## Kutu nerede durur?
| Yer | Örnek |
| Özne | *What she said surprised everyone.* |
| Nesne | *I believe that he is right.* |
| Preposition'dan sonra | *It depends on whether it rains.* |
| İsimden sonra | *the fact that the Earth is round* |
Özne olan kutu tek bir şey sayılır, fiil tekil olur: *What they need is time.*
## Kutunun içi düz cümledir
Soru gibi devrilmez: *I wonder where he is.* doğru, *where is he* yanlış.
! Preposition'dan sonra *that* ve *if* gelmez: *about that he left* yanlış. Orada *whether, what, how* ararsın.
## Sınavda nasıl düşünürsün?
Soru: *---- surprised the scientists most was the age of the skeleton.*
1. Cümlenin iki fiili var: *surprised* ve *was*. İlki bir kutunun içinde.
2. Kutunun içini oku: *---- surprised the scientists*. Kim, ne şaşırttı? Özne eksik.
3. Eksik parça var: *what*. *That* tam cümle isterdi.
? The report confirms ---- the river has become safer for swimmers.
+ that
- what
- which
- whose
- whom
= Ardı tam cümle ve bilgi kesin: that.
? ---- the company needs is a clear plan for the future.
+ What
- That
- Whether
- Which
- Why
= the company needs ...: neye ihtiyacı var? Nesne eksik: what. Kutunun tamamı is'in öznesi.
? There is still disagreement about ---- the ancient city was destroyed by fire or by an earthquake.
+ whether
- that
- if
- what
- which
= ... or ... iki seçenek ve önünde preposition (about): whether. if preposition'dan sonra gelmez.
? Few people realise ---- much water is needed to produce a pair of jeans.
+ how
- what
- that
- whether
- which
= how much: ne kadar.
? The fact ---- the species survived the ice age still puzzles biologists.
+ that
- what
- whether
- how
- whose
= the fact that + tam cümle.
`;
