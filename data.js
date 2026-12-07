// 制度データ。後で Supabase などの DB に移せるよう、条件判定以外は素のデータにしている。
// match(p) は該当すれば「該当理由」の文字列を、しなければ null を返す。
// p（回答）: pref, city, age, family, pregnant, kids{k0_2,k3_5,elem,jhs,hs,univ}, work, income, housing, flags[]
// ※金額・条件は制度改正で変わるため、必ず公式ページで最終確認すること。

const PREFS = ["北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県","茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県","新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県","徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"];

const kidsUnder18 = p => p.kids.k0_2 + p.kids.k3_5 + p.kids.elem + p.kids.jhs + p.kids.hs;
const allKids = p => kidsUnder18(p) + p.kids.univ;
const has = (p, f) => p.flags.includes(f);
const lowIncome = p => p.income === "u270";
const incomeIn = (p, ...bands) => bands.includes(p.income);
const inNagoya = p => p.pref === "愛知県" && /名古屋/.test(p.city);

const PROGRAMS = [
  // ---------- 子育て・出産 ----------
  {
    id: "jidou-teate", level: "国", category: "子育て",
    name: "児童手当",
    amount: "3歳未満 月1.5万円／3歳〜高校生年代 月1万円／第3子以降 月3万円",
    summary: "高校生年代までの子どもを育てる世帯に支給。所得制限はありません。",
    match: p => kidsUnder18(p) > 0 ? `18歳以下のお子さんが${kidsUnder18(p)}人います` : null,
    url: "https://www.cfa.go.jp/policies/kokoseido/jidouteate/",
    apply: "お住まいの市区町村（公務員は勤務先）"
  },
  {
    id: "ninpu-shien", level: "国", category: "出産",
    name: "妊婦のための支援給付",
    amount: "妊娠届出後 5万円＋出生後 子ども1人につき5万円",
    summary: "妊娠・出産した方への給付。面談（伴走型相談支援）とセットで市区町村が実施。",
    match: p => p.pregnant ? "妊娠中・出産予定とのことです" : null,
    url: "https://www.cfa.go.jp/policies/shussan-kosodate/",
    apply: "お住まいの市区町村"
  },
  {
    id: "shussan-ichiji", level: "国", category: "出産",
    name: "出産育児一時金",
    amount: "原則 50万円",
    summary: "健康保険・国民健康保険の加入者が出産したときに支給。病院への直接支払いが一般的。",
    match: p => p.pregnant ? "出産予定とのことです" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/shussan/index.html",
    apply: "加入している健康保険"
  },
  {
    id: "ikukyu", level: "国", category: "子育て",
    name: "育児休業給付金・出生後休業支援給付金",
    amount: "休業前賃金の67%（181日目以降50%）。両親とも育休なら最大28日間＋13%上乗せ",
    summary: "雇用保険に入っている人が子どもを育てるために育休を取るときの給付。",
    match: p => p.work === "emp_ins" && (p.pregnant || p.kids.k0_2 > 0 || has(p, "ikukyu"))
      ? "雇用保険に加入していて、乳児がいる／出産予定です" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html",
    apply: "勤務先経由でハローワーク"
  },
  {
    id: "jitan", level: "国", category: "子育て",
    name: "育児時短就業給付金",
    amount: "時短勤務中の賃金の最大10%",
    summary: "2歳未満の子を育てるために時短勤務をして賃金が下がった雇用保険加入者へ。",
    match: p => p.work === "emp_ins" && p.kids.k0_2 > 0 ? "雇用保険に加入していて、0〜2歳のお子さんがいます" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000135090_00001.html",
    apply: "勤務先経由でハローワーク"
  },
  {
    id: "hoiku-mushou", level: "国", category: "子育て",
    name: "幼児教育・保育の無償化",
    amount: "3〜5歳の保育園・幼稚園等の利用料が無料（0〜2歳は住民税非課税世帯が対象）",
    summary: "認可施設は原則無料、認可外も上限付きで補助。",
    match: p => p.kids.k3_5 > 0 ? "3歳〜就学前のお子さんがいます"
      : (p.kids.k0_2 > 0 && lowIncome(p)) ? "0〜2歳のお子さんがいて、住民税非課税相当の収入です" : null,
    url: "https://www.cfa.go.jp/policies/kokoseido/mushouka/",
    apply: "お住まいの市区町村"
  },
  {
    id: "koukou", level: "国", category: "教育",
    name: "高等学校等就学支援金（高校の授業料支援）",
    amount: "公立は授業料相当（年11.88万円）、私立は加算あり",
    summary: "高校生の授業料を国が支援。所得制限の撤廃・私立加算の拡充が段階的に進んでいます。",
    match: p => p.kids.hs > 0 ? "高校生年代のお子さんがいます" : null,
    url: "https://www.mext.go.jp/a_menu/shotou/mushouka/index.htm",
    apply: "在籍している高校"
  },
  {
    id: "shuugaku", level: "国", category: "教育",
    name: "高等教育の修学支援新制度（授業料減免＋給付型奨学金）",
    amount: "授業料減免 最大約70万円/年＋給付型奨学金 最大約91万円/年（世帯収入で変動）",
    summary: "大学・短大・専門学校生向け。扶養する子が3人以上の多子世帯は所得制限なしで授業料等を減免。",
    match: p => {
      if (p.kids.univ === 0 && p.work !== "student") return null;
      if (allKids(p) >= 3) return "多子世帯（子ども3人以上）に当たる可能性があります";
      if (["u270", "u380", "u600"].includes(p.income)) return "大学等の学生がいて、世帯年収が支援対象の目安内です";
      return null;
    },
    url: "https://www.mext.go.jp/kyufu/",
    apply: "在籍校・日本学生支援機構"
  },
  // ---------- ひとり親 ----------
  {
    id: "fuyou-teate", level: "国", category: "ひとり親",
    name: "児童扶養手当",
    amount: "子1人 月最大約4.6万円（所得・人数で変動）",
    summary: "ひとり親家庭などの生活の安定のための手当。",
    match: p => p.family === "single_parent" && kidsUnder18(p) > 0 && p.income !== "o900"
      ? "ひとり親で18歳以下のお子さんがいます" : null,
    url: "https://www.cfa.go.jp/policies/hitori-oya/fuyou-teate/",
    apply: "お住まいの市区町村"
  },
  // ---------- 障害・医療・介護 ----------
  {
    id: "tokubetsu-jidou", level: "国", category: "障害",
    name: "特別児童扶養手当",
    amount: "1級 月約5.6万円／2級 月約3.7万円",
    summary: "障害のある20歳未満の子を育てる保護者へ。所得制限あり。",
    match: p => has(p, "disability") && allKids(p) > 0 ? "障害のあるご家族とお子さんがいます" : null,
    url: "https://www.mhlw.go.jp/bunya/shougaihoken/jidou/huyou.html",
    apply: "お住まいの市区町村"
  },
  {
    id: "kougaku", level: "国", category: "医療",
    name: "高額療養費制度",
    amount: "1か月の医療費の自己負担が上限額を超えた分を払い戻し",
    summary: "事前に「限度額適用認定」を受けるか、マイナ保険証を使えば窓口負担自体が上限までになります。",
    match: p => has(p, "medical") ? "医療費が高額とのことです" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryouhoken/juuyou/kougakuiryou/index.html",
    apply: "加入している健康保険"
  },
  {
    id: "kaigo-kyugyo", level: "国", category: "介護",
    name: "介護休業給付金",
    amount: "休業前賃金の67%（通算93日まで）",
    summary: "家族の介護のために休業する雇用保険加入者へ。",
    match: p => has(p, "care") && p.work === "emp_ins" ? "雇用保険に加入していて、家族を介護しています" : null,
    url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_continue.html",
    apply: "勤務先経由でハローワーク"
  },
  // ---------- 仕事・収入減 ----------
  {
    id: "kihon-teate", level: "国", category: "仕事",
    name: "雇用保険の基本手当（失業手当）",
    amount: "離職前賃金の約50〜80%（年齢・加入期間で日数が変動）",
    summary: "離職して求職活動をしている雇用保険加入者だった人へ。",
    match: p => p.work === "jobseeker" ? "離職して求職中とのことです" : null,
    url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html",
    apply: "ハローワーク"
  },
  {
    id: "kyushokusha", level: "国", category: "仕事",
    name: "求職者支援制度（職業訓練受講給付金）",
    amount: "無料の職業訓練＋要件を満たせば月10万円",
    summary: "失業手当を受け取れない人向け。本人収入・世帯収入などの要件あり。",
    match: p => ["jobseeker", "emp_noins"].includes(p.work) && p.age < 65 && ["u270", "u380"].includes(p.income)
      ? "求職中・雇用保険なしで、収入が要件の目安内です" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html",
    apply: "ハローワーク"
  },
  {
    id: "jukyo", level: "国", category: "住まい",
    name: "住居確保給付金",
    amount: "家賃相当額（上限あり）を原則3か月、最長9か月",
    summary: "離職・廃業や大幅な収入減で家賃が払えなくなりそうな人へ。",
    match: p => p.housing === "rent" && (p.work === "jobseeker" || has(p, "income_drop"))
      ? "賃貸住まいで、離職または収入が大きく減っています" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000059425.html",
    apply: "自治体の自立相談支援機関"
  },
  {
    id: "kounenrei", level: "国", category: "仕事",
    name: "高年齢雇用継続給付",
    amount: "60歳以降の賃金の最大10%",
    summary: "60歳時点から賃金が75%未満に下がった60〜64歳の雇用保険加入者へ。",
    match: p => p.age >= 60 && p.age <= 64 && p.work === "emp_ins" ? "60〜64歳で雇用保険に加入しています" : null,
    url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_continue.html",
    apply: "勤務先経由でハローワーク"
  },
  // ---------- 低所得・年金 ----------
  {
    id: "nenkin-menjo", level: "国", category: "年金",
    name: "国民年金保険料の免除・納付猶予",
    amount: "保険料が全額〜4分の1免除（学生は学生納付特例）",
    summary: "所得が少ない・失業したなどで保険料を払うのが難しい20〜59歳の方へ。",
    match: p => p.age >= 20 && p.age < 60 && ["self", "jobseeker", "none", "student", "emp_noins"].includes(p.work)
      && (lowIncome(p) || p.work === "jobseeker" || p.work === "student")
      ? "国民年金の加入者で、収入が少ない／離職／学生です" : null,
    url: "https://www.nenkin.go.jp/service/kokunen/menjo/20150428.html",
    apply: "市区町村の国民年金窓口・年金事務所"
  },
  {
    id: "nenkin-kyufukin", level: "国", category: "年金",
    name: "年金生活者支援給付金",
    amount: "月 最大約5,600円（保険料納付期間などで変動）",
    summary: "年金を受け取っていて、所得が一定以下の方へ上乗せ支給。",
    match: p => p.age >= 65 && lowIncome(p) ? "65歳以上で、収入が少ない世帯です" : null,
    url: "https://www.nenkin.go.jp/service/jukyu/seido/sonota-kyufu/shienkyufukin/20190805.html",
    apply: "日本年金機構（対象者には案内が届きます）"
  },
  {
    id: "seikatsu-hogo", level: "国", category: "生活",
    name: "生活保護",
    amount: "最低生活費に足りない分を支給（地域・世帯構成で変動）",
    summary: "資産や他の制度を使っても生活が苦しい場合の最後のセーフティネット。まず相談だけでもできます。",
    match: p => lowIncome(p) && (p.work === "none" || p.work === "jobseeker" || has(p, "income_drop"))
      ? "収入が少なく、無職・求職中または収入が大きく減っています" : null,
    url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/seikatsuhogo/seikatuhogo/index.html",
    apply: "お住まいの地域の福祉事務所"
  },

  // ---------- 都道府県の例（ここに自治体データを足していく） ----------
  {
    id: "tokyo-018", level: "東京都", category: "子育て",
    name: "018サポート",
    amount: "0〜18歳の子ども1人につき 月5,000円（年6万円）",
    summary: "東京都に住む0〜18歳の子どもへの給付。所得制限なし。",
    match: p => p.pref === "東京都" && kidsUnder18(p) > 0 ? "東京都在住で18歳以下のお子さんがいます" : null,
    url: "https://018support.metro.tokyo.lg.jp/",
    apply: "オンライン申請（東京都）"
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

  // ---------- 名古屋市 ----------
  {
    id: "nagoya-kodomo-iryou", level: "名古屋市", category: "医療",
    name: "子ども医療費助成",
    amount: "18歳の年度末まで、通院・入院の自己負担が無料",
    summary: "健康保険に入っている子どもの医療費の自己負担分を市が助成。所得制限なし。",
    match: p => inNagoya(p) && kidsUnder18(p) > 0 ? "名古屋市在住で18歳以下のお子さんがいます" : null,
    url: "https://www.city.nagoya.jp/kodomo/kosodate/1008992/1009002/1009009.html",
    apply: "区役所 保険年金課（出生届・転入時に手続き）"
  },
  {
    id: "nagoya-hoikuryou-tashi", level: "名古屋市", category: "子育て",
    name: "保育料の多子軽減（0〜2歳）",
    amount: "保育所等の0〜2歳クラス：第2子は半額、第3子以降は無料",
    summary: "保育所・認定こども園に通う0〜2歳児の保育料を、きょうだいの人数に応じて軽減。",
    match: p => inNagoya(p) && p.kids.k0_2 > 0 && allKids(p) >= 2
      ? "名古屋市在住で、0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: "https://kodomokosodate.city.nagoya.jp/firstuse/cost/index.html",
    apply: "区役所 民生子ども課"
  },
  {
    id: "nagoya-hitorioya-iryou", level: "名古屋市", category: "ひとり親",
    name: "ひとり親家庭等医療費助成",
    amount: "親と子の医療費の自己負担分を助成",
    summary: "ひとり親家庭の親子が受診したときの自己負担を助成。所得制限あり。",
    match: p => inNagoya(p) && p.family === "single_parent" && !incomeIn(p, "u900", "o900")
      ? "名古屋市在住のひとり親家庭です" : null,
    url: "https://www.city.nagoya.jp/kodomo/hitorioya/1009392/1009393.html",
    apply: "区役所 保険年金課"
  },
  {
    id: "nagoya-manabi", level: "名古屋市", category: "教育",
    name: "未来まなび応援金（就学援助）",
    amount: "学用品費・給食費・修学旅行費・入学準備金などを援助",
    summary: "小中学生がいて、世帯の所得が基準以下の家庭へ（例：4人世帯で総所得420万円以下）。児童扶養手当の受給世帯も対象。",
    match: p => inNagoya(p) && (p.kids.elem + p.kids.jhs + p.kids.k3_5 > 0)
      && (incomeIn(p, "u270", "u380", "u600") || p.family === "single_parent")
      ? "名古屋市在住で、小中学生（または入学前）のお子さんがいて、所得が基準内の可能性があります" : null,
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
  }
];
