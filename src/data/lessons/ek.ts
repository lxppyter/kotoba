// Derslerin yedek soruları. Yanlış defteri, yanlış yapılan konudan bu soruları sorar.
// Yazım biçimi temel.ts ile aynı: # ders  ? soru  + doğru  - yanlış  = açıklama
export const EK = `
# iskelet
? The number of people who work from home ---- sharply since 2020.
+ has risen
- have risen
- are rising
- rising
- to rise
= Özne "people" değil, "the number". Tekil olduğu için "has". "who work from home" bir vagondur, kapat.
? The old castle on the hill, together with its gardens, ---- to the public every summer.
+ is opened
- are opened
- opening
- have opened
- being opened
= "together with its gardens" vagondur, özneyi çoğul yapmaz. Özne "castle": tekil.
? The new law aims to protect forests, reduce waste and ---- cleaner energy.
+ promote
- promoting
- promoted
- promotes
- promotion
= İpteki boncuklar: "protect, reduce" ve ... Üçü de yalın fiil olmalı.
? Each of the paintings in these rooms ---- a story about the artist's life.
+ tells
- tell
- are telling
- telling
- have told
= "Each of" tekildir. Fiile en yakın isim "rooms" tuzaktır.
? What the visitors liked most about the island ---- its quiet beaches.
+ was
- were
- being
- which was
- to be
= Özne "What the visitors liked most" parçasının tamamıdır ve tekil sayılır. Cümlede başka ana fiil yok.

# tenses
? While the farmer ---- in the field, he found an old coin.
+ was working
- works
- has worked
- will work
- had been worked
= Uzun iş sürerken ("was working") kısa iş araya girdi ("found").
? I ---- you as soon as I get to the station.
+ will call
- called
- have called
- was calling
- had called
= "as soon as" tarafı present kalır, gelecek anlamı ana cümlede "will" ile verilir.
? The museum ---- at nine every morning except Mondays.
+ opens
- is opening
- opened
- has opened
- had opened
= "every morning" tekrar eden düzeni gösterir: present simple.
? The noise stopped just when we ---- the police.
+ were about to call
- are about to call
- have called
- will call
- would have called
= Geçmişte tam yapmak üzereydik: "were about to". "stopped" bütün cümleyi geçmişe çeker.
? At this moment, engineers ---- the damage caused by the storm.
+ are assessing
- assess
- assessed
- had assessed
- have been assessed
= "At this moment" şu an süren işi gösterir: present continuous.

# perfect
? She ---- in the same village since she was born.
+ has lived
- lives
- lived
- is living
- had lived
= "since" geçmişte başlayıp bugüne uzanan çizgidir: present perfect.
? By the time the ambulance arrived, the man ---- consciousness.
+ had regained
- has regained
- regains
- will regain
- is regaining
= İki geçmiş iş var. Önce olan bir adım geriye gider: "had regained".
? By 2040, scientists ---- a cure for many of today's diseases.
+ will have found
- have found
- found
- had found
- are finding
= "By 2040" gelecekte bir bitiş çizgisidir: o gün geldiğinde bulmuş olacaklar.
? This is the first time the two leaders ---- face to face.
+ have met
- meet
- are meeting
- had met
- will meet
= "This is the first time" kalıbının ardından present perfect gelir.
? They ---- for three hours before they finally found the path.
+ had been walking
- have been walking
- are walking
- walk
- will have walked
= Yolu bulmadan önceki üç saat sürdü. Geçmişten önce ve uzun süre: "had been walking".

# uyum
? The guide warned us that the road ---- closed the next day.
+ would be
- will be
- is
- has been
- can be
= "warned" geçmişte. "will" da onunla birlikte geçmişe kayar: "would".
? The committee suggested that the meeting ---- until May.
+ be postponed
- is postponed
- was postponed
- will be postponed
- has been postponed
= "suggest that" ardından fiil çıplak kalır: "be postponed".
? As the price of oil ---- last year, so did the cost of transport.
+ rose
- rises
- has risen
- will rise
- had been rising
= "last year" ve "did" geçmişi gösterir. İkisi yan yana yürüyor: "rose".
? The children asked if they ---- the animals in the zoo.
+ could feed
- can feed
- may feed
- will feed
- have fed
= "asked" geçmişte olduğu için "can" da "could" olur.
? Ancient sailors already knew that the Earth ---- round.
+ is
- has been
- will be
- had been
- would be
= Bugün de geçerli olan bilimsel gerçek, geçmiş cümlede de present kalabilir.

# passive
? The letters ---- by hand until the printing press was invented.
+ were copied
- copied
- have copied
- are copying
- were copying
= Mektup kopyalamaz, kopyalanır. "until ... was invented" geçmişi gösterir.
? The new bridge ---- by the end of next year.
+ will have been completed
- will have completed
- has been completed
- was completed
- is completing
= Köprü tamamlanır (passive). "by the end of next year" ise will have ister.
? The painting is thought ---- in the sixteenth century.
+ to have been painted
- to paint
- painting
- to be painting
- having painted
= İş, düşünmeden çok önce oldu ("to have"), üstelik resim boyanır ("been painted").
? The village ---- almost completely when the volcano erupted.
+ disappeared
- was disappeared
- has been disappeared
- is disappeared
- had been disappeared
= "disappear" nesne almaz, bu yüzden passive olmaz. "was disappeared" tuzaktır.
? Visitors ---- to take photographs inside the temple.
+ are not allowed
- do not allow
- are not allowing
- have not allowed
- not allowed
= Ziyaretçi izin vermez, ona izin verilir: "are not allowed".

# modals
? The streets are wet. It ---- during the night.
+ must have rained
- must rain
- should rain
- can't have rained
- would rain
= Bugünkü ize bakıp geçmiş hakkında kesin tahmin: "must have" V3.
? You ---- have told me earlier; now it is too late to change anything.
+ should
- must
- may
- will
- can
= Geçmişte yapılması gereken ama yapılmayan iş: "should have" V3, yani sitem.
? Passengers ---- show their passports before they get on the ship.
+ have to
- used to
- might
- would
- could
= Kural ve zorunluluk: "have to".
? There ---- be a cinema here, but it was pulled down years ago.
+ used to
- must
- ought to
- is used to
- would
= Eskiden vardı, artık yok: "used to". Durum fiillerinde ("be") "would" bu işi yapamaz.
? Although he was badly injured, he ---- crawl to the road and get help.
+ was able to
- can
- must
- should
- had better
= Zor bir işi bir kez başardı: "was able to".

# conditionals
? If the ship had left on time, it ---- the storm.
+ would have avoided
- will avoid
- would avoid
- avoids
- had avoided
= "had left" geçmişe ait hayaldir. Öteki taraf da geçmiş hayal olur: "would have" V3.
? The plant will die ---- you water it regularly.
+ unless
- if
- in case
- provided that
- as long as
= Sulamazsan ölür. "unless" "if not" demektir, içinde olumsuzluk taşır.
? ---- the fire spread to the forest, hundreds of animals would be in danger.
+ Should
- Were
- Did
- Unless
- Will
= "If the fire should spread" cümlesinde if düşer, "Should" başa geçer.
? If he had studied medicine, he ---- a doctor now.
+ would be
- would have been
- will be
- is
- had been
= Şart geçmişte, sonuç bugün ("now"): "would be". Karışık tip.
? ---- the help of the local people, the climbers would not have survived.
+ But for
- Because of
- Thanks to
- In case of
- Despite
= "would not have survived" hayaldir: yardım olmasaydı. Bunu "but for" söyler.

# fiilimsi
? The thief admitted ---- the necklace.
+ stealing
- to steal
- steal
- stolen
- to be stolen
= "admit" ardından -ing alır.
? The company cannot afford ---- new machines this year.
+ to buy
- buying
- buy
- bought
- to buying
= "afford" ardından to + fiil alır.
? We are looking forward to ---- the results of the study.
+ seeing
- see
- be seen
- saw
- have seen
= Buradaki "to" bir preposition'dır. Preposition'dan sonra -ing gelir.
? The heavy rain prevented the workers from ---- the roof.
+ repairing
- to repair
- repair
- repaired
- be repairing
= "from" preposition'dır, ardından -ing gelir.
? The doctor let the patient ---- home after two days.
+ go
- to go
- going
- gone
- went
= "let" + kişi + çıplak fiil. "make" de aynı işi yapar.

# noun-clause
? The scientists could not explain ---- the birds had changed their route.
+ why
- which
- what
- that of
- whom
= Arkasındaki cümle tam: kuşlar rotasını değiştirmiş. Eksik olan bilgi nedendir.
? ---- he refused the prize surprised the whole country.
+ That
- What
- Which
- Because
- Although
= "he refused the prize" eksiksiz bir cümledir. Onu kutuya koyup özne yapan sözcük "That".
? The teacher asked the students ---- they had finished the project.
+ whether
- that
- what
- unless
- which
= Yanıtı evet ya da hayır olan soru cümleye "whether" ile girer.
? Nobody is sure ---- painted the portrait in the hall.
+ who
- whom
- that
- when
- whether
= Arkadan doğrudan fiil geliyor ("painted"), özne eksik: kim boyadı? "who".
? The book shows ---- people in the region lived five hundred years ago.
+ how
- what
- which
- who
- that of
= Arkadaki cümle tam, eksik olan biçim bilgisidir: nasıl yaşadılar.

# relative
? The author, ---- first novel was rejected by ten publishers, is now world famous.
+ whose
- who
- which
- whom
- that
= Ardından çıplak isim geliyor: kimin ilk romanı? Sahiplik etiketi "whose".
? 1969 was the year ---- people first walked on the Moon.
+ when
- which
- where
- whose
- what
= Etiketlenen isim zaman, ardındaki cümle tam: "when".
? The woman ---- I spoke to at the reception gave me the wrong key.
+ whom
- which
- whose
- where
- what
= Kişi ve nesne durumunda ("spoke to" onunla): "whom".
? He has written twelve books, two of ---- have been made into films.
+ which
- them
- that
- whom
- whose
= Cümle virgülle sürüyor, bağlayıcı gerek. "them" bağlamaz; kitap için "which".
? Everything ---- the witness told the police turned out to be true.
+ that
- what
- which of
- whose
- whom
= "everything" ardından "that" gelir. "what" bir ismi etiketleyemez.

# reduction
? ---- by the noise, the birds flew away at once.
+ Frightened
- Frightening
- Having frightened
- To frighten
- Frighten
= Kuşlar korkutmadı, korkutuldu: V3 ile kısalır.
? ---- through the old letters, she discovered a family secret.
+ Looking
- Looked
- To be looked
- Been looking
- Look
= Bakan kişi özneyle ("she") aynı ve işi kendisi yapıyor: -ing.
? The bridge ---- the two islands was built in 1935.
+ connecting
- connected
- connects
- is connecting
- to be connected
= "The bridge which connects" kısalınca "connecting" olur. Köprü işi kendisi yapıyor.
? ---- the exam, the students went out to celebrate.
+ Having finished
- Finished
- Being finished
- To have finished
- Finish
= Önce sınavı bitirdiler, sonra çıktılar. Önceki işi "Having" V3 gösterir.
? The results ---- in yesterday's report are not reliable.
+ published
- publishing
- were published
- to publish
- have published
= "which were published" kısalınca "published" kalır. Cümlenin ana fiili "are".

# baglac-yapi
? ---- his age, he still climbs mountains every summer.
+ Despite
- Although
- However
- Because of
- Even if
= Ardında yalnız isim var ("his age") ve anlam zıt. "Although" cümle ister.
? The shop was closed; ----, we had to go to another one.
+ therefore
- however
- moreover
- otherwise
- whereas
= Kapalıydı, başka yere gittik: sonuç. Noktalı virgül ile virgül arasına "therefore" girer.
? Solar panels are becoming cheaper; ----, they need very little care.
+ moreover
- nevertheless
- therefore
- otherwise
- in contrast
= İki olumlu özellik üst üste geliyor: ekleme.
? She wrote the number down ---- she would not forget it.
+ so that
- because
- although
- in order to
- as if
= Amaç var ve ardından cümle geliyor. "in order to" ise yalın fiil ister.
? The flight was delayed ---- a technical fault.
+ owing to
- because
- so that
- in spite of
- as
= Sebep var ve ardından isim geliyor: "owing to". "because" ile "as" cümle ister.

# it-there
? ---- were more than fifty people waiting outside the theatre.
+ There
- It
- They
- That
- What
= Bir şeyin var olduğunu söylüyoruz: "There were".
? It is important ---- the instructions carefully before you start.
+ to read
- read
- being read
- to have been read
- reads
= "It" boş sandalyedir, asıl özne arkadan gelir: "to read".
? ---- is no doubt that the climate is changing.
+ There
- It
- This
- That
- Which
= "There is no doubt that" hazır kalıptır: hiç kuşku yok ki.
? It was not until 1920 ---- women in the country could vote.
+ that
- when
- which
- what
- than
= "It was not until ... that" kalıbı: ancak 1920'de. Vurgu cümlesinin öteki ucu hep "that".
? The new software makes ---- easier to find old files.
+ it
- that
- there
- this
- them
= "make it easier to" kalıbında "it", arkadaki "to find" için yer tutar.

# inversion
? Not only ---- the building old, but it is also dangerous.
+ is
- does
- has
- it is
- being
= Olumsuz sözcük başa geçti, fiil öznenin önüne geldi. "old" sıfat olduğu için "is".
? Hardly ---- sat down when the phone rang.
+ had I
- I had
- have I
- did I
- I have
= "Hardly" başta olunca yardımcı fiil öne geçer: "had I sat".
? Never before ---- so many people in the square.
+ have I seen
- I have seen
- I saw
- seen I have
- do I saw
= "Never before" başta: yardımcı fiil + özne + fiil.
? Little ---- that his decision would change history.
+ did he know
- he knew
- he did know
- had known he
- he knows
= "Little" başta "hiç bilmiyordu" demektir ve devrik ister: "did he know".
? Not until the next morning ---- how serious the damage was.
+ did they realise
- they realised
- they did realise
- had realised they
- they have realised
= "Not until" parçası başta, devrik olan ana cümledir.

# quantifiers
? ---- of the information on this website is out of date.
+ Much
- Many
- Few
- Several
- Each
= "information" sayılmaz, yalnızca "Much" olur.
? Only ---- students passed the exam, so the teacher was disappointed.
+ a few
- a little
- much
- little
- every
= "students" sayılır. "only a few" "yalnızca birkaç" demektir.
? ---- my parents speaks a foreign language.
+ Neither of
- Both of
- Neither
- None
- All of
= İki kişi ve tekil fiil ("speaks"): "Neither of". "my" geldiği için "of" şarttır.
? A great deal of ---- has been spent on the project.
+ money
- coins
- people
- workers
- hours
= "A great deal of" sayılmayan isimle gelir: "money".
? There were so ---- mistakes in the text that I rewrote it.
+ many
- much
- little
- a lot
- a lot of
= "mistakes" sayılır ve çoğul: "so many".

# pronouns
? The results of this study are similar to ---- of earlier ones.
+ those
- that
- them
- these ones
- it
= "The results" çoğul. Tekrar etmemek için yerine "those" gelir.
? Both candidates introduced ---- to the audience.
+ themselves
- them
- himself
- their
- theirs
= Kendilerini tanıttılar: yapan ile etkilenen aynı.
? My laptop is slow, so I often borrow my sister's. ---- is much faster.
+ Hers
- Her
- She
- It's
- Herself
= "her laptop" yerine tek başına duran "hers".
? We have two spare rooms: one is on the first floor and ---- is in the attic.
+ the other
- another
- others
- other
- the others
= İki tane var, biri söylendi. Geriye kalan tek belli: "the other".
? If you don't like this colour, I can show you ---- one.
+ another
- other
- others
- the others
- each other
= Herhangi başka bir tane, tekil: "another".

# sifat-zarf
? The soup smells ----; what did you put in it?
+ delicious
- deliciously
- deliciousness
- more deliciously
- the delicious
= "smell" duyu fiilidir, ardından sıfat gelir.
? The old man was so deaf that he could ---- hear the doorbell.
+ hardly
- hard
- harder
- hardest
- hardness
= "hardly" "neredeyse hiç" demektir. "hard" ise "sıkı, çok" demektir.
? The lecture was ----, so most of the students were bored.
+ boring
- bored
- bore
- boredom
- boringly
= Ders duygu hissetmez, duyguyu verir: "-ing". Sıkılan öğrenciler "bored".
? ---- the youngest child in the group managed to finish the race.
+ Even
- Only
- Almost
- Hardly
- Quite
= En küçüğü bile bitirdi. Beklenmeyen kişinin önüne "even" gelir.
? The river is ---- deep for small children to swim in.
+ too
- so
- enough
- such
- very much
= "... için fazla derin": "too" + sıfat + "for" + "to".

# karsilastirma
? The second test was ---- than the first one.
+ far more difficult
- very more difficult
- more difficulter
- the most difficult
- as difficult
= "than" varsa comparative gerekir. Onu "far" güçlendirir, "very" güçlendiremez.
? This is ---- book I have ever read.
+ the most interesting
- more interesting
- the more interesting
- most interesting
- as interesting
= "I have ever read" bütün grubu gösterir: superlative, başında "the".
? Canada is ---- than any other country in America.
+ larger
- the largest
- as large
- large
- more large
= "than any other" ile comparative gelir, anlam yine "en büyük" olur.
? The new road is not ---- the old one.
+ as wide as
- so wide than
- wider as
- as wide than
- the widest of
= Olumsuz eşitlik: "not as ... as". "as" ile "than" aynı kalıpta karışmaz.
? The more carefully you plan, ---- mistakes you will make.
+ the fewer
- the less
- fewer
- the few
- less
= "The more ..., the ..." kalıbı. "mistakes" sayılır, bu yüzden "fewer".
`;
