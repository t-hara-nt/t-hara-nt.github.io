//季節の日付設定 =============================================
var Now = new Date(); //今日の日時を取得
var WakaY = m.getFullYear(); //今年の年号（西暦）を取得
var WakaM = m.getMonth() +1;
var WakaD = m.getDate(); //日を取得

var WakaW = Math.floor(WakaD/7);

// 和歌リスト 1月=============================================

var WakaJan=['<ruby><rb>新</rb><rp>(</rp><rt>あらた</rt><rp>)</rp></ruby>しき年の始めの<ruby><rb>初春</rb><rp>(</rp><rt>はつはる</rt><rp>)</rp></ruby>の &nbsp; 今日降る雪のいや<ruby><rb>重</rb><rp>(</rp><rt>し</rt><rp>)</rp></ruby>け<ruby><rb>吉事</rb><rp>(</rp><rt>よごと</rt><rp>)</rp></ruby>','峰の雪もまだふる年の空ながら &nbsp; かたへかすめる春のかよひ路','月やあらぬ春や昔の春ならぬ &nbsp; わが身ひとつはもとの身にして','あら玉の年の明けゆく山かづら &nbsp; <ruby><rb>霞</rb><rp>(</rp><rt>かすみ</rt><rp>)</rp></ruby>をかけて春は来にけり','みづうみの氷は解けてなほ寒し &nbsp; 三日月の影波にうつろふ','ハイクンテレケ &nbsp; ハイコシテムトリ <br /> モシレサニ &nbsp; カムイエサニ &nbsp; タプカシケ <br /> チエホラリ &nbsp; オカヤシ。 <br />  シネアント &nbsp; タ &nbsp; ソイタ &nbsp; ソイネアシ &nbsp; インカラシ &nbsp; アワ、<br /> ピルカ &nbsp; ネト &nbsp; ネトクルカシ &nbsp; テシナタラ、 &nbsp; アツイショ &nbsp; カタ<br /> オキキリムイ &nbsp; シュプンラムカ &nbsp; サマユンクル <br /> レパ &nbsp; クシュ &nbsp; レスシュ &nbsp; ワ &nbsp; パエ &nbsp; コロカイ。 シルキ &nbsp; チキ <br /> チコリ &nbsp; ウェンプリ &nbsp; ウンコサンコサン。']

var TranslateJan=['新年の始め、新春の今日降り積もる雪のように、<br /> 今年も良い事が積み重なっていって欲しいものだ。','峰の雪もまだ降り続き、昨年と変わらない空模様でありつつも片側は霞がかっている。<br /> そこが春の通り道なのだ。','月は (昔のままの) 月ではないのか。春は昔のままの春ではないとでもいうのであろうか。<br /> ただ私ひとりばかりが変らぬこの身を携えているというのに。','新しい年が明けゆく。山の<ruby><rb>頂</rb><rp>(</rp><rt>いただき</rt><rp>)</rp></ruby>に<ruby><rb>鬘</rb><rp>(</rp><rt>かづら</rt><rp>)</rp></ruby>の様な朝霞をかけて、春はやって来たのだなぁ。','湖の氷は解けたが寒さは依然として厳しい。<br /> 冴え冴えとした三日月の影が波間に漂っている。','ハイクンテレケ&nbsp; ハイコシテムトリ <br /> 国の岬，神の岬の上に<br /> 私は坐して居りました．<br /> ある日に外へ出て見ますと<br /> 海は<ruby><rb>凪</rb><rp>(</rp><rt>な</rt><rp>)</rp></ruby>ぎてひろびろとしていて，海の上に<br /> オキキリムイとシュプンラムカとサマユンクルが <br /> 海猟に三人乗りで出かけています，それを見た私は<br /> 私の持ってる悪い心がむらむらと出て来ました．']

var AuthorJan=['<ruby><rb>大伴</rb><rp>(</rp><rt>おおともの</rt><rp>)</rp></ruby><ruby><rb>家持</rb><rp>(</rp><rt>やかもち</rt><rp>)</rp></ruby><br /> 万葉集 巻二十 4540','<ruby><rb>式子</rb><rp>(</rp><rt>しょくし</rt><rp>)</rp></ruby> <ruby><rb>内親王</rb><rp>(</rp><rt>ないしんのう</rt><rp>)</rp></ruby><br /> 式子内親王集','<ruby><rb>在原</rb><rp>(</rp><rt>ありわらの</rt><rp>)</rp></ruby><ruby><rb>業平</rb><rp>(</rp><rt>なりひら</rt><rp>)</rp></ruby><br /> 古今和歌集 巻十五 恋五 747','<ruby><rb>順徳</rb><rp>(</rp><rt>じゅんとくの</rt><rp>)</rp></ruby><ruby><rb>院</rb><rp>(</rp><rt>いん</rt><rp>)</rp></ruby><br /> 続千載集 7','<ruby><rb>島木</rb><rp>(</rp><rt>しまき</rt><rp>)</rp></ruby><ruby><rb>赤彦</rb><rp>(</rp><rt>あかひこ</rt><rp>)</rp></ruby><br /> 太虚集','カムイ・ユーカラ<br /> <ruby><rb>知里</rb><rp>(</rp><rt>ちり</rt><rp>)</rp></ruby> <ruby><rb>幸惠</rb><rp>(</rp><rt>ゆきえ</rt><rp>)</rp></ruby>『アイヌ神謡集』より']

var NoteJan=['新年の祝いに良く引用される歌。あけましておめでとうございます。','夏から秋への季節の変わり目を詠んだ 古今集 168 凡河内躬恒 <br /> <span class="brush" style="font-size:1.2em;">夏と秋と行きかふ空のかよひ路は &nbsp; かたへすずしき風やふくらむ</span>  <br /> の本歌取り。なお「ふる年」は「(雪が) 降る」と「<ruby><rb>旧年</rb><rp>(</rp><rt>ふるとし</rt><rp>)</rp></ruby>」の掛詞。','伊勢物語 第四段 によると、二条の<ruby><rb>后</rb><rp>(</rp><rt>きさき</rt><rp>)</rp></ruby><ruby><rb>藤原</rb><rp>(</rp><rt>ふじわらの</rt><rp>)</rp></ruby><ruby><rb>高子</rb><rp>(</rp><rt>たかいこ</rt><rp>)</rp></ruby>の入内後、<br />逢瀬を繰り返した邸宅にて高子を恋しがる在原業平の心境を詠んだ歌とのこと。','「あら玉の」は「年」の枕詞であると同時に、ここでは文字通り「新しい (年)」の意を表す。<br />「山かづら」は、古来より神事の際の髪飾り (<ruby><rb>鬘</rb><rp>(</rp><rt>かづら</rt><rp>)</rp></ruby>) として用いられたヒカゲノカズラ (羊歯植物) の和名。','','<ruby><rb>狐</rb><rp>(</rp><rt>チロンヌプ</rt><rp>)</rp></ruby>が<ruby><rb>自ら歌った謡</rb><rp>(</rp><rt>ヤイエユーカラ</rt><rp>)</rp></ruby>『ハイクンテレケ &nbsp; ハイコシテムトリ』の冒頭部。<br /> オキキリムイは<a href="https://ja.wikipedia.org/wiki/アイヌラックル">アイヌラックル</a>、オキクルミなどとも呼ばれる<br /> アイヌ伝承の創世神話における英雄神で、アイヌ民族の祖とされる。<br /> シュプンラムカ、サマユンクルはオキキリムイに随行する神であり、<br /> オキキリムイの従兄弟である、兄弟であるなど諸説ある。<br /> 暴風の魔を呼び起こして、3名の神の行く手を邪魔をする狐がどうなるのか、是非自分の目で確かめられたい。<br /> 口語訳は <a href="https://ja.wikipedia.org/wiki/知里幸恵">知里幸惠</a> (ワイド版岩波文庫) のものを引用した。']


// 和歌リスト 2月=============================================

var WakaFeb=["立ちよりし袖にうつれる梅が<ruby><rb>香</rb><rp>(</rp><rt>か</rt><rp>)</rp></ruby>は &nbsp; 木のもととほく過ぎてこそ知れ","ふる雪にまきの<ruby><rb>杣山</rb><rp>(</rp><rt>そまやま</rt><rp>)</rp></ruby>跡たえて &nbsp; 斧のひびきもけさは聞こえず", "昔より今に渡りくる黒船、<ruby><rb>縁</rb><rp>(</rp><rt>ゑん</rt><rp>)</rp></ruby><ruby>が<ruby><rb>盡</rb><rp>(</rp><rt>つ</rt><rp>)</rp></ruby>くれば<ruby><rb>鱶</rb><rp>(</rp><rt>ふか</rt><rp>)</rp></ruby>の<ruby><rb>餌</rb><rp>(</rp><rt>ゑ</rt><rp>)</rp></ruby>となる、さんたまりや。", "ももしきの<ruby><rb>大宮人</rb><rp>(</rp><rt>おほみやびと</rt><rp>)</rp></ruby>をきゝつぎて &nbsp; 鬼おふほどに夜は<ruby><rb>成</rb><rp>(</rp><rt>なり</rt><rp>)</rp></ruby>にけり", "朝ぼらけ<ruby><rb>有明</rb><rp>(</rp><rt>ありあけ</rt><rp>)</rp></ruby>の月とみるまでに &nbsp; 吉野の里に降れる白雪","きさらぎの<ruby><rb>天</rb><rp>(</rp><rt>あま</rt><rp>)</rp></ruby>つひかりに<ruby><rb>飛行船</rb><rp>(</rp><rt>ひかうせん</rt><rp>)</rp></ruby> &nbsp; ニコライ<ruby><rb>寺</rb><rp>(</rp><rt>てら</rt><rp>)</rp></ruby>のうへを走れり"]

var TranslateFeb=["立ち寄った際に袖に移った梅の香は、<br /> 梅の木のもとを遠く過ぎ去ってからふと気づかされたものだなぁ。","雪が降っているので、薪を切り出す杣山も人気が絶えてしまった。<br /> (いつもなら聞こえて来る) 斧の響きも、今朝に限っては聞こえやしない。","昔から今に至るまで渡来し続ける黒船も、海の縁が尽きてしまうと鮫の餌、<br /> 海の藻屑と成り果てましょう。あぁ、聖母マリア。","殿上人の (鬼を追う) 声を次々と聞きつけて、<br /> 鬼を追い払っているうちに夜になってしまったのだなぁ。","夜がほのぼのと明ける朝頃、まだ空に月が残っているかと思われるほどに<br /> 吉野の里には白々と雪が降っていることだなぁ。","2月の空のまばゆい光の中、飛行船がニコライ堂の上空を進んでゆくことだなぁ。"]

var AuthorFeb=["<ruby><rb>萩原宗固</rb><rp>(</rp><rt>はぎわらそうこ</rt><rp>)</rp></ruby><br /> 志野乃葉草","<ruby><rb>心覚</rb><rp>(</rp><rt>しんかく</rt><rp>)</rp></ruby><br /> <ruby><rb>中宮亮重家朝臣家歌合</rb><rp>(</rp><rt>ちゅうぐうのしげいえあそみのいえのうたあわせ</rt><rp>)</rp></ruby> 雪 111","松の葉","<ruby><rb>衣笠</rb><rp>(</rp><rt>きぬがさ</rt><rp>)</rp></ruby><ruby><rb>家良</rb><rp>(</rp><rt>いえよし</rt><rp>)</rp></ruby><br /> 新撰六帖題和歌 第一 211","<ruby><rb>坂上是則</rb><rp>(</rp><rt>さかのうえのこれのり</rt><rp>)</rp></ruby><br /> 古今和歌集 冬 332","<ruby><rb>斎藤茂吉</rb><rp>(</rp><rt>さいとうもきち</rt><rp>)</rp></ruby> <br /> <ruby><rb>赤光</rb><rp>(</rp><rt>しゃっこう</rt><rp>)</rp></ruby>"]

var NoteFeb=["萩原宗固は江戸時代天明期の国学者・歌人。寛政の改革を断行した白川藩主松平定信は彼の門人である。","雪に降り籠められた杣山のひっそりとした情景を詠んだ歌。","古来より南蛮貿易の盛んな異国情緒漂う長崎に伝わる三味線歌謡。『松の葉』所収。<br />北原白秋『邪宗門』冒頭部や竹久夢二『三味線草』にも引用されている。<br /> なお，『松の葉』刊行は1697年 (元禄10年) とされており，少なくとも長崎では<br /> <ruby><rb>所謂</rb><rp>(</rp><rt>いわゆる</rt><rp>)</rp></ruby>ペリーの浦賀来航よりも遙かに以前から「黒船」の呼称が定着していたことが伺える。","節分に欠かせない「<ruby><rb>追儺</rb><rp>(</rp><rt>つひな</rt><rp>)</rp></ruby>」または「鬼やらへ」(豆撒き) の様子を詠んだ歌。<br /> なお「ももしきの (百敷の)」は「大宮」(宮廷) の枕詞。","坂上是則は三十六歌仙の一人。雪原の美しさを詠んだこの歌は、小倉百人一首の第三十一首としても有名。",'<a href="https://ja.wikipedia.org/wiki/斎藤茂吉">斎藤茂吉</a> は大正・昭和時代の歌人でアララギ派の中心人物の一人。 <br /> <a href="https://ja.wikipedia.org/wiki/ニコライ堂">ニコライ堂</a> の上空を進む飛行船という異国情緒溢れる世界が見事に描き出されている。']


// 和歌リスト 3月=============================================

var WakaMar=["<ruby><rb>波の声もとまれ</rb><rp>(</rp><rt>ナミヌクィントゥマリ</rt><rp>)</rp></ruby><ruby><rb>風の声もとまれ</rb><rp>(</rp><rt>カジヌクィントゥマリ</rt><rp>)</rp></ruby> &nbsp; <ruby><rb>首里天がなし</rb><rp>(</rp><rt>シュユイティンガナシ</rt><rp>)</rp></ruby><ruby><rb>美御機拝ま</rb><rp>(</rp><rt>ミウンチヲゥガマ</rt><rp>)</rp></ruby>","樟脳の匂ひもまだき箱入りの &nbsp; むすめのごとしけふの<ruby><rb>初雛</rb><rp>(</rp><rt>はつひな</rt><rp>)</rp></ruby>", "<ruby><rb>七重</rb><rp>(</rp><rt>ななへ</rt><rp>)</rp></ruby><ruby><rb>八重</rb><rp>(</rp><rt>やへ</rt><rp>)</rp></ruby> 花は咲けども 山吹の &nbsp; みのひとつだに なきぞあやしき", "草枕旅ゆく君を人目多み &nbsp;　袖振らずしてあまたくやしも", "<ruby><rb>東風</rb><rp>(</rp><rt>こち</rt><rp>)</rp></ruby>吹かば<ruby><rb>匂</rb><rp>(</rp><rt>にほ</rt><rp>)</rp></ruby>ひをこせよ<ruby><rb>梅花</rb><rp>(</rp><rt>うめのはな</rt><rp>)</rp></ruby> &nbsp; 主なしとて春を忘るな","<ruby><rb>三千代</rb><rp>(</rp><rt>みちよ</rt><rp>)</rp></ruby>へてなりける物をなどてかは &nbsp; もゝとしもはた<ruby><rb>名付初</rb><rp>(</rp><rt>なづけそめ</rt><rp>)</rp></ruby>けん"]

var TranslateMar=["波の轟きも身を潜めなさい、風のざわめきも静まりなさい。<br /> 首里の王様がおいでになっているのです、その御尊顔を仰ぎ見ましょう。","樟脳の香りもまだほのかに漂わせて初々しく、<br /> まるで箱入り娘のようだ、今日初めて飾った雛人形は。","山吹の花は七重八重と咲き誇っているのに、実の一つも結ばないのはどうしたことでしょう。<br /> (そんな実を結ばない山吹ではありませんが、お貸しする蓑の一つもなく大変心苦しいことです)","あなたが遥か遠く旅立っていくというのに、人目が多くて気恥ずかしかったので<br /> 袖を振ることも無く別れてしまった。そのことが心残りでならない。","東からの風が吹いたなら、その香をおこして私の下まで届けておくれ、梅の花よ。 <br /> 主人がいないからといって、春が来たのを忘れてはいけないよ。","(西王母が与えたとされる仙桃七顆は) 三千年を経て漸く実をつけたと <br /> 伝えられているものなのに、何だってまた &lsquo;<ruby><rb>百</rb><rp>(</rp><rt>もも</rt><rp>)</rp></ruby>&rsquo; なんて名付け初めたのであろうか。"]

var AuthorMar=["<ruby><rb>恩納</rb><rp>(</rp><rt>おんな</rt><rp>)</rp></ruby> <ruby><rb>なべ</rb><rp>(</rp><rt>ナビー</rt><rp>)</rp></ruby><br /> 琉歌","<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby> <ruby><rb>師光</rb><rp>(</rp><rt>もろみつ</rt><rp>)</rp></ruby><br /> 新勅撰和歌集 &nbsp; 105","<ruby><rb>中務卿</rb><rp>(</rp><rt>なかつかさきょう</rt><rp>)</rp></ruby><ruby><rb>兼明</rb><rp>(</rp><rt>かねあきら</rt><rp>)</rp></ruby><ruby><rb>親王</rb><rp>(</rp><rt>しんのう</rt><rp>)</rp></ruby><br /> 後拾遺和歌集 1154","詠み人知らず <br /> 万葉集 巻十二 悲別歌 3184","<ruby><rb>菅原道真</rb><rp>(</rp><rt>すがわらのみちざね</rt><rp>)</rp></ruby><br /> 拾遺和歌集 巻十六 雑春 1006","<ruby><rb>花山院</rb><rp>(</rp><rt>かざんいん</rt><rp>)</rp></ruby><ruby><rb>御製</rb><rp>(</rp><rt>ぎょせい</rt><rp>)</rp></ruby><br /> 後拾遺和歌集 巻二 春下 128"]

var NoteMar=["<ruby><rb>首里天</rb><rp>(</rp><rt>すいてん</rt><rp>)</rp></ruby><ruby><rb>加那志</rb><rp>(</rp><rt>がなし</rt><rp>)</rp></ruby>は琉球王朝の国王に対する尊称。","<ruby><rb>樟脳</rb><rp>(</rp><rt>しょうのう</rt><rp>)</rp></ruby>はクスノキの精油から取れる成分 (ボルナン-2-オン) で、<br /> カンフル剤として有名であるが防虫剤としても広く利用されている。3月3日は五節句の一つ上巳。<br /> 宮廷での健康と厄除を願った祭礼と同じく宮中で流行した&lt;<ruby><rb>雛</rb><rp>(</rp><rt>ひいな</rt><rp>)</rp></ruby>遊び&gt;が融合して、<br /> 今日の雛人形を飾る風習が形作られていったものと考えられている。","「蓑を借りたいと申し出た来客に山吹の枝を持たせて帰した後、<br /> その真意を問われて詠んだ歌」との旨の説明が詞書にある。<br /> 早稲田周辺で鷹狩りをしていた太田道灌が雨に降り込められ、<br /> 面影橋の一軒の民家に立ち寄り蓑を借りたいと申し出たとき、応対した少女に <br /> この歌になぞらえて山吹の枝を差し出されたという『山吹の里』の逸話で有名である。<br /> 当然「みの」は「実の」と「蓑」の掛詞。","夏目漱石の小説でも有名な「草枕」は「旅」の枕詞。 <br /> 旅寝の際に草を編んで仮の枕とした等、語源には諸説ある。",'藤原家との政争に破れ、太宰府の地へ左遷されることとなった菅原道真が、<br /> 屋敷を去るに当たって詠んだとされる有名な歌。歌で詠まれた梅の木は、その後主である道真の後を追って <br /> 太宰府の地まで飛んでゆき、現在の太宰府天満宮に根を下したと伝えられている (<a href="https://ja.wikipedia.org/wiki/飛梅">飛梅伝説</a>)。<br /> 文献によっては最後の句は「春な忘れそ」となっている (「な〜そ」は禁止を表す成句)。','前漢の武帝が不老長寿を願っていた際に、<ruby><rb>崑崙山</rb><rp>(</rp><rt>こんろんさん</rt><rp>)</rp></ruby>に住まうとされる <br /> 女仙 <a href="https://ja.wikipedia.org/wiki/西王母">西王母</a> が舞い降りて、三千年に一度実をつける <ruby><rb>仙桃七顆</rb><rp>(</rp><rt>せんとうしちか</rt><rp>)</rp></ruby> の実を与えたという <br />中国の故事をモチーフとした和歌。「もも」が「桃」と「百」の掛詞となっている。']

// 和歌リスト 4月=============================================

var WakaApr=["見渡せば柳桜をこきまぜて&nbsp; みやこぞ春の錦なりける","深草の野辺の桜し心あらば &nbsp; 今年ばかりは墨染めに咲け","さくら花としのひととせ匂ふとも &nbsp; さても飽かでやこの世尽きなむ", "花見ればそのいはれとはなけれども &nbsp; 心のうちぞ苦しかりける","<ruby><rb>行</rb><rp>(</rp><rt>ゆく</rt><rp>)</rp></ruby><ruby><rb>春</rb><rp>(</rp><rt>はる</rt><rp>)</rp></ruby>や <ruby><rb>鳥</rb><rp>(</rp><rt>とり</rt><rp>)</rp></ruby><ruby><rb>啼</rb><rp>(</rp><rt>なき</rt><rp>)</rp></ruby><ruby><rb>魚</rb><rp>(</rp><rt>うお</rt><rp>)</rp></ruby>の 目は<ruby><rb>泪</rb><rp>(</rp><rt>なみだ</rt><rp>)</rp></ruby>","桜散る花の所は春ながら &nbsp; 雪ぞふりつゝ消えがてにする"]

var TranslateApr=["見渡してみると、 柳の葉の緑と桜の花の紅色が見事に織り混ざっている。<br /> あぁ、京の都こそ春を彩る錦であったのだなぁ。","深草山の野辺に咲く桜の花よ、もし人の心を持っているのであれば <br /> どうか今年だけは薄墨色に咲いておくれ。","桜の花が春だけでなく一年中ずっと香っていたとしても <br /> どうして飽きることがあろうか、この世が尽きようとも。","桜の花を見ると、格段理由等無いのだけれども、心の中が苦しいものだなぁ。","春はもう過ぎ去ってしまうのか。過ぎ行く春を惜しむかの様に<br /> 鳥は (悲しげに) 啼き、魚も目に泪を浮かべているようだ。","桜の花が散りゆくこの場所は、春にも関わらず雪が降りしきって消えづらくなっているようであるなぁ。"]

var AuthorApr=["<ruby><rb>素性法師</rb><rp>(</rp><rt>そせいほうし</rt><rp>)</rp></ruby><br /> 古今和歌集 56","<ruby><rb>上野</rb><rp>(</rp><rt>かみつけの</rt><rp>)</rp></ruby><ruby><rb>岑雄</rb><rp>(</rp><rt>みねお</rt><rp>)</rp></ruby><br /> 古今和歌集 832","<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby><ruby><rb>師光</rb><rp>(</rp><rt>もろみつ</rt><rp>)</rp></ruby><br /> 新勅撰和歌集 &nbsp; 105","<ruby><rb>西行</rb><rp>(</rp><rt>さいぎょう</rt><rp>)</rp></ruby>法師<br /> 山家集","<ruby><rb>松尾</rb><rp>(</rp><rt>まつお</rt><rp>)</rp></ruby><ruby><rb>芭蕉</rb><rp>(</rp><rt>ばしょう</rt><rp>)</rp></ruby><br /> おくのほそ道 千住","<ruby><rb>承均</rb><rp>(</rp><rt>そうく</rt><rp>)</rp></ruby><ruby><rb>法師</rb><rp>(</rp><rt>ほうし</rt><rp>)</rp></ruby><br /> 古今和歌集 75"]

var NoteApr=['','891年1月に逝去した関白藤原基経への追悼歌。','日本人の桜への果てなき憧憬を見事に詠んだ歌。','','『おくのほそ道』の〈<ruby><rb>矢立</rb><rp>(</rp><rt>やたて</rt><rp>)</rp></ruby>の<ruby><rb>初</rb><rp>(</rp><rt>はじめ</rt><rp>)</rp></ruby>〉の句<br /> (「矢立」とは筆と墨壺を合わせた携帯用筆記具のことで、<br /> それに初めて墨をつけて詠んだ句、<ruby><rb>即</rb><rp>(</rp><rt>すなわ</rt><rp>)</rp></ruby>ち旅の初めに詠んだ句の意)。<br /> 舟に乗って見送りに来てくれた親しい人々と別れ、千住に降り立ったときに芭蕉が詠んだ句である。','']

// 和歌リスト 5月=============================================

var WakaMay=['春過ぎて夏<ruby><rb>来</rb><rp>(</rp><rt>きた</rt><rp>)</rp></ruby>るらし<ruby><rb>白妙</rb><rp>(</rp><rt>しろたへ</rt><rp>)</rp></ruby>の&nbsp; 衣乾したり天の香具山','<ruby><rb>五月</rb><rp>(</rp><rt>さつき</rt><rp>)</rp></ruby>やみ名をあらはせるこよひかな &nbsp; たそかれ時もすぎぬとおもふに','今日さへや引く人もなきみ隠れに &nbsp; 生ふるあやめのねのみなかれむ','忘れ草つみてかえらむ住吉の &nbsp; きしかたの世は思ひ出もなし','春くれて<ruby><rb>五月</rb><rp>(</rp><rt>さつき</rt><rp>)</rp></ruby>まつ間のほととぎす &nbsp; 初音をしのべ深山べの里','<ruby><rb>鯉幟</rb><rp>(</rp><rt>こいのぼり</rt><rp>)</rp></ruby> 富士の裾野に 尾を垂らす']

var TranslateMay=['春が過ぎ去って夏が訪れたようですね。<br />天の香具山に真っ白い衣が乾してあるのが見えますもの。','「何一つ見えぬ五月の暗闇の中、そなたは今晩立派に武名を上げたことよ」<br />「黄昏時も過ぎ、人も見分けられない程と思ったので名を名乗っただけでございます」','水に隠れて生える菖蒲は (端午の節句の) 今日でさえ刈り取る人もおらず、<br />ただ根ばかりが流れるのでしょう。<br /> そして私もひっそりと身を隠して、分別も弁えず音を立てて泣きましょう。','住吉の海岸に生えるという忘れ草を摘んで帰ろう。<br /> これまで歩んできた人生に<ruby><rb>碌</rb><rp>(</rp><rt>ろく</rt><rp>)</rp></ruby>な思い出等無いのだから。', '春が過ぎ、五月の訪れを待っている間にほととぎすが鳴く。<br /> その初鳴きに思いを馳せよう。山奥深くにある里で。','']

var AuthorMay=['<ruby><rb>持統天皇</rb><rp>(</rp><rt>じとうてんのう</rt><rp>)</rp></ruby><br /> 万葉集 巻一 28','平家物語 巻四','源氏物語 &nbsp; 蛍','<ruby><rb>平</rb><rp>(</rp><rt>たいらの</rt><rp>)</rp></ruby><ruby><rb>棟仲</rb><rp>(</rp><rt>むねなか</rt><rp>)</rp></ruby><br/> 後拾遺和歌集 1066', '<ruby><rb>坂本</rb><rp>(</rp><rt>さかもと</rt><rp>)</rp></ruby><ruby><rb>龍馬</rb><rp>(</rp><rt>りょうま</rt><rp>)</rp></ruby>','<ruby><rb>山口</rb><rp>(</rp><rt>やまぐち</rt><rp>)</rp></ruby><ruby><rb>誓子</rb><rp>(</rp><rt>せいし</rt><rp>)</rp></ruby>']

var NoteMay=['<ruby><rb>天</rb><rp>(</rp><rt>あま</rt><rp>)</rp></ruby>の<ruby><rb>香具</rb><rp>(</rp><rt>かぐ</rt><rp>)</rp></ruby>山は<ruby><rb>耳成</rb><rp>(</rp><rt>みみなし</rt><rp>)</rp></ruby>山、<ruby><rb>畝傍</rb><rp>(</rp><rt>うねび</rt><rp>)</rp></ruby>山と並ぶ大和三山の一つ。<br /> 小倉百人一首の第二首にも <br /> <span class="brush" style="font-size:1.2em;">春過ぎて夏来にけらし白たへの &nbsp; 衣干すてふ天の香具山</span> <br /> として収録されている。','時の右大臣<ruby><rb>藤原</rb><rp>(</rp><rt>ふじわらの</rt><rp>)</rp></ruby><ruby><rb>公能</rb><rp>(</rp><rt>きんよし</rt><rp>)</rp></ruby>と<ruby><rb>鵺</rb><rp>(</rp><rt>ぬえ</rt><rp>)</rp></ruby>退治を終えて帰って来た<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby><ruby><rb>頼政</rb><rp>(</rp><rt>よりまさ</rt><rp>)</rp></ruby>との間で詠み交わされたとされる歌。','蛍兵部卿宮から<ruby><rb>玉鬘</rb><rp>(</rp><rt>たまかづら</rt><rp>)</rp></ruby>への贈歌。<br /> 語り手に <span class="brush">ことなることなしや</span> (たいしたことありませんね) と酷評された挙げ句、<br /> 玉鬘からの返歌も <br /> <span class="brush" style="font-size:1.2em;">あらはれていと&#x309E;浅くも見ゆるかな  &nbsp; あやめもわかずなかれけるねの</span><br /> と大変つれないものであった。<br /> 古来より菖蒲は端午の節句には欠かすことが出来ない存在であり、<br />「菖蒲の節句」と称されることもある程である。<br /> 「み隠れ」は「水隠れ」と「身隠れ」、「あやめ」は「菖蒲」と「文目 (分別)」、<br /> 「ね」は「根」と「音」、「なかれむ」は「流れむ」と「泣かれむ」の掛詞。','忘れ草は<ruby><rb>萱草</rb><rp>(</rp><rt>かんぞう</rt><rp>)</rp></ruby>の別称。「世の憂いを忘れさせる花」として好んで歌に詠まれた。<br />「きし」 は「岸」と「<ruby><rb>来</rb><rp>(</rp><rt>き</rt><rp>)</rp></ruby>し (やって来た)」の掛詞。','坂本龍馬は江戸時代末期の土佐藩志士。 <br />大政奉還の成立に尽力し、明治維新に多大な影響を与えたが、<br />近代日本の幕開けを目の当たりにすることなく近江屋事件で暗殺された。','山口誓子は京都出身の俳人。広大な富士山を背景に、こいのぼりが<br />悠々と泳ぐ様が目に浮かぶようである。']

// 和歌リスト 6月=============================================

var WakaJune=['夏もなほ心はつきぬあぢさゐの &nbsp; よひらの露に月もすみけり','かみつ毛の<ruby><rb>勢多</rb><rp>(</rp><rt>すた</rt><rp>)</rp></ruby>の赤城のから<ruby><rb>社</rb><rp>(</rp><rt>やしろ</rt><rp>)</rp></ruby> &nbsp; やまとにいかで跡をたれけむ','みな月のてる日といへど我がやどの &nbsp; 楢の葉かげは涼しかりけり','あふち咲く<ruby><rb>外面</rb><rp>(</rp><rt>そとも</rt><rp>)</rp></ruby>の木かげ露おちて &nbsp; <ruby><rb>五月雨</rb><rp>(</rp><rt>さみだれ</rt><rp>)</rp></ruby>はるる風わたるなり','宮人の夏のよそひの<ruby><rb>二藍</rb><rp>(</rp><rt>ふたあゐ</rt><rp>)</rp></ruby>に &nbsp; かよふもすずしあぢさゐの花','<ruby><rb>梅雨晴</rb><rp>(</rp><rt>つゆばれ</rt><rp>)</rp></ruby>の <ruby><rb>夕茜</rb><rp>(</rp><rt>ゆうあかね</rt><rp>)</rp></ruby>して すぐ消えし']

var TranslateJune=['(秋こそ趣き深い季節だと言う歌があるけれど)<br /> 夏だってあまりにも情感豊かで精魂尽き果ててしまいましたよ。<br /> 紫陽花の四ひらの花の上の露に月の明かりが宿っているのを見ておりましたら。','菩薩様はどうして大和の国 (現在の奈良県) に行かれることなくこの地に<ruby><rb>垂迹</rb><rp>(</rp><rt>すいじゃく</rt><rp>)</rp></ruby>されたのであろうか、<br /> この<ruby><rb>上野</rb><rp>(</rp><rt>かみつけ</rt><rp>)</rp></ruby> (現在の群馬県) は勢多の赤城山にあるお社に。','6月の日が照りつける日ではあるけれど、<br />我が家の楢の木陰は大変涼しいものだなあ。','<ruby><rb>栴檀</rb><rp>(</rp><rt>せんだん</rt><rp>)</rp></ruby>の花が咲く戸外の木の蔭から露が滴り落ちている。<br />折しも梅雨空を追いやり晴れ間を呼び込んだ風が通過してゆくようだなぁ。', '宮中に使える役人の、夏の装束である二藍の色に<br /> 似通った色で咲く様子もまた清々しい紫陽花の花だなぁ。','梅雨の僅かな晴れ間に、夕日があたりを茜色に染めあげたかと思えば、<br />あっという間に消えてしまった。']

var AuthorJune=['<ruby><rb>藤原</rb><rp>(</rp><rt>ふじわらの</rt><rp>)</rp></ruby><ruby><rb>俊成</rb><rp>(</rp><rt style="ruby-align:end;">しゅんぜい</rt><rp>)</rp></ruby><br /> 千五百番歌合','<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby><ruby><rb>実朝</rb><rp>(</rp><rt>さねとも</rt><rp>)</rp></ruby><br /> 金槐和歌集 647','<ruby><rb>大僧正</rb><rp>(</rp><rt>だいそうじょう</rt><rp>)</rp></ruby><ruby><rb>行尊</rb><rp>(</rp><rt>ぎょうそん</rt><rp>)</rp></ruby><br />玉葉集</p>','<ruby><rb>藤原</rb><rp>(</rp><rt>ふじわらの</rt><rp>)</rp></ruby><ruby><rb>忠良</rb><rp>(</rp><rt>ただよし</rt><rp>)</rp></ruby> <br /> 新古今和歌集 234', '<ruby><rb>橘</rb><rp>(</rp><rt>たちばなの</rt><rp>)</rp></ruby><ruby><rb>千蔭</rb><rp>(</rp><rt>ちかげ</rt><rp>)</rp></ruby><br /> うけらが花','<ruby><rb>高浜</rb><rp>(</rp><rt>たかはま</rt><rp>)</rp></ruby> <ruby><rb>虚子</rb><rp>(</rp><rt>きょし</rt><rp>)</rp></ruby><br />六百五十句']

var NoteJune=['この歌は、秋の情感深さを謳った古今集 184 読み人知らず <br /> <span class="brush" style="font-size:1.2em;">木の間よりもりくる月の影見れば &nbsp; 心づくしの秋は来にけり</span>  <br />をモチーフとして歌われたもの。','「から社」という語を巡っては、「かみ社」の派生で単に神社を表すという説や、<br />「唐社」「韓社」と漢字を当てて「唐風」「朝鮮風」の神社、即ち異国情緒あふれる神社の景観を示唆しているとする解釈等 <br /> 諸説が存在し、未だに確定には至っていないようである (ここでは漠然と「お社」と訳すことにした)。<br /> 尚、「いかで」は「行かで」(行かないで) と「如何で」(何ゆえ) の掛詞。','','沈鬱な梅雨の束の間の晴れ空に風が吹き過ぎる鮮やかな情景を見事に詠み上げた叙景歌の傑作。<br />露に濡れる<ruby><rb>栴檀</rb><rp>(</rp><rt>せんだん</rt><rp>)</rp></ruby>の花と爽やかな風との対比も大変印象的である。','<ruby><rb>二藍</rb><rp>(</rp><rt>ふたあい</rt><rp>)</rp></ruby>は藍と紅花の二種の染料を用いた重ね染めで得られる青みがかった紫色。<br /> 平安時代には夏の装束の色として好んで用いられていた。詳細は <a href="http://ja.wikipedia.org/wiki/二藍" style="font-variant:small-caps;">Wikipedia</a> のページを参照のこと。','高浜虚子はホトトギス派の俳人。<br /> この句には「六月十七日。句謠會。東京、丸ノ内倶樂部別室。」との説明書がついている。']

// 和歌リスト 7月=============================================

var WakaJuly=['天の川あふぎの風に霧はれて &nbsp; 空すみわたるかささぎの橋','かきくらし晴れぬ思ひのひまなきに &nbsp; あめしづくともながれける<ruby><rb>哉</rb><rp>(</rp><rt>かな</rt><rp>)</rp></ruby>','久方の星の林の秋かぜの &nbsp; たちぬるみえてたもと涼しも','我が<ruby><rb>夫子</rb><rp>(</rp><rt>せこ</rt><rp>)</rp></ruby>が来べき<ruby><rb>夕</rb><rp>(</rp><rt>よひ</rt><rp>)</rp></ruby>なり<ruby><rb>小竹</rb><rp>(</rp><rt>ささ</rt><rp>)</rp></ruby>が根の &nbsp; 蜘蛛の行ひ今宵<ruby><rb>著</rb><rp>(</rp><rt>しる</rt><rp>)</rp><ruby>しも','<ruby><rb>彦星</rb><rp>(</rp><rt>ひこほし</rt><rp>)</rp></ruby>と <ruby><rb>織女</rb><rp>(</rp><rt>たなばたつめ</rt><rp>)</rp></ruby>と <ruby><rb>今宵</rb><rp>(</rp><rt>こよひ</rt><rp>)</rp></ruby>逢ふ &nbsp; <ruby><rb>天</rb><rp>(</rp><rt>あま</rt><rp>)</rp></ruby>の<ruby><rb>河門</rb><rp>(</rp><rt>かはと</rt><rp>)</rp></ruby>に 波立つなゆめ','彦星に <ruby><rb>恋</rb><rp>(</rp><rt>こひ</rt><rp>)</rp></ruby>はまさりぬ 天の河 &nbsp; へだつる関をいまはやめてよ']

var TranslateJuly=['天の川は扇で煽いだ風によって霧がすっかり晴れ渡りましたよ。 <br /> ほら、七夕の空は澄み渡って鵲の橋もくっきりと見えますもの。','薄暗く雲に覆われた空が私の心を千々に乱れさせ、沈んだ心は常に晴れることもなく、<br /> こうして梅雨の雨垂れとともに涙が止め処なく溢れ出すことだなぁ。','悠久の星々が林のように広がる中、<br /> 秋風が吹き始めたのが感じられて着物の袂が涼しいなぁ。','あの方が今晩いらして下さるに違いないわ。<br />笹の根元で蜘蛛が巣を張っているのが、今晩はひと際はっきりと見えるのですもの。', '(年に1度しか逢うことが赦されていない) 牽牛と織女が今夜逢うのだ。<br /> 天の川の渡り瀬に、波よ、決して立ってくれるな。','年に一度しか恋人に逢えないというあの彦星よりも、あなたを思う私の恋心は勝っているのです。 <br /> 天の川のように二人の間を分け隔てているこの衝立を、今は取り除いて下さいな。']

var AuthorJuly=['<ruby><rb>清原</rb><rp>(</rp><rt>きよはらの</rt><rp>)</rp></ruby><ruby><rb>元輔</rb><rp>(</rp><rt>もとすけ</rt><rp>)</rp></ruby><br /> 拾遺集 1086','僧正<ruby><rb>慈円</rb><rp>(</rp><rt>じえん</rt><rp>)</rp></ruby><br /> 拾玉集 巻一','<ruby><rb>伊藤</rb><rp>(</rp><rt>いとう</rt><rp>)</rp></ruby><ruby><rb>左千夫</rb><rp>(</rp><rt>さちお</rt><rp>)</rp></ruby><br />左千夫歌集','<ruby><rb>衣通</rb><rp>(</rp><rt>そとおりの</rt><rp>)</rp></ruby><ruby><rb>郎女</rb><rp>(</rp><rt>いらつめ</rt><rp>)</rp></ruby><br /> 日本書紀', '詠み人知らず <br /> 万葉集 巻十 秋雑歌 2040','伊勢物語 第九十五段 彦星']

var NoteJuly=['「<a href="https://ja.wikipedia.org/wiki/七夕">七夕伝説</a>」にちなんで詠まれた歌。天の川によって隔てられた牽牛 (彦星) と織女 (織姫) は、<br /> 年に1度7月7日にのみ、どこからともなく現れる<ruby><rb>鵲</rb><rp>(</rp><rt>かささぎ</rt><rp>)</rp></ruby>が架ける橋を渡って逢うことが赦されたと伝えられる。<br /> 清原元輔は平安時代の歌人で、三十六歌仙の一人。','','伊藤左千夫は、万葉集の写実性や所謂「ますらをぶり」を追究した《アララギ》派歌人の中心人物。<br /> 助詞「の」の多用等は万葉調の特徴の一つであり、《アララギ》派の和歌観を色濃く反映した典型的な作品とも言えよう。<br /> なお、「ひさかたの (久方の)」は「空」「天」などの枕詞。','古来中国には蜘蛛を親しい客人の訪問の予兆として捉える風習があった<br /> (そのため「<ruby><rb>喜母</rb><rp>(</rp><rt>くも</rt><rp>)</rp></ruby>」と称するという)。<br /> 「小竹が根の (笹が根の)」は「蜘蛛」の枕詞。','七夕 (7月7日) の伝承にちなんだ歌。天帝の娘である織女 (織姫) と牽牛 (彦星) は、<br />年に1度七夕の日にのみ逢瀬を赦されたと伝えられている。<br /> 琴座のベガが織女を、鷲座のアルタイルが牽牛を表すとされている (白鳥座のデネブと合わせて「夏の大三角形」と称される)。','伊勢物語の本段の主人公である二条の后に仕える男が、同じく二条の后付の女に言い寄ったところ、<br /> 衝立越しに面会された際に男が詠んだ歌とされている。この歌を機に見事二人は結ばれたとか。']


// 和歌リスト 8月=============================================

var WakaAug=['底ふかき池の鏡にむらさきの &nbsp; 色さへかけてにほふ藤なみ','心なき身にだに月を松島や &nbsp; 秋のもなかの夕ぐれの空','<ruby><rb>惜春鳥</rb><rp>(</rp><rt>せきしゅんちょう</rt><rp>)</rp></ruby>しきりに啼きて山ふかみ &nbsp; かそけき路をい行きかねつも','水の<ruby><rb>面</rb><rp>(</rp><rt>おも</rt><rp>)</rp></ruby>にしづく花の色さやかにも &nbsp; 君がみかげの思ほゆるかな','<ruby><rb>淡路嶋</rb><rp>(</rp><rt>あはぢしま</rt><rp>)</rp></ruby> <ruby><rb>弥二並</rb><rp>(</rp><rt>いやふたなら</rt><rp>)</rp></ruby>び <ruby><rb>小豆嶋</rb><rp>(</rp><rt>あづきしま</rt><rp>)</rp></ruby> <ruby><rb>弥二並</rb><rp>(</rp><rt>いやふたなら</rt><rp>)</rp></ruby>び 寄ろしき 嶋々 <br /> <ruby><rb>誰</rb><rp>(</rp><rt>た</rt><rp>)</rp></ruby>か た去れ<ruby><rb>放</rb><rp>(</rp><rt>あら</rt><rp>)</rp></ruby>ちし <ruby><rb>吉備</rb><rp>(</rp><rt>きび</rt><rp>)</rp></ruby>なる<ruby><rb>妹</rb><rp>(</rp><rt>いも</rt><rp>)</rp></ruby>を <ruby><rb>相</rb><rp>(</rp><rt>あひ</rt><rp>)</rp></ruby>見つるもの','吹きみだし<ruby><rb>野分</rb><rp>(</rp><rt>のわき</rt><rp>)</rp></ruby>にあるる朝あけの &nbsp; 色こき雲に雨こぼるなり']

var TranslateAug=['底の深い池の、鏡のように静まり返った水面に <br /> 色鮮やかな紫色の藤の花が映りこんで仄かに薫っていることよ。','物のあわれを解さない無骨者の我が身でさえ月の出を待ちわびる松島よ。<br /> 仲秋の夕暮れの空の下で。','仏法僧が頻りと囀る中、山はどんどん深くなっていく。<br /> このか細い路を進んでいくのはどことなく躊躇われるのだけれども。','水面に映る花の色の様に、今も尚鮮やかに帝の御影が偲ばれることよ。','淡路島が、やぁ、ふたつ並んでいるね。小豆島が、やぁ、ふたつ並んでいるね。私が立ち寄りたいような島々は。<br /> それなのに、誰が遠くへ連れ去ってしまったのだろう、吉備生まれの妻を。仲良く暮らしていたというのに。','野の草を吹き乱す台風に荒れ狂う明け方の、<br /> 黒々と色濃い雲から雨が零れ落ちているなぁ。']

var AuthorAug=['<ruby><rb>井上</rb><rp>(</rp><rt>いのうえの</rt><rp>)</rp></ruby><ruby><rb>通女</rb><rp>(</rp><rt>つうじょ</rt><rp>)</rp></ruby><br />往事集','<ruby><rb>伊達</rb><rp>(</rp><rt>だて</rt><rp>)</rp></ruby> <ruby><rb>政宗</rb><rp>(</rp><rt>まさむね</rt><rp>)</rp></ruby>','<ruby><rb>若林</rb><rp>(</rp><rt>わかばやし</rt><rp>)</rp></ruby> <ruby><rb>牧春</rb><rp>(</rp><rt>ぼくしゅん</rt><rp>)</rp></ruby><br />冬鶯集 &nbsp; 四、惜春鳥','<ruby><rb>小野</rb><rp>(</rp><rt>おのの</rt><rp>)</rp></ruby><ruby><rb>篁</rb><rp>(</rp><rt>たかむら</rt><rp>)</rp></ruby><br /> 古今和歌集 巻十六 哀傷歌 845','<ruby><rb>譽田</rb><rp>(</rp><rt>ほむたの</rt><rp>)</rp></ruby><ruby><rb>天皇</rb><rp>(</rp><rt>すめらみこと</rt><rp>)</rp></ruby><br /> 日本書紀 巻十','<ruby><rb>花園院</rb><rp>(</rp><rt>はなぞののいんの</rt><rp>)</rp></ruby><ruby><rb>一条</rb><rp>(</rp><rt>いちじょう</rt><rp>)</rp></ruby><br /> 風雅和歌集 巻七 秋下 650']

var NoteAug=['','松島は松島湾に浮かぶ260あまりの諸島からなる景勝地。日本三景の一つ。','若林牧春は八王子に大変所縁の深い歌人・教育者。北原白秋を師と仰ぐ。<br />高尾山にはこの歌を記した歌碑が建立されている。','時の帝崩御の余韻を淡々と詠みあげた歌。<br /> 小野篁は現在の東広島市河内町に生まれたとされる歌人。','<ruby><rb>応神</rb><rp>(</rp><rt>おうじん</rt><rp>)</rp></ruby>天皇 (譽田天皇) は4,5世紀頃に実在したとされる第15代天皇。<br /> 望郷の念に駆られた皇后<ruby><rb>兄媛</rb><rp>(</rp><rt>えひめ</rt><rp>)</rp></ruby>を帰郷させる際、兄媛の乗せた船を見送りながら詠んだ歌とされる。','野分は現在の台風のこと。この歌では「野を吹き分ける」という原義を活かして、<br /> 台風で荒れる明け方のおどろおどろしい様を緊迫感を持って描き出すことに成功している。']

// 和歌リスト 9月=============================================

var WakaSep=['秋風にたなびく雲の絶えまより &nbsp; もれ出づる月の影のさやけさ','箱根山双子の山も秋深み &nbsp; 明け暮れ風に木の葉散りかふ','<span style="float:right; line-height:24pt; padding-right:1.5cm; padding-top:.5em;"><ruby><rb>一道</rb><rp>(</rp><rt>イチドウ</rt><rp>)</rp></ruby>ノ<ruby><rb>晴煙</rb><rp>(</rp><rt>セイエン</rt><rp>)</rp></ruby><ruby><rb>碧旻</rb><rp>(</rp><rt>ヘキビン</rt><rp>)</rp></ruby>ヲ<ruby><rb>衝</rb><rp>(</rp><rt>ツ</rt><rp>)</rp></ruby>キ <br /> <ruby><rb>五峰</rb><rp>(</rp><rt>ゴホウ</rt><rp>)</rp></ruby><ruby><rb>削</rb><rp>(</rp><rt>ケズ</rt><rp>)</rp></ruby>ルガ<ruby><rb>如</rb><rp>(</rp><rt>ゴト</rt><rp>)</rp></ruby>ク<ruby><rb>&#23961;&#23755;</rb><rp>(</rp><rt>リンジュン</rt><rp>)</rp></ruby>ヲ<ruby><rb>競</rb><rp>(</rp><rt>キソ</rt><rp>)</rp></ruby>ウ <br />  <ruby><rb>幾回</rb><rp>(</rp><rt>イクカイ</rt><rp>)</rp></ruby>カ<ruby><rb>来往</rb><rp>(</rp><rt>ライオウ</rt><rp>)</rp></ruby>ス<ruby><rb>阿蘇</rb><rp>(</rp><rt>アソ</rt><rp>)</rp></ruby>ノ<ruby><rb>道</rb><rp>(</rp><rt>ミチ</rt><rp>)</rp></ruby> <br /> <ruby><rb>始</rb><rp>(</rp><rt>ハジ</rt><rp>)</rp></ruby>メテ <ruby><rb>見</rb><rp>(</rp><rt>ミ</rt><rp>)</rp></ruby>ル<ruby><rb>名山</rb><rp>(</rp><rt>メイザン</rt><rp>)</rp></ruby> <ruby><rb>面目</rb><rp>(</rp><rt>メンモク</rt><rp>)</rp></ruby>ノ<ruby><rb>真</rb><rp>(</rp><rt>シン</rt><rp>)</rp></ruby> </span> <p class="brush" style="line-height: 25pt; padding-top:6pt;"> 一道晴煙衝碧旻<br /> 五峰如削競&#23961;&#23755;<br /> 幾回来往阿蘇路<br />始見名山面目真</span>','けふもまた夕日になりぬ長月の &nbsp; うつりとまらぬ秋のもみぢ葉','なぐさむる友なき宿の夕暮に あはれは残せ<ruby><rb>荻</rb><rp>(</rp><rt>をぎ</rt><rp>)</rp></ruby>の<ruby><rb>上風</rb><rp>(</rp><rt>うはかぜ</rt><rp>)</rp></ruby>','うつせみの 命を<ruby><rb>惜</rb><rp>(</rp><rt>を</rt><rp>)</rp></ruby>しみ 波に<ruby><rb>湿</rb><rp>(</rp><rt>ひ</rt><rp>)</rp></ruby>で &nbsp; <ruby><rb>伊良虞</rb><rp>(</rp><rt>いらご</rt><rp>)</rp></ruby>の島の 玉藻苅り<ruby><rb>食</rb><rp>(</rp><rt>は</rt><rp>)</rp></ruby>む']

var TranslateSep=['秋風にたなびいている雲の切間から洩れてくる月明りの鮮やかなことよ。','箱根二子山の秋も徐々に深まって来て <br /> 夜明けや夕暮れに吹く風で木の葉が舞い散っている。','一筋の晴れやかな煙が碧々とした空に立ち昇り、<br /> 阿蘇の五岳がまるで空を削るかの如く急峻さを競っている。<br /> この阿蘇の路を幾度訪れたことであろうか。<br /> それでもなお、今日の阿蘇山は、まるで始めて見たかのような真の名山の勇姿を誇っている。','今日もまた夕日が射す時刻となった。9月にもなり、色の移り変わりが <br />留まることを知らぬ秋の紅葉の葉の見事なことよ。','孤独を慰める友人もなく、一人庵で過ごす夕暮れ時。<br /> そんな私を気の毒に思う気持ちくらいは残していっておくれ。<br /> 荻の上葉をなでて過ぎ行く秋風よ。','この儚き命を惜しみ、波に濡れながらも<br /> 伊良虞の島の海藻を苅り取っては食べているのだ。']

var AuthorSep=['<ruby><rb>左京大夫</rb><rp>(</rp><rt>さきょうのだいふ</rt><rp>)</rp></ruby><ruby><rb>顕輔</rb><rp>(</rp><rt>あきすけ</rt><rp>)</rp></ruby><br /> 新古今和歌集 413','<ruby><rb>曾禰</rb><rp>(</rp><rt>そねの</rt><rp>)</rp></ruby> <ruby><rb>好忠</rb><rp>(</rp><rt>よしただ</rt><rp>)</rp></ruby><br /> 好忠集','<ruby><rb>徳富</rb><rp>(</rp><rt>とくとみ</rt><rp>)</rp></ruby> <ruby><rb>蘇峰</rb><rp>(</rp><rt>そほう</rt><rp>)</rp></ruby>','<ruby><rb>宇都宮</rb><rp>(</rp><rt>うつのみや</rt><rp>)</rp></ruby><ruby><rb>景綱</rb><rp>(</rp><rt>かげつな</rt><rp>)</rp></ruby><br />沙弥蓮愉集','<ruby><rb>寂蓮</rb><rp>(</rp><rt>じゃくれん</rt><rp>)</rp></ruby><ruby><rb>法師</rb><rp>(</rp><rt>ほうし</rt><rp>)</rp></ruby><br /> 三百六十番歌合','<ruby><rb>麻續</rb><rp>(</rp><rt>をみの</rt><rp>)</rp></ruby><ruby><rb>王</rb><rp>(</rp><rt>おほきみ</rt><rp>)</rp></ruby><br /> 万葉集 巻一 雑歌 24']

var NoteSep=['','箱根二子山は箱根芦ノ湖畔にある火山で、上二子山と下二子山からなる。','阿蘇山は熊本を代表する活火山。<br /> 阿蘇<ruby><rb>五岳</rb><rp>(</rp><rt>ごがく</rt><rp>)</rp></ruby> (<ruby><rb>高</rb><rp>(</rp><rt>たか</rt><rp>)</rp></ruby>岳、<ruby><rb>中</rb><rp>(</rp><rt>なか</rt><rp>)</rp></ruby>岳、<ruby><rb>根子</rb><rp>(</rp><rt>ねこ</rt><rp>)</rp></ruby>岳、<ruby><rb>烏帽子</rb><rp>(</rp><rt>えぼし</rt><rp>)</rp></ruby>岳、<ruby><rb>杵島</rb><rp>(</rp><rt>きしま</rt><rp>)</rp></ruby>岳) からなる日本有数のカルデラ火山である。<br /> 徳富蘇峰は阿蘇山には特に強い思い入れがあったようである。','','','麻續王が伊良虞に流された際に詠んだとされる歌だが、詳細は不明。<br /> 伊良虞の地名は、愛知県伊良湖岬または三重県志摩郡神島を指すとされる。<br /> 「うつせみの」は「命」の枕詞。']

// 和歌リスト 10月=============================================

var WakaOct=['なにごとも行きて祈らむと思ひしに &nbsp; 神な月にもなりにけるかな','<ruby><rb>泊高橋に</rb><rp>(</rp><rt>トゥマイタカハシニ</rt><rp>)</rp></ruby> &nbsp; <ruby><rb>なんじゃじふわ落ち</rb><rp>(</rp><rt>ナンジャジファウトゥチ</rt><rp>)</rp></ruby> &nbsp; &nbsp; <ruby><rb>いちか夜ぬ明きて</rb><rp>(</rp><rt>イチカユヌアキティ</rt><rp>)</rp></ruby> &nbsp; <ruby><rb>とめてさすら</rb><rp>(</rp><rt>トゥミティサスラ</rt><rp>)</rp></ruby>','<ruby><rb>神無月</rb><rp>(</rp><rt>かみなづき</rt><rp>)</rp></ruby>空の果てよりきたるとき &nbsp; 眼ひらく花はあはれなるかも','<ruby><rb>大堰川</rb><rp>(</rp><rt>おほゐがは</rt><rp>)</rp></ruby>いはなみ高しいかだ士よ &nbsp; きしの紅葉にあからめなせそ','大井川ふるき流れをたづねきて &nbsp; 嵐の山のもみぢをぞ見る','<ruby><rb>鶺鴒</rb><rp>(</rp><rt>せきれい</rt><rp>)</rp></ruby>が たたいて見たる <ruby><rb>南瓜</rb><rp>(</rp><rt>かぼちゃ</rt><rp>)</rp></ruby>かな']

var TranslateOct=['どんなことでも神社に行って祈願しようと思いつつ行けないでいるうちに、<br /> いつの間にやら10月になってしまったなぁ。','泊高橋に大切な銀の<ruby><rb>簪</rb><rp>(</rp><rt>かんざし</rt><rp>)</rp></ruby>が落ちてしまいました。<br /> いつか夜が明けて、また探し出して挿すことが出来るのでしょうか。','神無月が遥か空の果てから忍び寄って来ている、そんな折りに <br /> まるで眼を覚ますかの如く咲いている花は何ともいとおしいことであろうか','大堰川の岩に打ち寄せる波は高い。<ruby><rb>筏</rb><rp>(</rp><rt>いかだ</rt><rp>)</rp></ruby>の船頭よ、岸辺の紅葉の美しさに目を奪われて <br /> ゆめゆめよそ見などしてくれるな。','(数々の天皇上皇も訪れたと言う) この由緒ある大堰川の流れを訪ねて来て、<br /> 風に乱れ散る嵐山の紅葉の葉を眺めていることだなぁ。','']

var AuthorOct=['<ruby><rb>曾禰好忠</rb><rp>(</rp><rt>そねのよしただ</rt><rp>)</rp></ruby><br /> 詞花和歌集 140','詠み人知らず <br /> 琉歌','<ruby><rb>斎藤</rb><rp>(</rp><rt>さいとう</rt><rp>)</rp></ruby><ruby><rb>茂吉</rb><rp>(</rp><rt>もきち</rt><rp>)</rp></ruby> <br /> <ruby><rb>赤光</rb><rp>(</rp><rt>しゃっこう</rt><rp>)</rp></ruby>','<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby><ruby><rb>経信</rb><rp>(</rp><rt>つねのぶ</rt><rp>)</rp></ruby><br />金葉和歌集 245','<ruby><rb>白河院</rb><rp>(</rp><rt>しらかわのいん</rt><rp>)</rp></ruby><br />後拾遺和歌集 379','<ruby><rb>小林</rb><rp>(</rp><rt>こばやし</rt><rp>)</rp></ruby><ruby><rb>一茶</rb><rp>(</rp><rt>いっさ</rt><rp>)</rp></ruby><br />八番日記']

var NoteOct=['神無月、即ち10月は土地神が出雲に出ており不在なので、<br /> 地元の神社にお参りしても意味がないとされることを逆手に取った歌。','泊高橋は、沖縄県那覇市の泊港にある月見の名所の橋。<br />誤って銀の簪を落とした娘を恋人が慰めて詠んだ歌と伝えられる。','斎藤茂吉も《アララギ》派歌人の中心人物であるが、この歌はおよそ写実主義の茂吉らしくない <br />感傷的な要素が色濃く出ているということもあり一部では有名な作品である。 <br /> それでもなお、「眼ひらく花」といった独特な言葉遣いのセンスや、<br />「空の果て」からやって来る「神無月」と地上で「眼ひらく花」の対比といった<br />些細に見えて実に壮大な世界観は矢張り斎藤茂吉ならではのものであると感じさせられよう。','','','小林一茶は江戸時代の俳人。小動物やこどもをモチーフとした<br /> 庶民的で親しみやすい句風で知られている。ちなみにこの句で<br /> 詠まれている「南瓜」はニホンカボチャであり、<br />ハロウィンで飾られるヘポカボチャとは別の品種である。']

// 和歌リスト 11月=============================================

var WakaNov=['金色のちひさき鳥のかたちして &nbsp; 銀杏散るなり岡の夕日に','<span style="float:right; line-height:24pt; padding-right:1.5cm; padding-top:.5em;"><ruby><rb>萬珠</rb><rp>(</rp><rt>バンジュ</rt><rp>)</rp></ruby>、<ruby><rb>沫</rb><rp>(</rp><rt>アワ</rt><rp>)</rp></ruby>ヲ<ruby><rb>濺</rb><rp>(</rp><rt>ソソ</rt><rp>)</rp></ruby>イデ、<ruby><rb>秋暉</rb><rp>(</rp><rt>シュウキ</rt><rp>)</rp></ruby>ニ<ruby><rb>碎</rb><rp>(</rp><rt>クダ</rt><rp>)</rp></ruby>ク <br /> <ruby><rb>仰</rb><rp>(</rp><rt>アオ</rt><rp>)</rp></ruby>ギ<ruby><rb>視</rb><rp>(</rp><rt>ミル</rt><rp>)</rp></ruby>、<ruby><rb>懸泉</rb><rp>(</rp><rt>ケンセン</rt><rp>)</rp></ruby>ノ、<ruby><rb>翠微</rb><rp>(</rp><rt>スイビ</rt><rp>)</rp></ruby>ヲ<ruby><rb>劃</rb><rp>(</rp><rt>クワク</rt><rp>)</rp></ruby>スルヲ <br /> <ruby><rb>山風</rb><rp>(</rp><rt>サンプウ</rt><rp>)</rp></ruby>、<ruby><rb>意</rb><rp>(</rp><rt>イ</rt><rp>)</rp></ruby>ヲ<ruby><rb>作</rb><rp>(</rp><rt>ナ</rt><rp>)</rp></ruby>シテ、<ruby><rb>氣勢</rb><rp>(</rp><rt>キセイ</rt><rp>)</rp></ruby>ヲ<ruby><rb>爭</rb><rp>(</rp><rt>アラソ</rt><rp>)</rp></ruby>ヒ <br /><ruby><rb>横</rb><rp>(</rp><rt>ヨコ</rt><rp>)</rp></ruby>サマニ、<ruby><rb>紅葉</rb><rp>(</rp><rt>コウヨウ</rt><rp>)</rp></ruby>ヲ<ruby><rb>吹</rb><rp>(</rp><rt>フ</rt><rp>)</rp></ruby>イテ、<ruby><rb>満前</rb><rp>(</rp><rt>マンゼン</rt><rp>)</rp></ruby>ニ<ruby><rb>飛</rb><rp>(</rp><rt>ト</rt><rp>)</rp></ruby>バシム</span> <p class="brush" style="line-height: 25pt; padding-top:6pt;">&thinsp;萬珠濺沫碎秋暉 <br />仰視懸泉劃翠微<br />山風作意爭氣勢<br />横吹紅葉満前飛</p>','夕されば萩をみなへしなびかして &nbsp; やさしの野べの風のけしきや','つれもなき人もあはれといひてまし &nbsp; 恋するほどを知らせだにせば','霜月に霜の降るこそ<ruby><rb>道理</rb><rp>(</rp><rt>だうり</rt><rp>)</rp></ruby>なれ &nbsp; など十月に<ruby><rb>十</rb><rp>(</rp><rt>しう</rt><rp>)</rp></ruby>は降らぬぞ','<ruby><rb>逢</rb><rp>(</rp><rt>あ</rt><rp>)</rp></ruby>ふ事もなみだに浮かぶ我が身には &nbsp; 死なぬ薬も何にかはせむ']

var TranslateNov=['銀杏の葉が黄金色の小さな鳥の形をして、夕日の映える岡に散っていくなぁ。','幾万の宝珠のような水飛沫がふりかかり、秋の陽光に砕け散る。<br /> 仰ぎ見ると、懸泉 (滝) が緑の山々に対峙して悠々と<ruby><rb>聳</rb><rp>(</rp><rt>そび</rt><rp>)</rp></ruby>えている。<br />山風は<ruby><rb>我先</rb><rp>(</rp><rt>われさき</rt><rp>)</rp></ruby>にとその勢いを競い合い、<br />横から赤く染まった紅葉を吹いて目の前に飛ばしている。','夕暮れ時にもなると、萩や女郎花を靡かせて吹き寄せる <br />野原の風、その様子のなんとも優美なことであろうか。','どんなに薄情な人だってきっと「かわいそうだ」と言って下さったことでしょうに。<br />私がこんなにも恋い焦がれることを伝えさえしていたら。','「霜月」に霜が降りるっていうのはそれこそ道理だけどさ、<br /> どうしたって十月に「じう」は降らないでしょうよ。','貴方に逢えなくて、涙の海に浮かんでいるような私の身にとって<br /> 不死の妙薬など一体何の役に立つというのでしょうか。']

var AuthorNov=['<ruby><rb>与謝野</rb><rp>(</rp><rt>よさの</rt><rp>)</rp></ruby><ruby><rb>晶子</rb><rp>(</rp><rt>あきこ</rt><rp>)</rp></ruby><br />恋ごろも','<ruby><rb>頼</rb><rp>(</rp><rt>らい</rt><rp>)</rp></ruby> <ruby><rb>山陽</rb><rp>(</rp><rt>さんよう</rt><rp>)</rp></ruby>','<ruby><rb>源</rb><rp>(</rp><rt>みなもとの</rt><rp>)</rp></ruby><ruby><rb>俊頼</rb><rp>(</rp><rt>としより</rt><rp>)</rp></ruby> <br /> <ruby><rb>散木</rb><rp>(</rp><rt>さんぼく</rt><rp>)</rp></ruby><ruby><rb>奇歌</rb><rp>(</rp><rt>きか</rt><rp>)</rp></ruby>集','<ruby><rb>赤染</rb><rp>(</rp><rt>あかぞめ</rt><rp>)</rp></ruby><ruby><rb>衛門</rb><rp>(</rp><rt>えもん</rt><rp>)</rp></ruby><br /> 後拾遺和歌集 646','<ruby><rb>藤原</rb><rp>(</rp><rt>ふじわらの</rt><rp>)</rp></ruby><ruby><rb>家隆</rb><rp>(</rp><rt>いえたか</rt><rp>)</rp></ruby> [伝]','竹取物語']

var NoteNov=['','作者 頼山陽が母静子を連れて大阪は箕面の滝に観光に訪れた際に詠まれた七言絶句。<br />箕面の滝には、この漢詩が刻まれた歌碑が建立されている。','萩、<ruby><rb>女郎花</rb><rp>(</rp><rt>おみなえし</rt><rp>)</rp></ruby>は共に秋の七草に数えられ、和歌の題材として好んで用いられた。','','『正徹物語』に依ると、家隆が幼少期に詠んだ歌で、これを聞いた後鳥羽院がいたく感心したと伝えられる。<br /> (<ruby><rb>尤</rb><rp>(</rp><rt>もっと</rt><rp>)</rp></ruby>も、年代が合わないため &ldquo;後鳥羽院&rdquo; という人名は誤記であるとされている) <br /> 『新撰狂歌集』では藤原定家の作とされており、それに対する父俊成の返歌とされる <br /><span class="brush" style="font-size:1.2em;">十月に<ruby><rb>十</rb><rp>(</rp><rt>しう</rt><rp>)</rp></ruby>は降らぬと<ruby><rb>誰</rb><rp>(</rp><rt>たれ</rt><rp>)</rp></ruby>か言ふ &nbsp; 時雨はしうと読まぬものかは</span> <br /> も有名である。言葉への思い入れが感じられる作品。','物語の終盤で、月へと還っていったかぐや姫を焦がれて帝が詠んだ歌。<br /> 帝はこの後、使者に命じて「最も天に近い山」にてかぐや姫から渡された不死の薬を燃やしてしまう。 <br /> このことから「富士山 (不死山)」の名が付けられたとの言い伝えを告げて物語は終わる。<br /> なお「(逢ふ事も)なみだ」は「逢ふ事も無(し)」と「涙」の掛詞。']

// 和歌リスト 12月=============================================

var WakaDec=['ひととせははかなき夢の心地して&nbsp; 暮れぬるけふぞ驚かれぬる','新しき年の光にむかふかな &nbsp; しはすの月のあり明の空','「シロカニペ &nbsp; ランラン &nbsp; ピシカン、 コンカニペ <br /> ランラン &nbsp; ピシカン。」&nbsp; アリアン &nbsp; レクポ &nbsp; チキ &nbsp; カネ <br /> ペッエソロ &nbsp; サパシ &nbsp; アイネ、&nbsp; アイヌコタン &nbsp; エンカシケ <br /> チクシ &nbsp; コロ &nbsp; シチョロポクン &nbsp; インカラシ &nbsp; コ<br /> テータ &nbsp; ウェンクル &nbsp; タネ &nbsp; ニシパ &nbsp; ネ、 &nbsp; テータ &nbsp; ニシパ <br /> タネ &nbsp; ウェンクル &nbsp; ネ &nbsp; コトム &nbsp; シラン。','<ruby><rb>行年</rb><rp>(</rp><rt>ゆくとし</rt><rp>)</rp></ruby>や <ruby><rb>芥</rb><rp>(</rp><rt>あくた</rt><rp>)</rp></ruby>流るる さくら川','クリスマスに 小さき會堂の あはれなる','<ruby><rb>八雲</rb><rp>(</rp><rt>やくも</rt><rp>)</rp></ruby>立つ <ruby><rb>出雲</rb><rp>(</rp><rt>いづも</rt><rp>)</rp></ruby><ruby><rb>八重垣</rb><rp>(</rp><rt>やへがき</rt><rp>)</rp></ruby> <ruby><rb>妻籠</rb><rp>(</rp><rt>つまご</rt><rp>)</rp></ruby>みに &nbsp; 八重垣作る その八重垣を']

var TranslateDec=['一年は儚い夢のような心地がして (夢見心地のうちに今日まで過ごしてきたけれど)、<br /> 今年一年が暮れていってしまう今日 (大晦日) になって漸くはっと気づかされたものだなぁ。','師走の月を残して明けてゆく空は、新年の光へと向かっているのだなぁ。','「銀の滴降る降るまわりに，金の滴<br /> 降る降るまわりに．」という歌を私は歌いながら<br /> 流に沿って下り，人間の村の上を<br /> 通りながら下を眺めると<br /> 昔の貧乏人が今お金持になっていて，昔のお金持が<br /> 今の貧乏人になっている様です。','今年一年が過ぎ去ってゆくなぁ。<br /> さくら川には塵屑が流れていくけれど。','クリスマスに<ruby><rb>佇</rb><rp>(</rp><rt>たたず</rt><rp>)</rp></ruby>む小さな教会の風景のなんとも情緒深いことよ。','数え切れぬほどの雲が<ruby><rb>幾重</rb><rp>(</rp><rt>いくえ</rt><rp>)</rp></ruby>にも立ち昇っている。出雲の国に立ち昇る雲は、まるで八重垣のようだ。<br /> 我が妻を籠もらせるために、宮殿にも八重垣を作っているよ、そう八重垣を。']

var AuthorDec=['<ruby><rb>前律師</rb><rp>(</rp><rt>さきのりっし</rt><rp>)</rp></ruby><ruby><rb>俊宗</rb><rp>(</rp><rt>しゅんそう</rt><rp>)</rp></ruby><br /> 千載和歌集 474','<ruby><rb>三条西</rb><rp>(</rp><rt>さんじょうにし</rt><rp>)</rp></ruby> <ruby><rb>実隆</rb><rp>(</rp><rt>さねたか</rt><rp>)</rp></ruby><br /> 雪玉集','カムイ・ユーカラ <br /> <ruby><rb>知里</rb><rp>(</rp><rt>ちり</rt><rp>)</rp></ruby><ruby><rb>幸惠</rb><rp>(</rp><rt>ゆきえ</rt><rp>)</rp></ruby>『アイヌ神謡集』より','<ruby><rb>与謝</rb><rp>(</rp><rt>よさ</rt><rp>)</rp></ruby> <ruby><rb>蕪村</rb><rp>(</rp><rt>ぶそん</rt><rp>)</rp></ruby><br /> 夜半亭','<ruby><rb>正岡</rb><rp>(</rp><rt>まさおか</rt><rp>)</rp></ruby> <ruby><rb>子規</rb><rp>(</rp><rt>しき</rt><rp>)</rp></ruby>','<ruby><rb>須佐之男命</rb><rp>(</rp><rt>スサノヲノミコト</rt><rp>)</rp></ruby><br /> 古事記']

var NoteDec=['','','カムイ・ユーカラはアイヌの間で口承されて来た神々の視点で詠われる叙事詩。<br /> 本作は<ruby><rb>梟の</rb><rp>(</rp><rt>カムイチカプ</rt><rp>)</rp></ruby><ruby><rb>神</rb><rp>(</rp><rt>カムイ</rt><rp>)</rp></ruby>の<ruby><rb>自ら歌った謡</rb><rp>(</rp><rt>ヤイエユーカラ</rt><rp>)</rp></ruby>『銀の滴降る降るまわりに』の冒頭部で、<br /> この節に続いて<ruby><rb>零落</rb><rp>(</rp><rt>おちぶ</rt><rp>)</rp></ruby>れた高家の少年の家を訪れたシマフクロウの神が織り成す壮大な物語が描かれる。<br />なお、口語訳は <a href="https://ja.wikipedia.org/wiki/知里幸恵">知里幸惠</a> (ワイド版岩波文庫) のものを引用した。','<a href="https://ja.wikipedia.org/wiki/与謝蕪村">与謝蕪村</a>は江戸時代の俳人・画家で、風景を詠む句に長けていた。<br /> 川を流れる塵芥に、色々なことが起こりつつも過ぎ去ってゆく1年を重ねたのだろうか。','<a href="https://ja.wikipedia.org/wiki/正岡子規">正岡子規</a>は明治時代の歌人・俳人。目に写る情景をそのまま句や歌として詠む<br />写生・写実的な作風 (西洋絵画の影響も受けていると思われる) は、<br />近代俳句・短歌の発展に多大な影響を及ぼした。<br /> 西洋文化への造詣も非常に深く、「クリスマス」という単語を季語として<br />いち早く取り入れたのも子規である。','日本最古の和歌と称される。<ruby><rb>高天原</rb><rp>(</rp><rt>たかまがはら</rt><rp>)</rp></ruby>を追われて出雲に降り立った須佐之男命は、<ruby><rb>肥河</rb><rp>(</rp><rt>ひのかわ</rt><rp>)</rp></ruby>のほとりで嘆く<br /><ruby><rb>足名椎命</rb><rp>(</rp><rt>アシナヅチノミコト</rt><rp>)</rp></ruby>と<ruby><rb>手名椎命</rb><rp>(</rp><rt>テナヅチノミコト</rt><rp>)</rp></ruby>の老夫婦と出会う。<ruby><rb>曰</rb><rp>(</rp><rt>いわ</rt><rp>)</rp></ruby>く、年に一度現れては娘を喰い殺すという怪物<ruby><rb>八俣遠呂智</rb><rp>(</rp><rt>ヤマタノオロチ</rt><rp>)</rp></ruby>に、<br />彼等の末娘の<ruby><rb>櫛名田比売</rb><rp>(</rp><rt>クシナダヒメ</rt><rp>)</rp></ruby>ももうじき食べられてしまうとのことであった。<br />須佐之男命は櫛名田比売との結婚を条件に八俣遠呂智退治を請け負い、見事成功した。その後、櫛名田比売と<br />暮らす場所を求めて出雲の須賀の地に赴いた須佐之男命が詠んだ歌とされている。<br />「八雲立つ」は「出雲」の枕詞であり、数限りない雲が立ち昇る様を表すと言われている。']

// 乱数発生 ==============================================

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
/*    if (temp[1] == 5){ */
	break Loop;
/*    }
    seed=seed+100000000;
    continue Loop; */
}

mt.setSeed(seed+parseInt(WakaW));
var Rand = mt.nextInt(6);

/* WakaM=12
Rand=5 */

$(document).ready(function(){
    switch(WakaM){
    case 1: 
	$("#waka").html(WakaJan[Rand]);
	$("#tr").html(TranslateJan[Rand]);
	$(".note").attr('NotePrefix', (NoteJan[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteJan[Rand]);
	$("#author").html(AuthorJan[Rand]);
	break;
    case 2: 
	$("#waka").html(WakaFeb[Rand]);
	$("#tr").html(TranslateFeb[Rand]);
	$(".note").attr('NotePrefix', (NoteFeb[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteFeb[Rand]);
	$("#author").html(AuthorFeb[Rand]);
	break;
    case 3:
	$("#waka").html(WakaMar[Rand]);
	$("#tr").html(TranslateMar[Rand]);
	$(".note").attr('NotePrefix', (NoteMar[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteMar[Rand]);
	$("#author").html(AuthorMar[Rand]);
	break;
    case 4:
	$("#waka").html(WakaApr[Rand]);
	$("#tr").html(TranslateApr[Rand]);
	$(".note").attr('NotePrefix', (NoteApr[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteApr[Rand]);
	$("#author").html(AuthorApr[Rand]);
	break;
    case 5:
	$("#waka").html(WakaMay[Rand]);
	$("#tr").html(TranslateMay[Rand]);
	$(".note").attr('NotePrefix', (NoteMay[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteMay[Rand]);
	$("#author").html(AuthorMay[Rand]);
	break;
    case 6:
	$("#waka").html(WakaJune[Rand]);
	$("#tr").html(TranslateJune[Rand]);
	$(".note").attr('NotePrefix', (NoteJune[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteJune[Rand]);
	$("#author").html(AuthorJune[Rand]);
	break;
    case 7:
	$("#waka").html(WakaJuly[Rand]);
	$("#tr").html(TranslateJuly[Rand]);
	$(".note").attr('NotePrefix', (NoteJuly[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteJuly[Rand]);
	$("#author").html(AuthorJuly[Rand]);
	break;
    case 8:
	$("#waka").html(WakaAug[Rand]);
	$("#tr").html(TranslateAug[Rand]);
	$(".note").attr('NotePrefix', (NoteAug[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteAug[Rand]);
	$("#author").html(AuthorAug[Rand]);
	break;
    case 9:
	$("#waka").html(WakaSep[Rand]);
	$("#tr").html(TranslateSep[Rand]);
	$(".note").attr('NotePrefix', (NoteSep[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteSep[Rand]);
	$("#author").html(AuthorSep[Rand]);
	break;
    case 10: 
	$("#waka").html(WakaOct[Rand]);
	$("#tr").html(TranslateOct[Rand]);
	$(".note").attr('NotePrefix', (NoteOct[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteOct[Rand]);
	$("#author").html(AuthorOct[Rand]);
	break;
    case 11: 
	$("#waka").html(WakaNov[Rand]);
	$("#tr").html(TranslateNov[Rand]);
	$(".note").attr('NotePrefix', (NoteNov[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteNov[Rand]);
	$("#author").html(AuthorNov[Rand]);
	break;
    case 12: 
	$("#waka").html(WakaDec[Rand]);
	$("#tr").html(TranslateDec[Rand]);
	$(".note").attr('NotePrefix', (NoteDec[Rand] == '') ? '' : '注釈: ');
	$("#note").html(NoteDec[Rand]);
	$("#author").html(AuthorDec[Rand]);
	break;
    }
});
