// 21ジョブのスコア
let score = {
  sam: 0, drg: 0, mnk: 0, nin: 0, rpr: 0, vpr: 0,
  brd: 0, mch: 0, dnc: 0,
  blm: 0, smn: 0, rdm: 0, pct: 0,
  whm: 0, sch: 0, ast: 0, sge: 0,
  pld: 0, war: 0, drk: 0, gnb: 0
};

let answers = [];
let scoreArray = [];
let current = 0;

// 質問データ（大河のやつそのまま）
const questions = [/* ← ここに大河のQ1〜Q9をそのまま貼る（長いので省略） */
  {
    q: "Q1. 戦闘開始！　前に出るのは…",
    choices: [
      { text: "A.楽しい", add: { sam:2, drg:2, mnk:2, rpr:2, vpr:2, war:2, drk:2, gnb:2 }},
      { text: "B. ちょっと怖い", add: { brd:1, mch:1, smn:1, rdm:1, pct:1, whm:1, sch:1, ast:1, sge:1 }},
      { text: "C. 状況次第", add: { dnc:2, blm:2, rdm:2, whm:2, sch:2, ast:2, sge:2, pld:2, nin:2 }},
      { text: "D. 基本は後ろがいい", add: { brd:2, mch:2, blm:1, smn:2, rdm:1, pct:2 }}
    ]
  },
  {
    q: "Q2. ダメージの出し方で、一番しっくりくるのはどれ？",
    choices: [
      { text: "A. 一撃でドカンと大ダメージを叩き込みたい", add: { sam:1, drg:1, mch:1, blm:1, pct:1, whm:1, drk:1 }},
      { text: "B. 殴り続けてじわじわ圧をかけたい", add: { mnk:1, rpr:1, vpr:1, brd:1, smn:1, rdm:1, sge:1, pld:1, war:1, gnb:1 }},
      { text: "C. 複数をまとめて巻き込んで削るのが好き", add: { mnk:1, nin:1, dnc:1, blm:1, smn:1, pct:1, whm:1, ast:1, sge:1, pld:1, war:1 }},
      { text: "D. DOTでじわじわ削り続けるのが気持ちいい", add: { nin:1, mch:1, blm:1, smn:1, pct:1, sch:1, sge:1, drk:1 }}
    ]
  },
  {
    q: "Q3. どんな戦闘が一番楽しい？",
    choices: [
      { text: "A. 1対1で読み合って勝つのが最高", add: { sam:2, drg:2, mnk:1, nin:2, rpr:2, vpr:2, blm:1, rdm:2, sch:1, ast:1, drk:2, gnb:2 }},
      { text: "B. 味方と連携して集団戦で勝つのが好き", add: { mnk:1, brd:2, mch:2, dnc:2, blm:1, smn:2, pct:2, whm:2, sch:1, ast:1, sge:2, pld:2, war:2 }},
      { text: "C. どちらも好き", add: { mnk:2, blm:2, sch:2, ast:2 }},
      { text: "D. どちらも苦手", add: {}}
    ]
  },
  {
    q: "Q4. 敵に仕掛けるなら、どんな入り方が好き？",
    choices: [
      { text: "A. 正面から堂々と勝負したい", add: { sam:2, drg:2, mnk:2, rpr:2, vpr:2, war:2, drk:2, gnb:2 }},
      { text: "B. 死角から一気に刺すのが気持ちいい", add: { nin:2, brd:2, mch:2, dnc:2, blm:2, smn:2, rdm:2, pct:2 }},
      { text: "C. どちらも状況次第", add: { sam:1, drg:1, mnk:1, rpr:1, vpr:1, war:1, drk:1, gnb:1, nin:1, brd:1, mch:1, dnc:1, blm:1, smn:1, rdm:1, pct:1 }},
      { text: "D. そもそも自分から仕掛けるのは苦手", add: { whm:1, sch:1, ast:1, sge:1, brd:1, pld:1 }}
    ]
  },
  {
    q: "Q5. 一番やりたい役割はどれ？",
    choices: [
      { text: "A. 敵を倒すために、自分が火力を出したい", add: { sam:2, drg:2, mnk:2, nin:1, rpr:1, vpr:2, mch:2, blm:2, smn:2, pct:2, sge:1, war:1, drk:1, gnb:1 }},
      { text: "B. 火力を出しつつ、敵や味方の動きをコントロールしたい", add: { sam:1, rpr:2, brd:1, rdm:1, whm:1, sch:1, ast:1, sge:2, war:1 }},
      { text: "C. 味方を助けたり、動きを整えるのが好き", add: { brd:1, dnc:2, whm:2, sch:2, ast:2, sge:1, pld:2 }},
      { text: "D. 敵を妨害して味方を有利にしたい", add: { nin:2, rpr:1, brd:2, blm:1, rdm:2, whm:1, sch:2, pld:1, war:2, drk:1 }}
    ]
  },
  {
    q: "Q6. リスクを取るのは好き？",
    choices: [
      { text: "A. 大好き", add: { drg:2, mnk:2, vpr:2, dnc:2, blm:2, rdm:2, war:2, drk:2, gnb:2 }},
      { text: "B. まあまあ好き", add: { drg:1, mnk:1, vpr:1, dnc:1, blm:1, rdm:1, war:1, drk:1, gnb:1 }},
      { text: "C. あまり好きじゃない", add: {}},
      { text: "D. 絶対に嫌", add: { drg:-1, mnk:-1, vpr:-1, dnc:-1, blm:-1, rdm:-1, war:-1, drk:-1, gnb:-1 }}
    ]
  },
  {
    q: "Q7. 戦闘中、どんな強みがあると一番安心できる？",
    choices: [
      { text: "A. しぶとく生き残れること", add: { sam:1, mnk:1, rpr:1, dnc:1, blm:1, sch:1, pld:2, war:1, drk:2, gnb:2 }},
      { text: "B. 素早く動けて、危険を避けたり追いかけたりできること", add: { drg:2, mnk:1, nin:2, rpr:1, vpr:2, dnc:1, blm:1, rdm:2, pct:2, ast:2, gnb:1 }},
      { text: "C. しっかりダメージを出せること", add: { sam:1, drg:1, mnk:1, nin:1, rpr:1, vpr:1, mch:1, blm:1, smn:1, pct:1, sge:1, drk:1, gnb:2 }},
      { text: "D. 味方を助けたり、敵の動きを乱せること", add: { nin:2, rpr:1, brd:1, blm:1, rdm:1, dnc:1, whm:1, sch:1, ast:1, sge:1, pld:1, war:1 }}
    ]
  },
  {
    q: "Q8. 目の前で乱戦が勃発。あなたの行動は？",
    choices: [
      { text: "A. 暴れてやる…！ 嬉々として飛び込む", add: { sam:1, drg:1, mnk:1, vpr:1, war:1, drk:1, gnb:1 }},
      { text: "B. まずは様子見。状況次第で突撃だ", add: { dnc:1, whm:1, sch:1, ast:1, sge:1, pld:1 }},
      { text: "C. 盛り上がってるところに、外から範囲攻撃を撃ち込んでやりたい！", add: { blm:1, smn:1, rdm:1, pct:1 }},
      { text: "D. チャンスだ！ 逃げ出す最中の傷ついた敵を狩るぞ", add: { nin:1, rpr:1, brd:1, mch:1 }}
    ]
  },
  {
    q: "Q9. あなたが理想とする“必殺技”のイメージに一番近いのは？",
    choices: [
      { text: "A. 圧倒的な火力で戦況をひっくり返す、破壊的な大ダメージ", add: { drg:2, mnk:1, vpr:2, mch:2, blm:1, smn:2, rdm:1, whm:1, drk:1, gnb:1 }},
      { text: "B. どんな攻撃も受け止める、絶対防御の無敵技", add: { sge:1, pld:2, drk:1 }},
      { text: "C. 味方全体を一気に立て直す、極大の支援・強化", add: { brd:2, smn:1, rdm:1, pct:2, sch:2, ast:2, sge:1 }},
      { text: "D. 敵の動きを完全に封じる、強力無比な妨害・コントロール", add: { mnk:1, rpr:2, dnc:2, blm:1, whm:1, ast:1, war:2, gnb:1 }},
      { text: "E. 条件を満たした瞬間に決まる、一撃必殺の即死攻撃", add: { sam:2, nin:2 }}
    ]
  }
];

// ジョブ名
const jobNames = {
  sam: "侍", drg: "竜騎士", mnk: "モンク", nin: "忍者", rpr: "リーパー", vpr: "ヴァイパー",
  brd: "吟遊詩人", mch: "機工士", dnc: "踊り子",
  blm: "黒魔道士", smn: "召喚士", rdm: "赤魔道士", pct: "ピクトマンサー",
  whm: "白魔道士", sch: "学者", ast: "占星術師", sge: "賢者",
  pld: "ナイト", war: "戦士", drk: "暗黒騎士", gnb: "ガンブレイカー"
};

// 説明文（大河のやつ全部）
const jobDescriptions = {
  pld: "あなたは「誓いと秩序を重んじる“聖盾の守護者”」。\n混乱の中でも静かに前へ進み、仲間の危機には迷わず踏み込む。\n光の盾のように味方を包み込み、崩れそうな局面を立て直す“信念の盾”。",
  war: "あなたは「本能で戦場を切り開く“原初の暴風”」。\n敵を引き寄せ、殴り倒し、前線を荒らし続ける豪快な戦士。\n荒々しくも頼もしい、戦場を揺るがす“破壊の壁”。",
  drk: "あなたは「静かな怒りを刃に変える“影の断罪者”」。\n仲間の痛みを背負い、その黒い意志を力に変えて戦う。\n敵の悪意を断ち切り、静かに戦場を支配する“影の守護者”。",
  gnb: "あなたは「技術と判断で勝ち筋を作る“戦術の剣士”」。\n瞬間火力・防御・位置取りを冷静に組み合わせて戦況を動かす。\n派手さよりも最適解を選ぶ、理性的な前衛アタッカー。",
  mnk: "あなたは「肉体と気迫で押し切る“前線の猛獣”」。\n止まらず殴り続け、圧をかけ続けることで勝利を掴む。\n戦場を駆け回るその姿は、まさに“暴れ馬”。",
  drg: "あなたは「一点突破の跳躍槍“蒼天の突貫兵”」。\n飛び込み、貫き、離脱する一連の流れにすべてを賭ける。\n戦場を縦横に駆ける“蒼きランス”。",
  nin: "あなたは「影から戦況を操る“奇襲の策士”」。\n正面から殴り合うより、勝てる瞬間を作ることを重視する。\n奇襲・妨害・撹乱を駆使する“忍影”。",
  sam: "あなたは「覚悟と一撃にすべてを賭ける“孤高の剣豪”」。\n無駄を嫌い、勝負の瞬間を見極める職人肌。\n読み合いと覚悟で敵を斬り伏せる“孤高の武人”。",
  rpr: "あなたは「乱戦を支配する“死神の潜行者”」。\n奇襲・滑り込み・撹乱を得意とし、混乱の中でこそ輝く。\n敵陣に入り込み戦場をかき乱す“影の死神”。",
  vpr: "あなたは「速度と連撃で切り刻む“毒蛇の刃”」。\n滑り込み、斬り刻み、離脱する高速戦闘が持ち味。\n止まらない連撃で敵を追い詰める“毒蛇のアサシン”。",
  brd: "あなたは「戦場全体を操る“旋律の指揮者”」。\n味方を強化し、敵の流れを乱す調律師。\n広い視野で戦況を動かす“戦場のコンダクター”。",
  mch: "あなたは「精密射撃で戦況を崩す“戦術スナイパー”」。\n狙うべき敵を見極め、一点集中で戦場を割る。\n冷静な判断で敵の動きを止める“戦術破壊者”。",
  dnc: "あなたは「軽やかに味方を導く“舞踏の支援者”」。\n戦場を舞うように動き、味方の力を最大限に引き出す。\n支援と機動を両立する“戦場の舞姫”。",
  blm: "あなたは「圧倒的火力で焼き払う“魔術砲台”」。\n動じず揺らがず、最大火力を叩き込むことに全てを賭ける。\n戦場を焼き払う純粋な破壊者。",
  smn: "あなたは「範囲と継続で戦場を制圧する“召喚の軍勢”」。\n乱戦で真価を発揮し、多彩な追撃で敵を追い詰める。\n戦場を覆う“群体の支配者”。",
  rdm: "あなたは「柔軟に戦況を操る“魔法剣のトリックスター”」。\n近接も遠隔も妨害もこなし、状況判断に優れる。\n戦場の穴を埋める万能の操り手。",
  pct: "あなたは「戦場そのものを書き換える“魔術の画家”」。\n陣地作りと範囲制圧が得意で、描いた軌跡が戦況を変える。\n独創的な“戦場のアーティスト”。",
  whm: "あなたは「光で前線を制圧する“聖なる突破者”」。\nスタンと範囲で敵を止め、味方を守りながら前線を押し上げる。\n攻撃的な支援を得意とする“聖なる制圧者”。",
  sch: "あなたは「知識とDOTで戦場を操る“戦略の書記官”」。\n後衛から継続支援と嫌がらせを重ね、じわじわ勝利を引き寄せる。\n戦場をコントロールする“知識の支配者”。",
  ast: "あなたは「星の導きで味方を動かす“運命の案内人”」。\n味方の動きを整え、戦場の流れを読み取る。\n強化・回復・機動力を星の力で操る“戦場の占術士”。",
  sge: "あなたは「攻撃と支援を両立する“刃を持つ治癒者”」。\nDOT・追撃・軽い妨害で敵を削りつつ味方を支える。\n前に出ることを恐れない“戦場の刺客”。"
};


// ------------------------------
// 質問表示
// ------------------------------
function renderQuestion() {
  const app = document.getElementById("app");
  const q = questions[current];

  let html = `
    <div class="progress">Q ${current + 1} / ${questions.length}</div>
    <div class="question">${q.q}</div>
  `;

  q.choices.forEach((c, i) => {
    const selected = answers[current] === i ? "selected" : "";
    html += `<div class="choice ${selected}" onclick="selectChoice(${i})">${c.text}</div>`;
  });

  if (current > 0) {
    html += `<div class="back-btn" onclick="goBack()">← 前の質問に戻る</div>`;
  }

  app.innerHTML = html;
}


// ------------------------------
// 選択肢クリック
// ------------------------------
function selectChoice(i) {
  if (answers[current] !== undefined) {
    const old = questions[current].choices[answers[current]].add;
    for (let job in old) score[job] -= old[job];
  }

  answers[current] = i;

  const adds = questions[current].choices[i].add;
  for (let job in adds) score[job] += adds[job];

  current++;

  if (current >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}


// ------------------------------
// 戻る
// ------------------------------
function goBack() {
  if (current === 0) return;
  current--;
  renderQuestion();
}


// ------------------------------
// 結果表示
// ------------------------------
function showResult() {
  const app = document.getElementById("app");

  scoreArray = [];
  for (let job in score) scoreArray.push({ job: job, value: score[job] });

  scoreArray.sort((a, b) => b.value - a.value);

  const top3 = scoreArray.slice(0, 3);
  const total = scoreArray.reduce((s, x) => s + x.value, 0);
  const percent = (v) => total === 0 ? 0 : Math.round((v / total) * 100);

  const best = top3[0].job;

  app.innerHTML = `
    <div class="rank-box">
      <div class="rank-item"><span>1位：${jobNames[top3[0].job]}</span> ${percent(top3[0].value)}%</div>
      <div class="rank-item"><span>2位：${jobNames[top3[1].job]}</span> ${percent(top3[1].value)}%</div>
      <div class="rank-item"><span>3位：${jobNames[top3[2].job]}</span> ${percent(top3[2].value)}%</div>
    </div>

    <div class="result-panel">
      <div class="result-job">${jobNames[best]}</div>
      <div class="result-desc">${jobDescriptions[best].replace(/\n/g, "<br>")}</div>

      <!-- ★ ここに X共有ボタンを配置する -->
      <div class="tweet-btn" onclick="tweetResult()">
        <img src="https://abs.twimg.com/responsive-web/client-web/icon-ios.b1fc7275.png">
        Xで結果を共有する
      </div>
      <div class="restart-btn" onclick="restart()">もう一度診断する</div>
    </div>
  `;
}


// ------------------------------
// X共有
// ------------------------------
const pageURL = "https://kanatakonata9-debug.github.io/ff14-pvp/"; 
function tweetResult() {
  const top = scoreArray[0];
  const job = top.job;

  const text =
    `【FF14 PvP ジョブ診断】\n` +
    `あなたは「${jobNames[job]}」タイプ！\n\n` +
    `${jobDescriptions[job]}\n\n` +
    `${pageURL}\n` +
    `#FF14 #PvP #ジョブ診断`;

  const url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}


// ------------------------------
// 再スタート
// ------------------------------
function restart() {
  for (let job in score) score[job] = 0;
  answers = [];
  scoreArray = [];
  current = 0;
  renderQuestion();
}


// 初期表示

renderQuestion();
