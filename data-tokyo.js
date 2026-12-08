// 東京23区の区独自制度（2026年12月に各区の公式ページで確認）。
// 都の制度（018サポート・0〜2歳の保育料無償化・赤ちゃんファースト・児童育成手当）は data-prefs.js。
// 調べた範囲で、ここにない区は都の制度と全国共通の案内が出る。
// ※金額・条件は年度で変わるため、公式ページで確認してから更新すること。

const inWard = (p, ward) => p.pref === "東京都" && p.city.startsWith(ward);
const birthSoon = p => p.pregnant || p.kids.k0_2 > 0;

PROGRAMS.push(
  {
    id: "chiyoda-chukosei", level: "千代田区", category: "子育て",
    name: "中高生世代応援手当（千代田区）",
    amount: "中学生・高校生年代の子ども1人につき 月15,000円",
    summary: "千代田区独自の手当。年3回（2・6・10月）にまとめて支給。児童手当を区から受けている人は原則申請不要。",
    match: p => inWard(p, "千代田区") && (p.kids.jhs + p.kids.hs > 0) ? "千代田区在住で、中学生・高校生年代のお子さんがいます" : null,
    url: "https://www.city.chiyoda.lg.jp/koho/kosodate/teate/chukosei-oenteate.html",
    apply: "千代田区 子育て推進課（区のポータルサイトからも可）"
  },
  {
    id: "chiyoda-shussanhi", level: "千代田区", category: "出産",
    name: "出産費用助成（千代田区独自）",
    amount: "出産費用が出産育児一時金を上回った自己負担分を、1回の出産につき最大31万円",
    summary: "2025年4月1日以降の出産が対象。出産日以前から区内に住み、申請時点で引き続き1年以上区内に住所があることなどが条件。領収書など支払いの分かる書類が必要なので保管しておいてください。",
    match: p => inWard(p, "千代田区") && birthSoon(p) ? "千代田区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.chiyoda.lg.jp/koho/kosodate/teate/shussanhiyojosei.html",
    apply: "千代田区 子育て推進課",
    official: true
  },
  {
    id: "chuo-tanjou", level: "中央区", category: "出産",
    name: "新生児誕生祝品（中央区）",
    amount: "区内共通買物・食事券 5万円分",
    summary: "出生日に保護者と赤ちゃんがともに中央区に住んでいる家庭へ。",
    match: p => inWard(p, "中央区") && birthSoon(p) ? "中央区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.chuo.lg.jp/a0020/kosodate/shussan/shussanshien/kaimonokenn.html",
    apply: "中央区 子ども子育て支援課"
  },
  {
    id: "minato-shussanhi", level: "港区", category: "出産",
    name: "出産費用助成（港区）",
    amount: "出産費用のうち出産育児一時金を超えた分を、最大31万円（1人出産の場合）",
    summary: "申請時点で1年以上港区に住んでいることなどが条件。出産日から1年以内に申請。",
    match: p => inWard(p, "港区") && birthSoon(p) ? "港区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.minato.tokyo.jp/kodomokyufu/kenko/ninshin/shussan/jose.html",
    apply: "港区 子ども若者支援課"
  },
  {
    id: "setagaya-shussanhi", level: "世田谷区", category: "出産",
    name: "世田谷区出産費助成",
    amount: "出産した子ども1人につき 5万円",
    summary: "世田谷区独自の出産費用の助成。出産の日から1年以内に申請。",
    match: p => inWard(p, "世田谷区") && birthSoon(p) ? "世田谷区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.setagaya.lg.jp/02413/1206.html",
    apply: "世田谷区 子ども家庭課"
  },
  {
    id: "shibuya-happymother", level: "渋谷区", category: "出産",
    name: "ハッピーマザー出産助成金（渋谷区）",
    amount: "出産1回につき 上限10万円",
    summary: "出産日の3か月前から渋谷区に住民登録がある人が対象。LINEでも申請できます。",
    match: p => inWard(p, "渋谷区") && birthSoon(p) ? "渋谷区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.shibuya.tokyo.jp/kodomo/ninshin/ninshin-teate/",
    apply: "渋谷区（出産日から1年以内）"
  },
  {
    id: "shibuya-birthday", level: "渋谷区", category: "子育て",
    name: "バースデーサポート事業（渋谷区）",
    amount: "1歳の誕生日に子ども1人 10万円分のギフトカード（2026年度に1歳を迎える子）",
    summary: "1歳になる子どもがいる家庭への応援。",
    match: p => inWard(p, "渋谷区") && birthSoon(p) ? "渋谷区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.shibuya.tokyo.jp/kodomo/ninshin/ninshin-teate/birthday_support.html",
    apply: "渋谷区"
  },
  {
    id: "nerima-daisanshi", level: "練馬区", category: "出産",
    name: "第3子誕生祝金（練馬区）",
    amount: "第3子以降の子ども1人につき 10万円",
    summary: "出生の1年以上前から練馬区に住んでいて、その後も住み続ける予定の家庭へ。出生日から1年以内に申請。",
    match: p => inWard(p, "練馬区") && ((p.pregnant && allKids(p) >= 2) || (p.kids.k0_2 > 0 && allKids(p) >= 3))
      ? "練馬区在住で、第3子以降の出産予定または誕生があります" : null,
    url: "https://www.city.nerima.tokyo.jp/kosodatekyoiku/shussan/iwaikin.html",
    apply: "練馬区（窓口・郵送・電子申請）"
  },
  {
    id: "adachi-shussanhi", level: "足立区", category: "出産",
    name: "出産費助成事業（足立区）",
    amount: "出産費用と出産育児一時金の差額（自己負担分）を上限10万円",
    summary: "申請時点で1年以上足立区に住んでいることなどが条件。出産日から1年以内に申請。",
    match: p => inWard(p, "足立区") && birthSoon(p) ? "足立区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.adachi.tokyo.jp/oyako/k-kyoiku/kosodate/syussanhi-josei.html",
    apply: "足立区（オンライン申請可）"
  },
  {
    id: "edogawa-nyuji", level: "江戸川区", category: "子育て",
    name: "乳児養育手当（江戸川区）",
    amount: "0歳児1人につき 月13,000円（最大12回）",
    summary: "0歳の赤ちゃんを育てる江戸川区の家庭へ。1歳の誕生日の前日までに申請。",
    match: p => inWard(p, "江戸川区") && birthSoon(p) ? "江戸川区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.edogawa.tokyo.jp/e049/kosodate/kosodate/teateshien/youiku.html",
    apply: "江戸川区 子育て支援課"
  },
  {
    id: "taito-shussanhi", level: "台東区", category: "出産",
    name: "出産費用助成（台東区）",
    amount: "出産した区民に一律5万円",
    summary: "出産日に台東区に住民票がある産婦が対象（妊娠12週以降の流産・死産も対象）。出産後に電子申請し、申請期間は出産日から1年間。期限を過ぎると理由を問わず対象外になります。",
    match: p => inWard(p, "台東区") && birthSoon(p) ? "台東区在住で、出産予定または乳児がいます" : null,
    url: "https://www.city.taito.lg.jp/kosodatekyouiku/kosodate/mokutei/teate_josei/syussanhiyoujyosei.html",
    apply: "台東区（電子申請）",
    official: true
  }
);
