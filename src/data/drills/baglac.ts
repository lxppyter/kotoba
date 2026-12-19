// Bağlaçlar. Satır: bağlaç | ardından ne gelir | Türkçesi | örnek ([ ] içi bağlaç) | yanlış seçenek yapılmayacak ilişkiler
export const BAGLAC = `
## Zıtlık
although | + cümle | -e rağmen, -se de | [Although] the test was difficult, most students passed it.
though | + cümle | -e rağmen, -se de | [Though] he was tired, he finished the report.
even though | + cümle | -e rağmen (vurgulu) | [Even though] the evidence was clear, nobody believed her.
while | + cümle | -iken, oysa | [While] some people enjoy living in cities, others prefer the countryside.
whereas | + cümle | oysa, -iken | The north is wet, [whereas] the south receives hardly any rain.
despite | + isim / -ing | -e rağmen | [Despite] the cold weather, the match was played.
in spite of | + isim / -ing | -e rağmen | [In spite of] having little money, they travelled a lot.
despite the fact that | + cümle | -dığı hâlde | The plan failed [despite the fact that] everyone supported it.
notwithstanding | + isim | -e rağmen (resmî) | [Notwithstanding] several delays, the bridge was completed.
however | ; however, + cümle | ancak, ne var ki | The drug is effective; [however], it is very expensive.
nevertheless | ; nevertheless, + cümle | yine de | The risks were high; [nevertheless], they decided to continue.
nonetheless | ; nonetheless, + cümle | yine de | The sample was small; [nonetheless], the results are interesting.
even so | ; even so, + cümle | öyle olsa bile, yine de | The hotel was old; [even so], we enjoyed our stay.
yet | , yet + cümle | ama yine de | He studied hard, [yet] he failed the exam.
but | , but + cümle | ama | She called several times, [but] no one answered.
still | ; still, + cümle | yine de | The work is tiring; [still], it pays well.
on the other hand | ; on the other hand, + cümle | öte yandan | City life is exciting; [on the other hand], it can be stressful.
in contrast | ; in contrast, + cümle | buna karşılık | The first group improved quickly; [in contrast], the second made no progress.
on the contrary | ; on the contrary, + cümle | tam tersine | The change did not harm sales; [on the contrary], it doubled them.
contrary to | + isim | -in aksine | [Contrary to] popular belief, bulls are not angered by the colour red.
unlike | + isim | -den farklı olarak | [Unlike] most birds, penguins cannot fly.
as opposed to | + isim | -in aksine, -e karşılık | The course focuses on practice [as opposed to] theory.
however hard | + özne + fiil | ne kadar çok ... -se de | [However hard] he tried, he could not open the door.
no matter how | + sıfat/zarf + cümle | ne kadar ... olursa olsun | [No matter how] careful you are, accidents can happen.
much as | + cümle | her ne kadar ... -se de | [Much as] I admire his work, I cannot agree with him.
in contrast to | + isim | -in aksine | [In contrast to] his brother, he is very shy.

## Ekleme
moreover | ; moreover, + cümle | üstelik, dahası | The flat is small; [moreover], the rent is too high.
furthermore | ; furthermore, + cümle | ayrıca, dahası | Cycling is cheap; [furthermore], it is good for your health.
in addition | ; in addition, + cümle | ek olarak | The hotel has a pool; [in addition], there is a large garden.
in addition to | + isim / -ing | -e ek olarak | [In addition to] English, she speaks Arabic and French.
besides | + isim / -ing ya da ; besides, + cümle | -in yanı sıra; üstelik | [Besides] working full time, he is studying for a degree.
additionally | ; additionally, + cümle | ek olarak | The app is free; [additionally], it works without the internet.
what is more | ; what is more, + cümle | dahası | The material is strong; [what is more], it can be recycled.
as well as | + isim / -ing | -in yanı sıra | Exercise improves the mind [as well as] the body.
along with | + isim | ile birlikte | Stress, [along with] poor diet, can cause serious illness.
apart from | + isim / -ing | -in yanı sıra, -den başka | [Apart from] being expensive, the machine is difficult to use.

## Sebep
because | + cümle | çünkü, -dığı için | The flight was cancelled [because] there was thick fog.
because of | + isim | -den dolayı | The flight was cancelled [because of] thick fog.
since | + cümle | -dığı için, madem ki | [Since] nobody objected, the proposal was accepted.
as | + cümle | -dığı için | [As] it was getting dark, the climbers decided to return.
for | , for + cümle (ortada) | çünkü (resmî) | The villagers were worried, [for] it had not rained in months.
due to | + isim | -den dolayı | The delay was [due to] a technical problem.
owing to | + isim | -den dolayı | [Owing to] a lack of funds, the museum was closed.
on account of | + isim | -den dolayı, yüzünden | He retired early [on account of] his poor health.
as a result of | + isim | -in sonucunda | [As a result of] the earthquake, thousands lost their homes.
thanks to | + isim | sayesinde | [Thanks to] vaccination, the disease has almost disappeared.
now that | + cümle | artık ... -dığına göre | [Now that] the exams are over, we can relax. | Zaman
seeing that | + cümle | -dığına göre, madem ki | [Seeing that] the shop is closed, we will have to come back tomorrow. | Zaman
inasmuch as | + cümle | -dığı için, -dığı ölçüde (resmî) | The decision is important [inasmuch as] it affects every citizen.
given that | + cümle | -dığı göz önüne alınırsa | [Given that] he had no experience, he did remarkably well. | Koşul
by reason of | + isim | -den dolayı (resmî) | He was excused from the army [by reason of] his age.
by virtue of | + isim | sayesinde, -den dolayı (resmî) | She became a citizen [by virtue of] her marriage.
on the grounds that | + cümle | gerekçesiyle | The request was refused [on the grounds that] it came too late.
on the grounds of | + isim | gerekçesiyle | He resigned [on the grounds of] ill health.
seeing as | + cümle | madem ki, -dığına göre | [Seeing as] we are all here, let's begin. | Zaman

## Sonuç
therefore | ; therefore, + cümle | bu nedenle | The road was blocked; [therefore], we took another route.
thus | ; thus, + cümle ya da , thus + -ing | böylece, bu nedenle | The company cut its costs, [thus] increasing its profits.
hence | ; hence, + cümle ya da + isim | bu yüzden | The river often floods; [hence], few people live near it.
consequently | ; consequently, + cümle | sonuç olarak | She missed the deadline; [consequently], her application was rejected.
as a result | ; as a result, + cümle | sonuç olarak | It did not rain for months; [as a result], the crops failed.
accordingly | ; accordingly, + cümle | buna göre, dolayısıyla | The rules have changed; [accordingly], we must revise our plans.
so | , so + cümle | bu yüzden | The museum was free, [so] it was very crowded.
so that (so ... that) | so + sıfat/zarf + that + cümle | o kadar ... ki | The lecture was [so] boring [that] half the audience left.
such that (such ... that) | such + (a) + sıfat + isim + that | öyle bir ... ki | It was [such] a heavy storm [that] several trees fell.
for this reason | ; for this reason, + cümle | bu nedenle | Bats hunt at night; [for this reason], they rely on sound.
as a consequence | ; as a consequence, + cümle | sonuç olarak | The bridge collapsed; [as a consequence], the village was cut off.
that is why | ; that is why + cümle | bu yüzden | The soil is poor; [that is why] few crops grow here.
which is why | , which is why + cümle | bu yüzden | The road is narrow, [which is why] lorries cannot use it.

## Zaman
when | + cümle | -dığında | [When] the bell rang, everyone left the room.
as soon as | + cümle | -er -mez | [As soon as] the results are announced, I will call you.
once | + cümle | -ince, bir kez ... -di mi | [Once] you understand the rule, the exercise becomes easy. | Koşul
until | + cümle / isim | -e kadar | Stay here [until] the rain stops.
by the time | + cümle | -dığında, -ene kadar | [By the time] the police arrived, the thief had escaped.
before | + cümle / isim / -ing | -den önce | Check your answers [before] you hand in the paper.
after | + cümle / isim / -ing | -den sonra | [After] she had finished her degree, she moved abroad.
while (zaman) | + cümle (sürekli) / -ing | -iken, sırasında | [While] I was waiting for the bus, I saw an old friend.
during | + isim | sırasında, boyunca | Many animals sleep [during] the day.
whenever | + cümle | her ne zaman ... -se | [Whenever] he hears that song, he thinks of home. | Koşul
the moment | + cümle | -dığı anda | [The moment] she saw the letter, she started to cry.
no sooner than (no sooner ... than) | No sooner had + özne + V3 + than + V2 | -er -mez | [No sooner] had we left the house [than] it began to snow.
hardly when (hardly ... when) | Hardly had + özne + V3 + when + V2 | -er -mez | [Hardly] had the film started [when] the lights went out.
since (zaman) | + V2 / tarih; ana cümle have V3 | -den beri | They have lived abroad [since] they got married.
meanwhile | ; meanwhile, + cümle | bu arada | Boil the rice; [meanwhile], chop the vegetables.
upon | + isim / -ing | -ınca, -er -mez | [Upon] hearing the news, she left for the airport.
as long as (zaman) | + cümle | -dığı sürece | I will remember that day [as long as] I live. | Koşul
barely when (barely ... when) | Barely had + özne + V3 + when + V2 | -er -mez | [Barely] had the meeting begun [when] an argument broke out.
just as (zaman) | + cümle | tam -dığı sırada | The phone rang [just as] I was leaving the house. | Benzerlik ve örnek
for (süre) | + süre; ana cümle çoğunlukla have V3 | -dır, boyunca | The castle has been empty [for] two hundred years.

## Koşul
if | + cümle | eğer, -se | [If] you heat ice, it melts.
unless | + cümle (olumlu kurulur) | -medikçe, -mezse | You will not succeed [unless] you practise every day.
provided that | + cümle | -mesi koşuluyla | You may borrow the book [provided that] you return it by Friday.
providing that | + cümle | -mesi koşuluyla | We will arrive on time, [providing that] there is no traffic.
as long as (koşul) | + cümle | -mesi koşuluyla, yeter ki | You can stay with us [as long as] you help with the housework. | Zaman
on condition that | + cümle | -mesi koşuluyla | He accepted the job [on condition that] he could work from home.
only if | + cümle | ancak ... -se | The machine works [only if] both buttons are pressed.
even if | + cümle | -se bile | [Even if] we leave now, we will miss the train.
supposing that | + cümle | diyelim ki, varsayalım ki | [Supposing that] the bank refuses the loan, what will you do?
in case | + cümle | -ir diye, -ebilir diye | Take an umbrella [in case] it rains. | Amaç
in case of | + isim | durumunda | [In case of] fire, use the stairs. | Zaman
in the event of | + isim | durumunda | [In the event of] an accident, call this number. | Zaman
otherwise | ; otherwise, + cümle | yoksa, aksi takdirde | You must water the plant; [otherwise], it will die.
or else | , or else + cümle | yoksa | Hurry up, [or else] we will be late.
without | + isim / -ing | olmasaydı, olmadan | [Without] your help, I would have failed. | Zıtlık
but for | + isim | olmasaydı | [But for] the seat belt, he would have been killed.
whether or not | + cümle | -se de -mese de | The meeting will go ahead [whether or not] he attends.
assuming that | + cümle | varsayarsak | [Assuming that] prices stay the same, the project will cost two million. | Sebep
suppose | + cümle | diyelim ki, varsayalım ki | [Suppose] you lost your job, what would you do?
what if | + cümle | ya ... -se | [What if] the train is late? We will miss our flight.
if only | + V2 / had V3 | keşke | [If only] I had listened to your advice!

## Amaç
so that | + cümle (can, could, will, would) | -sin diye, -mesi için | She spoke slowly [so that] everyone could understand her.
in order that | + cümle (may, might, can) | -mesi için (resmî) | The lights were turned off [in order that] the stars might be seen.
in order to | + yalın fiil | -mek için | He moved to London [in order to] improve his English.
so as to | + yalın fiil | -mek için | They left early [so as to] avoid the traffic.
for the purpose of | + -ing / isim | amacıyla | The data was collected [for the purpose of] measuring air quality.
with a view to | + -ing | amacıyla, niyetiyle | They bought the land [with a view to] building a school.
with the aim of | + -ing | amacıyla | The society was founded [with the aim of] protecting wildlife.
lest | + özne + (should) + yalın fiil | -mesin diye, korkusuyla | She hid the letter [lest] her father should read it.
for fear that | + cümle | korkusuyla, -mesin diye | He said nothing [for fear that] he might upset her. | Sebep

## Benzerlik ve örnek
similarly | ; similarly, + cümle | benzer şekilde | Cats use their whiskers to feel; [similarly], rats explore with theirs.
likewise | ; likewise, + cümle | aynı şekilde | The first team trained daily; [likewise], the second never missed a session.
just as | + cümle | tıpkı ... gibi | [Just as] plants need light, children need affection. | Zaman
like | + isim | gibi | [Like] her mother, she became a surgeon.
in the same way | ; in the same way, + cümle | aynı şekilde | Muscles grow with use; [in the same way], memory improves with practice.
for example | ; for example, + cümle | örneğin | Some animals can live without water for days; [for example], camels can.
for instance | ; for instance, + cümle | örneğin | Many words have changed meaning; [for instance], "nice" once meant "foolish".
such as | + isim | gibi, örneğin | Root vegetables [such as] carrots store energy underground.
as if | + cümle | sanki, -mış gibi | He behaves [as if] he owned the place.
as though | + cümle | sanki, -mış gibi | She looked at me [as though] I were a stranger.
`;

// Eşleşmeli bağlaçlar. Satır: kalıp | boşluğa gelen | Türkçesi | cümle | boşluğa uyabilecek başka seçenekler
export const ESLESMELI = `
neither ... nor | nor | ne ... ne de | Neither the manager ---- the staff knew about the decision.
either ... or | or | ya ... ya da | You can either pay now ---- send the money later.
both ... and | and | hem ... hem de | Both the book ---- the film were a great success.
not only ... but also | but also | yalnızca ... değil, aynı zamanda | The plan is not only expensive ---- difficult to carry out.
whether ... or | or | -se de ... -se de; mi ... mi | I cannot decide whether to accept the offer ---- refuse it.
no sooner ... than | than | -er -mez | No sooner had she sat down ---- the phone rang.
hardly ... when | when | -er -mez | Hardly had we arrived ---- it started to rain.
scarcely ... when | when | -er -mez | Scarcely had he finished speaking ---- the audience began to applaud.
so ... that | that | o kadar ... ki | The box was so heavy ---- nobody could lift it.
such ... that | that | öyle bir ... ki | It was such a good offer ---- we could not refuse it.
as ... as | as | kadar | The new model is not as reliable ---- the old one.
rather ... than | than | -mektense | I would rather stay at home ---- go out in this weather.
more ... than | than | -den daha | The journey took more time ---- we had expected.
the same ... as | as | ile aynı | She earns the same salary ---- her colleagues.
between ... and | and | ... ile ... arasında | There is a clear link between diet ---- health.
from ... to | to | -den ... -e | The temperature ranges from five ---- thirty degrees.
just as ... so | so | nasıl ... öyle de | Just as the body needs food, ---- the mind needs ideas.
the more ... the more | the more | ne kadar ... o kadar | The more you read, ---- you learn.
not ... but | but | ... değil, ... | The problem is not the cost ---- the time it requires.
no ... other than | than | -den başka hiç | There was no option other ---- to wait.
would rather ... than | than | -mektense -meyi yeğlemek | They would rather walk ---- wait for another bus.
prefer ... to | to | -i -e tercih etmek | Most children prefer playing outside ---- doing homework.
too ... to | to | -emeyecek kadar | The water was too cold ---- swim in.
one ... the other | the other | biri ... öteki | Of the two sisters, one is a doctor and ---- is a teacher.
`;
