const STORAGE_KEY = 'midnight-door-best-score';

const encounterPool = [
  {
    name: '外卖小哥',
    type: 'safe',
    knock: '三下稳稳敲门，中间还停半拍等你。',
    line: '“热的，麻烦快一点，我电梯快关了。”',
    peek: '猫眼里是保温袋和一张被雾气糊住的脸。',
    icon: '🥡',
    reveal: '真是外卖小哥，手上那袋烧烤差点凉透。'
  },
  {
    name: '假外卖',
    type: 'danger',
    knock: '先是轻轻两下，接着猛拍五下，像在学人。',
    line: '“开门快点，我知道你点的是红油抄手。”',
    peek: '袋子没有店名，鞋尖湿得像刚从楼下影子里踩出来。',
    icon: '🕳️',
    reveal: '门外根本没有订单，只有一袋没人敢签收的黑影。'
  },
  {
    name: '隔壁邻居',
    type: 'safe',
    knock: '两短一长，节奏有点客气。',
    line: '“你门口快递挡到我家门了，能挪一下吗？”',
    peek: '熟悉的睡衣袖口和一袋垃圾。',
    icon: '🧑',
    reveal: '邻居真被快递堵住了，他看你的眼神略带失望。'
  },
  {
    name: '镜中人',
    type: 'danger',
    knock: '完全和你的心跳同步，像不是敲门，是在敲你。',
    line: '“我不是别人，我就是你。”',
    peek: '猫眼里的人影抬头的角度和你一模一样。',
    icon: '🪞',
    reveal: '还好没开，门外那张脸和你只差一层门板。'
  },
  {
    name: '物业阿姨',
    type: 'safe',
    knock: '先敲门再按门铃，动作非常流程化。',
    line: '“楼上漏水排查，耽误你两分钟。”',
    peek: '猫眼里有登记板和蓝色鞋套。',
    icon: '📝',
    reveal: '物业阿姨真在排查，你差点把整层楼都晾着。'
  },
  {
    name: '假物业',
    type: 'danger',
    knock: '门铃连按三次，像急着让你乱。',
    line: '“查电表，立刻开门，不然你今晚会断电。”',
    peek: '帽檐压得很低，手里板子是空白的。',
    icon: '⚠️',
    reveal: '幸亏没开，那块“登记板”背面全是抓痕。'
  },
  {
    name: '快递员',
    type: 'safe',
    knock: '单手敲两下，另一只手像还在抱箱子。',
    line: '“大件，麻烦搭把手，我快举不住了。”',
    peek: '宽纸箱卡在猫眼边缘，露出物流单一角。',
    icon: '📦',
    reveal: '真是大件快递，你再慢点他就要把箱子坐楼道里了。'
  },
  {
    name: '空箱诱饵',
    type: 'danger',
    knock: '门外先没声，随后突然重重砸两下。',
    line: '“你的箱子破了，快开门验一下。”',
    peek: '箱子看着很大，却一点下坠感都没有。',
    icon: '📭',
    reveal: '门外那只箱子是空的，里面只有一截潮湿头发。'
  },
  {
    name: '楼下朋友',
    type: 'safe',
    knock: '一长两短，像平时微信发语音前的提醒。',
    line: '“我手机没电了，借你家充五分钟。”',
    peek: '猫眼里是熟悉的棒球帽和那台裂屏手机。',
    icon: '📱',
    reveal: '真是朋友，差点让他抱着 1% 电量冻在楼道。'
  },
  {
    name: '学舌怪',
    type: 'danger',
    knock: '先学朋友的节奏，后半拍又慢慢拖长。',
    line: '“借你家充五分钟……借你家……借你家……”',
    peek: '帽子对了，手机也对了，但脖子长得不对。',
    icon: '🫥',
    reveal: '那东西连句子都学不明白，还好你没把它请进来。'
  },
  {
    name: '楼管大爷',
    type: 'safe',
    knock: '指节敲得很慢，还伴着咳嗽。',
    line: '“楼道灯闪了半天，你家门口我先看一眼。”',
    peek: '一串钥匙在猫眼边晃来晃去。',
    icon: '🔑',
    reveal: '楼管大爷是真来修灯的，就是耐心快被你耗完了。'
  },
  {
    name: '借钥匙的影子',
    type: 'danger',
    knock: '用什么金属硬物轻敲，声音尖得发凉。',
    line: '“开门，我也有钥匙。”',
    peek: '钥匙一大串，可每把都像旧得没法用。',
    icon: '🗝️',
    reveal: '它说自己有钥匙，问题是那串钥匙全通向别的门。'
  },
  {
    name: '楼上学生',
    type: 'safe',
    knock: '很轻，像怕打扰人。',
    line: '“对不起，作业纸吹到你门口了，能递一下吗？”',
    peek: '门缝下真的有半张卷子边角。',
    icon: '📄',
    reveal: '卷子是实打实的，你差点把人家数学成绩关门外。'
  },
  {
    name: '借卷子的伪影',
    type: 'danger',
    knock: '轻得不自然，像纸在刮门。',
    line: '“把那张纸给我，名字不是重点。”',
    peek: '门缝下那纸张上没有字，只有一摊水印。',
    icon: '🧾',
    reveal: '你没把那张“卷子”递出去，楼道里少了一次点名。'
  },
  {
    name: '阿姨送汤',
    type: 'safe',
    knock: '手肘碰门两下，像两只手都端着东西。',
    line: '“今天炖多了，拿碗给你装点。”',
    peek: '保温壶边上挂着熟悉的碎花袋。',
    icon: '🍲',
    reveal: '是真送汤，你这一关门，楼下都闻到尴尬了。'
  },
  {
    name: '借壶的人',
    type: 'danger',
    knock: '先敲壶底再敲门，声音空空的。',
    line: '“我也带了汤，开门闻闻。”',
    peek: '壶口没有热气，只有一点往下掉的黑水。',
    icon: '🫗',
    reveal: '那壶里不是汤，是今晚不该进门的东西。'
  },
  {
    name: '跑腿小哥',
    type: 'safe',
    knock: '一口气敲四下，明显赶时间。',
    line: '“你买的充电线和电池，我还要赶下一单。”',
    peek: '塑料袋里能看见发票和便利店小票。',
    icon: '🔋',
    reveal: '真跑腿，差点白跑一层楼。'
  },
  {
    name: '借电的东西',
    type: 'danger',
    knock: '一下一下非常均匀，像机器在试探。',
    line: '“把电借给我一点，我马上就走。”',
    peek: '门外没有呼吸起伏，只有一截亮灭亮灭的影子。',
    icon: '💀',
    reveal: '它不是缺电，是缺一扇能让它进来的门。'
  },
  {
    name: '楼下情侣',
    type: 'safe',
    knock: '一急一缓两个人轮流敲，节奏有点乱。',
    line: '“抱歉打扰了，你看到一只白猫没？”',
    peek: '两个人影挤在门外，怀里还抱着猫包。',
    icon: '🐈',
    reveal: '人家是真的在找猫，你差点成了楼道冷血王。'
  },
  {
    name: '抱猫的人',
    type: 'danger',
    knock: '指甲挠门比敲门更明显。',
    line: '“你家有猫味，开门让我进去找。”',
    peek: '怀里的猫包空着，里面却传来抓挠声。',
    icon: '👁️',
    reveal: '猫包是空的，响的是它自己的肚子。'
  },
  {
    name: '清洁阿姨',
    type: 'safe',
    knock: '拖把杆先碰墙再敲门，节奏很生活化。',
    line: '“楼道刚拖完，门口鞋架往里收一下。”',
    peek: '拖把头和黄色手套都看得见。',
    icon: '🧹',
    reveal: '清洁阿姨真是来提醒的，你差点让门口鞋架陪你挨骂。'
  },
  {
    name: '借拖把的雾影',
    type: 'danger',
    knock: '像布条擦门，没一下敲实。',
    line: '“借我一根拖把，我把楼道擦干净。”',
    peek: '影子脚下没有水渍，只有一团散不开的雾。',
    icon: '🌫️',
    reveal: '那东西想擦掉的不是楼道，是你的门槛。'
  },
  {
    name: '顺丰加急',
    type: 'safe',
    knock: '咚咚两下后马上报手机号尾号。',
    line: '“尾号 4821，加急件，签一下。”',
    peek: '扫描枪的红点正扫着门牌。',
    icon: '🚚',
    reveal: '真是加急件，差点因为你犹豫变成明早件。'
  },
  {
    name: '报尾号的假件',
    type: 'danger',
    knock: '报号前先笑了一下，像知道答案。',
    line: '“尾号 4821，对吧？你看我都知道。”',
    peek: '它举着快递单，但门牌号写反了。',
    icon: '📉',
    reveal: '好在你没开，真正的快递不会把门牌都认反。'
  }
];

const titleRules = [
  { min: 1500, title: '整栋楼最硬门神', summary: '你这门守得像有编制，楼道里的风都得先打报告。' },
  { min: 1100, title: '楼道判官', summary: '该开就开、该顶就顶，今晚整层住户都想给你送锦旗。' },
  { min: 780, title: '谨慎型求生专家', summary: '手稳、眼毒、脑子在线，就是偶尔会让外卖小哥怀疑人生。' },
  { min: 420, title: '门后生存员', summary: '能守住几轮，但还没练到把鬼和物业一眼分开。' },
  { min: 0, title: '楼道冷汗制造机', summary: '你不是太心软，就是太手滑，门里门外都被你整紧张了。' }
];

const screens = {
  start: document.getElementById('start-screen'),
  game: document.getElementById('game-screen'),
  result: document.getElementById('result-screen')
};

const scoreValue = document.getElementById('score-value');
const comboValue = document.getElementById('combo-value');
const clockValue = document.getElementById('clock-value');
const safetyValue = document.getElementById('safety-value');
const humanityValue = document.getElementById('humanity-value');
const roundValue = document.getElementById('round-value');
const responseValue = document.getElementById('response-value');
const clueKnock = document.getElementById('clue-knock');
const clueLine = document.getElementById('clue-line');
const cluePeek = document.getElementById('clue-peek');
const visitorName = document.getElementById('visitor-name');
const peepholeIcon = document.getElementById('peephole-icon');
const peepholeText = document.getElementById('peephole-text');
const timerFill = document.getElementById('timer-fill');
const feedbackBox = document.getElementById('feedback-box');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackDetail = document.getElementById('feedback-detail');
const bestScoreStart = document.getElementById('best-score-start');
const finalScore = document.getElementById('final-score');
const bestScoreResult = document.getElementById('best-score-result');
const resultTitle = document.getElementById('result-title');
const resultSummary = document.getElementById('result-summary');
const shareText = document.getElementById('share-text');
const copyHint = document.getElementById('copy-hint');

const startBtn = document.getElementById('start-btn');
const openBtn = document.getElementById('open-btn');
const barBtn = document.getElementById('bar-btn');
const restartBtn = document.getElementById('restart-btn');
const copyBtn = document.getElementById('copy-btn');

const state = {
  bestScore: Number(localStorage.getItem(STORAGE_KEY) || 0),
  score: 0,
  combo: 0,
  safety: 3,
  humanity: 3,
  round: 0,
  totalTime: 55,
  encounterTimeLeft: 0,
  currentEncounter: null,
  encounterLimit: 4.2,
  lastTick: 0,
  loopId: null,
  playing: false,
  lockInput: false,
  usedIndexes: []
};

function formatNumber(value) {
  return Number(value).toFixed(1);
}

function showScreen(target) {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  target.classList.add('active');
}

function pickEncounter() {
  if (state.usedIndexes.length === encounterPool.length) {
    state.usedIndexes = [];
  }
  let index = Math.floor(Math.random() * encounterPool.length);
  while (state.usedIndexes.includes(index)) {
    index = Math.floor(Math.random() * encounterPool.length);
  }
  state.usedIndexes.push(index);
  return encounterPool[index];
}

function calcEncounterLimit() {
  const limit = 4.3 - state.round * 0.08;
  return Math.max(2.15, limit);
}

function setFeedback(mode, title, detail) {
  feedbackBox.classList.remove('good', 'bad', 'neutral');
  feedbackBox.classList.add(mode);
  feedbackTitle.textContent = title;
  feedbackDetail.textContent = detail;
}

function updateBestScoreViews() {
  bestScoreStart.textContent = String(state.bestScore);
  bestScoreResult.textContent = String(state.bestScore);
}

function updateHUD() {
  scoreValue.textContent = String(state.score);
  comboValue.textContent = `x${state.combo}`;
  clockValue.textContent = formatNumber(Math.max(0, state.totalTime));
  safetyValue.textContent = String(state.safety);
  humanityValue.textContent = String(state.humanity);
  roundValue.textContent = String(Math.max(1, state.round));
  responseValue.textContent = `${formatNumber(Math.max(0, state.encounterTimeLeft))}s`;
  timerFill.style.transform = `scaleX(${Math.max(0, state.encounterTimeLeft / state.encounterLimit)})`;
}

function enableChoices(enabled) {
  openBtn.disabled = !enabled;
  barBtn.disabled = !enabled;
}

function renderEncounter(encounter) {
  visitorName.textContent = encounter.name;
  peepholeIcon.textContent = encounter.icon;
  peepholeText.textContent = encounter.peek;
  clueKnock.textContent = encounter.knock;
  clueLine.textContent = encounter.line;
  cluePeek.textContent = encounter.peek;
  feedbackBox.classList.remove('good', 'bad');
  setFeedback('neutral', '别慌，先看线索。', '正常人别乱顶，不对劲的更别手滑开门。');
}

function nextEncounter() {
  state.round += 1;
  state.encounterLimit = calcEncounterLimit();
  state.encounterTimeLeft = state.encounterLimit;
  state.currentEncounter = pickEncounter();
  state.lockInput = false;
  enableChoices(true);
  renderEncounter(state.currentEncounter);
  updateHUD();
}

function applyDangerFlash() {
  document.body.classList.remove('danger-pulse');
  void document.body.offsetWidth;
  document.body.classList.add('danger-pulse');
}

function resolveChoice(action, timedOut = false) {
  if (!state.playing || state.lockInput || !state.currentEncounter) return;
  state.lockInput = true;
  enableChoices(false);

  const encounter = state.currentEncounter;
  const correctAction = encounter.type === 'safe' ? 'open' : 'bar';
  const success = action === correctAction;

  if (success) {
    state.combo += 1;
    const speedBonus = Math.round(state.encounterTimeLeft * 45);
    const comboBonus = state.combo * 22;
    const baseScore = encounter.type === 'danger' ? 130 : 100;
    const gain = baseScore + speedBonus + comboBonus;
    state.score += gain;
    setFeedback(
      'good',
      encounter.type === 'danger' ? '顶得漂亮，门外没混进来。' : '开得够准，人情和分数都保住了。',
      `${encounter.reveal} +${gain} 分，连击来到 x${state.combo}。`
    );
  } else {
    state.combo = 0;
    if (timedOut || action === 'none') {
      state.safety -= 1;
      setFeedback('bad', '你犹豫太久，门外那玩意先靠近了。', `超时判定吃到惩罚。${encounter.reveal}`);
    } else if (encounter.type === 'danger') {
      state.safety -= 1;
      setFeedback('bad', '你把不该放进来的东西开进门了。', `${encounter.reveal} 安全值 -1。`);
    } else {
      state.humanity -= 1;
      setFeedback('bad', '这回你把正常人关门外了。', `${encounter.reveal} 人情值 -1。`);
    }
    applyDangerFlash();
  }

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem(STORAGE_KEY, String(state.bestScore));
  }

  updateBestScoreViews();
  updateHUD();

  if (state.safety <= 0 || state.humanity <= 0 || state.totalTime <= 0) {
    window.setTimeout(endGame, 950);
    return;
  }

  window.setTimeout(nextEncounter, 950);
}

function tick(timestamp) {
  if (!state.playing) return;
  if (!state.lastTick) state.lastTick = timestamp;
  const delta = Math.min(0.05, (timestamp - state.lastTick) / 1000);
  state.lastTick = timestamp;

  state.totalTime -= delta;
  state.encounterTimeLeft -= delta;

  if (state.totalTime <= 0) {
    state.totalTime = 0;
    updateHUD();
    endGame();
    return;
  }

  if (state.encounterTimeLeft <= 0 && !state.lockInput) {
    state.encounterTimeLeft = 0;
    updateHUD();
    resolveChoice('none', true);
    return;
  }

  updateHUD();
  state.loopId = window.requestAnimationFrame(tick);
}

function buildShareCopy(title, summary) {
  return [
    `我刚玩《半夜别开门》打了 ${state.score} 分，称号：${title}。`,
    `守到第 ${state.round} 次敲门，安全值 ${Math.max(state.safety, 0)}，人情值 ${Math.max(state.humanity, 0)}。`,
    summary,
    '你敢不敢来试试自己会不会把外卖小哥也当阿飘？'
  ].join('\n');
}

function endGame() {
  if (!state.playing) return;
  state.playing = false;
  enableChoices(false);
  if (state.loopId) {
    window.cancelAnimationFrame(state.loopId);
  }

  const rule = titleRules.find((item) => state.score >= item.min) || titleRules[titleRules.length - 1];
  const shareCopy = buildShareCopy(rule.title, rule.summary);

  finalScore.textContent = String(state.score);
  resultTitle.textContent = rule.title;
  resultSummary.textContent = rule.summary;
  shareText.value = shareCopy;
  copyHint.textContent = '复制出去晒战绩吧，别忘了顺手嘲笑一下朋友的胆量。';
  updateBestScoreViews();
  showScreen(screens.result);
}

function startGame() {
  state.score = 0;
  state.combo = 0;
  state.safety = 3;
  state.humanity = 3;
  state.round = 0;
  state.totalTime = 55;
  state.encounterTimeLeft = 0;
  state.currentEncounter = null;
  state.encounterLimit = 4.2;
  state.lastTick = 0;
  state.playing = true;
  state.lockInput = false;
  state.usedIndexes = [];

  updateBestScoreViews();
  showScreen(screens.game);
  nextEncounter();
  if (state.loopId) {
    window.cancelAnimationFrame(state.loopId);
  }
  state.loopId = window.requestAnimationFrame(tick);
}

async function copyShareText() {
  const text = shareText.value.trim();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      shareText.focus();
      shareText.select();
      document.execCommand('copy');
    }
    copyHint.textContent = '已复制，快去群里看看谁会把假物业放进门。';
  } catch (error) {
    shareText.focus();
    shareText.select();
    copyHint.textContent = '自动复制失败了，文案已经帮你选中，手动复制也就一下。';
  }
}

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);
openBtn.addEventListener('click', () => resolveChoice('open'));
barBtn.addEventListener('click', () => resolveChoice('bar'));
copyBtn.addEventListener('click', copyShareText);

updateBestScoreViews();
showScreen(screens.start);
