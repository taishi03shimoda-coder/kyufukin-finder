// 結婚新生活支援事業（令和8年度からの名称は「結婚・妊娠・共育ての相談機会提供・支援プログラム」）。
// 実施市町村は、こども家庭庁「活用状況」（令和8年6月25日現在、都道府県別PDF）と、都道府県の公式一覧（令和8年度）を合わせたもの。
// 国の一覧は交付金を使う自治体だけなので、県の一覧が「これ以外は実施していない」と言えるもの以外は partial（一覧にない市でも検索を案内）。
const KEKKON = {
  "北海道": { url: "https://www.pref.hokkaido.lg.jp/hf/kms/kekkon-sinseikatusien.html", cities: ["夕張市","三笠市","砂川市","深川市","由仁町","妹背牛町","秩父別町","雨竜町","北竜町","沼田町","石狩市","蘭越町","神恵内村","積丹町","登別市","伊達市","壮瞥町","白老町","厚真町","むかわ町","平取町","浦河町","様似町","今金町","鷹栖町","愛別町","上川町","東川町","中富良野町","剣淵町","美深町","増毛町","苫前町","天塩町","枝幸町","豊富町","幌延町","美幌町","小清水町","訓子府町","湧別町","滝上町","西興部村","音更町","士幌町","上士幌町","鹿追町","新得町","清水町","芽室町","中札内村","更別村","広尾町","幕別町","足寄町","厚岸町","浜中町","白糠町","根室市"] },
  "青森県": { url: "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/chiikisyoushika_taisaku.html", cities: ["十和田市","三沢市","つがる市","平川市","藤崎町","大鰐町","板柳町","鶴田町","野辺地町","七戸町","横浜町","東北町","おいらせ町","三戸町","南部町","階上町"] },
  "宮城県": { url: "https://www.pref.miyagi.jp/soshiki/kosodate/syoshikakohukin.html", cities: ["仙台市","石巻市","塩竈市","気仙沼市","白石市","名取市","角田市","岩沼市","登米市","栗原市","東松島市","富谷市","川崎町","丸森町","亘理町","山元町","松島町","涌谷町","美里町"] },
  "福島県": { url: "https://www.pref.fukushima.lg.jp/sec/21055a/shousikakouhukin.html", cities: ["福島市","会津若松市","郡山市","白河市","須賀川市","喜多方市","相馬市","二本松市","田村市","南相馬市","伊達市","本宮市","桑折町","国見町","川俣町","鏡石町","天栄村","下郷町","檜枝岐村","只見町","北塩原村","西会津町","磐梯町","猪苗代町","会津坂下町","湯川村","柳津町","金山町","会津美里町","西郷村","泉崎村","中島村","棚倉町","矢祭町","塙町","鮫川村","石川町","玉川村","平田村","浅川町","古殿町","三春町","小野町","広野町","楢葉町","川内村","浪江町","新地町","飯舘村"] },
  "茨城県": { url: "https://www.pref.ibaraki.jp/hokenfukushi/shotaisaku/kekonsien/kekkonshinseikatsu.html", cities: ["水戸市","日立市","土浦市","古河市","石岡市","取手市","常陸大宮市","筑西市","坂東市","稲敷市","かすみがうら市","行方市","鉾田市","茨城町","城里町","大子町","美浦村","八千代町","五霞町","境町","利根町"] },
  "栃木県": { url: "https://www.pref.tochigi.lg.jp/a03/seisyonen/sinseikatu.html", cities: ["宇都宮市","足利市","栃木市","佐野市","鹿沼市","日光市","真岡市","矢板市","さくら市","那須烏山市","上三川町","益子町","市貝町","芳賀町","壬生町","野木町","塩谷町","高根沢町","那須町","那珂川町"] },
  "埼玉県": { url: "https://www.pref.saitama.lg.jp/a0607/kekkon/r8koufukin.html", cities: ["秩父市","鴻巣市","深谷市","坂戸市","毛呂山町","川島町","長瀞町","小鹿野町","美里町","神川町","寄居町","熊谷市","川口市","春日部市","上尾市","横瀬町","松伏町"] },
  "千葉県": { url: "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html", cities: ["千葉市","銚子市","市川市","船橋市","木更津市","松戸市","野田市","成田市","佐倉市","東金市","市原市","鎌ケ谷市","鎌ヶ谷市","富津市","四街道市","八街市","白井市","富里市","匝瑳市","香取市","山武市","いすみ市","大網白里市","栄町","東庄町","九十九里町","横芝光町","長生村","白子町","長南町","大多喜町"] },
  "富山県": { url: "https://www.pref.toyama.jp/101721/kekkonshinseikatsu.html", cities: ["高岡市","魚津市","氷見市","滑川市","黒部市","砺波市","小矢部市","南砺市","射水市","上市町","立山町","入善町","朝日町"] },
  "山梨県": { url: "https://www.pref.yamanashi.jp/documents/40109/r8kekkonshienjigyou.pdf", cities: ["甲府市","富士吉田市","都留市","山梨市","大月市","韮崎市","南アルプス市","北杜市","甲斐市","笛吹市","上野原市","甲州市","市川三郷町","身延町","南部町","富士川町"] },
  "岐阜県": { partial: true, url: "https://www.pref.gifu.lg.jp/page/11674.html", cities: ["岐阜市","高山市","多治見市","関市","瑞浪市","恵那市","土岐市","山県市","瑞穂市","飛騨市","本巣市","郡上市","下呂市","養老町","垂井町","関ケ原町","関ヶ原町","神戸町","輪之内町","安八町","揖斐川町","大野町","池田町","富加町","八百津町","東白川村","白川村"] },
  "静岡県": { url: "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022149.html", cities: ["静岡市","浜松市","沼津市","熱海市","三島市","富士宮市","伊東市","島田市","富士市","磐田市","焼津市","掛川市","藤枝市","御殿場市","袋井市","下田市","伊豆市","御前崎市","菊川市","伊豆の国市","牧之原市","東伊豆町","南伊豆町","松崎町","小山町","吉田町","川根本町","森町"] },
  "大阪府": { partial: true, url: "https://www.pref.osaka.lg.jp/kosodateshien/syosika/index.html", cities: ["貝塚市","枚方市","泉佐野市","松原市","和泉市","豊能町","岬町","太子町"] },
  "奈良県": { partial: true, url: "https://www.pref.nara.lg.jp/n053/43480.html", cities: ["桜井市","五條市","宇陀市","平群町","三郷町","川西町","高取町","王寺町","大淀町","川上村"] },
  "島根県": { url: "https://www.pref.shimane.lg.jp/education/syoushika/syoushika/genjo/koufukin/kekkonshinseikatsu.html", cities: ["浜田市","江津市","奥出雲町","川本町","美郷町","邑南町","津和野町","吉賀町"] },
  "岡山県": { url: "https://www.pref.okayama.lg.jp/page/855667.html", cities: ["玉野市","井原市","高梁市","新見市","備前市","瀬戸内市","赤磐市","真庭市","美作市","浅口市","和気町","矢掛町","新庄村","鏡野町","勝央町","奈義町","久米南町","美咲町","吉備中央町"] },
  "広島県": { partial: true, url: "https://www.pref.hiroshima.lg.jp/soshiki/248/syoushikakouhukin.html", cities: ["竹原市","三原市","江田島市","神石高原町"] },
  "福岡県": { url: "https://kekkon-ouen.pref.fukuoka.lg.jp/fukuoka/contents/area.php", cities: ["久留米市","直方市","柳川市","八女市","筑後市","大川市","豊前市","うきは市","宮若市","朝倉市","みやま市","芦屋町","岡垣町","遠賀町","小竹町","桂川町","大刀洗町","糸田町","川崎町","大任町","福智町","みやこ町","吉富町","上毛町","東峰村"] },
  "熊本県": { url: "https://www.pref.kumamoto.jp/soshiki/35/237686.html", cities: ["山鹿市","宇土市","宇城市","美里町","玉東町","南関町","長洲町","小国町","産山村","高森町","甲佐町","氷川町","錦町","湯前町","水上村","五木村","あさぎり町","球磨村","苓北町"] },
  "新潟県": { url: "https://www.pref.niigata.lg.jp/sec/kodomokatei/shinseikatu26.html", cities: ["新潟市","長岡市","三条市","柏崎市","新発田市","加茂市","十日町市","見附市","村上市","燕市","糸魚川市","妙高市","五泉市","阿賀野市","佐渡市","魚沼市","南魚沼市","胎内市","聖籠町","弥彦村","田上町","阿賀町","津南町","刈羽村","関川村","粟島浦村"] },
  "愛知県": { url: "https://www.pref.aichi.jp/soshiki/kosodate/tiikishousika.html", cities: ["碧南市","豊田市","安城市","蒲郡市","小牧市","大府市","田原市","豊山町","東浦町","武豊町"] }, // 名古屋市は data-aichi.js の専用カード
  "三重県": { url: "https://www.pref.mie.lg.jp/SHOSHIKA/HP/m0329700394.htm", cities: ["桑名市","尾鷲市","鳥羽市","熊野市","いなべ市","木曽岬町","多気町","玉城町","度会町","南伊勢町","紀北町","御浜町","紀宝町"] },
  "滋賀県": { url: "https://www.pref.shiga.lg.jp/ja00/5043.html", cities: ["大津市","彦根市","長浜市","近江八幡市","草津市","守山市","栗東市","野洲市","湖南市","高島市","東近江市","米原市","日野町","竜王町","愛荘町","豊郷町","甲良町","多賀町"] },
  // 以下は交付金事業の一覧など、県内の全実施自治体を網羅していない可能性があるもの（partial）
  "東京都": { partial: true, url: "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou", cities: ["立川市"] },
  "神奈川県": { partial: true, url: "https://www.pref.kanagawa.jp/osirase/0214/koikana/support/list02.html", cities: ["相模原市","横須賀市","三浦市","秦野市","南足柄市","寒川町","中井町","松田町","山北町","湯河原町","愛川町","清川村"] },
  "京都府": { partial: true, url: "https://www.pref.kyoto.jp/shoshi/shoshikakouhukin2601.html", cities: ["舞鶴市","綾部市","宇治市","宮津市","亀岡市","京丹後市","南丹市","井手町","宇治田原町","笠置町","南山城村","京丹波町","与謝野町"] },
  "和歌山県": { partial: true, url: "https://www.pref.wakayama.lg.jp/prefg/040200/toppeji2.html", cities: ["和歌山市","海南市","橋本市","有田市","御坊市","田辺市","新宮市","紀の川市","岩出市","紀美野町","湯浅町","広川町","みなべ町","日高川町","すさみ町","那智勝浦町","串本町"] }
};

// 国の一覧（PDFの明らかな誤記は修正済み。長野市は令和8年度の新規受付なしのため除外）
const KEKKON_NATIONAL = {
  "北海道": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/09622bd4/20260908_policies_shoushika_koufukin_r8_51.pdf", cities: ["室蘭市","夕張市","三笠市","根室市","砂川市","深川市","登別市","伊達市","石狩市","今金町","蘭越町","神恵内村","積丹町","由仁町","妹背牛町","秩父別町","雨竜町","北竜町","沼田町","鷹栖町","当麻町","愛別町","上川町","東川町","中富良野町","剣淵町","美深町","増毛町","苫前町","天塩町","枝幸町","豊富町","幌延町","美幌町","小清水町","訓子府町","湧別町","滝上町","西興部村","壮瞥町","白老町","厚真町","むかわ町","平取町","浦河町","様似町","音更町","士幌町","上士幌町","鹿追町","新得町","清水町","芽室町","中札内村","更別村","広尾町","幕別町","足寄町","厚岸町","浜中町","白糠町"] },
  "青森県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/ffb1ae45/20260907_policies_shoushika_koufukin_r8_05.pdf", cities: ["十和田市","三沢市","つがる市","平川市","藤崎町","大鰐町","七戸町","横浜町","東北町","おいらせ町","南部町","板柳町","鶴田町","野辺地町","三戸町","階上町"] },
  "岩手県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/88233f32/20260908_policies_shoushika_koufukin_r8_52.pdf", cities: ["宮古市","大船渡市","花巻市","北上市","遠野市","一関市","陸前高田市","釜石市","二戸市","八幡平市","奥州市","雫石町","葛巻町","岩手町","紫波町","矢巾町","西和賀町","金ケ崎町","平泉町","住田町","大槌町","山田町","岩泉町","田野畑村","普代村","軽米町","野田村","九戸村","洋野町","一戸町"] },
  "宮城県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2296fd5e/20260907_policies_shoushika_koufukin_r8_07.pdf", cities: ["仙台市","石巻市","塩竈市","気仙沼市","白石市","角田市","岩沼市","登米市","栗原市","東松島市","丸森町","亘理町","山元町","美里町","名取市","川崎市","松島市"] },
  "秋田県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/f0cdd550/20260907_policies_shoushika_koufukin_r8_08.pdf", cities: ["秋田市","能代市","横手市","大館市","男鹿市","湯沢市","鹿角市","由利本荘市","潟上市","大仙市","北秋田市","にかほ市","仙北市","小坂町","上小阿仁村","藤里町","三種町","八峰町","五城目町","八郎潟町","井川町","大潟村","美郷町","羽後町","東成瀬村"] },
  "山形県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/9dbae495/20260907_policies_shoushika_koufukin_r8_09.pdf", cities: ["山形市","米沢市","鶴岡市","酒田市","新庄市","寒河江市","上山市","村山市","長井市","天童市","東根市","尾花沢市","南陽市","山辺町","中山町","河北町","西川町","朝日町","大江町","大石田町","金山町","最上町","舟形町","真室川町","大蔵村","鮭川村","戸沢村","高畠町","川西町","小国町","白鷹町","飯豊町","三川町","遊佐町"] },
  "福島県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/4fd39ebf/20260907_policies_shoushika_koufukin_r8_10.pdf", cities: ["福島市","会津若松市","郡山市","白河市","須賀川市","喜多方市","相馬市","二本松市","田村市","南相馬市","伊達市","本宮市","桑折町","国見町","川俣町","鏡石町","天栄村","下郷町","檜枝岐村","只見町","北塩原村","西会津町","磐梯町","猪苗代町","会津坂下町","湯川村","柳津町","金山町","会津美里町","西郷村","泉崎村","中島村","棚倉町","矢祭町","塙町","鮫川村","石川町","玉川村","平田村","浅川町","古殿町","三春町","小野町","広野町","川内村","浪江町","新地町","飯舘村","楢葉町"] },
  "茨城県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/ef6118d1/20260907_policies_shoushika_koufukin_r8_11.pdf", cities: ["水戸市","日立市","土浦市","古河市","石岡市","取手市","常陸大宮市","筑西市","坂東市","稲敷市","かすみがうら市","行方市","鉾田市","茨城町","大子町","美浦村","八千代町","五霞町","境町","利根町","城里町"] },
  "栃木県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/d3f382d9/20261202_policies_shoushika_koufukin_r8_59.pdf", cities: ["宇都宮市","足利市","栃木市","佐野市","日光市","真岡市","矢板市","さくら市","上三川町","芳賀町","壬生町","野木町","高根沢町","那須町","鹿沼市","那須烏山市","益子町","市貝町","塩谷町","那珂川町"] },
  "群馬県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/48d7287e/20260908_policies_shoushika_koufukin_r8_54.pdf", cities: ["安中市","沼田市","館林市","富岡市","みどり市","上野村","下仁田町","甘楽町","中之条町","嬬恋村","東吾妻町","昭和村","板倉町","明和町","千代田町"] },
  "埼玉県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/85563848/20260907_policies_shoushika_koufukin_r8_14.pdf", cities: ["秩父市","鴻巣市","深谷市","坂戸市","毛呂山町","川島町","長瀞町","小鹿野町","美里町","神川町","寄居町","熊谷市","川口市","春日部市","上尾市","横瀬町","松伏町"] },
  "千葉県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/43f96b17/20260907_policies_shoushika_koufukin_r8_15.pdf", cities: ["銚子市","市川市","船橋市","木更津市","松戸市","野田市","成田市","佐倉市","東金市","市原市","鎌ヶ谷市","富津市","四街道市","八街市","白井市","富里市","匝瑳市","香取市","山武市","大網白里市","九十九里町","横芝光町","長南町","千葉市","いすみ市","栄町","東庄町","長生村","白子町","大多喜町"] },
  "東京都": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2bdd830a/20260907_policies_shoushika_koufukin_r8_16.pdf", cities: ["立川市"] },
  "神奈川県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/af8bd674/20260907_policies_shoushika_koufukin_r8_17.pdf", cities: ["相模原市","横須賀市","三浦市","秦野市","南足柄市","中井町","松田町","山北町","湯河原町","愛川町"] },
  "新潟県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/e01cd5af/20260907_policies_shoushika_koufukin_r8_18.pdf", cities: ["新潟市","長岡市","三条市","柏崎市","新発田市","加茂市","十日町市","見附市","村上市","燕市","糸魚川市","妙高市","五泉市","阿賀野市","佐渡市","魚沼市","南魚沼市","胎内市","聖籠町","弥彦村","田上町","阿賀町","津南町","刈羽村","関川村","粟島浦村"] },
  "富山県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/d48b0729/20260907_policies_shoushika_koufukin_r8_19.pdf", cities: ["高岡市","魚津市","氷見市","滑川市","黒部市","砺波市","小矢部市","南砺市","射水市","上市町","立山町","入善町","朝日町"] },
  "石川県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/50b6d096/20260907_policies_shoushika_koufukin_r8_20.pdf", cities: ["七尾市","小松市","加賀市","かほく市","能美市","野々市市","津幡町","内灘町","志賀町","中能登町","羽咋市","川北町","宝達志水町","穴水町","能登町"] },
  "福井県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/50924dd6/20260907_policies_shoushika_koufukin_r8_21.pdf", cities: ["福井市","敦賀市","小浜市","大野市","勝山市","鯖江市","あわら市","越前市","坂井市","永平寺町","池田町","南越前町","越前町","高浜町","おおい町","若狭町","美浜町"] },
  "山梨県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/e070cef8/20260908_policies_shoushika_koufukin_r8_55.pdf", cities: ["甲府市","富士吉田市","都留市","山梨市","大月市","韮崎市","南アルプス市","北杜市","甲斐市","笛吹市","上野原市","甲州市","中央市","市川三郷町","身延町","南部町","富士川町","忍野村"] },
  "長野県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/47ee1ff1/20260907_policies_shoushika_koufukin_r8_23.pdf", cities: ["松本市","上田市","岡谷市","飯田市","諏訪市","須坂市","小諸市","伊那市","駒ヶ根市","中野市","大町市","飯山市","茅野市","佐久市","安曇野市","長和町","下諏訪町","富士見町","原村","辰野町","箕輪町","飯島町","宮田村","松川町","高森町","下條村","喬木村","上松町","南木曾町","木祖村","大桑村","木曽町","朝日村","松川村","小谷村","坂城町","小布施町","山ノ内町","信濃町","小川村","飯綱町","東御市","小海町","川上村","南牧村","南相木村","北相木村","佐久穂町","立科町","青木村","中川村","阿智村","大鹿村","王滝村","麻績村","生坂村","筑北村","高山村","木島平村"] },
  "岐阜県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/0afb4d93/20260907_policies_shoushika_koufukin_r8_24.pdf", cities: ["岐阜市","高山市","多治見市","関市","瑞浪市","恵那市","土岐市","山県市","瑞穂市","飛騨市","本巣市","群上市","下呂市","養老町","垂井町","関ケ原町","神戸町","輪之内町","安八町","揖斐川町","大野町","池田町","富加町","八百津町","東白川村","白川村"] },
  "静岡県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/49a02aff/20260907_policies_shoushika_koufukin_r8_25.pdf", cities: ["静岡市","浜松市","沼津市","熱海市","三島市","富士宮市","伊東市","島田市","富士市","磐田市","焼津市","掛川市","藤枝市","御殿場市","袋井市","下田市","伊豆市","御前崎市","菊川市","伊豆の国市","牧之原市","東伊豆町","南伊豆町","松崎町","小山町","吉田町","川根本町","森町"] },
  "愛知県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/e3c9fbe9/20260907_policies_shoushika_koufukin_r8_26.pdf", cities: ["名古屋市","碧南市","豊田市","安城市","蒲郡市","小牧市","大府市","田原市","豊山町","東浦町","武豊町"] },
  "三重県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/a9d21184/20260907_policies_shoushika_koufukin_r8_27.pdf", cities: ["桑名市","尾鷲市","鳥羽市","熊野市","いなべ市","木曽岬町","多気町","玉城町","度会町","南伊勢町","紀北町","御浜町","紀宝町"] },
  "滋賀県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/e5a835ba/20260907_policies_shoushika_koufukin_r8_28.pdf", cities: ["大津市","彦根市","長浜市","近江八幡市","草津市","守山市","栗東市","野洲市","湖南市","高島市","東近江市","米原市","日野町","竜王町","愛荘町","豊郷町","甲良町","多賀町"] },
  "京都府": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/7bc1c1ef/20260908_policies_shoushika_koufukin_r8_56.pdf", cities: ["舞鶴市","綾部市","宇治市","宮津市","亀岡市","京丹後市","南丹市","井手町","宇治田原町","笠置町","和束町","南山城村","京丹波町","与謝野町"] },
  "大阪府": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/d11c92d8/20260908_policies_shoushika_koufukin_r8_57.pdf", cities: ["貝塚市","枚方市","泉佐野市","松原市","和泉市","豊能町","岬町","太子町"] },
  "兵庫県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/20e0e915/20260907_policies_shoushika_koufukin_r8_31.pdf", cities: ["姫路市","洲本市","相生市","加古川市","西脇市","三木市","高砂市","三田市","加西市","丹波篠山市","丹波市","南あわじ市","朝来市","宍粟市","たつの市","多可町","播磨町","神河町","上郡町","芦屋市","養父市","淡路市","稲美町","佐用町","香美町","新温泉町"] },
  "奈良県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/3b0eded0/20260907_policies_shoushika_koufukin_r8_32.pdf", cities: ["宇陀市","平群町","桜井市","五條市","三郷町","川西町","高取町","王寺町","大淀町","川上村"] },
  "和歌山県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/3574ae79/20260907_policies_shoushika_koufukin_r8_33.pdf", cities: ["和歌山市","橋本市","有田市","岩出市","那智勝浦町","海南市","御坊市","田辺市","新宮市","紀の川市","紀美野町","湯浅町","広川町","由良町","みなべ町","日高川町","すさみ町","串本町"] },
  "鳥取県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/b70717f7/20260907_policies_shoushika_koufukin_r8_34.pdf", cities: ["倉吉市","岩美町","若桜町","八頭町","北栄町","伯耆町"] },
  "島根県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2c1238a7/20260907_policies_shoushika_koufukin_r8_35.pdf", cities: ["浜田市","江津市","奥出雲町","邑南町","津和野町","吉賀町","川本町","美郷町"] },
  "岡山県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/793a5a36/20260907_policies_shoushika_koufukin_r8_36.pdf", cities: ["津山市","玉野市","井原市","高梁市","新見市","備前市","瀬戸内市","赤磐市","真庭市","美作市","浅口市","和気町","矢掛町","新庄村","鏡野町","勝央町","奈義町","久米南町","美咲町","吉備中央町"] },
  "広島県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/fbe7bb9e/20260907_policies_shoushika_koufukin_r8_37.pdf", cities: ["竹原市","三原市","江田島市","神石高原町"] },
  "山口県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/4817ecbd/20260907_policies_shoushika_koufukin_r8_38.pdf", cities: ["下関市","柳井市","周防大島町","田布施町","平生町","阿武町"] },
  "徳島県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2237ec2b/20260907_policies_shoushika_koufukin_r8_39.pdf", cities: ["鳴門市","阿南市","美馬市","那賀町","松茂町","上板町","上勝町","佐那河内村","美波町"] },
  "香川県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/d482d08b/20260907_policies_shoushika_koufukin_r8_40.pdf", cities: ["丸亀市","坂出市","さぬき市","東かがわ市","三豊市","土庄町","宇多津町","琴平町","多度津町","まんのう町","綾川町"] },
  "愛媛県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/267bf34f/20260907_policies_shoushika_koufukin_r8_41.pdf", cities: ["松山市","今治市","宇和島市","八幡浜市","大洲市","伊予市","四国中央市","西予市","東温市","上島町","久万高原町","砥部町","内子町","伊方町","愛南町"] },
  "高知県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/4557fcf1/20260907_policies_shoushika_koufukin_r8_42.pdf", cities: ["高知市","安芸市","南国市","土佐市","須崎市","土佐清水市","香南市","香美市","奈半利町","芸西村","本山町","いの町","越知町","黒潮町","室戸市","宿毛市","東洋町","中土佐町","佐川町","日高村","津野町","大月町"] },
  "福岡県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2638c0f8/20260907_policies_shoushika_koufukin_r8_43.pdf", cities: ["久留米市","柳川市","八女市","筑後市","大川市","豊前市","うきは市","宮若市","朝倉市","みやま市","岡垣町","遠賀町","小竹町","桂川町","東峰村","大刀洗町","糸田町","川崎町","大任町","福智町","みやこ町","吉富町","上毛町"] },
  "佐賀県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/576456f0/20260907_policies_shoushika_koufukin_r8_44.pdf", cities: ["佐賀市","多久市","伊万里市","鹿島市","嬉野市","神埼市","吉野ヶ里町","基山町","上峰町","有田町","白石町"] },
  "長崎県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/f0b39be7/20260907_policies_shoushika_koufukin_r8_45.pdf", cities: ["諫早市","平戸市","松浦市","対馬市","壱岐市","五島市","雲仙市","南島原市","長与町","東彼杵町","波佐見町","川棚町"] },
  "熊本県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/cf81b183/20260911_policies_shoushika_koufukin_r8_58.pdf", cities: ["山鹿市","宇土市","宇城市","美里町","玉東町","南関町","長州町","小国町","産山村","高森町","甲佐町","氷川町","錦町","湯前町","水上村","五木村","球磨村","あさぎり町","苓北町"] },
  "大分県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/07fb8e82/20260907_policies_shoushika_koufukin_r8_47.pdf", cities: ["日田市","佐伯市","臼杵市","津久見市","杵築市","宇佐市","豊後大野市","国東市","玖珠町"] },
  "宮崎県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/9010dcc2/20260907_policies_shoushika_koufukin_r8_48.pdf", cities: ["日南市","小林市","串間市","三股町","国富町","高鍋町","都農町","高千穂町","五ヶ瀬町"] },
  "鹿児島県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/4f27f3b8/20260907_policies_shoushika_koufukin_r8_49.pdf", cities: ["鹿屋市","枕崎市","阿久根市","薩摩川内市","霧島市","いちき串木野市","南さつま市","志布志市","南九州市","伊佐市","さつま町","出水市","垂水市","曽於市","湧水町","東串良町","肝付町","屋久島町","大和村","瀬戸内町","龍郷町","天城町","和泊町","知名町","与論町"] },
  "沖縄県": { url: "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/f095584a/20260907_policies_shoushika_koufukin_r8_50.pdf", cities: ["石垣市","宮古島市","久米島町"] }
};

for (const [pref, n] of Object.entries(KEKKON_NATIONAL)) {
  const k = KEKKON[pref];
  if (k) k.cities = [...new Set([...k.cities, ...n.cities])];
  else KEKKON[pref] = { partial: true, url: n.url, cities: n.cities };
}
// 山形県は県内全市町村で実施（県「こども・子育て支援施策まるわかりガイドブック2026」）
KEKKON["山形県"].all = true;
// 名古屋市は data-aichi.js の専用カードで案内する
KEKKON["愛知県"].cities = KEKKON["愛知県"].cities.filter(c => c !== "名古屋市");

const kekkonTarget = p => has(p, "newlywed") && p.age <= 39 && incomeIn(p, "u270", "u380", "u600");
const kekkonCity = p => KEKKON[p.pref] && (KEKKON[p.pref].all || p.city && KEKKON[p.pref].cities.some(c => p.city.startsWith(c)));
const KEKKON_AMOUNT = "夫婦ともに29歳以下 最大60万円／39歳以下 最大30万円（市町村により異なる）";
const KEKKON_SUMMARY = "新婚世帯の家賃・敷金礼金・住宅購入・リフォーム・引越し費用を補助。夫婦ともに39歳以下、夫婦の所得の合計が500万円未満などが条件。令和8年度からは、夫婦でライフデザインやプレコンセプションケアの講座を受けるなどの要件が加わりました。";

PROGRAMS.push(
  {
    id: "kekkon-shinseikatsu", level: "市区町村", official: true, category: "結婚",
    name: "結婚新生活支援事業（結婚・妊娠・共育ての相談機会提供・支援プログラム）",
    amount: KEKKON_AMOUNT,
    summary: KEKKON_SUMMARY + "お住まいの市町村は令和8年度の実施自治体です。",
    match: p => kekkonTarget(p) && kekkonCity(p)
      ? "実施している市町村にお住まいで、最近結婚した39歳以下の世帯です" : null,
    url: p => KEKKON[p.pref].url,
    apply: "お住まい（新居）の市町村（予算がなくなり次第終了することが多い）"
  },
  {
    id: "kekkon-check", level: "市区町村", category: "結婚",
    name: "結婚新生活支援事業（実施している市区町村のみ）",
    amount: KEKKON_AMOUNT,
    summary: KEKKON_SUMMARY + "実施しているかどうかは市区町村ごとに違うので、お住まいの自治体で確認してください。",
    // 実施一覧がある都道府県では、市町村名が分かれば一覧で判定する（載っていなければ出さない。partial の県は検索を案内）
    match: p => kekkonTarget(p) && !inNagoya(p) && !kekkonCity(p) && !(KEKKON[p.pref] && p.city && !KEKKON[p.pref].partial)
      ? "最近結婚した39歳以下の世帯です" : null,
    url: p => KEKKON[p.pref] && !(KEKKON[p.pref].partial && p.city) ? KEKKON[p.pref].url : searchUrl(p, "結婚新生活支援事業"),
    apply: "お住まい（新居）の市区町村"
  }
);
