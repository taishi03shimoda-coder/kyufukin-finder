// 都道府県の制度。
// ・level「都道府県」= 全都道府県が行っている制度（内容は県ごとに違う）
// ・level「◯◯県」  = その県の独自制度。公式ページで確認できたものだけを載せる
// covers で data.js の全国共通の案内を置き換える。
// ※金額・条件は年度で変わるため、公式ページで確認してから更新すること（最終確認：2026年12月）。
PROGRAMS.push(
  // ---------- 全都道府県共通 ----------
  {
    id: "koukou-shougaku", level: "都道府県", category: "教育",
    name: "高校生等奨学給付金",
    amount: "授業料以外の教育費（教科書・制服・修学旅行など）を返済不要で支給。私立全日制なら住民税非課税世帯で年 約15万円、年収490万円未満でも年 約4〜5万円",
    summary: "高校生がいる、生活保護・住民税非課税、または年収の目安が490万円未満の世帯へ（2026年度に対象が拡大）。授業料の就学支援金とは別に申請が必要です。",
    match: p => p.kids.hs > 0 && incomeIn(p, "u270", "u380", "u600")
      ? "高校生年代のお子さんがいて、世帯年収が対象の目安内の可能性があります" : null,
    url: "https://www.mext.go.jp/a_menu/shotou/mushouka/detail/1353842.htm",
    apply: "都道府県（在籍する高校から案内）"
  },

  // ---------- 東京都 ----------
  {
    id: "tokyo-018", level: "東京都", category: "子育て",
    name: "018サポート",
    amount: "0〜18歳の子ども1人につき 月5,000円（年6万円）",
    summary: "東京都に住む0〜18歳の子どもへの給付。所得制限なし。",
    match: p => p.pref === "東京都" && kidsUnder18(p) > 0 ? "東京都在住で18歳以下のお子さんがいます" : null,
    url: "https://018support.metro.tokyo.lg.jp/",
    apply: "オンライン申請（東京都）"
  },
  {
    id: "tokyo-hoiku", level: "東京都", category: "子育て", covers: "hoiku-tashi",
    name: "0〜2歳の保育料無償化（第1子から）",
    amount: "認可保育所などに通う0〜2歳の保育料が、第1子から無料",
    summary: "2025年9月から、東京都が第1子も含めて0〜2歳の保育料を無償化。所得制限なし。対象施設は区市町村で確認を。",
    match: p => p.pref === "東京都" && p.kids.k0_2 > 0 ? "東京都在住で0〜2歳のお子さんがいます" : null,
    url: "https://www.fukushi.metro.tokyo.lg.jp/kodomo/hoiku/mushouka",
    apply: "お住まいの区市町村の保育担当"
  },
  {
    id: "tokyo-akachan-first", level: "東京都", category: "出産",
    name: "赤ちゃんファースト（東京都出産・子育て応援事業）",
    amount: "子ども1人 10万円相当のギフト＋2026年1月〜2027年3月生まれは3万円相当を追加（合計13万円相当）",
    summary: "育児用品や子育てサービスと交換できるギフト。018サポートと同時に申請できます。",
    match: p => p.pref === "東京都" && (p.pregnant || p.kids.k0_2 > 0)
      ? "東京都在住で、出産予定または0〜2歳のお子さんがいます（出生日時点で都内在住が条件）" : null,
    url: "https://www.fukushi.metro.tokyo.lg.jp/kodomo/shussan/tokyo_shussankosodateouen",
    apply: "東京都（018サポートと同時申請）"
  },
  {
    id: "tokyo-ikusei-teate", level: "東京都", category: "ひとり親",
    name: "児童育成手当（育成手当）",
    amount: "子ども1人につき 月13,500円（18歳の年度末まで）",
    summary: "東京都のひとり親家庭などへの手当。国の児童扶養手当とは別に受け取れます。所得制限あり（扶養1人で約398万円）。",
    match: p => p.pref === "東京都" && p.family === "single_parent" && kidsUnder18(p) > 0 && !incomeIn(p, "u900", "o900")
      ? "東京都在住のひとり親家庭です" : null,
    url: "https://www.single-ouen-navi.metro.tokyo.lg.jp/single-mother/",
    apply: "お住まいの区市町村の子育て支援窓口"
  },
  {
    id: "tokyo-toritsudai", level: "東京都", category: "教育",
    name: "都立大学・都立高専の授業料 実質無償化",
    amount: "授業料を全額免除（年収目安910万円未満）。多子世帯は所得にかかわらず免除",
    summary: "学生の生計維持者（原則、父母）が都内に住んでいれば、学生本人は都外在住でも対象。",
    match: p => p.pref === "東京都" && (p.kids.univ > 0 || p.kids.hs > 0) && p.income !== "o900"
      ? "東京都在住で、大学生または進学を控えた高校生のお子さんがいます" : null,
    url: "https://www.soumu.metro.tokyo.lg.jp/08daigaku/jissitsu",
    apply: "東京都立大学・都立高専"
  },

  // ---------- 大阪府 ----------
  {
    id: "osaka-shiritsu-koukou", level: "大阪府", category: "教育",
    name: "私立高校の授業料 完全無償化（大阪府）",
    amount: "授業料の保護者負担なし（府内の対象校。63万円を超える分は学校が負担）",
    summary: "国の就学支援金に府独自の補助を合わせ、2026年度から全学年で所得制限なしの完全無償化。府内の「就学支援推進校」が対象。",
    match: p => p.pref === "大阪府" && (p.kids.hs > 0 || p.kids.jhs > 0)
      ? "大阪府在住で、中学生・高校生年代のお子さんがいます（私立高校に通う・進学する場合）" : null,
    url: "https://www.pref.osaka.lg.jp/o180160/shigaku/shigakumushouka/index.html",
    apply: "在籍する高校"
  },
  {
    id: "osaka-omu", level: "大阪府", category: "教育",
    name: "大阪公立大学・高専の授業料等 無償化",
    amount: "授業料・入学金を無償化（所得制限なし、居住要件あり）",
    summary: "学生本人と保護者が3年以上前から大阪府内に住んでいる場合。2026年度に全学年で無償化。",
    match: p => p.pref === "大阪府" && (p.kids.univ > 0 || p.kids.hs > 0)
      ? "大阪府在住で、大学生または進学を控えた高校生のお子さんがいます" : null,
    url: "https://www.pref.osaka.lg.jp/o010010/fukushutosuishin/shin-musyoka/index.html",
    apply: "大阪公立大学・高専"
  },

  // ---------- 兵庫県 ----------
  {
    id: "hyogo-kendai", level: "兵庫県", category: "教育",
    name: "兵庫県立大学の入学金・授業料 無償化",
    amount: "入学金と授業料が無料（4年間で約240万円相当）。所得制限なし",
    summary: "学生本人と父母が3年以上前から兵庫県内に住んでいる場合。2026年度から全学年が対象。",
    match: p => p.pref === "兵庫県" && (p.kids.univ > 0 || p.kids.hs > 0)
      ? "兵庫県在住で、大学生または進学を控えた高校生のお子さんがいます" : null,
    url: "https://web.pref.hyogo.lg.jp/kk35/kennritudaigakumushouka.html",
    apply: "兵庫県立大学"
  },

  // ---------- 愛知県 ----------
  {
    id: "aichi-shiritsu-koukou", level: "愛知県", category: "教育",
    name: "私立高校の授業料・入学金補助（愛知県）",
    amount: "授業料 年最大45.72万円（全日制）＋入学納付金 最大20万円",
    summary: "令和8年度から所得制限を撤廃し、県内の私立高校の授業料・入学金を実質無償化。国の就学支援金と合わせて支給されます。",
    match: p => p.pref === "愛知県" && (p.kids.hs > 0 || p.kids.jhs > 0)
      ? "愛知県在住で、中学生・高校生年代のお子さんがいます（私立高校に通う・進学する場合）" : null,
    url: "https://www.pref.aichi.jp/soshiki/shigaku/koukoujugyouryoutou-oshirase.html",
    apply: "在籍する私立高校（入学後に学校から案内）"
  },
  {
    id: "aichi-kosodate-ouen", level: "愛知県", category: "子育て",
    name: "愛知県子育て応援給付金",
    amount: "1歳6か月児健診・3歳児健診のあとに、それぞれ子ども1人 5万円（最大2回）",
    summary: "児童扶養手当を受けている、または世帯全員が住民税非課税の世帯が対象。健診を受けた日から6か月以内に申請が必要です。",
    match: p => p.pref === "愛知県" && (p.kids.k0_2 + p.kids.k3_5 > 0) && (lowIncome(p) || p.family === "single_parent")
      ? "愛知県在住で、1〜3歳ごろのお子さんがいるひとり親・低所得の世帯です" : null,
    url: "https://www.pref.aichi.jp/soshiki/kosodate/ouenkyuufukin.html",
    apply: "あいち電子申請（郵送も可）"
  },

  // ---------- 保育料（県が市町村と実施） ----------
  {
    id: "yamagata-hoiku", level: "山形県", category: "子育て", covers: "hoiku-tashi",
    name: "保育料無償化に向けた段階的負担軽減（山形県）",
    amount: "0〜2歳の保育料を、所得に応じて国基準の2分の1または4分の1軽減（世帯年収 約640万円未満）",
    summary: "山形県が市町村と連携して実施。国の基準（第2子半額・第3子以降無料）とは別に受けられます。",
    match: p => p.pref === "山形県" && p.kids.k0_2 > 0 && incomeIn(p, "u270", "u380", "u600")
      ? "山形県在住で、0〜2歳のお子さんがいて、世帯年収が対象の目安内です" : null,
    url: "https://kosodate.pref.yamagata.jp/support/hoikuryo-futan-keigen",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "tokushima-hoiku", level: "徳島県", category: "子育て", covers: "hoiku-tashi",
    name: "阿波っ子はぐくみ保育料助成事業（0〜2歳の保育料無償化）",
    amount: "0〜2歳の保育料が第1子から無料（世帯年収 約640万円未満）。2026年度から認可外も月4.2万円まで",
    summary: "徳島県が市町村と実施。内容は市町村によって異なることがあります。",
    match: p => p.pref === "徳島県" && p.kids.k0_2 > 0 && incomeIn(p, "u270", "u380", "u600")
      ? "徳島県在住で、0〜2歳のお子さんがいて、世帯年収が対象の目安内です" : null,
    url: "https://www.pref.tokushima.lg.jp/hagukumi/purpose-search/7300646/",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "fukui-hoiku", level: "福井県", category: "子育て", covers: "hoiku-tashi",
    name: "第2子の保育料無償化（福井県）",
    amount: "0〜2歳の第2子以降の保育料が無料（2024年9月から所得制限なし）",
    summary: "福井県と市町が費用を折半して実施。第2子以降を在宅で育てる世帯への在宅育児応援手当もあります。",
    match: p => p.pref === "福井県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "福井県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.fukui.lg.jp/doc/zaisei/r6_2teianriyuu.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "yamaguchi-hoiku", level: "山口県", category: "子育て", covers: "hoiku-tashi",
    name: "第2子以降の3歳未満児の保育料無償化（山口県）",
    amount: "3歳未満の第2子以降の保育料が無料（所得制限・同時入所の要件なし）",
    summary: "山口県と市町の共同事業（2024年9月から）。認可外も月4.2万円まで助成。",
    match: p => p.pref === "山口県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "山口県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.yamaguchi.lg.jp/soshiki/51/268787.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "tochigi-hoiku", level: "栃木県", category: "子育て", covers: "hoiku-tashi",
    name: "第2子以降保育料等免除事業（栃木県）",
    amount: "0〜2歳の2人目の子どもの保育料が無料（所得制限なし）",
    summary: "栃木県が市町と実施。生計が同じ子が2人以上いる家庭の2人目が対象。",
    match: p => p.pref === "栃木県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "栃木県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.tochigi.lg.jp/e06/welfare/kodomo/kosodatesoudan/shiennseido.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "oita-pref-hoiku", level: "大分県", category: "子育て", covers: "hoiku-tashi",
    name: "3歳未満児（第2子以降）の保育料助成（大分県）",
    amount: "3歳未満の第2子以降の保育料が無料（所得制限なし。認可外も対象）",
    summary: "大分県独自の取り組み。12市村では第1子から無料です。",
    match: p => p.pref === "大分県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "大分県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.oita.jp/soshiki/12520/kosodatessshienn.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "miyazaki-pref-hoiku", level: "宮崎県", category: "子育て", covers: "hoiku-tashi",
    name: "第2子保育料負担軽減事業（宮崎県）",
    amount: "0〜2歳の第2子の保育料が4分の1に（国の基準は半額）",
    summary: "宮崎県が全市町村と連携（2025年9月から）。第1子と同時に在園している場合が対象（年収約360万円未満は年齢・同時入所を問わず）。",
    match: p => p.pref === "宮崎県" && p.kids.k0_2 > 0 && p.kids.k0_2 + p.kids.k3_5 >= 2
      ? "宮崎県在住で、保育園年代のきょうだいがいます" : null,
    url: "https://www.pref.miyazaki.lg.jp/kodomo-seisaku/press/2025/09/20250902093220.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "akita-pref-hoiku", level: "秋田県", category: "子育て", covers: "hoiku-tashi",
    name: "すこやか子育て支援事業（秋田県）",
    amount: "0歳〜就学前の保育料を所得に応じて助成（第1子から、世帯年収 約640万円までが目安）。第2子以降は全額助成",
    summary: "秋田県と市町村の共同事業。上乗せしている市町村もあります。",
    match: p => p.pref === "秋田県" && p.kids.k0_2 > 0 && incomeIn(p, "u270", "u380", "u600")
      ? "秋田県在住で、0〜2歳のお子さんがいて、世帯年収が対象の目安内です" : null,
    url: "https://www.pref.akita.lg.jp/pages/archive/28393",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "wakayama-hoiku", level: "和歌山県", category: "子育て", covers: "hoiku-tashi",
    name: "紀州っ子いっぱいサポート（和歌山県）",
    amount: "0〜2歳の第2子以降の保育料が無料（第2子は年収 約360万円未満、第3子以降は所得制限なし）",
    summary: "和歌山県と市町村が連携。実施状況は市町村によって異なります。",
    match: p => p.pref === "和歌山県" && p.kids.k0_2 > 0 && (allKids(p) >= 3 || (allKids(p) >= 2 && lowIncome(p)))
      ? "和歌山県在住で、0〜2歳のお子さんを含む多子世帯です" : null,
    url: "https://www.pref.wakayama.lg.jp/prefg/040200/d00202861.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "shimane-hoiku", level: "島根県", category: "子育て", covers: "hoiku-tashi",
    name: "第1子・第2子保育料軽減事業（島根県）",
    amount: "3歳未満の第1子・第2子の保育料を市町村が軽減（県が費用を負担。主に世帯年収 約470万円未満が手厚い）",
    summary: "軽減の内容は市町村で異なります。",
    match: p => p.pref === "島根県" && p.kids.k0_2 > 0 && incomeIn(p, "u270", "u380", "u600")
      ? "島根県在住で、0〜2歳のお子さんがいて、世帯年収が対象の目安内です" : null,
    url: "https://www.pref.shimane.lg.jp/education/syoushika/kosodate/hoikusho/kosodate_hutankeigen.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "fukui-zaitaku", level: "福井県", category: "子育て",
    name: "在宅育児応援手当（福井県）",
    amount: "保育園などに通っていない0〜2歳の第2子以降1人につき 月1万円（所得制限なし）",
    summary: "子どもが2人以上いて、3歳未満の子を家庭で育てる世帯へ。福井県の事業として各市町が支給。育児休業給付金を受けている間は対象外。",
    match: p => p.pref === "福井県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "福井県在住で、0〜2歳のお子さんを含めて子どもが2人以上います（家庭で育てている場合）" : null,
    url: "https://www.city.fukui.lg.jp/fukusi/kosodate/sien/zaitaku-ikuji.html",
    apply: "お住まいの市町の子育て担当（事前申請が必要）"
  },
  {
    id: "hokkaido-hoiku", level: "北海道", category: "子育て", covers: "hoiku-tashi",
    name: "第2子以降の3歳未満児の保育料無償化（道内の多くの市町村）",
    amount: "3歳未満の第2子以降の保育料が無料（北海道が補助。2024年度は167市町村で実施）",
    summary: "北海道の「多子世帯の保育料軽減支援事業」を使って市町村が実施。対象や条件は市町村で確認を。",
    match: p => p.pref === "北海道" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "北海道在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.hokkaido.lg.jp/hf/kms/253631.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "iwate-hoiku", level: "岩手県", category: "子育て", covers: "hoiku-tashi",
    name: "いわて子育て応援保育料無償化事業",
    amount: "第2子以降の3歳未満の保育料が無料（所得制限なし）",
    summary: "岩手県が市町村と連携して実施。",
    match: p => p.pref === "岩手県" && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "岩手県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.iwate.jp/kurashikankyou/kosodate/shien/kosodate/1065057.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "yamanashi-hoiku", level: "山梨県", category: "子育て", covers: "hoiku-tashi",
    name: "やまなし子育て応援事業（保育料）",
    amount: "第2子以降の0〜2歳の保育料が無料（年収目安 約640万円未満）",
    summary: "県内全市町村で実施。第1子と生計が同じなら、第1子の年齢は問いません。所得制限を撤廃している市町村もあります。",
    match: p => p.pref === "山梨県" && p.kids.k0_2 > 0 && allKids(p) >= 2 && incomeIn(p, "u270", "u380", "u600")
      ? "山梨県在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://www.pref.yamanashi.jp/kosodate/hoikushisetsuyouchien/kosodateouenjigyou.html",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "tottori-hoiku", level: "鳥取県", category: "子育て", covers: "hoiku-tashi",
    name: "鳥取県独自の保育料軽減",
    amount: "第3子以降は原則無料。年収 約360万円未満の世帯は第2子も原則無料（第1子と同時在園の場合）",
    summary: "鳥取県が市町村と実施している、国の基準より手厚い保育料の軽減。",
    match: p => p.pref === "鳥取県" && (p.kids.k0_2 + p.kids.k3_5 > 0)
      && (allKids(p) >= 3 || (allKids(p) >= 2 && incomeIn(p, "u270", "u380")))
      ? "鳥取県在住で、保育園年代を含む子どもが複数います" : null,
    url: "https://www.pref.tottori.lg.jp/35197.htm",
    apply: "お住まいの市町村の保育担当"
  },
  {
    id: "nagano-hoiku", level: "長野県", category: "子育て", covers: "hoiku-tashi",
    name: "長野県の保育料軽減事業",
    amount: "多子世帯・低所得世帯の3歳未満の保育料を軽減",
    summary: "長野県が市町村と連携して実施。軽減の内容は市町村で確認を。",
    match: p => p.pref === "長野県" && p.kids.k0_2 > 0 && (allKids(p) >= 2 || lowIncome(p))
      ? "長野県在住で、0〜2歳のお子さんがいる多子または低所得の世帯です" : null,
    url: "https://www.pref.nagano.lg.jp/kodomo-katei/hoiku/hoikuryo.html",
    apply: "お住まいの市町村の保育担当"
  }
);
