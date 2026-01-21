/* ===== DOM ===== */
const startDiv = document.getElementById("start");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const questionArea = document.getElementById("questionArea");
const resultType = document.getElementById("result-type");
const graphs = document.getElementById("graphs");
const descriptions = document.getElementById("descriptions");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

/* ===== 定数 ===== */
const QUESTIONS_PER_PAGE = 10;
const SCALE = [-5,-3,-1,0,1,3,5];

/* （以下、あなたが渡してくれた
   LETTER_MAP / SPACE_LABEL / AXIS_TITLES /
   AXIS_DESCRIPTIONS / OVERALL_REVIEWS /
   questions / answers / page /
   start / render / updateNav / next / prev /
   showResult / reset
   は **一字一句そのまま** 続けて貼り付けてください） */

const LETTER_MAP = {
  A: "S", B: "T",
  C: "O", D: "C",
  E: "Q", F: "V",
  G: "R", H: "A",
};

const SPACE_LABEL = {
  A: "空間", B: "時間",
  C: "秩序", D: "混沌",
  E: "静",   F: "動",
  G: "受動", H: "能動",
};

const AXIS_TITLES = [
  "余白の次元",
  "余白の構造",
  "余白の関係性",
  "余白への姿勢"
];

const AXIS_DESCRIPTIONS = [
  { // 軸1: A/B → S/T → 空間/時間
    positive: "あなたにとって余白とは、時間よりも「モノの少なさ」や「隙間の広さ」に宿るものです。視界が整うことで思考も整いやすく、環境を調える行為自体が心の余裕につながります。身の回りを見直すことで、余白を取り戻せるタイプです。",
    negative: "あなたは余白を「自分のペースでいられる時間」として捉えています。空間が多少雑然としていても、急かされない状況があれば心にゆとりを保てるでしょう。予定を詰め込みすぎないことが、あなたらしい余白を守る鍵になります。",
    neutral:  "残念ながら、今回の診断ではあなたの余白観の属性を十分に診断できませんでした。あなたの余白観は非常に釣り合いの取れたものであるか、この診断では測りきれない奥深さを秘めている可能性があります。",
  },
  { // 軸2: C/D → O/C → 秩序/混沌
    positive: "あなたは、意味や目的を持って整えられた余白に安心感を覚えるタイプです。配置やルールがあることで余白はより明確になり、活かしやすくなります。整えることは制限ではなく、あなたにとって余白を成立させる大切な条件です。",
    negative: "あなたにとって余白とは、意図や説明を求めない、自然に生まれた隙間です。偶然性や不規則さの中にこそ余白らしさを見出し、意味づけしすぎない姿勢を持っています。余白を余白のまま受け取れる感性が強みです。",
    neutral:  "残念ながら、今回の診断ではあなたの余白観の属性を十分に診断できませんでした。あなたの余白観は非常に釣り合いの取れたものであるか、この診断では測りきれない奥深さを秘めている可能性があります。",
  },
  { // 軸3: E/F → Q/V → 静/動
    positive: "あなたは余白を、他と切り離されて完結するものとして捉えがちです。変化や干渉の少ない状態に「完全さ」や「安定」を感じ、静けさそのものを大切にします。環境を固定することで、余白の質を保ちやすいタイプです。",
    negative: "あなたは余白を、周囲との関係の中で立ち上がるものだと考えています。多少の雑音や人の気配といった他の要素があることで、かえって余白が際立つと感じるでしょう。変化や揺らぎを受け入れる柔軟さが、あなたの余白を豊かにしています。",
    neutral:  "残念ながら、今回の診断ではあなたの余白観の属性を十分に診断できませんでした。あなたの余白観は非常に釣り合いの取れたものであるか、この診断では測りきれない奥深さを秘めている可能性があります。",
  },
  { // 軸4: G/H → R/A → 受動/能動
    positive: "あなたは余白を、意識して作るものというより、気づけばそこにあるものとして受け取ります。何かで埋めてしまいがちな一方、偶然生まれる余白を味わう感覚に優れています。立ち止まることで、余白に気づきやすくなるでしょう。",
    negative: "あなたは余白を、自ら確保し、作り出す対象として捉えています。削る・断る・空けるといった選択を通じて、余白を守ろうとします。主体的に環境や時間を調整できる点が強みで、意識的な設計が余白を支えています。",
    neutral:  "残念ながら、今回の診断ではあなたの余白観の属性を十分に診断できませんでした。あなたの余白観は非常に釣り合いの取れたものであるか、この診断では測りきれない奥深さを秘めている可能性があります。",
  },
];

const OVERALL_REVIEWS = {
  "SOQR": {
    summary: "あなたにとって余白とは、整えられた空間の中に静かに保たれる安定した状態です。余白は動かすものではなく、維持されることで価値を持つもの。過不足のない配置や均衡の取れた構成に安心感を覚え、そこに自然と余白が宿ると感じています。",
    tips: [
      "手入れされた観葉植物",
      "人気のない図書館"
    ]
  },

  "SOQA": {
    summary: "あなたは、意図的に整えることで余白を確保するタイプです。余白は放置して生まれるものではなく、取捨選択や配置の判断によって作り出すものだと考えています。静けさと秩序の中に、自分で設計した余白を置くことに価値を感じます。",
    tips: [
      "自分で棚を整理し、定位置を明確にする",
      "グリッドに基づいた配置"
    ]
  },

  "SOVR": {
    summary: "あなたは、整えられた空間の中で、状況に応じて変化する余白を感じ取るタイプです。自分から大きく手を加えなくても、人や物の出入りによって余白が動くことに心地よさを覚えます。秩序と変化のバランス感覚に優れています。",
    tips: [
        "一時的に空く席や棚",
        "人の入れ替わりがある場所"
    ]
  },

  "SOVA": {
    summary: "あなたは、秩序ある空間をベースに、動かすことで余白を調整するタイプです。配置や区切りを変えることで、余白の表情をコントロールできます。余白は固定された完成形ではなく、使いながら更新されるものだと考えています。",
    tips: [
        "役割に応じて動かせる家具",
        "目的に応じて余白を切り替える"
    ]
  },

  "SCQR": {
    summary: "あなたは、整えすぎられていない空間に静かに存在する余白を好むタイプです。余白は何かを操作して生み出すものではなく、もともとそこに「残っているもの」として感じられます。意味づけや目的を与えすぎず、そのままの状態で受け取る感覚を大切にしています。",
    tips: [
        "使われていない角や端の空間",
        "山の中の獣道"
    ]
  },

  "SCQA": {
    summary: "あなたは、空間の中から不要な意味や機能をそぎ落とすことで、余白を固定化するタイプです。整然とはしていなくても、「これ以上手を加えない」と決めることで余白を成立させます。余白を守るための能動性を、静かな形で発揮しています。",
    tips: [
        "あえて未完成のまま止める",
        "使い道を決めない空間を残す"
    ]
  },

  "SCVR": {
    summary: "あなたの余白観は、整いすぎていない空間や偶然の配置の中に、自然に立ち上がる余白を見出すタイプです。余白は管理や設計の成果というより、関係性や流れの中でふと現れるものだと感じています。意識的に作らなくても、環境が噛み合った瞬間に深い余白を感じ取れる感受性を持っています。",
    tips: [
        "人の気配が残るカフェや共有空間",
        "音や光が微妙に変化する場所に身を置く"
    ]
  },

  "SCVA": {
    summary: "あなたは、固定された秩序を崩しながら空間を動かすことで余白を生み出すタイプです。余白は偶然に委ねるものでもありますが、同時に手を加えることで活性化できるものだと捉えています。配置換えや使い方の変化によって、空間に新しい余白を呼び込む力があります。",
    tips: [
        "模様替えや即興的なレイアウト変更",
        "物を集めたり散らしたりする行為"
    ]
  },

  "TOQR": {
    summary: "あなたにとって余白とは、整った時間割の中に自然に含まれる静かな間です。無理に空けるのではなく、正しく組まれた流れの中で生じる余白に安心感を覚えます。予定通りに進むこと自体が、余白を支えています。",
    tips: [
        "規則正しい生活リズム",
        "授業の間の休憩時間"
    ]
  },

  "TOQA": {
    summary: "あなたは、時間を設計することで余白を確保するタイプです。自らのルールに従って時間にゆとりをつくり、その余白を維持すること自体に安心感を覚えます。静かで明確な区切りを作ることで、時間に余白を生み出します。",
    tips: [
        "意図的に「何もしない時間」を設定する",
        "スケジュールに余白枠を入れる"
    ]
  },

  "TOVR": {
    summary: "あなたは、整った時間の流れの中で自然に生じる変化を余白として捉えるタイプです。基本のリズムは守りつつ、予定の前後に生まれる揺らぎを受け入れます。計画と偶然の間にある余白に、心地よさを感じます。",
    tips: [
        "日課の合間の自由時間",
        "余裕を持たせたスケジュール"
    ]
  },

  "TOVA": {
    summary: "あなたは、時間の構造を保ちながら、意図的に余白を動かすタイプです。計画を立てつつも、状況に応じて余白を広げたり縮めたりできます。時間を扱う感覚が柔軟で、余白を戦略的に活用できます。",
    tips: [
        "優先度で調整できる予定",
        "流れを見て休憩を挟む"
    ]
  },

  "TCQR": {
    summary: "あなたは、予定の合間に偶然生じる静かな時間を余白として感じるタイプです。時間を管理しすぎず、流れが止まった瞬間に余白を見出します。何もしないまま過ぎていく時間にも、価値を見いだせる感性を持っています。",
    tips: [
        "待ち合わせ前の数分",
        "予定と予定の間の空白"
    ]
  },

  "TCQA": {
    summary: "あなたは、時間の意味や役割をあえて手放すことで余白を固定するタイプです。行動を詰め込まず、「何も起こらない時間」を選び取ります。余白を生産性から切り離して確保できる点が、大きな強みです。",
    tips: [
        "目的を決めない休日",
        "成果を求めない過ごし方"
    ]
  },

  "TCVR": {
    summary: "あなたは、予定の隙間や流れの乱れの中に余白を感じるタイプです。時間は管理するものというより、揺らぎの中で余白が立ち上がるもの。思いがけない空白や寄り道が、あなたにとって最も豊かな余白になります。",
    tips: [
        "寄り道や脱線を許すスケジュール",
        "先の読めない時間の使い方"
    ]
  },

  "TCVA": {
    summary: "あなたは、時間の流れを意図的に揺らすことで余白を生み出すタイプです。あえて予定をずらしたり、区切りを壊したりすることで、時間に新しい余白を作り出します。余白は時間操作の結果として現れるものです。",
    tips: [
        "同時進行・割り込みを許容する",
        "あえて空白時間を挿入する"
    ]
  }
};

// 評価軸は 0:A/B, 1:C/D, 2:E/F, 3:G/H
/*
const questions = Array.from({ length: 20 }, () => ({
  text: "これは質問ですか？",
  weights: [1, 1, 1, 1]  // 各評価軸への重み（後で自由に変更可能）
}));
*/


const questions = [
    { text: "余白は「作るもの」ではなく「生じているもの」だと思う",
      weights: [0, 0, 0, -1]},
    { text: "ただの空き地より整備された公園の方が落ち着く",
      weights: [-0.2, -0.8, 0.5, 0]},
    { text: "集中する際は、音楽を聴く方だ",
      weights: [0, -0.2, 0.8, 0.5]},
    { text: "大広間などのひらけた空間が好きだ",
      weights: [-0.8, -0.2, 0, 0]},
    { text: "休みの日に予定を入れるのが嫌に感じることがある",
      weights: [0.8, 0, 0, -0.5]},
    { text: "意味のない余白は「余白」ではなく「空白」だと思う",
      weights: [0, -1, 0, 0]},
    { text: "等間隔に並んでいるものより無作為に散っているものに余白を感じる",
      weights: [0, 1, 0.5, 0]},
    { text: "カフェよりも図書館の方が好きだ",
      weights: [-0.2, 0, -1, -0.2]},
    { text: "ゆとりのある生活には断捨離が必要だ",
      weights: [-0.8, 0, 0, 0.2]},
    { text: "何も置かれていない空間には、理由や意図があって欲しい",
      weights: [-0.2, -1, 0, 0.5]},

    { text: "忙しくても机の整理は欠かさない方だ",
      weights: [-1, -0.2, 0, 0.5]},
    { text: "余白を例えるなら、「完全な白色」より「白っぽい色」の方が適していると思う",
      weights: [0, 0.2, 1, 0]},
    { text: "人の気配があることで、余白が感じられることもある",
      weights: [-0.2, 0, 1, 0]},
    { text: "余白ができたら、その状態をできるだけ維持するべきだと思う",
      weights: [0, -0.5, -0.2, 1]},
    { text: "予定を「埋める」ことより「空ける」ことの方が多い",
      weights: [0.5, -0.5, 0, 0.8]},
    { text: "予定がない日が急にできると落ち着かなくなってしまう",
      weights: [-0.2, -0.8, -0.5, -0.5]},
    { text: "街中にぽっかり空いた空間を魅力的に思ったことがある",
      weights: [-0.5, 0.8, 0, -0.2]},
    { text: "部屋の掃除を先送りにしがちだ",
      weights: [0.8, 0.2, 0, -0.5]},
    { text: "余白は意識して作らないと簡単になくなってしまうものだと思う",
      weights: [0, -0.2, 0.5, 0.8]},
    { text: "一人のときより、複数人でいるときの方が余白を感じると思う",
      weights: [-0.2, 0, 0.8, -0.5]},

    { text: "色や音、匂いなども余白の印象に関わってくると思う",
      weights: [0, 0, 1, 0]},
    { text: "点線を引くときは、まず直線を引いてから間を消している",
      weights: [0, -0.5, 0, 0.5]},
    { text: "ぼーっと過ごす時間が好きだ",
      weights: [1, 0, 0, -0.8]},
    { text: "意識して作る余白は空間的だが、日常生活の中にある余白には時間的なものの方が多いと思う",
      weights: [1, 0.2, 0, -0.5]},
    { text: "変化すること自体に、余白を感じることがある",
      weights: [0, 0, 0.8, 0.5]},
    { text: "物の寡多に関わらず、整頓によって余白を作り出せると思う",
      weights: [0.2, -1, 0, 0.8]},
    { text: "デザインが「整いすぎている」と感じることがある",
      weights: [0, 0.8, 0.5, 0.5]},
    { text: "SNSを見て、暇な時間を消化するのが好きだ",
      weights: [0.8, 0.5, 0.5, 0]},
    { text: "「余白がある」と感じるのは、物が少ないときがほとんどだ",
      weights: [-1, 0, 0, 0]},
    { text: "秒針の音が聞こえていると窮屈に感じてしまう",
      weights: [0.5, 0, -0.8, 0]},

    { text: "余白は感じるものであり、解釈するものではないと思う",
      weights: [0, 0.8, 0, -0.8]},
    { text: "時間に余裕がないと、どんな環境でも落ち着かない",
      weights: [1, 0, 0, 0]},
    { text: "余白にはある程度のルールが必要だと思う",
      weights: [0, -1, 0, 0.8]},
    { text: "必ずしも全ての事柄に余白が必要なわけではないと思う",
      weights: [0, 0.8, 0, -0.8]},
    { text: "無音の状態は、心を落ち着かせる",
      weights: [0.5, -0.2, -1, 0]},
    { text: "余白は余白単体で取り出すことはできず、周囲のものの存在に依っていると思う",
      weights: [0, 0, 1, -0.2]},
    { text: "自然界には「純粋な余白」は存在しないと思う",
      weights: [-0.2, -0.8, -0.5, 0]},
    { text: "余白とは何もない状態ではなく、干渉されない状態だと思う",
      weights: [0.8, 0, -0.8, 0]},
    { text: "予定がなくても不安を感じることは少ない",
      weights: [0.5, 0.8, 0, -0.8]},
    { text: "この診断で測定できない余白も無数に存在すると思う",
      weights: [0, 1, 0, 0]},
]


const answers = Array(questions.length).fill(null);
let page = 0;

/* ===== 開始 ===== */
function start(){
  startDiv.classList.add("hidden");
  quiz.classList.remove("hidden");
  render();
}

/* ===== 描画 ===== */
function render(){
  questionArea.innerHTML="";
  const start = page*QUESTIONS_PER_PAGE;
  const end = Math.min(start+QUESTIONS_PER_PAGE,questions.length);

  for(let i=start;i<end;i++){
    const q = document.createElement("div");
    q.className="question";

    const prevAnswered = i===start || answers[i-1]!==null;
    if(answers[i]===null && !prevAnswered) q.classList.add("locked");

    q.innerHTML=`<p>Q${i+1}. ${questions[i].text}</p>`;

    const scale=document.createElement("div");
    scale.className="scale";

    SCALE.forEach(v=>{
      const b=document.createElement("button");
      if(answers[i]===v) b.classList.add("selected");
      b.onclick=()=>{
        answers[i]=v;
        render();
      };
      scale.appendChild(b);
    });

    q.appendChild(scale);
    q.insertAdjacentHTML("beforeend",`
      <div class="scale-labels">
        <span>そう思わない</span>
        <span>そう思う</span>
      </div>
    `);

    questionArea.appendChild(q);
  }

  updateNav();
}

/* ===== ナビ制御 ===== */
function updateNav(){
  const start = page*QUESTIONS_PER_PAGE;
  const end = Math.min(start+QUESTIONS_PER_PAGE,questions.length);
  const allAnswered = answers.slice(start,end).every(a=>a!==null);

  prevBtn.classList.toggle("disabled",page===0);
  nextBtn.classList.toggle("disabled",!allAnswered);

  nextBtn.textContent =
    end>=questions.length ? "診断結果へ" : "次へ";
}

/* ===== ナビ ===== */
function next(){
  const start = page*QUESTIONS_PER_PAGE;
  const end = Math.min(start+QUESTIONS_PER_PAGE,questions.length);
  if(!answers.slice(start,end).every(a=>a!==null)) return;

  if(end>=questions.length) showResult();
  else { page++; render(); }
}

function prev(){
  if(page===0) return;
  page--;
  render();
}

/* ===== 結果 ===== */
function showResult(){
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  const DURATION = 1000;

  const axes = [
    { letters: ["A","B"], score: 0, max: 0 },
    { letters: ["C","D"], score: 0, max: 0 },
    { letters: ["E","F"], score: 0, max: 0 },
    { letters: ["G","H"], score: 0, max: 0 },
  ];

  /* ===== スコア計算 ===== */
  answers.forEach((answer, i) => {
    if (answer === null) return;
    questions[i].weights.forEach((w, axisIdx) => {
      axes[axisIdx].score += answer * w;
      axes[axisIdx].max   += 5 * Math.abs(w);
    });
  });

  /* ===== 結果タイプ（4文字） ===== */
  resultType.style.animation = "none";
  resultType.offsetHeight;
  resultType.style.animation = "";

  resultType.textContent = axes.map(a => {
    if (a.score === 0) return "N";
    const base = a.score > 0 ? a.letters[0] : a.letters[1];
    return LETTER_MAP[base];
  }).join("");

  /* ===== グラフ ===== */
  graphs.innerHTML = "";

  axes.forEach((a, idx) => {
    const percent =
      a.max === 0 ? 0 : Math.abs(a.score) / a.max * 100;

    const isNeutral = a.score === 0;
    const baseLetter = isNeutral
      ? "N"
      : (a.score > 0 ? a.letters[0] : a.letters[1]);

    const percentLabel = isNeutral
      ? "診断不能・バランス型"
      : `${SPACE_LABEL[baseLetter]}的`;

    const axis = document.createElement("div");
    axis.className = "axis";
    axis.innerHTML = `
      <div class="axis-title">${AXIS_TITLES[idx]}</div>

      <div class="axis-label">
        <span class="percent">0</span>% ${percentLabel}
      </div>

      <div class="bar">
        <span class="left">${LETTER_MAP[a.letters[1]]}</span>
        <span class="right">${LETTER_MAP[a.letters[0]]}</span>
        <div class="dot"></div>
      </div>
    `;
    graphs.appendChild(axis);

    const dot = axis.querySelector(".dot");
    const percentEl = axis.querySelector(".percent");

    /* ドット移動 */
    requestAnimationFrame(() => {
      dot.style.left =
        a.max === 0
          ? "50%"
          : `${50 + (a.score / a.max) * 50}%`;
    });

    /* パーセント増加 */
    const startTime = performance.now();
    function animate(now){
      const p = Math.min((now - startTime) / DURATION, 1);
      percentEl.textContent = Math.round(p * percent);
      if(p < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });

  /* ===== 総評 ===== */
  descriptions.innerHTML = "";

  /* ===== 総評表示条件 ===== */
  /* どれか1軸でも score === 0 があれば総評は表示しない */
  const canShowOverall = axes.every(a => a.score !== 0);
  
  if (canShowOverall) {
    const resultKey = resultType.textContent;
    const review = OVERALL_REVIEWS[resultKey];

    if (review) {
        const overall = document.createElement("div");
        overall.className = "desc-block overall";

        overall.innerHTML = `
          <h3>あなたの余白観</h3>
          <p><font color="white">${review.summary}</font></p>

          <h3 style="margin-top:12px;">
            あなたが余白を感じやすい環境・行動
          </h3>
          <ul>
            ${review.tips.map(t => `<li>${t}</li>`).join("")}
          </ul>
        `;

        descriptions.appendChild(overall);
    }
}

  /* ===== 説明文 ===== */

  axes.forEach((a, idx) => {
    const descSet = AXIS_DESCRIPTIONS[idx];
    let text;

    if (a.score === 0) text = descSet.neutral;
    else if (a.score > 0) text = descSet.positive;
    else text = descSet.negative;

    const isNeutral = a.score === 0;
    const baseLetter = isNeutral
      ? "N"
      : (a.score > 0 ? a.letters[0] : a.letters[1]);

    const title = isNeutral
      ? `${AXIS_TITLES[idx]}：診断不能・バランス型`
      : `${AXIS_TITLES[idx]}：${SPACE_LABEL[baseLetter]}的`;

    descriptions.innerHTML += `
      <div class="desc-block">
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    `;
  });
}

/* ===== リセット ===== */
function reset(){
  answers.fill(null);
  page=0;
  result.classList.add("hidden");
  startDiv.classList.remove("hidden");
}