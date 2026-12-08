// 制度データ。後で Supabase などの DB に移せるよう、条件判定以外は素のデータにしている。
// match(p) は該当すれば「該当理由」の文字列を、しなければ null を返す。
// p（回答）: pref, city, age, family, pregnant, kids{k0_2,k3_5,elem,jhs,hs,univ}, work, income, housing, flags[]
// ※金額・条件は制度改正で変わるため、必ず公式ページで最終確認すること。

const PREFS = ["北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県","茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県","新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県","徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"];

// 都道府県が一つに決まる主な市区町村（都道府県を選ばずに市区町村だけ書いたときに使う）
const CITY_PREF = {
  "札幌市": "北海道", "仙台市": "宮城県", "さいたま市": "埼玉県", "千葉市": "千葉県", "横浜市": "神奈川県",
  "川崎市": "神奈川県", "相模原市": "神奈川県", "新潟市": "新潟県", "静岡市": "静岡県", "浜松市": "静岡県",
  "名古屋市": "愛知県", "京都市": "京都府", "大阪市": "大阪府", "堺市": "大阪府", "神戸市": "兵庫県",
  "岡山市": "岡山県", "広島市": "広島県", "北九州市": "福岡県", "福岡市": "福岡県", "熊本市": "熊本県",
  "豊田市": "愛知県", "岡崎市": "愛知県", "一宮市": "愛知県", "豊橋市": "愛知県", "春日井市": "愛知県",
  "安城市": "愛知県", "豊川市": "愛知県", "西尾市": "愛知県", "刈谷市": "愛知県", "小牧市": "愛知県",
  "川口市": "埼玉県", "船橋市": "千葉県", "鹿児島市": "鹿児島県", "八王子市": "東京都", "姫路市": "兵庫県",
  "宇都宮市": "栃木県", "松山市": "愛媛県", "東大阪市": "大阪府", "松戸市": "千葉県", "市川市": "千葉県",
  "西宮市": "兵庫県", "倉敷市": "岡山県", "大分市": "大分県", "金沢市": "石川県", "福山市": "広島県",
  "町田市": "東京都", "藤沢市": "神奈川県", "柏市": "千葉県", "豊中市": "大阪府", "高松市": "香川県",
  "富山市": "富山県", "長崎市": "長崎県", "岐阜市": "岐阜県", "横須賀市": "神奈川県", "枚方市": "大阪府",
  "宮崎市": "宮崎県", "那覇市": "沖縄県", "吹田市": "大阪府", "長野市": "長野県", "和歌山市": "和歌山県", "奈良市": "奈良県",
  "川越市": "埼玉県", "所沢市": "埼玉県", "越谷市": "埼玉県", "前橋市": "群馬県", "高崎市": "群馬県",
  "旭川市": "北海道", "秋田市": "秋田県", "大津市": "滋賀県",
  "尼崎市": "兵庫県", "明石市": "兵庫県", "郡山市": "福島県", "いわき市": "福島県", "久留米市": "福岡県",
  "高知市": "高知県", "函館市": "北海道", "茨木市": "大阪府", "八尾市": "大阪府", "四日市市": "三重県",
  "福島市": "福島県", "青森市": "青森県", "山形市": "山形県", "水戸市": "茨城県", "下関市": "山口県", "佐世保市": "長崎県",
  "宝塚市": "兵庫県", "加古川市": "兵庫県", "松本市": "長野県", "佐賀市": "佐賀県", "徳島市": "徳島県",
  "福井市": "福井県", "松江市": "島根県", "山口市": "山口県", "鳥取市": "鳥取県", "甲府市": "山梨県",
  "盛岡市": "岩手県", "津市": "三重県",
  // 「港区」「中央区」「北区」などは東京以外の市にもあるので入れない
  "千代田区": "東京都", "新宿区": "東京都", "文京区": "東京都",
  "台東区": "東京都", "墨田区": "東京都", "江東区": "東京都", "品川区": "東京都", "目黒区": "東京都",
  "大田区": "東京都", "世田谷区": "東京都", "渋谷区": "東京都", "中野区": "東京都", "杉並区": "東京都",
  "豊島区": "東京都", "荒川区": "東京都", "板橋区": "東京都", "練馬区": "東京都", "足立区": "東京都",
  "葛飾区": "東京都", "江戸川区": "東京都"
};

const kidsUnder18 = p => p.kids.k0_2 + p.kids.k3_5 + p.kids.elem + p.kids.jhs + p.kids.hs;
const allKids = p => kidsUnder18(p) + p.kids.univ;
const has = (p, f) => p.flags.includes(f);
const lowIncome = p => p.income === "u270";
// みらいエコ住宅: 子育て世帯か若者夫婦世帯（どちらかが39歳以下）なら長期優良・ZEH水準も対象
const miraiFamily = p => kidsUnder18(p) > 0 || (p.family === "couple" || has(p, "newlywed")) && p.age <= 39;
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
    id: "kyushoku", level: "国", category: "教育",
    name: "学校給食費の負担軽減（公立小学校）",
    amount: p => "児童1人 月5,200円を基準に給食費を国が支援（年11か月分＝年57,200円）" + (p.kids.elem > 1 ? `。小学生${p.kids.elem}人で年約${(5.72 * p.kids.elem).toFixed(1)}万円分` : ""),
    summary: "2026年4月から、公立小学校（義務教育学校前期課程・特別支援学校小学部を含む）の給食の食材費を国が自治体に支援しています。保護者の手続きは原則不要。給食費が基準額を超える自治体では差額の負担が残る場合があります。中学校の給食費は自治体の独自施策です。",
    match: p => p.kids.elem > 0 ? "小学生のお子さんがいます（公立小学校の場合）" : null,
    url: "https://www.mext.go.jp/a_menu/sports/syokuiku/kyu-lighten.html",
    apply: "手続き不要（お住まいの自治体・学校が実施）"
  },
  {
    id: "koukou", level: "国", category: "教育",
    name: "高等学校等就学支援金（高校の授業料支援）",
    amount: "公立 年11.88万円、私立（全日制）は上限 年45.72万円まで支給",
    summary: "高校生の授業料を国が支援。2026年4月から所得制限がなくなり、私立の上限も引き上げられました（2026年3月以前からの在校生は経過措置で所得に応じた額）。",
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
    amount: "子1人 月最大48,050円、2人目以降1人につき最大11,350円加算（2026年4月から・所得で変動）",
    summary: "ひとり親家庭などの生活の安定のための手当。",
    match: p => p.family === "single_parent" && kidsUnder18(p) > 0 && p.income !== "o900"
      ? "ひとり親で18歳以下のお子さんがいます" : null,
    url: "https://www.cfa.go.jp/policies/hitori-oya/fuyou-teate/",
    apply: "お住まいの市区町村"
  },
  // ---------- 障害・医療・介護 ----------
  {
    id: "koutou-kunren", level: "国", category: "ひとり親",
    name: "高等職業訓練促進給付金",
    amount: "訓練中 月10万円（住民税課税世帯は月7万500円）、最後の1年は月4万円増額＋修了時一時金",
    summary: "ひとり親が看護師・介護福祉士・保育士・理学療法士などの資格を取るため、6か月以上養成機関に通う間の生活費を支援します。児童扶養手当を受けている（または同等の所得水準の）方が対象。受講前に市区町村への相談が必要です。",
    match: p => p.family === "single_parent" && kidsUnder18(p) > 0 && p.income !== "o900"
      ? "ひとり親で、18歳未満のお子さんがいます（資格取得をめざす場合）" : null,
    url: "https://www.cfa.go.jp/policies/hitori-oya/syokugyou-kunren",
    apply: "お住まいの市区町村（ひとり親支援の窓口）"
  },
  {
    id: "tokubetsu-jidou", level: "国", category: "障害",
    name: "特別児童扶養手当",
    amount: "1級 月58,450円／2級 月38,930円（2026年4月から）",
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
    id: "shoubyou-teate", level: "国", category: "医療",
    name: "傷病手当金",
    amount: "1日あたり 標準報酬日額の約3分の2（給与のおよそ3分の2）、通算1年6か月まで",
    summary: "会社の健康保険（協会けんぽ・健保組合・共済）に入っている人が、病気やけがで4日以上仕事を休み、給与が出ないときに受け取れます。国民健康保険には原則ありません。",
    match: p => has(p, "medical") && ["emp_ins", "emp_noins"].includes(p.work)
      ? "勤め先の健康保険に入っていて、医療費がかかっています（病気やけがで休む場合）" : null,
    url: "https://www.kyoukaikenpo.or.jp/benefit/injury_and_sickness_allowance/index.html",
    apply: "加入している健康保険（勤務先経由）"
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
    id: "kougaku-kaigo", level: "国", category: "介護",
    name: "高額介護サービス費",
    amount: "介護サービスの自己負担が月の上限（一般的な課税世帯は世帯44,400円、住民税非課税世帯は24,600円など）を超えた分を払い戻し",
    summary: "介護保険サービスの1か月の利用者負担が上限を超えたとき、超えた分が戻ります。医療費と合わせて高額になった場合は「高額医療・高額介護合算制度」もあります。初回は市区町村への申請が必要です。",
    match: p => has(p, "care") ? "家族を介護しています（介護保険サービスを使っている場合）" : null,
    url: "https://www.kaigokensaku.mhlw.go.jp/commentary/fee.html",
    apply: "介護を受けている方がお住まいの市区町村"
  },
  {
    id: "shougai-nenkin", level: "国", category: "障害",
    name: "障害年金（障害基礎年金・障害厚生年金）",
    amount: "障害基礎年金 1級 年1,059,125円／2級 年847,300円（2026年度・昭和31年4月2日以後生まれ）＋子の加算。会社員等だった方は障害厚生年金も",
    summary: "病気やけがで生活や仕事に支障がある20歳以上〜65歳未満の方へ（初診日の年齢・保険料の納付要件あり）。身体障害だけでなく、うつ病・統合失調症・発達障害・がん・糖尿病なども対象になりえます。",
    match: p => has(p, "disability") ? "障害のあるご家族がいます（20歳以上の方が対象）" : null,
    url: "https://www.nenkin.go.jp/service/jukyu/seido/shougainenkin/jukyu-yoken/20150514.html",
    apply: "年金事務所・市区町村の国民年金窓口"
  },
  {
    id: "tokubetsu-shougaisha", level: "国", category: "障害",
    name: "特別障害者手当",
    amount: "月30,450円（2026年4月から）",
    summary: "著しく重度の障害があり、日常生活で常に特別な介護が必要な在宅の20歳以上の方へ。障害年金と併せて受け取れます。本人・扶養義務者の所得制限あり。",
    match: p => has(p, "disability") && has(p, "care")
      ? "障害のあるご家族を介護しています（重度で常に介護が必要な20歳以上の方が対象）" : null,
    url: "https://www.mhlw.go.jp/bunya/shougaihoken/jidou/tokubetsu.html",
    apply: "お住まいの市区町村"
  },
  {
    id: "kaigo-jutaku", level: "国", category: "介護",
    name: "介護保険の住宅改修費",
    amount: "工事費20万円まで、その9割（最大18万円。所得により8割・7割）",
    summary: "要支援・要介護の認定を受けた方の自宅で、手すりの取付け・段差の解消・滑りにくい床・引き戸への交換・洋式便器への交換などをするときに。原則、着工前に市区町村への事前申請が必要です（ケアマネジャーに相談）。",
    match: p => has(p, "care") ? "家族を介護しています（要支援・要介護の認定がある場合）" : null,
    url: "https://www.mhlw.go.jp/content/12300000/001016043.pdf",
    apply: "介護を受けている方がお住まいの市区町村"
  },
  {
    id: "jiritsu-shien", level: "国", category: "障害",
    name: "自立支援医療（精神通院医療・更生医療・育成医療）",
    amount: "医療費の自己負担が原則1割に。さらに所得に応じた月の上限額あり",
    summary: "うつ病などで継続して通院している人（精神通院医療）や、身体障害を軽くする手術などを受ける人（更生医療・18歳未満は育成医療）の医療費を軽くします。受給者証の有効期間は原則1年です。",
    match: p => has(p, "disability") || has(p, "medical")
      ? (has(p, "disability") ? "障害のあるご家族がいます" : "医療費が高額です（精神科への通院などが続いている場合）") : null,
    url: "https://www.mhlw.go.jp/bunya/shougaihoken/jiritsushienhou04/",
    apply: "お住まいの市区町村"
  },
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
    id: "saishushoku", level: "国", category: "仕事",
    name: "再就職手当",
    amount: "基本手当日額 × 支給残日数 × 60〜70%（例：日額4,000円・残り90日で約25万円）",
    summary: "失業手当（基本手当）の受給資格がある人が、支給日数を3分の1以上残して安定した仕事に就いたときにまとめて受け取れます。残り日数が3分の2以上なら70%、3分の1以上なら60%。就職日の翌日から1か月以内に申請が必要です。",
    match: p => p.work === "jobseeker" && p.age < 65 ? "求職中です（失業手当の受給資格があれば対象）" : null,
    url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_stepup.html",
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
    id: "kyouiku-kunren", level: "国", category: "仕事",
    name: "教育訓練給付金",
    amount: "受講費用の20%（上限10万円）〜最大80%（専門実践：年最大64万円、最長3年で192万円）",
    summary: "雇用保険に入っている（または離職後1年以内の）人が、厚生労働大臣指定の講座（資格・語学・ITなど）を修了すると費用の一部が戻ります。初めて使う場合は雇用保険の加入期間が原則1年以上（専門実践は2年以上）必要です。受講前にハローワークでの手続きが必要な講座もあります。",
    match: p => ["emp_ins", "jobseeker"].includes(p.work) && p.age < 65
      ? (p.work === "jobseeker" ? "最近離職して求職中です（離職後1年以内なら対象）" : "雇用保険に加入しています") : null,
    url: "https://www.hellowork.mhlw.go.jp/insurance/insurance_education.html",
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
    id: "mirai-eco", level: "国", category: "住まい",
    name: "みらいエコ住宅2026事業（新築の補助）",
    amount: p => miraiFamily(p)
      ? "GX志向型住宅 1戸110万円（寒冷地等125万円）、長期優良住宅 75万円（同80万円）、ZEH水準住宅 35万円（同40万円）"
      : "GX志向型住宅 1戸110万円（寒冷地等125万円）",
    summary: p => "省エネ性能の高い新築住宅を建てる・買う人へ。申請は施主ではなく、登録された住宅事業者（工務店・販売会社）が行います。"
      + (miraiFamily(p)
        ? "子育て世帯（2025年4月1日時点で18歳未満の子がいる）や若者夫婦世帯（夫婦どちらかが39歳以下）は、長期優良住宅・ZEH水準住宅も対象です。"
        : "長期優良住宅・ZEH水準住宅は子育て世帯・若者夫婦世帯に限られ、それ以外の世帯はGX志向型住宅のみが対象です。")
      + "受付は2026年12月31日までですが、予算上限に達し次第終了します（12月8日時点でGX志向型は予算の約8割が申請済み、ZEH水準の注文住宅は9月30日で受付終了）。2027年度の後継事業は予算要求の段階で、まだ正式発表はありません。",
    match: p => p.housing === "buying"
      ? (kidsUnder18(p) > 0 ? "家を建てる・買う予定で、18歳未満の子どもがいます"
        : (p.family === "couple" || has(p, "newlywed")) && p.age <= 39 ? "家を建てる・買う予定で、39歳以下の夫婦世帯です"
        : "家を建てる・買う予定です（GX志向型住宅が対象）") : null,
    url: "https://mirai-eco2026.mlit.go.jp/",
    apply: "契約する住宅事業者（工務店・ハウスメーカー・販売会社）"
  },
  {
    id: "shoene-reform", level: "国", category: "住まい",
    name: "住宅省エネ2026キャンペーン（持ち家のリフォーム補助）",
    amount: "窓・ドアの断熱改修 最大100万円/戸、高効率給湯器 7〜17万円/台（エコキュート最大10万円・ハイブリッド12万円・エネファーム17万円）、断熱リフォーム 上限40〜100万円/戸（築年数・工事内容による）",
    summary: "持ち家の省エネリフォームに使える国の3つの補助金です。世帯の年齢や子どもの有無は問いません。"
      + "先進的窓リノベ2026（内窓・窓交換・ドア交換）、給湯省エネ2026（エコキュート等への交換）、みらいエコ住宅2026のリフォーム（平成28年以前に建てた家の断熱改修。上限は築年数と工事内容で40〜100万円）は併用できる場合があります。"
      + "申請は本人ではなく、登録された工事業者が行います。受付は遅くとも2026年12月31日までで、予算上限に達し次第終了します（予約受付は11月16日で終了）。これから契約する工事は間に合わない可能性が高く、2027年度の後継事業はまだ正式発表されていません。",
    match: p => p.housing === "own" ? "持ち家に住んでいます" : null,
    url: "https://jutaku-shoene2026.mlit.go.jp/",
    apply: "登録された工事業者（リフォーム会社・給湯器の販売店など）"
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
    id: "sanzen-sango", level: "国", category: "出産",
    name: "産前産後期間の国民年金保険料免除",
    amount: "出産予定月の前月から4か月分（多胎は6か月分）の国民年金保険料が免除",
    summary: "自営業・フリーランス・学生・無職などで国民年金に自分で加入している（第1号被保険者）人が出産するときに。免除された期間も保険料を納めたものとして年金額に反映されます。出産予定日の6か月前から届け出できます。国民健康保険料も同じ期間について減額されます（市区町村に届出）。",
    match: p => p.pregnant && ["self", "student", "jobseeker", "none", "emp_noins"].includes(p.work)
      ? "出産予定で、国民年金に自分で加入している可能性があります（会社員の扶養に入っている場合は対象外）" : null,
    url: "https://www.nenkin.go.jp/service/kokunen/menjo/20180810.html",
    apply: "お住まいの市区町村の国民年金窓口"
  },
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
    amount: "月 最大5,620円（2026年度。保険料納付期間などで変動）",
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

  // ---------- 全国の市区町村がほぼ共通で行っている制度 ----------
  // level「市区町村」= 内容は自治体ごとに違う。自治体の具体データがあれば covers でこちらを置き換える。
  {
    id: "kodomo-iryou", level: "市区町村", category: "医療",
    name: "子ども医療費助成",
    amount: "子どもの通院・入院の自己負担を助成（多くの自治体で中学生〜18歳まで、無料または少額）",
    summary: "全国すべての市区町村にある制度。対象年齢・自己負担・所得制限は自治体ごとに違います。",
    match: p => kidsUnder18(p) > 0 ? "18歳以下のお子さんがいます" : null,
    url: p => searchUrl(p, "子ども医療費助成"),
    apply: "市区町村の子育て・医療の窓口（出生届・転入時に手続き）"
  },
  {
    id: "ninpu-kenshin", level: "市区町村", category: "出産",
    name: "妊婦健康診査の費用助成",
    amount: "妊婦健診 14回分程度の受診券（自治体ごとに上限額あり）",
    summary: "妊娠届を出すと母子健康手帳と一緒に受診券がもらえます。",
    match: p => p.pregnant ? "妊娠中・出産予定とのことです" : null,
    url: p => searchUrl(p, "妊婦健康診査 助成"),
    apply: "市区町村の母子保健の窓口"
  },
  {
    id: "sango-care", level: "市区町村", category: "出産",
    name: "産後ケア事業",
    amount: "出産後の宿泊・日帰りケアや訪問ケアを少ない自己負担で利用",
    summary: "産後の体調や育児の不安を助産師などが支えるサービス。利用料の多くを自治体が負担します。",
    match: p => p.pregnant || p.kids.k0_2 > 0 ? "出産予定、または0〜2歳のお子さんがいます" : null,
    url: p => searchUrl(p, "産後ケア事業"),
    apply: "市区町村の母子保健の窓口"
  },
  {
    id: "hoiku-tashi", level: "市区町村", category: "子育て",
    name: "保育料のきょうだい軽減",
    amount: "0〜2歳の保育料：第2子は半額、第3子以降は無料が基本（自治体によっては第2子から無料）",
    summary: "保育園などに通うきょうだいがいる世帯の保育料を軽減。数え方や上乗せは自治体ごとに違います。",
    match: p => p.kids.k0_2 > 0 && allKids(p) >= 2 ? "0〜2歳のお子さんを含めて子どもが2人以上います" : null,
    url: p => searchUrl(p, "保育料 第2子 軽減"),
    apply: "市区町村の保育担当"
  },
  {
    id: "shuugaku-enjo", level: "市区町村", category: "教育",
    name: "就学援助",
    amount: "学用品費・給食費・修学旅行費・入学準備金などを援助",
    summary: "小中学生がいて所得が一定以下の家庭へ。児童扶養手当を受けている世帯は多くの自治体で対象です。",
    match: p => (p.kids.elem + p.kids.jhs > 0) && (incomeIn(p, "u270", "u380") || p.family === "single_parent"
      || (p.income === "u600" && allKids(p) >= 2))
      ? "小中学生のお子さんがいて、所得が基準内の可能性があります" : null,
    url: p => searchUrl(p, "就学援助"),
    apply: "在籍する学校または教育委員会"
  },
  {
    id: "hitorioya-iryou", level: "市区町村", category: "ひとり親",
    name: "ひとり親家庭等医療費助成",
    amount: "親と子の医療費の自己負担分を助成",
    summary: "ひとり親家庭の親子が受診したときの自己負担を助成。所得制限あり。",
    match: p => p.family === "single_parent" && !incomeIn(p, "u900", "o900") ? "ひとり親家庭です" : null,
    url: p => searchUrl(p, "ひとり親家庭等医療費助成"),
    apply: "市区町村の医療・福祉の窓口"
  },
  {
    id: "shougai-iryou", level: "市区町村", category: "障害",
    name: "障害者医療費助成",
    amount: "重度の障害がある方の医療費の自己負担を助成",
    summary: "身体障害者手帳・療育手帳・精神障害者保健福祉手帳の等級などで対象が決まります。",
    match: p => has(p, "disability") ? "障害のあるご家族がいます" : null,
    url: p => searchUrl(p, "障害者医療費助成"),
    apply: "市区町村の障害福祉の窓口"
  },
  {
    id: "bukka-kyufu", level: "市区町村", category: "生活",
    name: "物価高騰対策の給付金（自治体ごと）",
    amount: "自治体により 1世帯1万円・1人1万円など",
    summary: "2026年12月時点で、国による全国一律の現金給付は決まっていません。代わりに国の交付金を使って、住民税非課税世帯や子育て世帯へ独自に給付している市区町村があります。対象・金額・申請期限は自治体ごとに違い、年末で締め切るところもあるので、お住まいの自治体の情報を確認してください。",
    match: p => lowIncome(p) ? "収入が少ない世帯です（住民税非課税世帯向けの給付がある自治体があります）"
      : kidsUnder18(p) > 0 && incomeIn(p, "u380") ? "子育て世帯です（子育て世帯向けの独自給付がある自治体があります）" : null,
    url: p => searchUrl(p, "物価高騰 給付金"),
    apply: "お住まいの市区町村"
  },
  {
    id: "kokuho-genmen", level: "市区町村", category: "医療",
    name: "国民健康保険料（税）の軽減・減免",
    amount: "所得が低い世帯は保険料の7割・5割・2割を軽減。倒産・解雇で離職した人も大きく軽減",
    summary: "国民健康保険に入っている人で、所得が少ない・会社都合で離職した・収入が急に減った場合。",
    match: p => ["self", "jobseeker", "none", "emp_noins"].includes(p.work) && p.age < 75
      && (lowIncome(p) || p.work === "jobseeker" || has(p, "income_drop"))
      ? "国民健康保険の加入者で、収入が少ない／離職／収入減のようです" : null,
    url: p => searchUrl(p, "国民健康保険 減免"),
    apply: "市区町村の国民健康保険の窓口"
  },
  {
    id: "iju-shienkin", level: "国", category: "移住",
    name: "移住支援金（国・都道府県・市町村）",
    amount: "1世帯 最大100万円（単身は最大60万円）＋18歳未満の子1人につき最大100万円",
    summary: "東京23区に住んでいる・通勤している人が、東京圏の外へ移住して就職・起業などをした場合。対象の市町村が決まっています。",
    match: p => has(p, "iju") ? "東京23区から地方への移住を考えているとのことです" : null,
    url: "https://www.chisou.go.jp/sousei/ijyu_shienkin.html",
    apply: "移住先の市町村"
  }
];

const searchUrl = (p, words) => "https://www.google.com/search?q=" + encodeURIComponent(`${p.pref}${p.city} ${words}`);
