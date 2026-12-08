// 質問ウィザード。各ステップは render() でHTMLを返し、read() で回答を profile に書き込む。
const profile = {
  pref: "", city: "", age: null, family: "", pregnant: false,
  kids: { k0_2: 0, k3_5: 0, elem: 0, jhs: 0, hs: 0, univ: 0 },
  work: "", income: "", housing: "", flags: []
};

const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const radio = (name, opts, cur) => `<div class="options">${opts.map(([v, l]) =>
  `<label><input type="radio" name="${name}" value="${v}" ${cur === v ? "checked" : ""}>${l}</label>`).join("")}</div>`;
// 全角数字（３４）も受け付ける。type=number だと全角入力が空になるので text + この関数で読む
const toInt = v => parseInt(String(v).replace(/[０-９]/g, d => String.fromCharCode(d.charCodeAt(0) - 0xFEE0)).replace(/[^0-9]/g, ""), 10);
const picked = name => document.querySelector(`input[name=${name}]:checked`)?.value;

const KID_LABELS = [["k0_2", "0〜2歳"], ["k3_5", "3歳〜小学校入学前"], ["elem", "小学生"], ["jhs", "中学生"], ["hs", "高校生年代（16〜18歳）"], ["univ", "大学・短大・専門学生"]];

const STEPS = [
  {
    title: "お住まいの都道府県・市区町村は？",
    hint: "自治体ごとの制度を探すのに使います。",
    render: () => `<select id="pref"><option value="">都道府県を選ぶ</option>${PREFS.map(p =>
      `<option ${profile.pref === p ? "selected" : ""}>${p}</option>`).join("")}</select>
      <p></p><input type="text" id="city" placeholder="市区町村（例：横浜市）" value="${esc(profile.city)}">`,
    read: () => {
      profile.pref = pref.value; profile.city = city.value.trim().replace(/\s+/g, "");
      // 「愛知県名古屋市」のように市区町村欄に県名ごと入れた場合は県名を拾う
      // 県名を書いた場合はプルダウンより優先する（選び間違いで別の県の制度が出ないように）
      const found = PREFS.find(x => profile.city.startsWith(x));
      if (found) { profile.pref = found; profile.city = profile.city.slice(found.length); }
      // 「名古屋市」「世田谷区」など、都道府県が一つに決まる市区町村名だけでも進めるようにする
      if (!profile.pref) {
        const known = Object.keys(CITY_PREF).find(c => profile.city.startsWith(c));
        if (known) profile.pref = CITY_PREF[known];
      }
      return !!profile.pref;
    },
    error: "都道府県を選んでください（市区町村欄に「愛知県名古屋市」のように書いてもOKです）"
  },
  {
    title: "あなたの年齢は？",
    hint: "",
    render: () => `<input type="text" id="age" inputmode="numeric" placeholder="例：34" value="${profile.age ?? ""}">`,
    read: () => { const v = toInt(age.value); profile.age = isNaN(v) || v > 120 ? null : v; return profile.age !== null; },
    error: "年齢を数字で入れてください（例：34）"
  },
  {
    title: "世帯の形は？",
    hint: "",
    render: () => radio("family", [["single", "ひとり暮らし"], ["couple", "夫婦・パートナーと暮らしている"], ["single_parent", "ひとり親（子どもと暮らしている）"], ["other", "その他（親と同居など）"]], profile.family),
    read: () => (profile.family = picked("family") || "") !== ""
  },
  {
    title: "あなたかパートナーは妊娠中ですか？",
    hint: "出産予定がある場合は「はい」",
    render: () => radio("preg", [["yes", "はい"], ["no", "いいえ"]], profile.pregnant ? "yes" : (profile._pregAnswered ? "no" : "")),
    read: () => { const v = picked("preg"); if (!v) return false; profile.pregnant = v === "yes"; profile._pregAnswered = true; return true; }
  },
  {
    title: "一緒に暮らすお子さんの人数は？",
    hint: "いなければ全部0のままで大丈夫です。",
    render: () => `<div class="kids">${KID_LABELS.map(([k, l]) =>
      `<span>${l}</span><input type="text" inputmode="numeric" id="kid_${k}" value="${profile.kids[k]}">`).join("")}</div>`,
    read: () => { KID_LABELS.forEach(([k]) => profile.kids[k] = Math.min(15, toInt(document.getElementById("kid_" + k).value) || 0)); return true; }
  },
  {
    title: "あなたの働き方は？",
    hint: "雇用保険に入っているかは給与明細の「雇用保険料」で確認できます。",
    render: () => radio("work", [["emp_ins", "会社員・パートなど（雇用保険あり）"], ["emp_noins", "パート・アルバイトなど（雇用保険なし）"], ["self", "自営業・フリーランス"], ["jobseeker", "最近仕事を辞めて、求職中"], ["student", "学生"], ["none", "働いていない（年金生活・家事など）"]], profile.work),
    read: () => (profile.work = picked("work") || "") !== ""
  },
  {
    title: "世帯全体の年収（税込）は？",
    hint: "だいたいで大丈夫です。",
    render: () => radio("income", [["u270", "約270万円未満"], ["u380", "約270〜380万円"], ["u600", "約380〜600万円"], ["u900", "約600〜900万円"], ["o900", "約900万円以上"]], profile.income),
    read: () => (profile.income = picked("income") || "") !== ""
  },
  {
    title: "お住まいは？",
    hint: "",
    render: () => radio("housing", [["rent", "賃貸"], ["own", "持ち家"], ["family", "実家・親族の家"], ["buying", "これから家を買う・建てる予定"]], profile.housing),
    read: () => (profile.housing = picked("housing") || "") !== ""
  },
  {
    title: "当てはまるものはありますか？",
    hint: "複数選べます。なければそのまま「結果を見る」へ。",
    render: () => `<div class="options">${[["newlywed", "最近結婚した・もうすぐ結婚する"], ["iju", "東京23区に住んでいる・通勤していて、地方へ移住を考えている"], ["ikukyu", "育休中、または取る予定"], ["income_drop", "最近、収入が大きく減った"], ["medical", "医療費が高額になっている"], ["disability", "障害のある家族がいる"], ["care", "家族を介護している"]].map(([v, l]) =>
      `<label><input type="checkbox" name="flags" value="${v}" ${profile.flags.includes(v) ? "checked" : ""}>${l}</label>`).join("")}</div>`,
    read: () => { profile.flags = [...document.querySelectorAll("input[name=flags]:checked")].map(e => e.value); return true; }
  }
];

let step = 0;
const card = document.getElementById("card"), back = document.getElementById("back"), next = document.getElementById("next");

function show() {
  const s = STEPS[step];
  card.innerHTML = `<h2>${s.title}</h2>${s.hint ? `<p class="hint">${s.hint}</p>` : "<p></p>"}${s.render()}`;
  document.getElementById("bar").style.width = `${(step / STEPS.length) * 100}%`;
  back.disabled = step === 0;
  next.textContent = step === STEPS.length - 1 ? "結果を見る" : "次へ";
}

next.onclick = () => {
  if (!STEPS[step].read()) {
    let msg = card.querySelector(".error");
    if (!msg) { msg = document.createElement("p"); msg.className = "error"; card.appendChild(msg); }
    msg.textContent = STEPS[step].error || "答えを選んでから「次へ」を押してください";
    msg.animate([{ transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "none" }], 200);
    return;
  }
  if (step < STEPS.length - 1) { step++; show(); } else showResults();
};
// 入力欄で Enter を押したら「次へ」と同じ動きにする（日本語変換の確定 Enter は除く）
card.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing && e.target.matches("input[type=text], select")) { e.preventDefault(); next.click(); } });
back.onclick = () => { STEPS[step].read(); if (step > 0) { step--; show(); } };

// 名前・金額・説明は、住んでいる自治体で変わるものは関数にできる
const val = v => typeof v === "function" ? v(profile) : v;
const LEVEL_ORDER = pr => pr.level === "国" ? 2 : pr.level === "市区町村" ? 3 : /[都道府県]$/.test(pr.level) ? 1 : 0;

function showResults() {
  let hits = PROGRAMS.map(pr => ({ pr, why: pr.match(profile) })).filter(h => h.why);
  // 自治体の具体的な制度があれば、同じ種類の「全国共通（市区町村）」の案内は出さない
  const covered = new Set(hits.map(h => h.pr.covers).filter(Boolean));
  // 市区町村の制度（県の事業を使った上乗せが多い）があれば、同じ種類の都道府県の制度は出さない
  const cityCovers = new Set(hits.filter(h => LEVEL_ORDER(h.pr) === 0).map(h => h.pr.covers).filter(Boolean));
  hits = hits.filter(h => !covered.has(h.pr.id))
    .filter(h => !(LEVEL_ORDER(h.pr) === 1 && cityCovers.has(h.pr.covers)))
    .sort((a, b) => LEVEL_ORDER(a.pr) - LEVEL_ORDER(b.pr));
  const area = profile.city || profile.pref;
  const q = encodeURIComponent(`${profile.pref}${profile.city} 給付金 助成 制度`);
  document.getElementById("bar").style.width = "100%";
  card.hidden = true; document.querySelector(".nav").hidden = true;
  const res = document.getElementById("results");
  res.hidden = false;
  res.innerHTML = `
    <div class="summary">受け取れる可能性がある制度 <strong>${hits.length}件</strong></div>
    ${hits.map(({ pr, why }) => {
      const generic = pr.level === "市区町村" || pr.level === "都道府県";
      const where = pr.level === "都道府県" ? profile.pref : area;
      const url = typeof pr.url === "function" ? pr.url(profile) : pr.url;
      return `
      <article class="result${generic ? " local" : ""}">
        <div class="tags"><span class="tag">${generic ? esc(where) : pr.level}</span><span class="tag">${pr.category}</span></div>
        <h3>${val(pr.name)}</h3>
        <p class="amount">${val(pr.amount)}</p>
        <p>${val(pr.summary)}</p>
        <p class="why">該当しそうな理由：${why}<br>申請先：${pr.apply}</p>
        <a href="${esc(url)}" target="_blank" rel="noopener">${pr.level === "市区町村" && !pr.official ? `${esc(area)}の案内を探す →` : "公式ページで確認 →"}</a>
      </article>`; }).join("")}
    <article class="result local">
      <h3>${esc(area)}独自の制度も探す</h3>
      <p>家賃補助、移住・住宅支援など、ここに載っていない市区町村独自の制度もあります。</p>
      <a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">${esc(area)}の制度を検索 →</a><br>
      <a href="https://app.oss.myna.go.jp/Application/search" target="_blank" rel="noopener">マイナポータル（ぴったりサービス）で探す →</a>
    </article>
    <nav class="nav"><button class="ghost" onclick="location.reload()">最初からやり直す</button></nav>`;
  res.scrollIntoView({ behavior: "smooth" });
}

show();
