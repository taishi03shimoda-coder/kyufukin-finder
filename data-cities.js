// 政令指定都市・中核市などの独自制度（名古屋市は data-aichi.js、東京23区は data-tokyo.js）。
// 2026年12月に各市の公式ページで確認。横浜・相模原・岡山・熊本は、国の基準を超える
// 市独自の保育料軽減や現金給付が確認できなかったため未掲載（全国共通の案内が出る）。
// ※金額・条件は年度で変わるため、公式ページで確認してから更新すること。

// 市区町村欄が「大阪市北区」「札幌市」などで始まるかで判定（「東大阪市」を大阪市と誤認しない）
const cityIs = (p, pref, city) => p.pref === pref && p.city.startsWith(city);
const hasSiblingUnder3 = p => p.kids.k0_2 > 0 && allKids(p) >= 2;

// 保育料の市独自軽減。全国共通の「保育料のきょうだい軽減」を置き換える
const cityHoiku = (id, pref, city, amount, summary, url, cond = hasSiblingUnder3) => ({
  id, level: city, category: "子育て", covers: "hoiku-tashi",
  name: `保育料の軽減（${city}独自）`,
  amount, summary,
  match: p => cityIs(p, pref, city) && cond(p)
    ? `${city}在住で、0〜2歳のお子さん${cond === hasSiblingUnder3 ? "を含めて子どもが2人以上います" : "がいます"}` : null,
  url,
  apply: `${city}の保育担当（認可施設は原則申請不要）`
});

PROGRAMS.push(
  cityHoiku("sapporo-hoiku", "北海道", "札幌市",
    "0〜2歳の第2子以降の保育料が無料（所得制限なし）",
    "上の子の年齢や保育園の利用の有無にかかわらず、2人目以降は無料。副食費もかかりません。",
    "https://kosodate.city.sapporo.jp/mokuteki/azukeru/hoiku/ninka/941/846.html"),
  cityHoiku("sendai-hoiku", "宮城県", "仙台市",
    "0〜2歳の第2子以降の保育料が無料（2026年9月から、所得制限なし）",
    "生計が同じ子を年齢の高い順に数えて2人目以降が対象。認可外は3か月ごとに市へ請求。",
    "https://www.city.sendai.jp/nintechosa/kurashi/kenkotofukushi/kosodate/hoikuryo_r08.html"),
  cityHoiku("saitama-hoiku", "埼玉県", "さいたま市",
    "0〜2歳の第2子は原則半額、第3子以降は無料",
    "2026年9月から、第1子の在園状況や年齢にかかわらず第2子が半額に。",
    "https://www.city.saitama.lg.jp/003/001/015/001/p042312.html"),
  cityHoiku("chiba-hoiku", "千葉県", "千葉市",
    "0〜2歳の第2子は半額、第3子以降は無料（所得・きょうだいの年齢を問わず）",
    "2025年9月から、上の子が小学生以上でも数えるように拡充。",
    "https://www.city.chiba.jp/kodomomirai/yojikyoiku/unei/hoikuryou29.html"),
  cityHoiku("kawasaki-hoiku", "神奈川県", "川崎市",
    "0〜2歳の第2子は半額、第3子以降は無料（きょうだいの年齢・利用施設を問わず）",
    "保護者と生計が同じ子を数えます。延長保育料や主食代などは対象外。",
    "https://www.city.kawasaki.jp/450/page/0000154113.html"),
  cityHoiku("niigata-hoiku", "新潟県", "新潟市",
    "第2子は保育料が4分の1（同時在園の場合）、第3子以降は無料（高校生までのきょうだいを数える）",
    "国の基準（第2子半額）より手厚い新潟市独自の軽減。",
    "https://www.city.niigata.lg.jp/kosodate/ninshin/life_stage/azuketai/hoiku_sanntei.html"),
  cityHoiku("shizuoka-hoiku", "静岡県", "静岡市",
    "0〜2歳の第2子以降の保育料が無料（所得・きょうだいの就学状況を問わず）",
    "認可外・企業主導型保育を使う第2子以降にも月最大1.9万円の助成があります。",
    "https://www.city.shizuoka.lg.jp/s5783/s002038.html"),
  cityHoiku("hamamatsu-hoiku", "静岡県", "浜松市",
    "0〜2歳の第2子は半額、第3子以降は無料（きょうだいの年齢・所得を問わず）",
    "2024年9月から、きょうだいの数え方の年齢制限をなくした浜松市独自の軽減。",
    "https://www.city.hamamatsu.shizuoka.jp/koho2/square/room/opinion/kosodate/2025-4284.html"),
  cityHoiku("kyoto-hoiku", "京都府", "京都市",
    "認可保育施設の第2子以降の保育料が無料（所得・同時入所を問わず、手続き不要）",
    "2026年4月からは、私立幼稚園に通う第2子以降の2歳児の保育料も上限内で無償化。",
    "https://www.city.kyoto.lg.jp/hagukumi/page/0000179571.html"),
  cityHoiku("osaka-city-hoiku", "大阪府", "大阪市",
    "認可保育所等の保育料が無料（第2子以降は2024年9月から、第1子も2026年9月から）",
    "2026年9月からは、大阪市の認可保育所などを使うすべての子どもの保育料が無償に。",
    "https://www.city.osaka.lg.jp/kodomo/page/0000349320.html",
    p => p.kids.k0_2 > 0),
  cityHoiku("sakai-hoiku", "大阪府", "堺市",
    "0〜2歳の第2子以降の保育料が無料（所得・上の子の年齢を問わず）",
    "認可外保育施設を使う第2子以降の0〜2歳児にも助成があります。",
    "https://www.city.sakai.lg.jp/kosodate/hughug/hoiku/hoikuryou/2019tashikeigen.html"),
  cityHoiku("kobe-hoiku", "兵庫県", "神戸市",
    "0〜2歳の第2子は半額、第3子以降は無料（所得制限なし、きょうだいの年齢を問わず）",
    "最年長の子から数えて2人目が半額、3人目以降が無料。一時保育の利用料も対象。",
    "https://www.city.kobe.lg.jp/a65174/kosodate/shien/shinseido/riyomoshikomi/riyoshafutangaku.html"),
  cityHoiku("hiroshima-hoiku", "広島県", "広島市",
    "第2子は保育料半額、第3子以降は保育料と副食費が無料（きょうだいの年齢を問わず）",
    "2024年11月から、保育所等の利用状況にかかわらず生計が同じきょうだいを数えるように拡充。",
    "https://www.city.hiroshima.lg.jp/living/kosodate/1021251/1025850/1003484.html"),
  cityHoiku("kitakyushu-hoiku", "福岡県", "北九州市",
    "第2子以降の保育料が無料（きょうだいの年齢・施設の種類を問わず）",
    "2026年度からは保護者の就労状況や施設の種別を問わず、定期的に通う第2子以降が対象に。",
    "https://www.city.kitakyushu.lg.jp/contents/28800072.html"),
  cityHoiku("fukuoka-city-hoiku", "福岡県", "福岡市",
    "0〜2歳の第2子以降の保育料が無料（所得・きょうだいの年齢を問わず。認可外も対象）",
    "認可外・企業主導型は、多子世帯利用給付の認定を受けて市に請求します。",
    "https://www.city.fukuoka.lg.jp/kodomo-mirai/hoiku/child/005_2_2.html"),

  // ---------- 中核市など（人口の多い順に、独自制度が確認できた市） ----------
  cityHoiku("funabashi-hoiku", "千葉県", "船橋市",
    "第2子は保育料半額、第3子以降は無料（きょうだいの年齢・在園の有無を問わず）",
    "国の基準では数えない、小学生以上の上の子も含めて数える船橋市独自の軽減。",
    "https://www.city.funabashi.lg.jp/kodomo/hoiku/002/p004538.html"),
  cityHoiku("utsunomiya-hoiku", "栃木県", "宇都宮市",
    "0〜2歳の第2子以降の保育料が無料（所得制限なし）",
    "同じ世帯で2人以上の子どもを育てていれば対象。一時預かりなどの第2子以降の利用料補助もあります。",
    "https://www.city.utsunomiya.lg.jp/kosodate/kosodate/miyakosodate/nenrei/1024242/1024255.html"),
  cityHoiku("higashiosaka-hoiku", "大阪府", "東大阪市",
    "2歳児クラスの保育料が無料（2026年4月から、所得制限なし）。2027年4月から1歳児クラスも対象の予定",
    "市の独自施策。市民税の申告がない場合などは対象にならないことがあります。",
    "https://www.city.higashiosaka.lg.jp/kosodate/0000002880.html",
    p => p.kids.k0_2 > 0),
  cityHoiku("ichikawa-hoiku", "千葉県", "市川市",
    "保育施設などの保育料が第1子から無料（2026年9月から、所得制限なし）",
    "2023年からの第2子以降の無償化を、第1子にも拡大。市外の施設に通う場合も対象。",
    "https://www.city.ichikawa.lg.jp/site/kohoichikawa/72209.html",
    p => p.kids.k0_2 > 0),
  cityHoiku("oita-hoiku", "大分県", "大分市",
    "3歳未満の第2子以降の保育料が無料（大分にこにこ保育支援事業）",
    "市の独自制度。認定申請書の内容で判断するため別の申請は不要。認可外を使う第2子以降の3歳未満児にも月3.5万円までの助成があります。",
    "https://www.city.oita.oita.jp/o253/kosodate/hoiku/2026hoikuryou.html"),
  cityHoiku("fukuyama-hoiku", "広島県", "福山市",
    "0〜2歳の第2子以降の保育料が無料（所得・きょうだいの年齢を問わず）",
    "同じ生計の子のうち最年長を第1子として数えます。認可外などを使う第2子以降にも月最大4.57万円の給付があります。",
    "https://www.city.fukuyama.hiroshima.jp/soshiki/hoikushisetsu/326243.html"),
  {
    id: "ichikawa-kodomo-teate", level: "市川市", category: "子育て",
    name: "市川こども手当",
    amount: "保育園・幼稚園などに通っていない子ども1人につき 月15,000円（2026年9月から）",
    summary: "在宅で子育てする家庭への市独自の手当。保育料無償化の対象にならない子どもが対象です。",
    match: p => cityIs(p, "千葉県", "市川市") && p.kids.k0_2 > 0
      ? "市川市在住で、0〜2歳のお子さんがいます（保育園などに通っていない場合）" : null,
    url: "https://www.city.ichikawa.lg.jp/site/kohoichikawa/72209.html",
    apply: "市川市 子育て給付課"
  },

  {
    id: "osaka-city-juku", level: "大阪市", category: "教育",
    name: "大阪市習い事・塾代助成事業",
    amount: "子ども1人 月1万円まで（所得制限なし）",
    summary: "学習塾・家庭教師・スポーツや文化教室などの費用を助成。2026年度からデジタルクーポン方式。毎年度の申請が必要です。",
    match: p => cityIs(p, "大阪府", "大阪市") && (p.kids.elem > 0 || p.kids.jhs > 0)
      ? "大阪市在住で、小学生・中学生のお子さんがいます（小学5年〜中学3年が対象）" : null,
    url: "https://www.city.osaka.lg.jp/hodoshiryo/kodomo/0000666309.html",
    apply: "オンライン申請（大阪市）"
  }
);
