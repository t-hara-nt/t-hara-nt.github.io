//季節の日付設定 =============================================
var Now = new Date(); //今日の日時を取得
var WakaY = m.getFullYear(); //今年の年号（西暦）を取得
var WakaM = m.getMonth() +1; //月を取得
var WakaD = m.getDate(); //日を取得

var WakaW = Math.floor(WakaD/7);

// 和歌リスト 1月=============================================

var WakaJan=['Aratashiki &nbsp; toshi no hajime no &nbsp; hatsuharu no &nbsp; &nbsp;  kehu huru yuki no &nbsp; iyashike yogoto','Mine no yuki mo &nbsp; mada huru toshi no &nbsp; sora nagara &nbsp; &nbsp; katahe kasume ru  &nbsp; haru no kayohi ji ','Tsuki ya ara nu &nbsp; haru ya mukashi no &nbsp; haru nara nu &nbsp; &nbsp; waga mi hitotsu ha &nbsp; moto no mi ni shi te','Aratama no &nbsp; toshi no ake yuku &nbsp; yama-kadura &nbsp; &nbsp; kasumi wo kake te &nbsp; haru ha ki ni keri','Miduumi no &nbsp; kohori ha toke te &nbsp; naho samushi &nbsp; &nbsp; mikaduki no kage &nbsp; nami ni utsurohu','Haikunterke Haikoshitemturi<br /> Moshiresani kamuiesani tapkashike<br /> chiehorari okayash.<br /> Shineanto ta soita soineash inkarash awa,<br /> pirka neto netokurkashi teshnatara, atuisho kata<br /> Okikirmui Shupunramka Samayunkur<br /> repa kushu resoush wa paye korokai. Shirki chiki<br /> chikor wenpuri unkosankosan.']

var TranslateJan=["I hope that there is as much good news this year as snow we have today &mdash;the New Year's day.",'It is still snowing on mountainsides and the sky looks like the same one as it did last year. <br /> By contrast a haze lays on one side of the sky, which side is a path spring comes on. ',"Has the moon chaged? Isn't the spring this year the same as that in the past? <br /> I'm feeling as if I was the last person who remained unchanged.",'At the dawn of the new year &mdash; <br />spring has come decorating the top of the mountain with spring haze like a woman with a barette. ','Lake ice has melted but it is still so cold. The crescent moon is reflected on the wavy lake surface.','Haikunterke Haikoshitemturi<br /> On the cape of the nation, on the cape of the God,<br /> I had been just sitting.<br /> One day, I went outside and found that<br /> the spacious sea became calm. And there, <br /> Okikirmui, Shupunramka and Samayunkur <br /> went fishing on board a three-seated boat together. When I saw them, <br /> I found that I had got a taste for mischief.']

var AuthorJan=["Ohtomo no Yakamochi<br /> Man'y&#333;sh&#363; Volume 20 &nbsp; 4540", "Shokushi-Naishin'noh (Princess Shokushi)<br /> Shokushi-Naishin'noh-sh&#363;",'Ariwara no Narihira<br /> Kokin Wakash&#363; Volume 15 <em>Love 5</em>&nbsp; 747','Juntoku no In <br />Shoku-Senzaish&#363; 7','Shimaki Akahiko<br /> Taikyosh&#363; 646','Kamuy Yukar (an epic of the gods)<br /> quoted from <a href="https://en.wikipedia.org/wiki/Yukie_Chiri">Yukie Chiri</a>&apos;s <em>Ainu Shiny&#333;sh&#363;</em> (Collection of Ainu epics of the gods)']

var NoteJan=['This poem is often quoted as a new year greeting in Japan &mdash; a happy new year!!','This poem is homage to the poem composed by Ohshikouchi no Mitsune in Kokin Wakash&#363; 168 <br /> <span class="brush" style="font-size:1.2em;"> Natsu to aki to &nbsp; ikikahu sora no &nbsp; kayohi ji ha &nbsp; &nbsp; katahe suzushiki &nbsp; kaze ya huku ramu </span> <br /> (I wonder if cool winds are blowing or not on one side of a sky path which summer goes and autumn comes on).','According to Section 4 of <em>The Tales of Ise</em>, this poem describes the feeling of Ariwara no Narihira <br /> (one of the most famous poets in the Heian period); <br /> he missed Princess of Nij&#333; (Fujiwara no Takaiko) who had got married to the Emperor at that time and left her house.','<em>Yama-kadura</em> is the Japanese name for club moss. <br /> Club moss was thought to have spiritual power, and hence one put on it as a barette at religious services in ancient Japan.','','This is the beginning part of Chironnup yaieyukar (the song sung by a fox), "Haikunterke Haikoshitemturi."<br /> Okikirmui is a mythical hero or a culture-giving deity appearing in Ainu tradition, <br /> who is also called <a href="https://en.wikipedia.org/wiki/Ae-oyna-kamuy">Ae-oyna-kamuy</a>, Ainurakkur, Okikurmi and so on. <br /> Shupunramka and Samayunkur are said to be the gods acompanying Okikirmui, <br /> who are also said to be brothers or cousins of Okikirmui.<br />']


// 和歌リスト 2月=============================================

var WakaFeb=["Tachi yori shi &nbsp; sode ni utsure ru &nbsp; ume ga ka ha &nbsp; &nbsp; ko no moto tohoku &nbsp; sugi te koso shire","Huru yuki ni &nbsp; maki no soma yama &nbsp; ato tae te &nbsp; &nbsp; ono no hibiki mo &nbsp; kesa ha kikoe zu", "Mukashi yori ima ni watari kuru kurofune, <br /> wen ga tsukure ba fuka no we to naru, <br /> Santa Maria.", "Momoshiki no &nbsp; ohomiyabito wo &nbsp; kiki tugi te &nbsp; &nbsp; oni ohu hodo ni &nbsp; yo ha nari ni keri", "Asaborake &nbsp; ariake no tsuki to &nbsp; miru made ni&nbsp; &nbsp; Yoshino no sato ni &nbsp; hure ru shirayuki","Kisaragi no &nbsp; ama tsu hikari ni &nbsp; hikausen &nbsp; &nbsp; Nickolai-dera no &nbsp; uhe wo hashire ri"]

var TranslateFeb=["I did not notice a smell of <em>ume</em> blossoms from a sleeve of my clothes <br /> until I came here far from the <em>ume</em> tree which I called at.","Because of heacy snow, there is no indication of a person in the timber mountains. <br /> I cannot even hear a clash of an ax this morning. ","Many <em>black ships</em> has come from abroad for a long, long time, <br /> but they should sink deep into the sea and become baits of sharks <br /> when they lose the will of the God of the sea. <br /> Santa Maria.","Since I had heard courtiers driving the evil away one after another, <br /> I joined them and got too enthusiastic to notice that night has fallen!","At dawn, Yoshino's village lay in a haze of falling snow. <br /> So I thought it was the morning moon still remaining in the dim morning sky!","In the shiny sky of February, an airship is flying over Nickolai Cathedral."]

var AuthorFeb=["Hagiwara S&#333;ko<br /> Shinonoha-s&#333;","Shinkaku<br /> Ch&#363;g&#363; no suke Shigeie asomi no ie no Utaawase &nbsp; Snow 111","Matsu no ha","Kinugasa Ieyoshi<br /> Shinsen-rokujoudai-waka Volume 1 &nbsp; 211","Sakanoue no Korenori<br /> Kokin Waka s&#333;  Winter 332","Sait&#333; Mokichi <br /> Shakkou (Red Light)"]

var NoteFeb=["Hagiwara Souko was a scholar Japanese litarature in Tenmei Era (the Edo Period).",'',"This is a samisen tune published in <em>Matsu no ha</em> inherited around the exotic sity Nagasaki, <br /> where had been a base port of <em>Nanban trade</em> (&ldquo;Southern barbarian trade&rdquo;) for a long time. <br /> This tune was very popular among lovers of Nagasaki; <br /> for instance, it was quoted at the beginning part of Kitahara Hakush&#363;'s <em>Jash&#363;mon</em> <br /> and also quoted in Takehisa Yumeji's <em>Samisen-soh</em>.",'This poem is on <em>Tsuina</em> or <em>Oniyarae</em> which is an indispensable event of <em>Setsubun</em> on 3rd February. <br /> For details, refer to the <a href="http://en.wikipedia.org/wiki/Setsubun">Wikipedia page</a>.','Sakanoue no Korenori was one of the <a href="https://en.wikipedia.org/wiki/Thirty-Six_Immortals_of_Poetry">Thirty-six Immortals of Poetry</a>.  This poet is also famous as the thirty-first <em>Waka</em> of <a href="https://en.wikipedia.org/wiki/Ogura_Hyakunin_Isshu">Ogura Hyakunin Isshu</a>.','<a href="https://en.wikipedia.org/wiki/Holy_Resurrection_Cathedral">Nickolai Cathedral</a> (Tokyo Holy Resurrection Cathedral) is the main cathedral of the Japanese Orthodox Church. <br /> <a href="https://en.wikipedia.org/wiki/Mokichi_Saitō">Sait&#333; Mokichi</a> was a Japanese poet of the Taish&#333; period, who was also famous for a central member of Araragi school. <br /> Finally, &lsquo;Kisaragi&rsquo; is an ancient Japanese word standing for February.']


// 和歌リスト 3月=============================================

var WakaMar=["Nami nu kwin tumari &nbsp; kaji nu kwin tumari &nbsp; &nbsp; Shuyui-ting Ganashi &nbsp; miunchi wugama","Shahunahu no &nbsp; nihohi mo madaki &nbsp; hako iri no &nbsp; &nbsp; musume no gotoshi &nbsp; kehu no hatsu hina", "Nanahe yahe &nbsp; hana ha sake domo &nbsp; yamabuki no &nbsp; &nbsp; mi no hitotsu dani &nbsp; naki zo ayashiki", "Kusamakura &nbsp;  tabi yuku kimi wo &nbsp; hitome oo mi &nbsp; &nbsp; sode hura zu shi te &nbsp; amata kuyashi mo", "Kochi huka ba &nbsp; nihohi wokose yo &nbsp; ume no hana &nbsp; &nbsp; aruji nashi tote &nbsp; haru wo wasuru na","Michiyo he te &nbsp; nari keru mono wo &nbsp; nadote kaha &nbsp; &nbsp; momo to shimo hata &nbsp; naduke some kemu"]

var TranslateMar=["Be calm, waves. Die down, winds. <br /> Since the King of Shuri has come here, we would like to have an audience with Him. ","The scent of camphor has still remained. <br /> The dolls I has just desplayed look like daughters kept in cotton wool.","Although Kerria blossoms are fully in bloom, strangely they bear no seeds at all. <br/ > (And I am very sorry that there is not a single straw raincoat to lend you)","I feel very sorry that I could not wave the sleeves at you, <br /> worrying about being in the public eye.","When the wind blows from the east, send me your beautiful scent, my dear plum blossoms. <br /> Do not miss the spring, though your owner is not by your side.","I've heard that the seven longevity peaches of the Queen Mother of the West would ripen once every three thousand years. <br /> Thus I wonder why people began to call a peach &lsquo;momo&rsquo; (which stands for &lsquo;one hundred&rsquo;)."]

var AuthorMar=["Onna Nabe (Nabee)<br /> Ry&#363;ka (Okinawan poetry)","Ohta Nampo<br/> Yomo-no-aka &nbsp; Second Volume","Nakatsukasa ky&#333; &nbsp; Kaneakira shin'noh<br />Gosh&#363;i Wakash&#363; 1154","Anonymous<br /> Man'y&#333;sh&#363; Volume 12 &nbsp; 3184","Sugawara no Michizane<br /> Sh&#333;i  Waka s&#333; Volume 16  Miscellaneous Spring 1006","Kasan-in<br />Gosh&#363;i Wakash&#363; Volume 2 &nbsp; Spring 128"]

var NoteMar=["<em>Shuri</em> is the capital city of Ry&#363;ky&#363;, ancient Okinawa, which now belongs to Naha city.<br /> <em>Sui-ten Ganashi</em> (<em>Shuyui-ting Ganashi</em> in Okinawan language) is the honorary title of the King of Ry&#363;ky&#363; Kingdom.",'March Third is <em><a href="http://en.wikipedia.org/wiki/Shangsi_Festival">Shangsi Festival</a></em>, which is also known as <em>Hinamatsuri</em> or <em>Doll&apos;s Festival</em> in Japan. <br /> In ancient Japan, courtiers held a festival to pray for health and to ward off evils. <br /> Meanwhile playing with paper dolls (<em>Hiina-asobi</em>) became popular in the court. <br /> It is said that these got combined into today&apos;s customs: that is, displaying graceful dolls (<em>Hina-ningyo</em>) on that day. <br /> For details, refer to the <a href="http://en.wikipedia.org/wiki/Hinamatsuri">Wikipedia page</a>.',"This poem is famous for so-called &laquo;the legend of a Kerria village&raquo; which tells; <br /> &#332;ta D&#333;kan (famous as the person who built Edo Castle) went hunting with a falcon around Waseda <br /> and then he was caught in a shower. So he called at a house at Omokage Bridge, <br /> where he was received by a little girl. When he asked her to lend him a raincoat, <br /> she passed a Kerria branch to him and indirectly declined his request after this poem. <br /> (the words <em>mi no</em> have double meanings; one is <em>a seed</em> and the other is <em>a straw raincoat</em>)",'In ancient Japan, one &ldquo;waved the sleeves&rdquo; of their clothes (<em>Kimonos</em>) to express farewell.','This is one of the most famous poems, composed by Sugawara no Michizane<br /> when he had been relegated to Dazaifu (Fukuoka Prefecture today) by Fujiwara Family. <br /> The <em>Tobiume Densetsu</em> (Legend of the Flying Plum Tree) tells us that <br /> the plum tree has flown to Dazaifu Shirine, missing its owner Michizane.','This poem was composed in the motif of an ancient Chinese legend, which told that<br />  <a href="https://en.wikipedia.org/wiki/Queen_Mother_of_the_West">the Queen Mother of the West</a> gave seven longevity peaches, which would ripen <br /> once <em>every three thousand years</em>, to <a href="https://en.wikipedia.org/wiki/Emperor_Wu_of_Han">the Emperor Wu of Han</a>, the seventh Han dynasty of China <br /> who had been longing for eternal youth. In ancient Japan, <br />  the term &lsquo;momo&rsquo; means not only a peach but also &lsquo;one hundred,&rsquo; <em>not three thousand years!</em>']


// 和歌リスト 4月=============================================

var WakaApr=["Mi watase ba &nbsp; yanagi sakura wo &nbsp; koki maze te &nbsp; &nbsp; miyako zo haru no &nbsp; nishiki nari keru","Fukakusa no &nbsp; nobe no sakura shi &nbsp; kokoro ara ba &nbsp; &nbsp; kotoshi bakari ha &nbsp; sumizome ni sake","Sakura bana &nbsp; toshi no hitotose  &nbsp; nihohu tomo &nbsp; &nbsp; satemo aka de ya &nbsp; konoyo tsuki namu","Hana mire ba &nbsp; sono ihare toha &nbsp; nakere domo &nbsp; &nbsp; kokoro no uchi zo &nbsp; kurushikari keru","Yuku haru ya &nbsp;  tori naki uo no &nbsp; me ha namida","Sakura chiru &nbsp; hana no tokoro ha &nbsp; haru nagara &nbsp; &nbsp; yuki zo huri tsutsu &nbsp; kie gate ni suru"]

var TranslateApr=["If you glance over Kyoto City, its splendid view looks like a spring brocade into which willows and cherries are woven.","If cherry blossoms on fields around Mount Fukakusa had sentiment, <br /> I wish they bloomed in pale grey this year, at least.","Even if cherry blossoms smell not only in spring but in a whole year, <br /> I will not become tired of them till the end of the world.","I feel so sorry when I see cherry blossoms; <br /> although there is no particular reason.","Alas, spring has been passing&mdash;  <br /> Birds are plaintively singing, and the eyes of fish seem to be wet with tears.","  Cherry blossoms are falling here <br /> &mdash;they look like snow remaining in spring!!!"]

var AuthorApr=["Susei Houshi<br /> Kokin Wakash&#363; &nbsp; 56","Kamitsuke no Mineo <br /> Kokin Wakash&#363; 832","Minamoto no Moromitsu <br /> Shin Chokusen Wakash&#363; &nbsp; 105","Saigy&#333; &nbsp; Houshi <br /> Sankash&#363; 1154","Matsuo Bash&#333;<br /> Oku no Hosomichi &nbsp; Senju","Souku Houshi<br /> Kokin Wakash&#363; 75"]

var NoteApr=['','A requiem for Fujiwara no Mototsune (<em>Kampaku</em>, that is, a senior regent) who died in January 891.','This poem describes well how much Japanese LOVE cherry blossoms.','','This is the initial <em>haiku</em> in Matsuo Bash&#333;&apos;s <em>Oku no Hosomichi</em>. <br /> Bash&#333; composed this <em>haiku</em> when he left the boat at Senju, the starting point of his long journey.','']


// 和歌リスト 5月=============================================

var WakaMay=['Haru sugi te &nbsp; natsu ki taru rashi &nbsp; shirotahe no &nbsp; &nbsp; koromo hoshi tari  &nbsp; Ame no Kaguyama','Satsuki yami &nbsp; na wo arahase ru &nbsp; koyohi kana &nbsp; &nbsp; tasokare toki mo &nbsp; sugi nu to omofu ni','Kehu sahe ya &nbsp; hiku hito mo naki  &nbsp; mi kakure ni &nbsp; &nbsp; ohuru ayame no &nbsp; ne nomi nakare mu','Wasure-gusa &nbsp; tsumi te kahera mu &nbsp; Sumiyoshi no &nbsp; &nbsp; ki-shi kata no yo ha &nbsp; omohide mo nashi','Haru kure te &nbsp; satsuki matsu ma no &nbsp; hototogisu &nbsp; &nbsp; hatsune wo shinobe &nbsp; miyamabe no sato','Koinobori &nbsp; Fuji no susono ni &nbsp; o wo tarasu']

var TranslateMay=['Spring has passed and summer seems to have arrived: <br /> garments of white are hung to dry on Ame no Kaguyama.','&ldquo; In complete darkness of May, you won great fame this evening.&rdquo; <br /> &ldquo; I just gave my name because one could not recognize each other after twilight.&rdquo;','Although it is <em>Tango no Sekku</em> today, no one pick up Siberian irises hidden in the riverside; <br /> only their roots will be carried by the flow.<br /> And then I will isolate myself and cry out lacking discretion.','I&apos;ll pick flowers of <em>Wasure-gusa</em> at Sumiyoshi and go back home;<br /> there have been no good memories in my life.','Spring has gone, and a lesser cuckoo sings waiting for the advent of May.<br />Let us appreciate its first song, at this village deep in the mountain.','<em>Koinobori</em> is hanging down his tail on the skirts of Mt. Fuji.']

var AuthorMay=["Jit&#333; Tennou (Empress Jit&#333;)<br /> Man'y&#333;sh&#363; Volume 1 &nbsp; 28",'Heike Monogatari (The Tale of the Heike) &nbsp; Volume 4','Genji Monogatari (the Tale of Genji) &nbsp; Hotaru','Taira no &nbsp; Munenaka<br /> Gosh&#363;i Wakash&#363; 1066','Sakamoto Ry&#333;ma','Yamaguchi Seishi']

var NoteMay=['<em>Ame no kaguyama</em> (Mt. Ama-no-Kagu) is one of three famous mountains in Nara; <br />so-called <em>Yamato Sanzan</em>, consisting of Mt. Miminashi, Mt. Unebi and Mt. Ama-no-Kagu. A variant of this poet: <br /> <span class="brush" style="font-size:1.2em;">Haru sugi te &nbsp; natsu ki ni ke rashi &nbsp; shirotahe no &nbsp; &nbsp; koromo hosu tehu  &nbsp; Ama no Kaguyama </span><br /> is also famous as the second <em>Waka</em> of <a href="https://en.wikipedia.org/wiki/Ogura_Hyakunin_Isshu">Ogura Hyakunin Isshu</a>.','This poem was said to be exchanged by the then Minister of the Right <em>Fujiwara no Kinyoshi</em> and <em>Minamoto no Yorimasa</em>, <br /> who was famous for slaying the Japanese phantom <a href="https://en.wikipedia.org/wiki/Nue"><em>Nue</em></a> according to folklore.','This is a love poem sended by <em>Hotaru Hy&#333;buykoh-no-miya</em> (a younger brother of <em>Hikaru Genji</em>)<br /> to Princess <em>Tamakazura</em> (quoted from <em>The tale of Genji</em>). <br /> This poem was criticised by the narrator as <span class="brush">kotonaru koto nashi ya</span> (It&apos;s not so great), <br />and moreover the answer from <em>Tamakazura</em> was also severe: <br /> <span class="brush" style="font-size:1.2em;">Arahare te &nbsp; itodo asaku mo &nbsp; miyuru kana &nbsp; &nbsp; ayame mo waka zu &nbsp; naka re keru ne no </span> <br /> (As you described explicitly &quot;I will isolate myself and cry out lacking discretion,&quot; <br /> you seem more and more superficial to me). <br /> Siberian iris is dispensable to celebrating <a href="https://en.wikipedia.org/wiki/Tango_no_sekku"><em>Tango no Sekku</em></a> (<a href="https://en.wikipedia.org/wiki/Dragon_Boat_Festival">Duanwu Festival</a> in Chinese), which is also called <em>Sh&#333;bu no Sekku</em><br />(<em>Sh&#333;bu</em> is one of Japanese names of Siberian iris). ','<em>Wasure-gusa</em> is another name for a daylily, which is said to make one forget bad memories.','Sakamoto Ry&#333;ma is a Japanese prominent figure at the end of <em>Edo</em> era. <br /> He made efforts for <em>Taisei H&#333;kan</em> (the voluntary resignation of Edo Bakufu) <br /> and had a great effect on <a href="https://en.wikipedia.org/wiki/Meiji_Restoration"<em>Meiji Restoration</em></a>, the beginning of the modern era in Japan. <br /> But before the new government was established, he was assassinated in Kyoto (so called <em>Omiya Incident</em>). <br /> See <a href="https://en.wikipedia.org/wiki/Sakamoto_Ryōma" style="font-family:small-caps;">Wikipedia</a> page for details.','Yamaguchi Seishi is a Japanese heiku composer from Kyoto. <br /<a href="https://en.wikipedia.org/wiki/Koinobori"><em>Koinobori</em></a> is a carp-shaped wind socks which is traditionally flown in Japan <br /> to celebrate <a href="https://en.wikipedia.org/wiki/Tango_no_sekku"><em>Tango no Sekku</em></a> (Children&apos;s Day). See <a href="https://en.wikipedia.org/wiki/Koinobori" style="font-family:small-caps;">Wikipedia</a> page for details.']

// 和歌リスト 6月=============================================

var WakaJune=['Natsu mo naho &nbsp; kokoro ha tsuki nu &nbsp; adisawi no &nbsp; &nbsp; yohira no tsuyu ni &nbsp; tsuki mo sumi keri','Kamitsuke no &nbsp; Suta no Akagi no &nbsp; kara yashiro &nbsp; &nbsp; Yamato ni ika-de &nbsp; ato wo tare kemu','Minatsuki no &nbsp; teru hi to ihe do &nbsp; waga yado no &nbsp; &nbsp; nara no ha kage ha  &nbsp; suzushikari keri','Ahuchi saku &nbsp; sotomo no kokage &nbsp; tsuyu ochi te &nbsp; &nbsp; samidare haruru &nbsp; kaze wataru nari','Miyabito no &nbsp; natsu no yosohi no &nbsp; hutaawi ni &nbsp; &nbsp; kayohu mo suzushi &nbsp; adisawi no hana','Tsuyubare no &nbsp; yuu-akane shite &nbsp; sugu kie shi']

var TranslateJune=['You have very emotional scenery even in summer: <br /> look at a dewdrop on four petals of hydrangeas which dewdrop reflects the moonlight.','Why the Buddhist Saint did not go to Yamato (present Nara Prefecture) but came here: <br /> the shrine on Mt. Akagi at Seta, Kamitsuke (present Gumma Prefecture).','Even though the sunlight of June blazes down, <br /> I feel so cool in the shade of Japanese oaks at home. <br />','Dew drops in the shade of chinaberry trees outside the room. <br /> Wind seems to blow through the clear sky thrusting rain clouds away.',"Bluish purple in bloom, hydrangeas look like coutiers' summer clothes<br />&mdash; it is so refreshing scenary!!!",'During a break in the rainy season, the scenery had glowed crimson in the sunset tints, <br /> and then vanished into the night soon.']

var AuthorJune=["Fujiwara no Shunzei<br /> Sen-gohyaku ban Uta-awase (Poetry Contest in 1500 Rounds)",'Minamoto no Sanetomo <br /> Kinkai Wakash&#363; 647','High Priest Gy&#333;son<br />Gyokuy&#333;-sh&#363;','Fujiwara no &nbsp; Tadayoshi<br /> Shinkokin Wakash&#363; 234','Tachibana no Chikage<br /> Ukera ga hana','Takahama Kyoshi<br /> Ryoppyaku-gojikku &nbsp; (&ldquo;650 poems&rdquo;)']

var NoteJune=['Shunzei composed this poem motivated by another poem in Kokin Wakash&#363; 184 (created by an anonymous person) <br /> <span class="brush" style="font-size:1.2em;"> Ko no ma yori &nbsp; mori kuru tsuki no &nbsp; kage mire ba &nbsp; &nbsp; kokoro dukushi no &nbsp; aki ha ki ni keri </span> <br /> (You can know that autumn has come filled with emotional scenery when you see bright moonlight coming through trees).','There are two (or more) interpretations on the terminology <em>kara yashiro</em>; <br /> one insists that this is a variant of <em>kami yashiro</em> and it means just &lsquo;a shrine&rsquo;; <br /> the other insists that it means &lsquo;a Chinese or Korean exotic shrine&rsquo; because <em>kara</em> denotes the ancient kingdom of China or Korea. <br /> Mt. Akagi is a mountain near Tambara.','','This is one of the most popular descriptive poems dealing with the vivid scenary appearing at a break in the rainy season. <br /> The contrast between chinaberries wet in dew and pleasant wind is also very impressive.','<em>Futa-ai</em> is a traditional color of Japan; <br /> bluish purple obtained by dyeing with both deep red and indigo blue. <br /> See the <a href="http://ja.wikipedia.org/wiki/二藍" style="font-variant:small-caps;">Wikipedia</a> page for details (written in Japanese).','<a href="https://en.wikipedia.org/wiki/Kyoshi_Takahama">Takahama Kyoshi</a> was a Japanese poet belonging to the <em>Hototogisu school</em>. <br /> The attached text said that this poem was composed at Marunouchi-Club, Tokyo (17th July).']

// 和歌リスト 7月=============================================

var WakaJuly=['Ama no gawa &nbsp; ahugi no kaze ni &nbsp; kiri hare te &nbsp; &nbsp; sora sumi wataru &nbsp; kasasagi no hashi','Kaki kurashi &nbsp; hare nu omohi no &nbsp; hima naki ni &nbsp; &nbsp; ame shiduku tomo &nbsp; nagare keru kana','Hisakata no &nbsp; hoshi no  hayashi no &nbsp; aki kaze no &nbsp; &nbsp; tachi nuru mie te  &nbsp; tamoto suzushi mo','Waga seko ga &nbsp; ku beki yohi nari &nbsp; sasa ga ne no &nbsp; &nbsp; kumo no okonahi &nbsp; koyohi shirushi mo','Hikohoshi to &nbsp; Tanabatatsume to &nbsp; koyohi ahu &nbsp; &nbsp; ama no kahato ni &nbsp; nami tatsu na yume','Hikoboshi ni &nbsp; kohi ha masari nu &nbsp; ame no gaha &nbsp; &nbsp; hedatsuru seki wo &nbsp; ima ha yame te yo']

var TranslateJuly=['You can clearly see the Milky way since a fog has lifted by a wind of a fan; there is a bridge of magpies on this clear sky.','The cloudy sky makes me depressed, and my heart will never be diverted. <br /> It is raining endlessly, and now my eyes are brimming with a flood of tears.','There are thousands of stars which look like broad forests, <br /> and I feel the wind of autumn at sleeves of my <em>kimono</em>.','I am sure that my darling will come this evening, <br /> for I can clearly see a spider weaving a web near the root of bamboo grass.','Today is the day when <em>Kengyu</em> and <em>Shokujo</em> is allowed to meet only once a year. <br /> So, the waves, do not rise at the midst of the <em>Amanogawa</em> River!!','I love you much more than <em>Hikoboshi</em>, who was allowed to meet his lover only once a year. <br /> Now remove this separating screen, which separates you and me like the </em>Amanogawa</em> River.']

var AuthorJuly=['Kiyohara no Motosuke <br /> Sh&#363;ish&#363; &nbsp; 1086','Preast Jien <br />Shugyokush&#363; Volume 1','Itoh Sachio <br /> Sachio-kash&#363;','Sotoori no &nbsp; Iratsume <br /> Nihon Shoki',"Anonymous<br /> Man'y&#333;sh&#363; Volume 10 &nbsp; 2040",'Ise monogatari (The Tales of Ise) &nbsp; Section 95 </em>Hikoboshi</em>']

var NoteJuly=['According to an ancient Chinese-Japanese legend, 7th July is the anniversary day <br /> when <em>Orihime</em> (Vega) and <em>Hikoboshi</em> (Altair) are allowed to meet only once a year <br />by crossing <em>a bridge of magpies</em> (Cygnus) on the Milky way; refer also to <a href="http://en.wikipedia.org/wiki/Tanabata"><em>Tanabata</em>---Wikipedia</a>. <br /> <a href="https://en.wikipedia.org/wiki/Kiyohara_no_Motosuke">Kiyohara no Motosuke</a> was a Heian period waka poet, who is also famous as one of the <a href="https://en.wikipedia.org/wiki/Thirty-Six_Immortals_of_Poetry">Thirty-six Immortals of Poetry</a>.','',"Itoh Sachio is one of the leading persons of <em>Araragi school</em>. <br />Poets belonging to <em>Araragi school</em> tried to compose poems based on realism or <em>Man'yoh-ch&#333</em>.",'In ancient China, one regarded a spider as a sign of having a familiar guest.','This poem was composed inspired by the famous <a href="http://en.wikipedia.org/wiki/Tanabata"><em>Tanabata</em></a> story. <br /> According to it, <em>Tentei</em> (the Sky Emperor) separated the two lovers, <em>Kengyu</em> (Cowman) and <em>Shokujo</em> (Weaving Princess), <br /> across the <em>Amanogawa</em> River (the Milky way), and allowed them to meet only once a year, the 7th July. <br /> The two lovers <em>Kengyu</em> and <em>Shokujo</em> are said to be represented by the stars, Altair in Aquila and Vega in Lyra, respectively. <br />Note that these two stars and Deneb in Cygnus form the so-called Summer Triangle.','According to Section 95 of the Ise monogartari, the man fell in love with a woman serving Princess of Nij&#333; (Fujiwara no Takaiko). <\br>  He made a pass at her, and so she decided to meet him behind a partition screen. This poem was said to be composed by the man at that time.']

// 和歌リスト 8月=============================================

var WakaAug=['Soko hukaki &nbsp; ike no kagami ni &nbsp; murasaki no &nbsp; &nbsp; iro sahe kake te &nbsp; nihohu fuji nami','Kokoro naki &nbsp; mi ni dani tsuki wo &nbsp; Matsushima ya &nbsp; &nbsp; aki no monaka no &nbsp; yuhugure no sora','Sekishun-chou &nbsp; shikiri ni naki te &nbsp; yama hukami &nbsp; &nbsp; kasokeki michi wo  &nbsp; iyuki kane tsu mo','Mizu no omo ni &nbsp; shiduku hana no iro &nbsp; sayakani mo &nbsp; &nbsp; kimi ga mikage no &nbsp; omohoyuru kana','Ahadishima &nbsp; iya hutanarabi &nbsp; Adukishima &nbsp; iya hutanarabi &nbsp; yoro shiki &nbsp; shima shima <br /> ta ka &nbsp; ta sare arachi shi &nbsp; Kibi naru imo wo &nbsp; ahi mitsuru mono','Huki midashi &nbsp; nowaki ni aruru &nbsp; asaake no &nbsp; &nbsp; iro koki kumo ni &nbsp; ame koboru nari']

var TranslateAug=['The smooth waterfront of a deep lake reflects as a mirror vivid lilac wisteria blossoms rusting in winds like waves','Even though I have only a boorish heart, I am looking forward to moonrise at Matsushima this evening <br /> ------under the evening sky of the fifteenth day of the eighth lunar month.','I am getting deeper and deeper into the mountain hearing dollarbirds singing incessantly. <br /> I have to go ahead, even though I noticed that I hesitated to do so.','The waterfront reflects blossoms so vividly, <br /> which reminds me the spirit of the past Emperor.','As Awajishima Island and Shodoshima Island, islands which I want to stop by are all arranged side by side. <br /> But who took away my lovely wife born at Kibi? We should have been live together forever.','A monstrous typhoon runs through the thick grass. It is a so stormy dawn. <br />Rain falls from heavy clouds, which look deep black.']

var AuthorAug=['Inoue no Ts&#363;jo <br /> &#332;jish&#363;','Date Masamune','Wakabayashi Bokushun <br /> Fuyu-uguisu-sh&#363; &nbsp; Section 4: Sekishun-chou','Ono no Takamura <br /> Kokin Wakash&#363; Volume 16 <em>Laments</em>&nbsp; 845','Homuta no Sumeramikoto (Emperor &#332;jin)<br /> Nihon Shoki &nbsp; Volume 10','Hanazono no in no Ichijo<br /> F&#363;ga Wakash&#363;  Volume 7 <em>Autumn</em> &nbsp; 650']

var NoteAug=['','<em>Matsushima</em> is a picturesque place consisting of about 260 islands on the Matsushima Gulf. <br /> It is one of the three great views of Japan.','Wakabayashi Bokushun is a portry / a teacher, who is popular especially at Hachi&#333;ji City. <br /> He was one of the eldest desciples of Kitahara Hakush&#363;. <br />There is a monument on which this poem is inscribed at Mount Takao.','This is an impressive requiem for the Emperor at the time. <br /> Ono no Takamura, the composer of this requiem, is said to be born at <em>Kouchi-cho</em>, <em>Higashihiroshima city</em>.','<a href="https://en.wikipedia.org/wiki/Emperor_Ōjin">Emperor &#332;jin</a> was the 15th emperor of Japan, considered to have reigned from 270 to 310. <br /> He decided to allow Queen <em>Ehime</em>, who missed her hometown <em>Kibi</em>, to go back there, <br /> and he composed this poem when he saw her ship off.','The ancient Japanese word <em>Nowaki</em> means &ldquo;a monstrous wind runnning through the thick grass&rdquo; (a <em>typhoon</em>).<br /> By choosing this specific word, the composer succeeded in making her poem full of tension.']

// 和歌リスト 9月=============================================

var WakaSep=['Akikaze ni &nbsp; tanabiku kumo no &nbsp; tae ma yori &nbsp; &nbsp; more iduru tsuki no &nbsp; kage no sayakesa','Hakone-yama &nbsp; futago no yama mo &nbsp; aki fukami &nbsp; &nbsp; ake kure kaze ni &nbsp; ko no ha chirikahu','Ichidou no seien hekibin wo tsuki <br /> gohou kezuru ga gotoku rinjun wo kisou <br /> ikukai ka raiousu aso no michi <br /> hajime te miru meizan memmoku no shin','Kehu mo mata &nbsp; yuhuhi ni nari nu &nbsp; nagatsuki no &nbsp; &nbsp; utsuri tomara nu &nbsp; aki no momidi ba','Nagusamuru &nbsp; tomo naki yado no &nbsp; yuhugure ni &nbsp; &nbsp; ahare ha nokose &nbsp; wogi no uhakaze','Utsusemi no &nbsp; inochi wo woshimi &nbsp; nami ni hide &nbsp;&nbsp; Irago no shima no &nbsp; tamamo kari hamu']

var TranslateSep=['How bright moonlight is, which light is peeping from behind clouds trailing in an autumnal breeze!','Autumn deepens at Mount Hakone-Futago-yama: <br />leaves are falling in winds blowing at dawn and at dusk.','There is wisp of smoke in the clear sky. <br /> Five peaks are too steep as if they are scraping the sky. <br /> I cannot count how many times I have been to the trail of Aso, <br /> but the brave figure of Mount Aso today is truly so impressive.','The sum has declined again today. In mid-September, the maple leaves continuously turn crimson. <br /> How great this autumnal scenery is!',"I'm spending an autumn evening at a hermitage without any friends. <br /> Alas, have pity on me &mdash;the breeze running above amur silver grass.",'Even this ephemeral life is dear to me, and so I harvest and eat seaweeds at Irago, getting soaked by waves.']

var AuthorSep=['Saky&#333; no Daibu Akisuke <br /> Shin-kokin wakash&#363; &nbsp; 413','Sone no Yoshitada <br /> Yoshitada-sh&#363;','Tokutomi Soh&#333;',"Utsunomiya Kagetsuna <br /> Syami Ren'yush&#363;",'Jakuren Houshi<br /> Sanbyaku Rokuju ban Uta-awase (Poetry Contest in 360 Rounds)',"Womi no Ohokimi<br /> Man'y&#333;sh&#363; Volume 1 &nbsp; 24"]

var NoteSep=['','<em>Mount Hakone-Futago-yama</em> is a pair of volcanoes by the Lake Ashi-no-ko, <br /> consisting of <em>Mount Kami-Futago-yama</em> and <em>Mount Shimo-Futago-yama</em>.','Mount Aso is an active volcano in Japan, which is one of the most famous picturesque scenery in Kumamoto Prefecture. <br /> It consists of <em>Aso-gogaku</em> (Central five peaks) called <em>Taka-dake</em>, <em>Naka-dake</em>, <em>Neko-dake</em>, <em>Eboshi-dake</em> and <em>Kishima-dake</em>, <br /> and is known to have one of the largest caldera craters in the world. <br /> <em>Tokutomi Soh&#333;</em>, one of the famous Japanese poets in Chinese style, seemed to be especially pleased with Mount Aso.','','','It is said that Womi no Ohkimi composed this poem when he was banished to <em>Igago</em>, <br />which is presumed to be either Cape Irago, Aichi Prefecture or Kamishima Island, Mie Prefecture.']

// 和歌リスト 10月=============================================

var WakaOct=['Nanigoto mo &nbsp; iki te inora mu to &nbsp; omohi shi ni &nbsp; &nbsp; Kaminaduki ni mo &nbsp; nari ni keru kana','Tumai-Takahashi ni &nbsp; nanja jifa utuchi &nbsp; &nbsp; ichika yu nu aki ti &nbsp; tumi ti sasu ra','Kaminaduki &nbsp; sora no hate yori &nbsp; ki taru toki &nbsp; &nbsp; me hiraku hana ha &nbsp; ahare naru ka mo','Ohowigawa &nbsp; ihanami takashi &nbsp; ikadashi yo &nbsp; &nbsp; kishi no momidi ni &nbsp; akarame na se so','Ohowigaha &nbsp; huruki nagare wo &nbsp; tadune ki te &nbsp; &nbsp; arashi no yama no &nbsp; momidi wo zo miru','Sekirei ga &nbsp; tatai te mi taru &nbsp; kabocha naka']

var TranslateOct=['October has already come before I know it while I hesitated to go to a shrine and pray about everything to the God.','I have dropped my favorite silver hairpin from Tomari-Takahashi Bridge. <br />I wonder whether I can find and wear it again after the sun rise.','October comes from the end of the sky, and <br /> a flower is blooming as if it has woken up now. <br /> How impressive it is!',"Waves on the &332;igawa River are very high and washing up rocks.<br /> Hey, the raftsman, don't be careless about your work seeing great red leaves on the shore.",'I have come here to visit historic &#332;igawa River (where I heard that several ancient Emperors had also come).<br /> And I see many maple leaves at Arashiyama dancing in the strong wind!','A wagtail is pecking at a pumpkin.']

var AuthorOct=['Sone no Yoshitada <br />Shika wakash&#363; &nbsp; 140','Anonymous<br /> Ry&#363;ka (Okinawan poetry)','Saito Mokichi<br /> Shakkou (Red Light)',"Minamoto no Tsunenobu<br /> Kin'y&#333; Wakash&#363; 245",'Shirakawa no In<br /> Gosh&#363;i Wakash&#363; 379','Kobayashi Issa<br /> Hachiban Nikki']

var NoteOct=['In Japan October is the month when Gods throughout Japan gather at Izumo, hence They are not at Their local shrines. <br /> &ldquo;Kaminaduki&rdquo; (Kannazuki) &mdash;a Japanese ancient word which stands for October&mdash; signifies &ldquo;the month without Gods.&rdquo;','<em>Tomari-Takahashi</em> is a bridge at Tomari Port in Naha City (Okinawa), which is famous for its great lunar view. <br />This poem is said to have been composed by an anonymous man to comfort his lover; <br />she had lost her favorite silver hairpin and got disappointed.','<a href="https://en.wikipedia.org/wiki/Mokichi_Saitō">Saito Mokichi</a> is also one of the leading Japanese poets of <em>Araragi school</em>. <br /> This poem is so romantic and rather different from his other realistic works, <br />but if one reads it carefully, one can find several characteristics of Mokichi&apos;s poetry in it. ','','','<a href="https://en.wikipedia.org/wiki/Kobayashi_Issa">Kobayashi Issa</a> was a Japanese <em>haiku</em> poet in Edo period. <br /> He composed many approachable and popular verses, <br />including those upon children and lower creatures. <br /> By the way, the &ldquo;pumpkin&rdquo; described in this poem is <em>Cucurbita moschata</em>, <br />a different spieces from <em>Cucurbita Pepo</em> from which one makes a Jack-o&apos;-Lantern on hallowe&apos;en.']

// 和歌リスト 11月=============================================

var WakaNov=['Konjiki no &nbsp; chihisaki tori no &nbsp; katachi shi te &nbsp; &nbsp; itehu chiru nari &nbsp; oka no y&ucirc;hi ni','Banju, awa wo sosoi de, sh&ucirc;ki ni kudaku <br />aogi miru, kensen no, suibi wo kwakusuru wo<br /> sanp&ucirc;, i wo nashi te, kisei wo arasohi<br /> yokosama ni, kouyou wo hui te, manzen ni toba shimu','Yuhu sare ba &nbsp; hagi wominaheshi &nbsp; nabikashi te &nbsp; &nbsp; yasashi no nobe no &nbsp; kaze no keshiki ya','Tsure mo naki &nbsp; hito mo ahare to &nbsp; ihi te mashi &nbsp; &nbsp;  koisuru hodo wo &nbsp; shirase dani se ba','Shimotsuki ni &nbsp; shimo no huru koso &nbsp; dauri nare &nbsp; &nbsp; nado shiu-gatsu ni shiu ha hura nu zo','Ahu koto mo &nbsp; namida ni ukabu &nbsp; waga mi ni ha &nbsp; &nbsp; shina nu kusuri mo &nbsp; nani ni kaha semu']

var TranslateNov=['Leaves of ginkgoes are scattering on a hill of sunset, which leaves look like golden little birds','Water spray splashes like ten thousands of pearls in rays of autumn sunshine.<br />I look up at a splendid waterfall against green mountains.<br />Mountain winds rush to give their names, <br /> and blow up autumnal tints on their sides under my very nose.','An autumn bleeze blows in the field with bushclovers and yellow patrinias fluttering. <br /> How graceful it is!','No matter how cruel he was, he would have given comfort to me. <br /> If I had told him how deeply I had been in love.','It is rational that frost forms in Shimotsuki (November; &ldquo;the month of frost&rdquo;). <br /> Do &ldquo;ten&rdquo; (=jiu / shiu) fall in Jiu-gatsu (October)? &mdash; No kidding!','I am wandering on the sea of tears, missing you.<br /> The elixir of life (which you gave to me) does not make any sense.']

var AuthorNov=['Yosano Akiko<br /> Kohi-goromo',"Rai San'y&#333;",'Minamoto no Toshiyori<br /> Samboku-kikash&#363;','Akazome Emon<br /> Gosh&#363;i Wakash&#363; 646','[said to be composed by] Fujiwara no Ietaka','Taketori Monogatari (The tale of the Bamboo Cutter)']

var NoteNov=['',"This is a <em>shichigon zekku</em> (a poem of four lines, each of seven Chinese characters) composed by <em>Rai San'y&#333;</em> <br /> when he visited Minoh Waterfall for sightseeing with his mother <em>Shizuko</em>.",'The seven flowers of autumn (<em>aki no nanakusa</em>), including <em>Hagi</em> (bushclovers) <br /> and <em>ominaeshi</em> (patrinia scabiosaefolia), are representative flowers of Japanese autumn. <br /> They are so beautiful that ancient poets adopted them as the motif of their compositions.','','According to <em>Sh&omacr;tetsu Monogatari</em>, Ietaka composed at a young age this poem, <br /> which the Cloistered Emperor Gotoba admired (Note that this description is chronologically contradictory).<br /> According to <em>Shinsen Ky&omacr;ka-shu</em>, this poem is said to be composed by Fujiwara no Teika, <br /> for which his father Shunzei composed the following poem in reply; <br /> <span class="brush" style="font-size:1.2em;">Shiu-gatsu ni &nbsp; shiu ha hura nu to  &nbsp; tare ka ihu &nbsp;&nbsp; shigure ha shiu to &nbsp; yoma nu mono kaha</span> <br /> [Who said that &ldquo;shiu&rdquo; never fell in &ldquo;Shiu-gatsu&rdquo; (October)?  &mdash; doesn&apos;t anyone read the <em>kanji</em> for <em>shigure</em> (drizzle) as &ldquo;shiu&rdquo;?] <br /> These poems reflect very well Japanese strong feeling for words.','Near the end of the tale, the Emperor made this poem missing Kaguya Hime (Princess Kaguya), <br /> who was really a resident of the moon and had returned to the moon. <br /> After composing this poem, the Emperor let his servant go to the mountain &ldquo;closest to the heaven,&rdquo; <br /> and the servant burned there the elixir of life which Kaguya Hime had sent to the Emperor. <br /> The tale tells that the name &lsquo;Mount Fuji&rsquo; derives from this event, because the Japanese word &lsquo;fushi&rsquo; means the <em>immortality</em>.']

// 和歌リスト 12月=============================================

var WakaDec=['Hitotose ha &nbsp; hakanaki yume no &nbsp; kokochi shi te &nbsp; &nbsp; kure nuru kehu zo &nbsp; odoroka re nuru','Atarashiki &nbsp; toshi no hikari ni &nbsp; mukahu kana &nbsp; &nbsp; shihasu no tsuki no &nbsp; ariake no sora','&ldquo;Shirokanipe ranran pishkan, konkanipe ranran pishkan.&rdquo; <br />Arian rekpo chiki kane petesoro sapash aine,<br /> ainukotan enkashike chikush kor shichorpokun inkarash ko<br /> teeta wenkur tane nishpa ne,<br /> teeta nishpa tane wenkur ne kotom shiran.','Yuku toshi ya &nbsp; akuta nagaruru &nbsp; sakura gawa','Kurisumasu ni &nbsp; chiisaki kaidou no &nbsp; aharenaru','Yakumo tatsu &nbsp; Idumo yahegaki &nbsp; tsumagomi ni &nbsp; &nbsp; yahegaki tsukuru &nbsp; sono yahegaki wo']

var TranslateDec=['A year is like an ephemeral dream for me, and I have finally realised that this year has been passing today.','The sky getting brightened with the moon of December is now, well, proceeding to a light of the new year.','&ldquo;Around silver drops falling and falling, around golden drops falling and falling.&rdquo;<br /> Singing such a song, I flew down along a stream,<br /> and glanced over when I passed a village of human being.<br /> Then I noticed that those who had been poor became rich,<br /> and those who had been rich became poor.','The old year is now passing. <br /> Then I happened to find dust flowing on the Sakura River.','There is a small church at Christmas &mdash;an emotional scenery.','Coundless clouds are rising again and again. Clouds rising at Izumo look like an eightfold fence. <br /> I also made an eightfold fence, which let my wife in the palace. Great eightfold fence.']

var AuthorDec=['Saki no Risshi Shuns&ocirc;<br /> Senzai wakash&#363; &nbsp; 474','Sanjoh-nishi Sanetaka<br /> Setsugyoku-sh&#363;','Kamuy Yukar (an epic of the gods)<br /> quoted from <a href="https://en.wikipedia.org/wiki/Yukie_Chiri">Yukie Chiri</a>&apos;s <em>Ainu Shiny&#333;sh&#363;</em> (Collection of Ainu epics of the gods)','Yosa Buson <br />Yahan Tei','Masaoka Shiki','Susanoo no Mikoto<br />Kojiki']

var NoteDec=['','','A <em><a href="https://en.wikipedia.org/wiki/Kamuy">Kamuy</a> <a href="https://en.wikipedia.org/wiki/Yukar">Yukar</a></em> is an epic of the gods handed down among the Ainu (aborigines of Hokkaido).<br /> The epic above is quoted from the beginning part of <em>Kamuichikap kamui yaieyukar</em><br /> (the song sung by the god of Blakiston&apos;s fish owl himself) &ldquo;Around silver drops falling and falling,&rdquo;<br /> and after this part it describes the tale of the god of Blakiston&apos;s fish owl<br /> visiting a young boy whose family has reduced to poverty.','<a href="https://en.wikipedia.org/wiki/Yosa_Buson">Yosa Buson</a> was a Japanese poet and painter of the Edo period, who was good at composing a haiku on scenery.<br /> In this haiku, Buson projects the passing year containing many events into dust flowing on the river.','<a href="https://en.wikipedia.org/wiki/Masaoka_Shiki">Masaoka Shiki</a> was a Japanese poet in Meiji period. <br /> He introduced, from Western literature and art, realistic observations to <em>haiku</em> and <em>tanka</em>, <br /> which had a great influence on modern Japanese literature. <br /> Shiki got very interested in Western culture, and he had adopted the word &ldquo;Christmas&rdquo; <br /> as a <em>kigo</em> (season word) of <em>haiku</em> at a very early era.','This is said to be the first Japanese poem in history. According to the mythology, <br />Susanoo, who had been ousted from <em>Takamagahara</em> (the dwelling place of the heavenly gods), <br />met elder couple Ashinaduchi and  Tenaduchi weeping along Hinokawa River. <br />They told him that Yamata no Orochi (eight-branced giant snake) appeared and ate a daughter every year, <br />and they now had to sacrifice thier last daughter Kushinada-hime. <br /> Susanoo succeeded to defeat Yamata no Orochi, and he got Kushinada as a reward. <br />This poem was said to be composed by Susanoo when he visited Suga at Izumo to find a place he lived with Kushinada.']


// 乱数生成 ==============================================

var seed=parseInt(10000*WakaY+100*WakaM,10);
var mt = new MersenneTwister(seed);
var temp = new Array(5);
Loop: while(true){
    for (i=0; i< temp.length; i++) {
    	mt.setSeed(seed+i);
	temp[i] = mt.nextInt(6);
	for(j=0; j<i; j++){
	    if (temp[j] == temp[i]){
		seed=seed+100000000;
		continue Loop;
	    }
	}
    }
/*    if (temp[1] ==5){ */
	break Loop;
/*    }
    seed=seed+100000000;
    continue Loop; */
}

mt.setSeed(seed+parseInt(WakaW));
var Rand = mt.nextInt(6);

/* WakaM=12,
Rand=5, */

$(document).ready(function(){
    switch(WakaM){
    case 1: 
	$("#waka").html(WakaJan[Rand]);
	$("#tr").html(TranslateJan[Rand]);
	$(".note").attr('NotePrefix', (NoteJan[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteJan[Rand]);
	$("#author").html(AuthorJan[Rand]);
	break;
    case 2:
	$("#waka").html(WakaFeb[Rand]);
	$("#tr").html(TranslateFeb[Rand]);
	$(".note").attr('NotePrefix', (NoteFeb[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteFeb[Rand]);
	$("#author").html(AuthorFeb[Rand]);
	break;
    case 3:
	$("#waka").html(WakaMar[Rand]);
	$("#tr").html(TranslateMar[Rand]);
	$(".note").attr('NotePrefix', (NoteMar[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteMar[Rand]);
	$("#author").html(AuthorMar[Rand]);
	break;
    case 4:
	$("#waka").html(WakaApr[Rand]);
	$("#tr").html(TranslateApr[Rand]);
	$(".note").attr('NotePrefix', (NoteApr[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteApr[Rand]);
	$("#author").html(AuthorApr[Rand]);
	break;
    case 5:
	$("#waka").html(WakaMay[Rand]);
	$("#tr").html(TranslateMay[Rand]);
	$(".note").attr('NotePrefix', (NoteMay[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteMay[Rand]);
	$("#author").html(AuthorMay[Rand]);
	break;
    case 6:
	$("#waka").html(WakaJune[Rand]);
	$("#tr").html(TranslateJune[Rand]);
	$(".note").attr('NotePrefix', (NoteJune[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteJune[Rand]);
	$("#author").html(AuthorJune[Rand]);
	break;
    case 7:
	$("#waka").html(WakaJuly[Rand]);
	$("#tr").html(TranslateJuly[Rand]);
	$(".note").attr('NotePrefix', (NoteJuly[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteJuly[Rand]);
	$("#author").html(AuthorJuly[Rand]);
	break;
    case 8:
	$("#waka").html(WakaAug[Rand]);
	$("#tr").html(TranslateAug[Rand]);
	$(".note").attr('NotePrefix', (NoteAug[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteAug[Rand]);
	$("#author").html(AuthorAug[Rand]);
	break;
    case 9:
	$("#waka").html(WakaSep[Rand]);
	$("#tr").html(TranslateSep[Rand]);
	$(".note").attr('NotePrefix', (NoteSep[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteSep[Rand]);
	$("#author").html(AuthorSep[Rand]);
	break;
    case 10: 
	$("#waka").html(WakaOct[Rand]);
	$("#tr").html(TranslateOct[Rand]);
	$(".note").attr('NotePrefix', (NoteOct[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteOct[Rand]);
	$("#author").html(AuthorOct[Rand]);
	break;
    case 11: 
	$("#waka").html(WakaNov[Rand]);
	$("#tr").html(TranslateNov[Rand]);
	$(".note").attr('NotePrefix', (NoteNov[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteNov[Rand]);
	$("#author").html(AuthorNov[Rand]);
	break;
    case 12: 
	$("#waka").html(WakaDec[Rand]);
	$("#tr").html(TranslateDec[Rand]);
	$(".note").attr('NotePrefix', (NoteDec[Rand] == '') ? '' : 'Note: ');
	$("#note").html(NoteDec[Rand]);
	$("#author").html(AuthorDec[Rand]);
	break;
    }
});
