/* More places, in the same shape as places.js.
   Ratings: Yelp scores and review counts from Yelp pages dated 2026, rounded; set in one table below. Positions: Overture Maps, December 2026. */
Object.assign(PLACES,{
alamoana:{t:'shop',en:"Ala Moana Center",ja:"アラモアナセンター",ll:[21.2911,-157.8435],g:4.5,c:27000,area:["Ala Moana","アラモアナ"],dish:["Shopping","ショッピング"],q:"Ala Moana Center, 1450 Ala Moana Blvd, Honolulu",
 d:["The largest open-air mall in the world, between Waikīkī and Kaka‘ako.","世界最大のオープンエア型ショッピングセンター。ワイキキとカカアコの間にある。"],
 tip:["Usually 10 am to 8 pm. There is a free play area for children outside Target, on level 3. Show a card with the JCB logo and the Waikīkī Trolley Pink Line is free, until March 2028. Prepaid cards don’t count.","通常10〜20時。ターゲットの3階入口前に、無料の子どもの遊び場がある。JCBロゴ入りのカードを見せれば、ワイキキトロリーのピンクラインが無料（2028年3月まで。プリペイドは対象外）。"]},
steakshack:{t:'eat',en:"Steak Shack",ja:"ステーキシャック",ll:[21.2780,-157.8335],g:4.5,c:2850,area:["Waikīkī","ワイキキ"],dish:["Steak plate","ステーキプレート"],q:"Steak Shack, 2161 Kalia Rd, Honolulu",
 d:["A takeout counter steps from the sand. Steak cooked to order, with rice and greens.","砂浜まで数歩のテイクアウト店。注文ごとに焼くステーキに、ライスとサラダ。"],
 tip:["Expect 15 to 20 minutes at mealtimes, longer on Fridays before the fireworks.","食事どきは15〜20分待ち。花火のある金曜の夕方はもっと混む。"]},
iyasume:{t:'eat',en:"Musubi Cafe Iyasume",ja:"むすびカフェ いやすめ",ll:[21.2765,-157.8237],g:4.5,c:1500,area:["Waikīkī","ワイキキ"],dish:["Spam musubi","スパムむすび"],q:"Musubi Cafe Iyasume, 2427 Kuhio Ave, Honolulu",
 d:["More than twenty kinds of Spam musubi. This shop makes them to order.","スパムむすびだけで20種類以上。この店では注文を受けてから握ってくれる。"],
 tip:["2427 Kūhiō Ave, open from about 6:30 am. Go early at weekends.","住所は2427 Kūhiō Ave。朝6:30ごろから営業。週末は早めに。"]},
haleiwajoes:{t:'eat',en:"Haleiwa Joe’s Haikū Gardens",ja:"ハレイワ・ジョーズ（ハイク・ガーデンズ）",ll:[21.4144,-157.8154],g:4.6,c:4300,area:["Kāne‘ohe","カネオヘ"],dish:["Prime rib","プライムリブ"],q:"Haleiwa Joe's Haiku Gardens, 46-336 Haiku Rd, Kaneohe",
 d:["Dinner on an open terrace over a pond and a tropical garden. This is the one in Kāne‘ohe, not the one in Hale‘iwa.","池と熱帯の庭を見下ろすテラスでディナー。ハレイワの店ではなく、カネオヘの店へ。"],
 tip:["Opens at 4 pm. Get there by 3:30, then walk around the garden while you wait.","16時開店。15時半までに着いて、待つあいだは庭を散歩。"]},
tanaka:{t:'eat',en:"Tanaka Kahuku Shrimp",ja:"タナカ・カフク・シュリンプ",ll:[21.68977,-157.96762],g:4.8,c:4000,area:["Kahuku","カフク"],dish:["Butter garlic shrimp","ガーリックシュリンプ"],q:"Tanaka Kahuku Shrimp, 56-931 Kamehameha Hwy, Kahuku",
 d:["Eight big shrimp and two scoops of rice for about $18. Butter garlic, spicy garlic, or salt and pepper, and chicken katsu for children.","大きなエビ8尾とライス2すくいで約18ドル。バターガーリック、スパイシーガーリック、ソルト＆ペッパー。子どもにはチキンカツも。"],
 tip:["Open 10 am to 6:30 pm, every day.","毎日10:00〜18:30営業。"]},
valley:{t:'do',en:"Waimea Valley",ja:"ワイメア・バレー",ll:[21.63527,-158.05295],g:4.6,c:7100,area:["North Shore","ノースショア"],q:"Waimea Valley, 59-864 Kamehameha Hwy, Haleiwa",
 d:["A paved walk through botanical gardens to a waterfall you can swim under, with lifeguards and free life vests.","植物園の舗装された道を歩いて滝へ。ライフガードがいて、ライフベストも無料。滝つぼで泳げる。"],
 tip:["9 am to 4 pm, closed some Mondays. $26, ages 4 to 12 $18. Swimming depends on the day, so check that morning.","9〜16時。月曜は休みの時期あり。大人26ドル、4〜12歳18ドル。泳げるかは日によるので、当日の朝に確認を。"]},
bowls:{t:'eat',en:"Hale‘iwa Bowls",ja:"ハレイワ・ボウルズ",ll:[21.59273,-158.10329],g:4.7,c:1300,area:["Hale‘iwa","ハレイワ"],dish:["Açaí bowl","アサイーボウル"],q:"Haleiwa Bowls, 66-030 Kamehameha Hwy, Haleiwa",
 d:["Açaí as thick as ice cream, covered in fresh fruit. The Mana bowl is the favourite.","アイスクリームのようになめらかなアサイーに、フルーツをたっぷり。人気はマナ・ボウル。"],
 tip:["Opens at 7:30 am. Few seats and little parking, so go early.","朝7:30開店。席も駐車場も少ないので早めに。"]},
koolina:{t:'beach',en:"Ko Olina Lagoons",ja:"コオリナ・ラグーン",ll:[21.32835,-158.12215],g:4.6,c:1100,area:["Ko Olina","コオリナ"],q:"Ulua Lagoon, Ko Olina Lagoon 4, Kapolei",
 d:["Four round lagoons cut into the dry west shore. The water stays flat, so it is the easiest swim on the island for small children.","雨の少ない西海岸に並ぶ、4つの丸いラグーン。波がほとんどなく、小さな子どもがいちばん泳ぎやすい海。"],
 tip:["Use Lagoon 4 (Ulua): free public parking, toilets and showers. Full by 9 am at weekends. No lifeguards, so stay close.","4番のウルア・ラグーンへ。無料駐車場、トイレ、シャワーあり。週末は9時までに満車。ライフガードはいないので、そばを離れないで。"]},
hook:{t:'eat',en:"Off the Hook Poke Market",ja:"オフ・ザ・フック・ポケ・マーケット",ll:[21.30992,-157.8102],g:4.7,c:1000,area:["Mānoa","マノア"],dish:["Cold ginger ‘ahi poke","ジンジャー・アヒのポケ"],q:"Off the Hook Poke Market, 2908 E Manoa Rd, Honolulu",
 d:["The owners buy at the Honolulu fish auction every morning. Order the cold ginger ‘ahi, their signature.","店主が毎朝、ホノルルの競りで魚を仕入れる。看板は、ネギと生姜だれのコールドジンジャー・アヒ。"],
 tip:["Takeaway, on the road to Mānoa Falls. Usually Mon–Sat 10 am to 6 pm, closed Sunday.","テイクアウト。マノアの滝へ行く途中。通常は月〜土10〜18時、日曜休み。"]}
});
/* from the Yelp pass, December 2026: food at every stop */
Object.assign(PLACES,{
kaimana:{t:'beach',en:"Kaimana Beach",ja:"カイマナ・ビーチ",ll:[21.2634,-157.8219],area:["Waikīkī","ワイキキ"],q:"Kaimana Beach, 2863 Kalakaua Ave, Honolulu",
 d:["The quiet end of Waikīkī. A reef keeps the waves out, and the water is shallow over soft sand.","ワイキキの端の静かなビーチ。リーフが波をさえぎり、やわらかい砂の浅い海が続く。"],
 tip:["Lifeguard and showers. Parking is hard after early morning, so walk or take the bus from Waikīkī.","ライフガードとシャワーあり。朝を過ぎると駐車は難しいので、ワイキキから歩くかバスで。"]},
waffle:{t:'eat',en:"Waffle and Berry",ja:"ワッフル＆ベリー",ll:[21.27983,-157.82861],area:["Waikīkī","ワイキキ"],dish:["Breakfast waffles and açaí bowls","朝食のワッフルとアサイーボウル"],q:"Waffle and Berry, 2250 Kalakaua Ave, Honolulu",
 d:["Waffles piled with fresh fruit, big açaí bowls, and eggs with sausage in the morning.","フルーツたっぷりのワッフルに、大きなアサイーボウル。朝は卵とソーセージのプレートも。"],
 tip:["8 am to 7 pm, every day. Downstairs in Waikiki Shopping Plaza. Eggs are served until 11 am.","毎日8:00〜19:00。ワイキキ・ショッピングプラザの地下。卵料理は11時まで。"]},
pokefix:{t:'eat',en:"Poke Fix Hawaii",ja:"ポケ・フィックス",ll:[21.27967,-157.82816],area:["Waikīkī","ワイキキ"],dish:["Poke bowls","ポケ丼"],q:"Poke Fix Hawaii, 334 Seaside Ave, Honolulu",
 d:["A small shop in the middle of Waikīkī with very fresh fish and a friendly owner.","ワイキキの真ん中にある小さな店。魚が新鮮で、オーナーも気さく。"],
 tip:["Opens at 11 am and closes at 3 or 4 pm on some days, so go for lunch. Closed Wednesday.","11時開店。15〜16時に閉まる日もあるので、ランチに。水曜休み。"]},
pitstop:{t:'eat',en:"Pit Stop Hawaii",ja:"ピットストップ・ハワイ",ll:[21.27706,-157.82452],area:["Waikīkī","ワイキキ"],dish:["Burgers and sliders","ハンバーガーとスライダー"],q:"Pit Stop Hawaii Food Truck, 2400 Prince Edward St, Honolulu",
 d:["A food truck in the middle of Waikīkī. Crispy cheeseburgers, tacos and fresh-cut fries.","ワイキキの真ん中にあるフードトラック。カリッと焼いたチーズバーガー、タコス、切りたてのフライドポテト。"],
 tip:["11 am to 9 pm, from noon on Sunday. Closed on holidays.","11:00〜21:00、日曜は12時から。祝日は休み。"]},
mpwaikiki:{t:'eat',en:"Monkeypod Kitchen Waikīkī",ja:"モンキーポッド・キッチン ワイキキ",ll:[21.27794,-157.83305],area:["Waikīkī","ワイキキ"],dish:["Dinner by the beach","ビーチ沿いのディナー"],q:"Monkeypod Kitchen Waikiki, 2169 Kalia Rd, Honolulu",
 d:["On the sand at the Outrigger Reef hotel, with a view of the sunset. Pizza, fish tacos and pie.","アウトリガー・リーフの、砂浜に面したレストラン。夕日を見ながら、ピザ、フィッシュタコス、パイを。"],
 tip:["7 am to 11 pm. Reserve for sunset.","7:00〜23:00。夕日の時間は予約を。"]},
htshave:{t:'eat',en:"Haleiwa Town Shave Ice",ja:"ハレイワタウン・シェイブアイス",ll:[21.27938,-157.82846],area:["Waikīkī","ワイキキ"],dish:["Shave ice","シェイブアイス"],q:"Haleiwa Town Shave Ice, 2250 Kalakaua Ave, Honolulu",
 d:["Shaped by hand, with homemade liliko‘i syrup and ice cream underneath.","手で形を整えるシェイブアイス。自家製のリリコイシロップに、アイスクリーム入り。"],
 tip:["Opens around 1:30 pm on weekdays and 3 pm at weekends, until 9:30 pm. Downstairs in Waikiki Shopping Plaza.","平日は13:30ごろ、土日は15時ごろから21:30まで。ワイキキ・ショッピングプラザの地下。"]},
konacoffee:{t:'eat',en:"Kona Coffee Purveyors",ja:"コナコーヒー・パーベイヤーズ",ll:[21.27887,-157.82561],area:["Waikīkī","ワイキキ"],dish:["Kona coffee and kouign-amann","コナコーヒーとクイニーアマン"],q:"Kona Coffee Purveyors, 2330 Kalakaua Ave, Honolulu",
 d:["Kona coffee and warm pastries on the ground floor of International Market Place.","インターナショナル・マーケットプレイスの1階で、コナコーヒーと焼きたてのペイストリーを。"],
 tip:["7 am to 4 pm, every day.","毎日7:00〜16:00。"]},
sweetes:{t:'eat',en:"Sweet E’s Cafe",ja:"スイート・イーズ・カフェ",ll:[21.28608,-157.81362],area:["Kapahulu","カパフル"],dish:["Brunch: eggs Benedict and French toast","ブランチ。エッグベネディクトとフレンチトースト"],q:"Sweet E's Cafe, 1006 Kapahulu Ave, Honolulu",
 d:["Benedicts, omelettes and stuffed French toast, near Diamond Head and easy with children.","ダイヤモンドヘッドの近く。エッグベネディクト、オムレツ、具を挟んだフレンチトースト。子ども連れでも入りやすい。"],
 tip:["7 am to 2 pm, every day. No reservations, so come early.","毎日7:00〜14:00。予約はできないので、早めに。"]},
paicafe:{t:'eat',en:"Pai Cafe",ja:"パイ・カフェ",ll:[21.28131,-157.81387],area:["Kapahulu","カパフル"],dish:["Açaí bowls and coffee","アサイーボウルとコーヒー"],q:"Pai Cafe, 755 Kapahulu Ave, Honolulu",
 d:["A small café for a cold açaí bowl after the Diamond Head climb.","ダイヤモンドヘッドに登ったあと、冷たいアサイーボウルを食べたい小さなカフェ。"],
 tip:["6 am to 4 pm, from 7 am at weekends.","6:00〜16:00、土日は7時から。"]},
guava:{t:'eat',en:"Guava Smoked",ja:"グアバ・スモークド",ll:[21.278,-157.81372],area:["Kapahulu","カパフル"],dish:["Smoked meat plate lunch","スモークミートのプレートランチ"],q:"Guava Smoked, 567 Kapahulu Ave, Honolulu",
 d:["Pork and chicken smoked over guava wood, on a plate with rice.","グアバの木でいぶしたポークやチキンを、ご飯と一緒にプレートで。"],
 tip:["11 am to 8 pm, every day.","毎日11:00〜20:00。"]},
oahugrill:{t:'eat',en:"O‘ahu Grill",ja:"オアフ・グリル",ll:[21.28263,-157.80012],area:["Kaimukī","カイムキ"],dish:["Hawaiian dinner: kālua pork, laulau, garlic shrimp","ハワイ料理のディナー。カルアポーク、ラウラウ、ガーリックシュリンプ"],q:"Oahu Grill, 1137 11th Ave, Honolulu",
 d:["Hawaiian plates at a sit-down restaurant in Kaimukī, five minutes by car from Diamond Head.","カイムキにある、座って食べられるハワイ料理の店。ダイヤモンドヘッドから車で約5分。"],
 tip:["11 am to 9 pm, every day.","毎日11:00〜21:00。"]},
moena:{t:'eat',en:"Moena Cafe",ja:"モエナ・カフェ",ll:[21.2786,-157.70473],area:["Hawai‘i Kai","ハワイカイ"],dish:["Short rib loco moco and banana pancakes","ショートリブのロコモコとバナナパンケーキ"],q:"Moena Cafe, 7192 Kalanianaole Hwy, Honolulu",
 d:["Breakfast and lunch at Koko Marina, just down the hill from Hanauma Bay.","ハナウマ湾から坂を下りてすぐ、ココ・マリーナにある朝食とランチの店。"],
 tip:["7 am to 2:30 pm, every day.","毎日7:00〜14:30営業。"]},
mala:{t:'eat',en:"Māla Market",ja:"マーラ・マーケット",ll:[21.28294,-157.71074],area:["Hawai‘i Kai","ハワイカイ"],dish:["Shrimp salad and turkey avocado sandwiches","シュリンプサラダやターキーアボカドのサンドイッチ"],q:"Mala Market, 333 Keahole St, Honolulu",
 d:["Sandwiches, wraps and soup at Hawai‘i Kai Towne Center, a short drive from Hanauma Bay. There are tables outside.","ハワイカイ・タウンセンターにある、サンドイッチとラップ、スープの店。ハナウマ湾から車ですぐ。外にテーブル席がある。"],
 tip:["10 am to 3 pm, every day. Closed on Christmas Day and New Year’s Day.","毎日10:00〜15:00。クリスマスと元日は休み。"]},
hicafe:{t:'eat',en:"Hawaiian Island Cafe",ja:"ハワイアン・アイランド・カフェ",ll:[21.34834,-157.72141],area:["Waimānalo","ワイマナロ"],dish:["Panini, açaí bowls and smoothies","パニーニ、アサイーボウル、スムージー"],q:"Hawaiian Island Cafe, 41-1537 Kalanianaole Hwy, Waimanalo",
 d:["A small Hawaiian-owned café in Waimānalo, for breakfast or lunch on the way to the beach.","ワイマナロの、ハワイアンが営む小さなカフェ。ビーチへ行く途中の朝食やランチに。"],
 tip:["Tuesday to Saturday, 8:30 am to 4 pm. Few seats, so take it to the beach.","火〜土の8:30〜16:00。席は少ないので、ビーチへ持って行こう。"]},
overeasy:{t:'eat',en:"Over Easy",ja:"オーバー・イージー",ll:[21.39502,-157.74306],area:["Kailua","カイルア"],dish:["Kālua pig hash and pancakes","カルアピッグ・ハッシュとパンケーキ"],q:"Over Easy, 418 Kuulei Rd, Kailua",
 d:["Kailua’s best-rated breakfast. Pancakes with crisp edges, and hash made with slow-cooked pork.","カイルアで評価のいちばん高い朝食。ふちがカリッとしたパンケーキと、じっくり焼いた豚肉のハッシュ。"],
 tip:["Wednesday to Sunday, 7 am to about 1 pm. Weekdays are quieter. The outdoor tables are calmer with children.","水〜日の7:00〜13:00ごろ。平日のほうが空いている。子ども連れなら外の席が落ち着く。"]},
paia:{t:'eat',en:"Paia Fish Market",ja:"パイア・フィッシュ・マーケット",ll:[21.39153,-157.74127],area:["Kailua","カイルア"],dish:["Fresh fish plates, fish and chips","鮮魚のプレート、フィッシュ＆チップス"],q:"Paia Fish Market Kailua, 151 Hekili St, Kailua",
 d:["Order at the counter, then sit down. An easy lunch or dinner with children after the beach.","カウンターで注文して席へ。ビーチのあと、子ども連れでも気軽なランチやディナーに。"],
 tip:["No reservations. There are tables outside too.","予約は不可。外の席もある。"]},
adelas:{t:'eat',en:"Adela’s Country Eatery",ja:"アデラズ・カントリー・イータリー",ll:[21.4184,-157.80144],area:["Kāne‘ohe","カネオヘ"],dish:["Taro and purple sweet potato noodles","タロイモ麺と紫いも麺"],q:"Adela's Country Eatery, 45-1151 Kamehameha Hwy, Kaneohe",
 d:["Fresh noodles made from Hawai‘i taro, purple sweet potato and breadfruit, with garlic sauce and crisp pork. It was number 7 on Yelp’s Top 100 in the US for 2024.","ハワイ産のタロイモ、紫いも、ウル（パンノキの実）で作る生麺に、ガーリックソースとカリカリの豚肉。2024年のYelp全米トップ100で7位。"],
 tip:["10:30 am to about 7:30 pm, Wednesday until 3:30 pm. Closed Sunday. A short drive from Byodo-In.","10:30〜19:30ごろ、水曜は15:30まで。日曜休み。平等院から車ですぐ。"]},
bobos:{t:'eat',en:"Uncle Bobo’s",ja:"アンクル・ボボズ",ll:[21.55562,-157.85282],area:["Ka‘a‘awa","カアアワ"],dish:["Barbecue plates and breakfast burritos","BBQプレートと朝食ブリトー"],q:"Uncle Bobo's, 51-480 Kamehameha Hwy, Kaaawa",
 d:["A roadside barbecue place in Ka‘a‘awa, a few minutes north of Kualoa Ranch.","クアロア・ランチから北へ数分、カアアワの道沿いにあるBBQの店。"],
 tip:["Wednesday to Sunday, 7:30 am to 3 pm.","水〜日の7:30〜15:00。"]},
alohashrimp:{t:'eat',en:"Aloha Shrimp",ja:"アロハ・シュリンプ",ll:[21.58845,-157.88931],area:["Hau‘ula","ハウウラ"],dish:["Butter garlic shrimp","バターガーリックシュリンプ"],q:"Aloha Shrimp, 53-534 Kamehameha Hwy, Hauula",
 d:["The best-rated shrimp truck on this coast. Rich garlic butter that isn’t greasy, and a line that moves quickly.","この海岸で評価のいちばん高いシュリンプトラック。濃いガーリックバターなのに油っぽくなく、列も早く進む。"],
 tip:["9 am to 7:30 pm, every day. Bring cash.","毎日9:00〜19:30。現金を用意。"]},
kfarms:{t:'eat',en:"Kahuku Farms",ja:"カフク・ファーム",ll:[21.6832,-157.9603],area:["Kahuku","カフク"],dish:["Farm açaí bowl","農園のアサイーボウル"],q:"Kahuku Farms, 56-800 Kamehameha Hwy, Kahuku",
 d:["A garden café on a working farm. The açaí, papaya and liliko‘i in the bowls and smoothies are grown here, and children like the wagon tour.","農園の中のガーデンカフェ。ボウルやスムージーのアサイー、パパイヤ、リリコイはここで育てたもの。子どもにはワゴンの農園ツアーが人気。"],
 tip:["Thursday to Monday, 11 am to 4 pm. Reserve the wagon tour, usually at weekends.","木〜月の11:00〜16:00。ワゴンツアーは主に週末で、要予約。"]},
gunstock:{t:'do',en:"Gunstock Ranch",ja:"ガンストック牧場",ll:[21.6618,-157.9346],area:["Kahuku","カフク"],q:"Gunstock Ranch, 56-250 Kamehameha Hwy, Kahuku",
 d:["Guided horse rides between the Ko‘olau mountains and the sea. Small children can ride a pony.","コオラウの山と海の間を、ガイドと一緒に馬で歩く。小さな子どもはポニーに乗れる。"],
 tip:["Monday to Saturday. Horse rides from age 7, pony rides from age 2. Reserve ahead.","月〜土曜、日曜休み。乗馬は7歳から、ポニーは2歳から。要予約。"]},
pupukea:{t:'eat',en:"Pūpūkea Grill",ja:"ププケア・グリル",ll:[21.6505,-158.0613],area:["Sharks Cove","シャークス・コーブ"],dish:["‘Ahi poke and fish plates","アヒポケと魚のプレート"],q:"Pupukea Grill, 59-680 Kamehameha Hwy, Haleiwa",
 d:["A food truck by Sharks Cove, known for its fresh poke.","シャークス・コーブのそばのフードトラック。新鮮なポケが評判。"],
 tip:["Tuesday to Sunday, 11 am to 5 pm.","火〜日の11:00〜17:00。"]},
seven:{t:'eat',en:"Seven Brothers, Sharks Cove",ja:"セブン・ブラザーズ（シャークス・コーブ店）",ll:[21.64937,-158.06166],area:["Sharks Cove","シャークス・コーブ"],dish:["Burgers and fries","ハンバーガーとフライドポテト"],q:"Seven Brothers Burgers Sharks Cove, 59-712 Kamehameha Hwy, Haleiwa",
 d:["Burgers cooked to order and eaten with a view of the sea, just north of Waimea Bay.","注文ごとに焼くハンバーガーを、海を見ながら。ワイメア・ベイのすぐ北。"],
 tip:["11 am to about 8 pm. Closed Sunday. The city has bought this land and the shop has to move by late March 2027, so check before you go.","11:00〜20:00ごろ。日曜休み。市がこの土地を買ったため、2027年3月下旬までに移転の予定。行く前に確認を。"]},
shaveice:{t:'eat',en:"Kaimana Shave Ice",ja:"カイマナ・シェイブアイス",ll:[21.57962,-158.10548],area:["Hale‘iwa","ハレイワ"],dish:["Shave ice with real fruit syrup","本物の果物シロップのかき氷"],q:"Kaimana Shave Ice, 66-519 Kamehameha Hwy, Haleiwa",
 d:["The best-rated shave ice in Hale‘iwa. The syrups are made from fruit, and so is the ice cream they put underneath.","ハレイワで評価のいちばん高いかき氷。シロップは果物から手作りで、下に入れるアイスクリームも自家製。"],
 tip:["Opens between 11 am and noon, until 4:30 pm. Sometimes closed Sunday. Benches outside.","11時〜正午ごろに開店、16:30まで。日曜は休みのことも。外にベンチあり。"]},
jennys:{t:'eat',en:"Jenny’s Shrimp",ja:"ジェニーズ・シュリンプ",ll:[21.5791,-158.1052],area:["Hale‘iwa","ハレイワ"],dish:["Spicy garlic shrimp","スパイシー・ガーリックシュリンプ"],q:"Jenny's Shrimp, 66-532 Kamehameha Hwy, Haleiwa",
 d:["Butter garlic, spicy garlic or coconut shrimp, with garlic rice. A minute’s walk from Kaimana Shave Ice.","バターガーリック、スパイシーガーリック、ココナッツの3種に、ガーリック風味のライス。カイマナ・シェイブアイスから歩いて1分。"],
 tip:["10 am to about 6 pm, every day.","毎日10:00〜18:00ごろ。"]},
monkeypod:{t:'eat',en:"Monkeypod Kitchen",ja:"モンキーポッド・キッチン",ll:[21.34192,-158.12328],area:["Ko Olina","コオリナ"],dish:["Pizza, saimin and poke tacos","ピザ、サイミン、ポケタコス"],q:"Monkeypod Kitchen, 92-1048 Olani St, Kapolei",
 d:["A big, lively restaurant a short walk from the first lagoon, with live music and a children’s menu.","1番目のラグーンから歩いてすぐの、大きくにぎやかなレストラン。生演奏と子ども用メニューがある。"],
 tip:["11 am to 10 pm. Book ahead.","11:00〜22:00。予約がおすすめ。"]},
brokeda:{t:'eat',en:"Broke Da Mouth Grindz",ja:"ブローク・ダ・マウス・グラインズ",ll:[21.33377,-158.08344],area:["Kapolei","カポレイ"],dish:["Garlic furikake chicken","ガーリックふりかけチキン"],q:"Broke Da Mouth Grindz, 890 Kamokila Blvd, Kapolei",
 d:["Big local plates in Kapolei, about ten minutes by car from the lagoons.","カポレイにある、ボリュームたっぷりのローカルプレートの店。ラグーンから車で約10分。"],
 tip:["Usually Wednesday to Saturday, lunch and early dinner. Hours change, so call (808) 744-0083 first.","通常は水〜土のランチと早めの夕食。営業時間が変わりやすいので、先に電話で確認を：(808) 744-0083。"]}
});
for(const k of['pearl','ono','rainbow','pillbox','giovanni','turtle','pig','mokes','matsumoto','tanaka'])delete PLACES[k];
/* Yelp: stars, reviews */
for(const[k,g,c]of[['waffle',4.9,1430],['pokefix',4.7,466],['pitstop',4.8,410],['mpwaikiki',4.3,2100],['htshave',4.9,274],['konacoffee',4.4,2700],['sweetes',4.7,3460],['paicafe',4.7,227],['guava',4.5,625],['oahugrill',4.4,471],
['alamoana',4.1,1600],['iyasume',4.5,5500],['steakshack',4.5,1500],
['leonards',4.5,10400],['kaimana',4.4,197],['diamond',4.5,2200],['kcc',4.2,752],
['fete',4.4,1500],['highway',4.1,2000],['helenas',4.4,4600],['liliha',4.3,4200],['hook',4.7,1100],['manoa',4.4,1300],
['hanauma',4.2,1900],['moena',4.2,1800],['mala',4.7,479],
['makapuu',4.6,1100],['waimanalo',4.7,103],['hicafe',4.7,729],['overeasy',4.6,1700],['paia',4.4,375],['kailua',4.6,512],['lanikai',4.7,1200],
['byodo',4.5,985],['adelas',4.8,3900],['haleiwajoes',4.1,3200],['pali',4.4,225],['kualoa',4.6,5900],['poi',4.5,1600],['bobos',4.4,374],
['alohashrimp',4.8,960],['kfarms',4.8,1000],['gunstock',4.9,950],['teds',4.2,3100],['pupukea',4.5,352],['sunset',4.6,53],['pipeline',4.6,175],
['valley',4.3,851],['seven',4.7,230],['waimea',4.6,156],['shaveice',4.9,246],['jennys',4.6,1200],['bowls',4.5,1200],
['koolina',4.4,126],['monkeypod',4,5500],['brokeda',4.6,769]])Object.assign(PLACES[k],{g,c});
/* beaches: when it is safe to swim. sum = hidden in winter */
for(const k of['kaimana','hanauma','waimanalo','kailua','lanikai','koolina'])PLACES[k].dish=["Good all year","一年中OK"];
for(const k of['sunset','pipeline','waimea'])Object.assign(PLACES[k],{sum:1,dish:["Summer only, May to September","夏だけ（5〜9月）"]});
Object.assign(PLACES.pipeline,{en:"‘Ehukai Beach",ja:"エフカイ・ビーチ",q:"Ehukai Beach Park, 59-337 Ke Nui Rd, Haleiwa",d:["Home of the Banzai Pipeline, the most famous winter wave in the world. In summer the sea goes flat and you can swim here.","世界一有名な冬の波、バンザイ・パイプラインが立つビーチ。夏は海が静かになり、泳げる。"]});
/* tips checked again in December 2026, for families */
PLACES.teds.d=["Dark chocolate custard under a layer of coconut haupia and whipped cream. They serve plate lunches too, so it works as a meal stop.","濃いチョコカスタードにココナッツのハウピア、その上に生クリーム。プレートランチもあるので、食事にも寄れる。"];
const TIP=(k,en,ja)=>PLACES[k].tip=[en,ja];
TIP('sunset',"Come an hour before sunset with a slice of Ted’s pie. Ask the lifeguard before you swim.","日没の1時間前に、テッズのパイを持って。泳ぐ前にライフガードに確認を。");
TIP('waimea',"Lifeguards on duty. The car park is small and fills early.","ライフガード常駐。駐車場は小さく、朝早くに満車。");
TIP('highway',"The easiest sit-down Hawaiian meal near Waikīkī, and children like it. Closes at 3 pm on Sunday.","ワイキキの近くで、座ってハワイ料理を食べるならここ。子ども連れでも気軽。日曜は15時まで。");
TIP('helenas',"Tuesday to Friday only, 10 am to 7:30 pm. Small room and a long line, so arrive at opening.","火〜金のみ、10:00〜19:30。店が小さく行列になるので、開店に合わせて。");
TIP('manoa',"2.6 km return, muddy and slippery. Parking $7. It closes after heavy rain. Bring mosquito repellent.","往復2.6km。ぬかるんですべりやすい。駐車場7ドル。大雨のあとは閉鎖。虫よけを忘れずに。");
TIP('hanauma',"Closed Monday and Tuesday, and on days with big waves. $25, free for 12 and under. Book online two days ahead at 7 am Hawai‘i time.","月・火と、波の高い日は休み。25ドル、12歳以下は無料。ハワイ時間の2日前の朝7時からネット予約。");
TIP('makapuu',"3 km return, paved all the way, so a stroller works. No shade, no toilets. Go early with water.","往復3km。全部舗装されていて、ベビーカーでも歩ける。日陰もトイレもないので、水を持って早朝に。");
TIP('waimanalo',"Swim near the lifeguards. On windy winter days the waves break hard on the sand. Leave nothing in the car.","ライフガードの近くで泳ごう。冬の風の強い日は、波打ち際の波が強い。車内に物を残さないで。");
TIP('lanikai',"No car park, no toilets, and parking bans on the streets. Park at Kailua Beach Park and walk.","駐車場もトイレもなく、周辺の道路は駐車禁止。カイルア・ビーチパークに停めて歩こう。");
TIP('byodo',"8:30 am to 4:30 pm, last entry 4:15. $10, ages 2 to 12 $6, cards only.","8:30〜16:30（最終入場16:15）。10ドル、2〜12歳は6ドル。支払いはカードのみ。");
TIP('pali',"Parking $7. Bring a jacket and hold on to your hat.","駐車場7ドル。上着を持って、帽子は手で押さえて。");
TIP('kualoa',"The movie and ranch tours suit all ages; riding is from age 10. They sell out, so reserve before you fly.","映画ロケ地と牧場のツアーは何歳でも。乗馬は10歳から。売り切れるので、出発前に予約を。");
TIP('poi',"10 am to 6 pm, closed Tuesday. Halfway up the windward coast, so stop on the way north.","10〜18時、火曜休み。東海岸の途中にあるので、ノースショアへ行くときに。");
TIP('pipeline',"Lifeguards, toilets and showers. The car park is small.","ライフガード、トイレ、シャワーあり。駐車場は小さい。");
Object.assign(TIPS.find(x=>x.k=='sea'),{d:["The north shore is dangerous from October to April. When in doubt, don’t go out.","10〜4月のノースショアの海は危険。迷ったら入らない。"]});
window.SOURCES=SOURCES.filter(x=>!/Wanderlog|Pig|Matsumoto/.test(x[0]));
SOURCES.unshift(["Yelp — O‘ahu","https://www.yelp.com/search?find_desc=Restaurants&find_loc=Oahu%2C+HI"]);
SOURCES.push(["JCB — ワイキキトロリー","https://www.jcb.co.jp/campaign/c07_060trolley.html"],["Pit Stop Hawaii","https://www.pitstophawaii.com/"],["Sweet E’s Cafe","https://sweetescafe.com/"],["O‘ahu Grill","https://thebesthawaiianfood.com/menus/"],["Off the Hook Poke Market","https://www.offthehookpokemarket.com/"],["Waimea Valley","https://www.waimeavalley.net/admission"],["Ko Olina — Lagoons","https://koolina.com/destination/lagoons/"],["Adela’s Country Eatery","https://www.adelascountryeatery.com/location/adelas-country-eatery/"],["Kahuku Farms","https://kahukufarms.com/pages/the-farm"],["Māla Market","https://www.malamarkethawaii.com/"],["Gunstock Ranch","https://gunstockranch.com/"],["Overture Maps","https://overturemaps.org"]);
/* street addresses, so the map opens the right branch */
for(const[k,q]of[['leonards',"Leonard's Bakery, 933 Kapahulu Ave, Honolulu"],['helenas',"Helena's Hawaiian Food, 1240 N School St, Honolulu"],['liliha',"Liliha Bakery, 515 N Kuakini St, Honolulu"],['highway',"Highway Inn, 680 Ala Moana Blvd, Honolulu"],['fete',"Fete, 2 N Hotel St, Honolulu"],['poi',"Waiahole Poi Factory, 48-140 Kamehameha Hwy, Kaneohe"],['teds',"Ted's Bakery, 59-024 Kamehameha Hwy, Haleiwa"]])PLACES[k].q=q;
PLACES.fete.tip=["Lunch Mon–Sat, dinner every day from 4 pm, last seating 9 pm. Book ahead.","ランチは月〜土、ディナーは毎日16時から、最終入店21時。要予約。"];
PLACES.hanauma.tip=["Closed Monday and Tuesday, and on days with big waves. Another short closure for sewer work is planned for early 2027. $25, free for 12 and under. Book online two days ahead at 7 am Hawai‘i time.","月・火と、波の高い日は休み。2027年の初めに、下水道工事による一時休業の予定あり。25ドル、12歳以下は無料。ハワイ時間の2日前の朝7時からネット予約。"];
