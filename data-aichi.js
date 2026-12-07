// 愛知県内の市町村の独自制度。covers で全国共通の案内（data.js の市区町村レベル）を置き換える。
const inCity = (p, name) => p.pref === "愛知県" && p.city.startsWith(name);
PROGRAMS.push(
  // ---------- 名古屋市 ----------
  {
    id: "nagoya-kodomo-iryou", covers: "kodomo-iryou", level: "名古屋市", category: "医療",
    name: "子ども医療費助成",
    amount: "18歳の年度末まで、通院・入院の自己負担が無料",
    summary: "健康保険に入っている子どもの医療費の自己負担分を市が助成。所得制限なし。",
    match: p => inNagoya(p) && kidsUnder18(p) > 0 ? "名古屋市在住で18歳以下のお子さんがいます" : null,
    url: "https://www.city.nagoya.jp/kodomo/kosodate/1008992/1009002/1009009.html",
    apply: "区役所 保険年金課（出生届・転入時に手続き）"
  },
  {
    id: "nagoya-hoikuryou-tashi", covers: "hoiku-tashi", level: "名古屋市", category: "子育て",
    name: "保育料の多子軽減（0〜2歳）",
    amount: "保育所等の0〜2歳クラス：第2子は半額、第3子以降は無料",
    summary: "保育所・認定こども園に通う0〜2歳児の保育料を、きょうだいの人数に応じて軽減。",
    match: p => inNagoya(p) && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "名古屋市在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://kodomokosodate.city.nagoya.jp/firstuse/cost/index.html",
    apply: "区役所 民生子ども課"
  },
  {
    id: "nagoya-hitorioya-iryou", covers: "hitorioya-iryou", level: "名古屋市", category: "ひとり親",
    name: "ひとり親家庭等医療費助成",
    amount: "親と子の医療費の自己負担分を助成",
    summary: "ひとり親家庭の親子が受診したときの自己負担を助成。所得制限あり。",
    match: p => inNagoya(p) && p.family === "single_parent" && !incomeIn(p, "u900", "o900")
      ? "名古屋市在住のひとり親家庭です" : null,
    url: "https://www.city.nagoya.jp/kodomo/hitorioya/1009392/1009393.html",
    apply: "区役所 保険年金課"
  },
  {
    id: "nagoya-manabi", covers: "shuugaku-enjo", level: "名古屋市", category: "教育",
    name: "未来まなび応援金（就学援助）",
    amount: "学用品費・給食費・修学旅行費・入学準備金などを援助",
    summary: "小中学生がいて、世帯の所得が基準以下の家庭へ（例：4人世帯で総所得420万円以下）。児童扶養手当の受給世帯も対象。",
    match: p => inNagoya(p) && (p.kids.elem + p.kids.jhs > 0)
      && (incomeIn(p, "u270", "u380", "u600") || p.family === "single_parent")
      ? "名古屋市在住で、小中学生のお子さんがいて、所得が基準内の可能性があります" : null,
    url: "https://www.city.nagoya.jp/kodomo/schools/1016760/1016781.html",
    apply: "在籍する学校"
  },
  {
    id: "nagoya-nyugaku-shien", level: "名古屋市", category: "教育",
    name: "名古屋市入学支援金（高校入学時）",
    amount: "生徒1人 7万円（返済不要）",
    summary: "高校等に入学する中学3年生の家庭へ、入学前に支給。所得要件あり（未来まなび応援金の認定世帯は原則対象）。",
    match: p => inNagoya(p) && p.kids.jhs > 0 && (incomeIn(p, "u270", "u380", "u600") || p.family === "single_parent")
      ? "名古屋市在住で中学生のお子さんがいて、所得が基準内の可能性があります" : null,
    url: "https://www.city.nagoya.jp/kodomo/schools/1016760/1016797/1036101.html",
    apply: "中学3年生の秋ごろに申請（市の電子申請など）"
  },
  {
    id: "nagoya-shougakukin", level: "名古屋市", category: "教育",
    name: "名古屋市奨学金（高校の給付型奨学金）",
    amount: "国公立 年6万円／私立 年7.2万円（返済不要）",
    summary: "経済的に修学が難しい高校生へ。各学年の人数枠があり、選考があります。",
    match: p => inNagoya(p) && p.kids.hs > 0 && (incomeIn(p, "u270", "u380") || p.family === "single_parent")
      ? "名古屋市在住で高校生のお子さんがいて、収入が少なめです" : null,
    url: "https://www.city.nagoya.jp/kodomo/schools/1016760/1016797/1016801.html",
    apply: "在籍する高校"
  },
  {
    id: "nagoya-kekkon", level: "名古屋市", category: "結婚",
    name: "結婚新生活支援事業",
    amount: "夫婦ともに29歳以下 最大60万円／それ以外 最大30万円",
    summary: "新婚世帯の住宅購入・家賃・リフォーム・引越し費用を補助。夫婦ともに39歳以下、世帯所得500万円未満など。",
    match: p => inNagoya(p) && has(p, "newlywed") && p.age <= 39 && incomeIn(p, "u270", "u380", "u600")
      ? "名古屋市在住で最近結婚した、39歳以下の世帯です" : null,
    url: "https://www.city.nagoya.jp/kodomo/kodomomirai/1033682.html",
    apply: "名古屋市電子申請（予算がなくなり次第終了）"
  },
  {
    id: "nagoya-anshin-sumairu", level: "名古屋市", category: "住まい",
    name: "子どもあんしん住まいる補助金",
    amount: "工事費等の1/2（最大20万円）",
    summary: "チャイルドゲート・補助錠の購入や、転落防止手すりの設置など、子どもの家庭内事故を防ぐ工事を補助。",
    match: p => inNagoya(p) && (kidsUnder18(p) > 0 || p.pregnant) && ["own", "buying", "rent"].includes(p.housing)
      ? "名古屋市在住で、お子さんがいる（または妊娠中の）世帯です" : null,
    url: "https://www.city.nagoya.jp/kurashi/juutaku/1014710/1014581.html",
    apply: "名古屋市（予算がなくなり次第終了）"
  },
  {
    id: "nagoya-flat35", level: "名古屋市", category: "住まい",
    name: "中古住宅購入の利子補給（フラット35S等）",
    amount: "最長5年・最大50万円",
    summary: "子育て世帯などが【フラット35】S等で良質な中古住宅を買うとき、市が利子の一部を補給。新築は対象外。",
    match: p => inNagoya(p) && p.housing === "buying" && (kidsUnder18(p) > 0 || p.pregnant)
      ? "名古屋市で家の購入を予定している子育て世帯です" : null,
    url: "https://www.city.nagoya.jp/kurashi/juutaku/1014710/1014582.html",
    apply: "名古屋市 住宅都市局"
  },
  {
    id: "nagoya-kousha-yachin", level: "名古屋市", category: "住まい",
    name: "公社賃貸住宅の子育て支援家賃減額",
    amount: "家賃の20%を最大10年間減額",
    summary: "子育て世帯が名古屋市住宅供給公社の賃貸住宅（40㎡以上）に新しく入居する場合。",
    match: p => inNagoya(p) && p.housing === "rent" && (kidsUnder18(p) > 0 || p.pregnant)
      ? "名古屋市で賃貸住まいの子育て世帯です（引っ越しを考えている場合）" : null,
    url: "https://www.city.nagoya.jp/kurashi/juutaku/1014583/1014635/1014638.html",
    apply: "名古屋市住宅供給公社"
  },
  {
    id: "nagoya-keirou-pass", level: "名古屋市", category: "高齢者",
    name: "敬老パス",
    amount: "年1,000〜5,000円の負担で、市バス・地下鉄などに年730回まで乗車",
    summary: "名古屋市に住む65歳以上の方へ。負担金は所得で3段階。",
    match: p => inNagoya(p) && p.age >= 65 ? "名古屋市在住の65歳以上の方です" : null,
    url: "https://www.city.nagoya.jp/kenkofukushi/page/0000009582.html",
    apply: "区役所 福祉課・支所"
  },
  // ---------- 愛知県の主な市（人口上位）----------
  // 豊橋・岡崎・刈谷・豊川・西尾・小牧は、全国共通の案内（子ども医療費・就学援助・保育料など）以外に
  // 2026年度の市独自の給付は確認できなかった（2026年12月調べ）。見つかり次第ここに追加する。
  {
    id: "toyota-hitorioya", level: "豊田市", category: "ひとり親",
    name: "豊田市ひとり親家庭等支援手当",
    amount: "子ども1人につき 月3,000円",
    summary: "国の児童扶養手当に上乗せする豊田市独自の手当。所得制限あり。",
    match: p => inCity(p, "豊田市") && p.family === "single_parent" && kidsUnder18(p) > 0 && !incomeIn(p, "u900", "o900")
      ? "豊田市在住のひとり親家庭です" : null,
    url: "https://www.city.toyota.aichi.jp/kosodategakko/kosodate/1027167/1073648/1003503.html",
    apply: "豊田市 おやこ応援課"
  },
  {
    id: "ichinomiya-fuyou-kasan", level: "一宮市", category: "ひとり親",
    name: "一宮市児童扶養手当加算金",
    amount: "月2,000円＋小学校・中学校入学時と中学校卒業時に各2万円",
    summary: "児童扶養手当を受けている一宮市のひとり親家庭などへ、市が上乗せ（2026年3月から遺児手当を統合）。",
    match: p => inCity(p, "一宮市") && p.family === "single_parent" && kidsUnder18(p) > 0 && !incomeIn(p, "u900", "o900")
      ? "一宮市在住のひとり親家庭です" : null,
    url: "https://www.city.ichinomiya.aichi.jp/kodomokatei/kosodateshien/1044090/1000379/1068958.html",
    apply: "一宮市 子育て支援課"
  },
  {
    id: "anjo-youikuhi", level: "安城市", category: "ひとり親",
    name: "養育費に関する公正証書等作成促進給付金（安城市）",
    amount: "公正証書・調停などの費用を全額（上限4万円）",
    summary: "ひとり親が養育費の取り決めを公正証書や調停で行うときの費用を補助。作成日の翌日から6か月以内に申請。",
    match: p => inCity(p, "安城市") && p.family === "single_parent" && kidsUnder18(p) + p.kids.univ > 0
      ? "安城市在住のひとり親家庭です" : null,
    url: "https://www.city.anjo.aichi.jp/kurasu/kosodate/teateshien/youikuhihozyokin.html",
    apply: "安城市 こども課 子育て支援係"
  },
  {
    id: "kasugai-jidou-club", level: "春日井市", category: "子育て",
    name: "民間児童クラブ利用費補助（春日井市）",
    amount: "月最大6,000円（生活保護・就学援助世帯は月最大1.2万円）",
    summary: "民間の放課後児童クラブ（学童）の利用料が、公設（月9,000円）より高い分を補助。",
    match: p => inCity(p, "春日井市") && p.kids.elem > 0 && ["emp_ins", "emp_noins", "self"].includes(p.work)
      ? "春日井市在住で、小学生のお子さんがいる働く世帯です（民間の学童を使う場合）" : null,
    url: "https://www.city.kasugai.lg.jp/kosodate/kyouiku/1002346/1002349.html",
    apply: "各民間児童クラブ経由（春日井市 子育て推進課）"
  }
);
