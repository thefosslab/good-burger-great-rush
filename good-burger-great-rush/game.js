// ================================================================
//  GOOD BURGER, GREAT RUSH — v3.0
//  3-min shift · 好评率 · Phase system · Settlement · Upgrades
// ================================================================

'use strict';

// ----------------------------------------------------------------
// I18N
// ----------------------------------------------------------------
const currentLang = 'zh';

const LANG = {
  en: {
    // Menu
    tagline:   "America's Fastest Diner",
    bestLabel: 'BEST EARNINGS',
    startBtn:  (n) => `Day ${n} — OPEN!`,
    hint:      '<span>Tap stations</span> to collect · <span>SERVE</span> to complete orders',
    // HUD
    lblScore:  'COINS',
    lblCombo:  'COMBO',
    lblTime:   'TIME LEFT',
    lblRating: 'RATING',
    orderEmpty:'Waiting for orders…',
    trayLabel: 'YOUR TRAY',
    trayHint:  'Tap a station below ↓',
    clearBtn:  'CLEAR',
    serveBtn:  'SERVE',
    // Stations
    stn: { bun:'BUN', patty:'GRILL', topping:'CHEESE', drink:'DRINK',
           ketchup:'KETCHUP', mayo:'MAYO', bbq:'BBQ SAUCE' },
    sauceBarLabel: 'SAUCE BAR',
    // Tray states
    trayReady:   '✓ READY TO SERVE',
    trayNoMatch: '✕ NO MATCH — CLEAR IT',
    trayWorking: '…collecting',
    // Feedback
    stationFixed:  'Fixed! ✓',
    orderLost:     'Order lost! Rating down',
    stationJammed: (s) => `${s} jammed! ${CFG.JAM_DURATION/1000}s`,
    notReady:      'Not ready yet!',
    trayFull:      'Tray full! CLEAR first ✕',
    perfectStreak: 'PERFECT STREAK! Rating up',
    perfect:       'PERFECT!',
    good:          'GOOD!',
    close:         'CLOSE CALL!',
    ratingUp:      (n) => `Rating +${n}%`,
    trayCleared:   'Tray cleared ✕  −Combo  −Rating',
    // Phases
    phaseEarlyBanner:  'Morning Shift',
    phaseLunchBanner:  'Lunch Time!',
    phaseRushBanner:   'HAPPY HOUR ×2 COINS',
    phaseRushFeedback: 'HAPPY HOUR! Final sprint! ×2 coins!',
    // Pause
    pauseTitle:  'Paused',
    pauseDay:    (n) => `Day ${n}`,
    resumeBtn:   'Resume ▶',
    quitBtn:     'Back to Menu',
    // Day banner
    dayBanner:   (n) => `Day ${n}`,
    // Chaos
    chaosMsg:  'Rating hit 0%! Kitchen Chaos!',
    chaosOver: 'Chaos over! Rating reset to 30%',
    // Settlement
    settleTitle:    (n) => `Day ${n} Done!`,
    settleRevenue:  "Today's Earnings",
    settleServed:   'Orders Served',
    settleRating:   'Customer Rating',
    settleBase:     'Base Coins',
    settleTotal:    'Coins Earned',
    settleWallet:   'Wallet',
    settleNextDay:  (n) => `Day ${n} — Next ▶`,
    settleUpgrade:  'Upgrade Kitchen',
    settleMenu:     'Main Menu',
    settleNewBest:  'New Record!',
    settleDay:      (n) => `Day ${n}`,
    ratingExcellent:'Excellent! More customers tomorrow',
    ratingGood:     'Good service! Normal traffic',
    ratingOkay:     'Mediocre… Fewer customers tomorrow',
    ratingBad:      'Bad reviews… Much fewer customers',
    // Sauce unlock section
    upgSauceTitle:   'Sauce Stations',
    upgSauceSub:     'Each sauce unlocks new high-value orders',
    sauceKetchupName:'Ketchup Station',
    sauceKetchupDesc:'Unlocks 3 ketchup recipes (harder orders, more coins)',
    sauceMayoName:   'Mayo Station',
    sauceMayoDesc:   'Unlocks 2 mayo recipes',
    sauceBbqName:    'BBQ Sauce Station',
    sauceBbqDesc:    'Unlocks 3 BBQ recipes (highest value)',
    // Recipes (updated with sauce entries)
    recipes: {
      burger:'Burger', cburgr:'Cheeseburger', drink:'Drink', snack:'Cheese Snack',
      meal:'Combo Meal', dlxmeal:'Deluxe Meal',
      kt_snack:'Ketchup Snack', kt_burg:'Ketchup Burger', kt_meal:'Ketchup Set',
      mayo_burg:'Mayo Burger', chef_stack:"Chef's Stack",
      bbq_patty:'BBQ Patty', bbq_burg:'BBQ Burger', bbq_set:'BBQ Set',
    },
    // Upgrade screen
    upgTitle:          'Kitchen Upgrades',
    upgWalletLabel:    'Coins',
    upgTabUpgrade:     'Station Upgrades',
    upgTabMenu:        'Menu Unlocks',
    upgStartDay:       (n) => `Day ${n} — Open ▶`,
    upgBackSettle:     '← Back to Results',
    upgMaxLevel:       'MAX ✓',
    upgBuy:            (cost) => `${cost} 金币`,
    upgCantAfford:     'Need more coins',
    upgJustUnlocked:   'Unlocked!',
    upgAlreadyUnlocked:'Unlocked',
    upgLocked:         'Locked',
    upgUnlockBtn:      (cost) => `Unlock ${cost} coins`,
    upgEffectLabel:    'Effect',
    upgLevelLabel:     'Lv',
    // Upgrade item names
    upgGrillSpeedName:    'Grill Upgrade',
    upgGrillSpeedFx:      (v) => v === 'wider' ? 'Wider perfect zone' : v === 'fast' ? 'Faster cooking' : v === 'dual' ? '2 grill slots!' : `Lv ${v}`,
    upgDrinkUpgradeName:  'Drink Station',
    upgDrinkUpgradeFx:    (v) => v === 'wider' ? 'Wider perfect zone' : v === 'fast' ? 'Faster filling' : v === 'auto' ? 'Auto-pour machine!' : `Lv ${v}`,
    upgBunStorageName:    'Bun Storage',
    upgBunStorageFx:      (v) => `Store ${v} buns in advance`,
    upgOrderTimerName:    'Order Timer',
    upgOrderTimerFx:      (pct) => `Orders last +${Math.round((pct-1)*100)}% longer`,
    upgComboShieldName:   'Combo Shield',
    upgComboShieldFx:     (n) => n > 0 ? `Keep ${n} combo on break` : 'No shield',
    upgRatingShieldName:  'Rating Shield',
    upgRatingShieldFx:    (n) => `Expired order: −${n}% rating`,
    recipeItems: {
      bun:'面包', patty:'肉饼', topping:'芝士', drink:'饮料',
      ketchup:'番茄酱', mayo:'蛋黄酱', bbq:'BBQ',
    },
  },

  zh: {
    // 菜单
    tagline:   '最手忙脚乱の快餐模拟',
    bestLabel: '最佳收入',
    startBtn:  (n) => `第 ${n} 天 — 开店！`,
    hint:      '<span>点击工位</span>取料 · <span>出单</span>完成订单',
    // HUD
    lblScore:  '金币',
    lblCombo:  '连击',
    lblTime:   '剩余时间',
    lblRating: '好评率',
    orderEmpty:'等待订单…',
    trayLabel: '托  盘',
    trayHint:  '点击下方工位取料 ↓',
    clearBtn:  '清空',
    serveBtn:  '出单',
    // 工位
    stn: { bun:'面包', patty:'烤肉', topping:'芝士', drink:'饮料',
           ketchup:'番茄酱', mayo:'蛋黄酱', bbq:'BBQ酱' },
    sauceBarLabel: '酱料台',
    // 托盘状态
    trayReady:   '✓ 可以出单了！',
    trayNoMatch: '✕ 无法匹配，清空吧',
    trayWorking: '…收集中',
    // 反馈
    stationFixed:  '工位修好了！',
    orderLost:     '订单超时！好评率↓',
    stationJammed: (s) => `${s}工位卡住！${CFG.JAM_DURATION/1000}秒`,
    notReady:      '还没准备好！',
    trayFull:      '托盘满了！先清空',
    perfectStreak: '完美五连！好评率↑',
    perfect:       '完美！',
    good:          '不错！',
    close:         '险过！',
    ratingUp:      (n) => `好评 +${n}%`,
    trayCleared:   '托盘已清空  −连击  −好评率',
    // 营业阶段
    phaseEarlyBanner:  '早客时段',
    phaseLunchBanner:  '午餐时段！',
    phaseRushBanner:   '高峰冲刺  ×2 金币',
    phaseRushFeedback: '高峰冲刺！最后 40 秒 ×2 金币！',
    // 暂停
    pauseTitle:  '暂停',
    pauseDay:    (n) => `第 ${n} 天`,
    resumeBtn:   '继续游戏',
    quitBtn:     '返回主菜单',
    // 日期横幅
    dayBanner:   (n) => `第 ${n} 天`,
    // 厨房混乱
    chaosMsg:  '好评归零！厨房大乱！',
    chaosOver: '厨房平息！好评率恢复 30%',
    // 结算
    settleTitle:    (n) => `第 ${n} 天营业完成！`,
    settleRevenue:  '今日收入',
    settleServed:   '出单数',
    settleRating:   '顾客好评率',
    settleBase:     '基础金币',
    settleTotal:    '获得金币',
    settleWallet:   '金币余额',
    settleNextDay:  (n) => `第 ${n} 天 — 继续 ▶`,
    settleUpgrade:  '升级厨房',
    settleMenu:     '返回主菜单',
    settleNewBest:  '单日新纪录！',
    settleDay:      (n) => `第 ${n} 天`,
    ratingExcellent:'口碑极佳！明日客流大增',
    ratingGood:     '顾客满意！明日客流正常',
    ratingOkay:     '一般般… 明日客流下降',
    ratingBad:      '顾客抱怨… 明日客流骤减',
    // 酱料解锁
    upgSauceTitle:   '酱料台',
    upgSauceSub:     '解锁新酱料工位，接受更难、更赚钱的订单',
    sauceKetchupName:'番茄酱工位',
    sauceKetchupDesc:'解锁 3 道番茄酱食谱，出单得更多分',
    sauceMayoName:   '蛋黄酱工位',
    sauceMayoDesc:   '解锁 2 道蛋黄酱食谱',
    sauceBbqName:    'BBQ酱工位',
    sauceBbqDesc:    '解锁 3 道 BBQ 食谱（价值最高）',
    // 订单名称（含酱料）
    recipes: {
      burger:'汉堡', cburgr:'芝士堡', drink:'饮料', snack:'芝士小食',
      meal:'套餐', dlxmeal:'豪华套餐',
      kt_snack:'番茄小食', kt_burg:'番茄汉堡', kt_meal:'番茄套餐',
      mayo_burg:'蛋黄酱堡', chef_stack:'主厨叠堡',
      bbq_patty:'BBQ 肉排', bbq_burg:'BBQ 汉堡', bbq_set:'BBQ 套餐',
    },
    // 升级商店
    upgTitle:          '厨房升级',
    upgWalletLabel:    '金币余额',
    upgTabUpgrade:     '工位升级',
    upgTabMenu:        '菜单解锁',
    upgStartDay:       (n) => `第 ${n} 天 — 开店 ▶`,
    upgBackSettle:     '← 查看结算',
    upgMaxLevel:       '已满级 ✓',
    upgBuy:            (cost) => `${cost} 金币`,
    upgCantAfford:     '金币不足',
    upgJustUnlocked:   '已解锁！',
    upgAlreadyUnlocked:'已解锁',
    upgLocked:         '未解锁',
    upgUnlockBtn:      (cost) => `解锁  ${cost} 金币`,
    upgEffectLabel:    '效果',
    upgLevelLabel:     '等级',
    // 升级项名称
    upgGrillSpeedName:    '烤架升级',
    upgGrillSpeedFx:      (v) => v === 'wider' ? '完美区间加宽' : v === 'fast' ? '烹饪更快' : v === 'dual' ? '双烤位！同时烤2块' : `Lv ${v}`,
    upgDrinkUpgradeName:  '饮料台升级',
    upgDrinkUpgradeFx:    (v) => v === 'wider' ? '完美区间加宽' : v === 'fast' ? '注饮更快' : v === 'auto' ? '自动咖啡机！' : `Lv ${v}`,
    upgBunStorageName:    '面包储存架',
    upgBunStorageFx:      (v) => `可预烤 ${v} 个面包备用`,
    upgOrderTimerName:    '订单宽限',
    upgOrderTimerFx:      (pct) => `订单时限延长 +${Math.round((pct-1)*100)}%`,
    upgComboShieldName:   '连击保护盾',
    upgComboShieldFx:     (n) => n > 0 ? `断连后保留 ${n} 连击` : '暂无保护',
    upgRatingShieldName:  '好评盾',
    upgRatingShieldFx:    (n) => `订单超时 好评率只 −${n}%`,
    recipeItems: {
      bun:'面包', patty:'肉饼', topping:'芝士', drink:'饮料',
      ketchup:'番茄酱', mayo:'蛋黄酱', bbq:'BBQ',
    },
  },
};

function t(key) { return LANG[currentLang][key]; }

function applyLang() {
  const L = LANG[currentLang];

  setText('ui-tagline',    L.tagline);
  setText('ui-best-label', L.bestLabel);
  const sb = document.getElementById('btn-start');
  const nextDay = (G.career?.dayCount || 0) + 1;
  if (sb) sb.textContent = L.startBtn(nextDay);
  const hintEl = document.getElementById('ui-hint');
  if (hintEl) hintEl.innerHTML = L.hint;

  setText('ui-lbl-score',  L.lblScore);
  setText('ui-lbl-combo',  L.lblCombo);
  setText('ui-lbl-time',   L.lblTime);
  setText('ui-lbl-rating', L.lblRating);
  setText('order-empty-msg',  L.orderEmpty);
  setText('tray-label',       L.trayLabel);
  setText('tray-hint',        L.trayHint);
  setText('ui-clear-lbl',     L.clearBtn);
  setText('ui-serve-lbl',     L.serveBtn);

  for (const [id, name] of Object.entries(L.stn)) setText(`sn-${id}`, name);
  setText('sauce-bar-label', L.sauceBarLabel);

  // Settlement
  setText('ui-settle-revenue-lbl', L.settleRevenue);
  setText('ui-settle-served-lbl',  L.settleServed);
  setText('ui-settle-rating-lbl',  L.settleRating);
  setText('ui-settle-base-lbl',    L.settleBase);
  setText('ui-settle-mult-lbl',    L.settleMult);
  setText('ui-settle-total-lbl',   L.settleTotal);
  setText('ui-settle-wallet-lbl',  L.settleWallet);
  const nextDayN = (G.career?.dayCount || 0) + 1;
  setText('btn-next-day',          L.settleNextDay(nextDayN));
  setText('btn-to-upgrade',        L.settleUpgrade);
  setText('btn-settle-menu',       L.settleMenu);

  // Upgrade screen
  setText('upg-screen-title', L.upgTitle);
  setText('upg-wallet-label', L.upgWalletLabel);
  setText('tab-btn-upgrade',  L.upgTabUpgrade);
  setText('tab-btn-menu',     L.upgTabMenu);
  setText('btn-start-day',    L.upgStartDay(nextDayN));
  setText('btn-upgrade-back', L.upgBackSettle);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined) el.textContent = val;
}

// ----------------------------------------------------------------
// AUDIO ENGINE — Pure Web Audio API (zero dependencies, works on file://)
//
// Sound design layers:
//   ① Pluck   — filtered noise burst + sine tail → marimba/xylophone
//   ② Bell    — sine + 3x harmonic FM → glockenspiel sparkle
//   ③ Warm    — triangle arpeggio → gentle fanfare
//   ④ Buzz    — sawtooth + lowpass → negative feedback
//   ⑤ Metal   — square cluster → mechanical hit
//   Convolver → algorithmic impulse reverb on ①②③
// ----------------------------------------------------------------
const SFX = (() => {
  let _ctx = null, _muted = false, _reverbNode = null;

  function ctx() {
    if (!_ctx) {
      _ctx = new (window.AudioContext || window.webkitAudioContext)();
      _buildReverb();
    }
    if (_ctx.state === 'suspended') _ctx.resume();
    return _ctx;
  }

  // Algorithmic impulse response — short 0.6 s room reverb
  function _buildReverb() {
    const c = _ctx, len = c.sampleRate * 0.6;
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
      }
    }
    _reverbNode = c.createConvolver();
    _reverbNode.buffer = buf;
    const wet = c.createGain();
    wet.gain.value = 0.18;
    _reverbNode.connect(wet);
    wet.connect(c.destination);
  }

  function rev() { return _reverbNode; }

  // Note name → frequency
  const NOTE_FREQ = {};
  (() => {
    const names = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
    for (let oct = 0; oct <= 8; oct++) {
      for (let i = 0; i < 12; i++) {
        const midi = (oct + 1) * 12 + i;
        NOTE_FREQ[names[i] + oct] = 440 * Math.pow(2, (midi - 69) / 12);
      }
    }
    NOTE_FREQ['Bb3'] = NOTE_FREQ['A#3'];
  })();

  function n2f(n) { return NOTE_FREQ[n] || 440; }

  // ① Pluck — short noise burst (attack) + damped sine (body)
  function pluck(note, vol = 0.18) {
    if (_muted) return;
    const c = ctx(), t = c.currentTime, f = n2f(note);

    // Noise burst
    const nLen = c.sampleRate * 0.015;
    const nBuf = c.createBuffer(1, nLen, c.sampleRate);
    const nData = nBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) nData[i] = (Math.random() * 2 - 1);
    const nSrc = c.createBufferSource();
    nSrc.buffer = nBuf;
    const nFilt = c.createBiquadFilter();
    nFilt.type = 'bandpass'; nFilt.frequency.value = f * 2; nFilt.Q.value = 1.5;
    const nGain = c.createGain();
    nGain.gain.setValueAtTime(vol * 0.7, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    nSrc.connect(nFilt); nFilt.connect(nGain); nGain.connect(c.destination);
    if (rev()) nGain.connect(rev());
    nSrc.start(t); nSrc.stop(t + 0.04);

    // Sine body
    const osc = c.createOscillator();
    osc.type = 'sine'; osc.frequency.value = f;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    osc.connect(g); g.connect(c.destination);
    if (rev()) g.connect(rev());
    osc.start(t); osc.stop(t + 0.26);
  }

  // ② Bell — FM-like sparkle: carrier sine + modulated harmonic
  function bell(note, dur = 0.4, vol = 0.12) {
    if (_muted) return;
    const c = ctx(), t = c.currentTime, f = n2f(note);
    // Modulator
    const mod = c.createOscillator();
    mod.type = 'sine'; mod.frequency.value = f * 3.5;
    const modG = c.createGain();
    modG.gain.setValueAtTime(f * 2, t);
    modG.gain.exponentialRampToValueAtTime(1, t + dur * 0.8);
    mod.connect(modG);
    // Carrier
    const car = c.createOscillator();
    car.type = 'sine'; car.frequency.value = f;
    modG.connect(car.frequency);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    car.connect(g); g.connect(c.destination);
    if (rev()) g.connect(rev());
    mod.start(t); car.start(t);
    mod.stop(t + dur + 0.02); car.stop(t + dur + 0.02);
  }

  // ③ Warm triangle tone
  function warm(note, dur = 0.2, vol = 0.1) {
    if (_muted) return;
    const c = ctx(), t = c.currentTime, f = n2f(note);
    const osc = c.createOscillator();
    osc.type = 'triangle'; osc.frequency.value = f;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(c.destination);
    if (rev()) g.connect(rev());
    osc.start(t); osc.stop(t + dur + 0.01);
  }

  // ④ Buzz — sawtooth through lowpass
  function buzz(note, dur = 0.12, vol = 0.13) {
    if (_muted) return;
    const c = ctx(), t = c.currentTime, f = n2f(note);
    const osc = c.createOscillator();
    osc.type = 'sawtooth'; osc.frequency.value = f;
    const filt = c.createBiquadFilter();
    filt.type = 'lowpass'; filt.frequency.value = f * 3; filt.Q.value = 2;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(filt); filt.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + dur + 0.01);
  }

  // ⑤ Metal hit — detuned square cluster
  function metal(dur = 0.12, vol = 0.08) {
    if (_muted) return;
    const c = ctx(), t = c.currentTime;
    [178, 263, 397, 587].forEach(f => {
      const osc = c.createOscillator();
      osc.type = 'square'; osc.frequency.value = f;
      const g = c.createGain();
      g.gain.setValueAtTime(vol * 0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + dur + 0.01);
    });
  }

  // Pentatonic scale for combo ramp
  const PENTA = ['C5','D5','E5','G5','A5','C6','D6','E6','G6'];

  return {
    setMuted(v) { _muted = v; },

    tap:     () => pluck('A4', 0.13),

    good:    () => {
      pluck('C5', 0.16);
      setTimeout(() => pluck('E5', 0.14), 70);
      setTimeout(() => pluck('G5', 0.12), 140);
    },

    perfect: () => {
      bell('G5', 0.35, 0.10);
      setTimeout(() => bell('B5', 0.3, 0.10), 90);
      setTimeout(() => bell('D6', 0.3, 0.10), 180);
      setTimeout(() => bell('G6', 0.5, 0.13), 290);
    },

    expire:  () => { buzz('Bb3', 0.18, 0.14); setTimeout(() => buzz('G3', 0.2, 0.12), 130); },

    error:   () => buzz('A3', 0.12, 0.14),

    combo:   (lv) => pluck(PENTA[Math.min(lv - 1, PENTA.length - 1)], 0.16),

    rush:    () => {
      ['C5','E5','G5','C6','E6'].forEach((nt, i) =>
        setTimeout(() => warm(nt, 0.15, 0.09), i * 100));
    },

    settle:  () => {
      ['C5','E5','G5','E5','G5','B5','C6'].forEach((nt, i) =>
        setTimeout(() => bell(nt, i === 6 ? 0.5 : 0.3, 0.10), i * 130));
    },

    unlock:  () => {
      ['G5','A5','B5','C6'].forEach((nt, i) =>
        setTimeout(() => bell(nt, 0.3, 0.11), i * 100));
    },

    upgrade: () => { pluck('C5', 0.16); setTimeout(() => pluck('G5', 0.14), 90); },

    chaos:   () => { metal(0.14, 0.08); setTimeout(() => metal(0.16, 0.06), 160); },

    jam:     () => metal(0.08, 0.07),
  };
})();

// ----------------------------------------------------------------
// BGM — Pure Web Audio API looping diner-jazz background
// C major pentatonic melody + bass; 114 BPM, Rush → 132 BPM
// ----------------------------------------------------------------
const BGM = (() => {
  let _ctx = null, _running = false, _muted = false, _timer = null;
  let _bpm = 114, _melVol = 0.06;
  let _reverbNode = null;

  const NOTE_FREQ = {};
  (() => {
    const names = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
    for (let oct = 0; oct <= 8; oct++) {
      for (let i = 0; i < 12; i++) {
        const midi = (oct + 1) * 12 + i;
        NOTE_FREQ[names[i] + oct] = 440 * Math.pow(2, (midi - 69) / 12);
      }
    }
  })();

  function n2f(n) { return NOTE_FREQ[n] || 440; }

  function _ensureCtx() {
    if (!_ctx) {
      _ctx = new (window.AudioContext || window.webkitAudioContext)();
      const len = _ctx.sampleRate * 0.8;
      const buf = _ctx.createBuffer(2, len, _ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      _reverbNode = _ctx.createConvolver();
      _reverbNode.buffer = buf;
      const wet = _ctx.createGain();
      wet.gain.value = 0.22;
      _reverbNode.connect(wet);
      wet.connect(_ctx.destination);
    }
    if (_ctx.state === 'suspended') _ctx.resume();
    return _ctx;
  }

  function _playNote(freq, type, dur, vol, useRev) {
    const c = _ensureCtx(), t = c.currentTime;
    const osc = c.createOscillator();
    osc.type = type; osc.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(c.destination);
    if (useRev && _reverbNode) g.connect(_reverbNode);
    osc.start(t); osc.stop(t + dur + 0.01);
  }

  // 16-step pattern (eighth notes), null = rest
  const MEL  = ['C5',null,'E5',null,'G5',null,'E5',null,
                'A4',null,'D5',null,'E5',null,'G5',null];
  const BASS = [null,null,'C3',null,null,null,null,null,
                null,null,'G2',null,null,null,'E2',null];

  let _step = 0;

  function _tick() {
    if (_muted || !_running) return;
    const mel = MEL[_step % MEL.length];
    const bas = BASS[_step % BASS.length];
    if (mel) _playNote(n2f(mel), 'triangle', 0.22, _melVol, true);
    if (bas) _playNote(n2f(bas), 'sine', 0.35, 0.035, false);
    _step++;
    const msPerBeat = 60000 / _bpm;
    const msPerEighth = msPerBeat / 2;
    _timer = setTimeout(_tick, msPerEighth);
  }

  return {
    setMuted(v) {
      _muted = v;
      if (v && _running) { clearTimeout(_timer); _running = false; }
      else if (!v && !_running) this.start();
    },

    start() {
      if (_muted || _running) return;
      _ensureCtx();
      _running = true;
      _step = 0;
      _bpm = 114;
      _melVol = 0.06;
      _tick();
    },

    rushMode()   { _bpm = 132; _melVol = 0.09; },
    normalMode() { _bpm = 114; _melVol = 0.06; },

    stop() {
      if (!_running) return;
      _running = false;
      clearTimeout(_timer);
    },
  };
})();

// ----------------------------------------------------------------
// HAPTICS
// ----------------------------------------------------------------
const HFX = {
  light:  () => navigator.vibrate && navigator.vibrate(8),
  medium: () => navigator.vibrate && navigator.vibrate(22),
  heavy:  () => navigator.vibrate && navigator.vibrate([25, 8, 25]),
};

// ----------------------------------------------------------------
// CONFIG
// ----------------------------------------------------------------
const CFG = {
  MAX_ORDERS:  5,
  MAX_TRAY:    4,

  DAY_DURATION: 120000,
  PHASE_LUNCH:   35000,
  PHASE_RUSH:    90000,

  SPAWN_EARLY: 2600,
  SPAWN_LUNCH: 2000,
  SPAWN_RUSH:  1600,
  MIN_INTERVAL: 1300,

  // ── COOKING TIMINGS (ms) ──
  // Patty: cooking → perfect → done → burnt
  PATTY_COOK:     1500,  // 0 – 1.5s: raw/cooking (not ready yet)
  PATTY_PERFECT:  2500,  // 1.5 – 2.5s: PERFECT zone (green)
  PATTY_DONE:     3500,  // 2.5 – 3.5s: OK zone (yellow)
  PATTY_BURNT:    3500,  // >= 3.5s: burnt (red), 1s cleanup
  PATTY_CLEANUP:  1000,

  // Drink: fill speed (% per second), perfect zone
  DRINK_FILL_SPEED: 70,   // %/s — fills in ~1.4s
  DRINK_PERFECT_LO: 65,
  DRINK_PERFECT_HI: 82,
  DRINK_OVERFLOW:   95,

  // Sauce: squeeze delay (ms)
  SAUCE_DELAY: 400,

  // Rating
  RATING_ORDER_LOST:  5,
  RATING_CLEAR:       2,
  RATING_CLOSE:       1,
  RATING_PERFECT_GAIN:1,
  RATING_PERFECT_COOK:1,  // bonus for perfect-cooked ingredient
  RATING_STREAK_GAIN: 3,
  RATING_BURNT:       2,  // penalty for burning food

  CHAOS_DURATION: 8000,
  CHAOS_RESET_TO: 30,

  RUSH_COIN_MULT: 2,

  JAM_CHANCE:    0.06,
  JAM_DURATION:  5000,

  COMBO_TABLE: [
    { min: 1,  mult: 1.0, label: '×1',    color: '#FFFFFF' },
    { min: 5,  mult: 1.5, label: '×1.5',  color: '#FFD60A' },
    { min: 10, mult: 2.0, label: '×2',    color: '#FF9500' },
    { min: 15, mult: 3.0, label: '×3',    color: '#FF6B35' },
    { min: 20, mult: 5.0, label: '×5!', color: '#FF2D55' },
  ],

  // ── UPGRADE DEFINITIONS ──
  // Grill: Lv1 wider perfect, Lv2 wider+faster, Lv3 2 slots
  // Drink: Lv1 wider zone, Lv2 wider+faster, Lv3 auto-fill
  // Bun:   Lv1 2-storage
  UPGRADES: {
    grillSpeed:    { costs:[30, 60, 100], effects:['wider','fast','dual'] },
    orderTimer:    { costs:[25, 50,  80], effects:[1.2,  1.4,  1.6]  },
    drinkUpgrade:  { costs:[25, 50,  80], effects:['wider','fast','auto'] },
    bunStorage:    { costs:[40],          effects:[2] },
    comboShield:   { costs:[45, 90      ], effects:[3,    5]           },
    ratingShield:  { costs:[35, 70      ], effects:[3,    1]           },
  },

  // ── UNLOCKABLE RECIPES (require tips) ──
  UNLOCK_RECIPES: [
    { id:'meal',    cost: 50  },
    { id:'dlxmeal', cost: 100 },
  ],

  // ── UNLOCKABLE SAUCES (each unlocks a sauce station + recipes) ──
  UNLOCK_SAUCES: [
    { id:'ketchup', cost: 30, recipes:['kt_snack', 'kt_burg', 'kt_meal']   },
    { id:'mayo',    cost: 50, recipes:['mayo_burg', 'chef_stack']          },
    { id:'bbq',     cost: 70, recipes:['bbq_patty', 'bbq_burg', 'bbq_set'] },
  ],

  // ── DINING AREA ──
  TABLE_COSTS:       [80, 200, 400, 800],
  CLEANER_COST:      150,
  CLEANER_DAILY:     15,
  WAITER_COST:       250,
  WAITER_DAILY:      25,
  // ── PROMOTIONS (boost shopRating) ──
  PROMOS: [
    { id: 'flyer',    name: '发传单',    desc: '门口发传单，评分 +0.2',   cost: 100,  ratingBoost: 0.2 },
    { id: 'social',   name: '社媒推广',  desc: '社交媒体宣传，评分 +0.3', cost: 300,  ratingBoost: 0.3 },
    { id: 'festival', name: '美食节',    desc: '举办美食节活动，评分 +0.5', cost: 800,  ratingBoost: 0.5 },
  ],
  EAT_TIME_MIN:      8000,
  EAT_TIME_MAX:      12000,
  WAITER_EAT_MULT:   0.7,
  TIP_RATIO_MIN:     0.20,
  TIP_RATIO_MAX:     0.40,
  WAITER_TIP_MULT:   1.2,
  CLEANER_AUTO_DELAY:2000,
  CLEAN_ANIM_MS:     400,
};

// ----------------------------------------------------------------
// DATA
// ----------------------------------------------------------------
const ASSETS = 'assets/';
const INGR = {
  bun:     { id:'bun',     img: ASSETS+'bun.png',          label:'Bun'     },
  patty:   { id:'patty',   img: ASSETS+'patty_cooked.png', label:'Patty'   },
  topping: { id:'topping', img: ASSETS+'topping.png',      label:'Topping' },
  drink:   { id:'drink',   img: ASSETS+'drink.png',        label:'Drink'   },
  ketchup: { id:'ketchup', img: ASSETS+'ketchup.png',      label:'Ketchup' },
  mayo:    { id:'mayo',    img: ASSETS+'mayo.png',         label:'Mayo'    },
  bbq:     { id:'bbq',     img: ASSETS+'bbq.png',          label:'BBQ'     },
};
const COOK_IMGS = {
  raw:    ASSETS+'patty_raw.png',
  cooked: ASSETS+'patty_cooked.png',
};
const NPC_IMGS = [1,2,3,4,5,6,7,8].map(i => ASSETS + `npc_${i}.png`);
const TABLE_IMGS = [ASSETS+'table_1.png', ASSETS+'table_2.png'];
const DIRTY_IMG  = ASSETS+'dirty_dishes.png';

function ingrImg(id, cls, size) {
  const c = cls ? ` class="${cls}"` : '';
  const src = INGR[id]?.img || '';
  if (!src) return id;
  const s = size ? ` style="width:${size}px;height:${size}px"` : '';
  return `<img src="${src}"${c}${s} alt="${id}" draggable="false">`;
}

// Recipes: meal/dlxmeal need tip unlock; sauce recipes need sauce unlock
const RECIPES = [
  // ── Tier 1 base (always available) ──
  { id:'burger',     items:['bun','patty'],                        tier:1, price: 5, timeLimit:15 },
  { id:'cburgr',     items:['bun','patty','topping'],              tier:1, price: 8, timeLimit:18 },
  { id:'drink',      items:['drink'],                              tier:1, price: 3, timeLimit:12 },
  { id:'snack',      items:['topping'],                            tier:1, price: 2, timeLimit:10 },
  // ── Tier 2 (tip unlocks) ──
  { id:'meal',       items:['bun','patty','drink'],                tier:2, price:12, timeLimit:22 },
  { id:'dlxmeal',    items:['bun','patty','topping','drink'],      tier:2, price:15, timeLimit:28 },
  // ── Tier 3 sauce — simple (lunch phase, sauce station unlock) ──
  { id:'kt_snack',   items:['topping','ketchup'],                  tier:3, sauceReq:'ketchup', price: 4, timeLimit:11 },
  { id:'bbq_patty',  items:['patty','bbq'],                        tier:3, sauceReq:'bbq',     price: 6, timeLimit:12 },
  { id:'kt_burg',    items:['bun','patty','ketchup'],              tier:3, sauceReq:'ketchup', price:10, timeLimit:18 },
  { id:'mayo_burg',  items:['bun','patty','mayo'],                 tier:3, sauceReq:'mayo',    price:10, timeLimit:18 },
  { id:'bbq_burg',   items:['bun','patty','bbq'],                  tier:3, sauceReq:'bbq',     price:12, timeLimit:18 },
  // ── Tier 4 sauce — complex (rush phase) ──
  { id:'kt_meal',    items:['bun','patty','ketchup','drink'],      tier:4, sauceReq:'ketchup', price:15, timeLimit:24 },
  { id:'chef_stack', items:['bun','patty','topping','mayo'],       tier:4, sauceReq:'mayo',    price:15, timeLimit:22 },
  { id:'bbq_set',    items:['bun','patty','bbq','drink'],          tier:4, sauceReq:'bbq',     price:18, timeLimit:24 },
];

// ----------------------------------------------------------------
// CAREER  (persisted between sessions)
// ----------------------------------------------------------------
const CAREER_KEY = 'gbgr_career';

function careerDefaults() {
  return {
    dayCount:        0,
    walletTips:      0,
    totalTips:       0,
    bestDayScore:    0,
    totalServed:     0,
    bestCombo:       0,
    upgrades: {
      grillSpeed:    0,
      orderTimer:    0,
      drinkUpgrade:  0,
      bunStorage:    0,
      comboShield:   0,
      ratingShield:  0,
    },
    // Base recipes start unlocked; tier-2 combos require purchase
    unlockedRecipes: ['burger', 'cburgr', 'drink', 'snack'],
    // Sauce stations start locked; each requires tip purchase
    unlockedSauces:  [],
    // Dining area
    upgTableCount:   1,
    upgCleaner:      false,
    upgWaiter:       false,
    // Shop rating (1.0 ~ 5.0, like Dianping/Yelp)
    shopRating:      3.0,
  };
}

function loadCareer() {
  try {
    const stored = JSON.parse(localStorage.getItem(CAREER_KEY) || 'null');
    if (!stored) return careerDefaults();
    // Merge in case new fields were added
    const def = careerDefaults();
    return {
      ...def, ...stored,
      upgrades:       { ...def.upgrades, ...(stored.upgrades || {}) },
      unlockedRecipes: stored.unlockedRecipes || def.unlockedRecipes,
      unlockedSauces:  stored.unlockedSauces  || def.unlockedSauces,
    };
  } catch { return careerDefaults(); }
}

function saveCareer(career) {
  localStorage.setItem(CAREER_KEY, JSON.stringify(career));
}

// ----------------------------------------------------------------
// UPGRADE EFFECTS  (runtime computed from career.upgrades)
// ----------------------------------------------------------------
function applyUpgrades() {
  const upg = G.career.upgrades;

  // Grill upgrades: Lv1=wider perfect, Lv2=faster cook, Lv3=dual slots
  const gsLvl = upg.grillSpeed || 0;
  G.upgGrillSlots        = gsLvl >= 3 ? 2 : 1;
  G.upgGrillPerfectBonus = gsLvl >= 1 ? (gsLvl >= 2 ? 600 : 300) : 0;  // extra ms in perfect zone
  G.upgGrillSpeedMult    = gsLvl >= 2 ? 1.25 : 1.0;  // cook 25% faster at Lv2+

  // Resize patty slots array
  const ss = G.stationState.patty;
  while (ss.slots.length < G.upgGrillSlots) ss.slots.push(null);

  // Order timer
  const otLvl = upg.orderTimer || 0;
  G.upgOrderTimer = otLvl > 0 ? CFG.UPGRADES.orderTimer.effects[otLvl-1] : 1.0;

  // Drink upgrades: Lv1=wider zone, Lv2=faster fill, Lv3=auto
  const dLvl = upg.drinkUpgrade || 0;
  G.upgDrinkPerfectWiden = dLvl >= 1 ? (dLvl >= 2 ? 10 : 5) : 0;
  G.upgDrinkSpeedMult    = dLvl >= 2 ? 1.3 : 1.0;
  G.upgDrinkAuto         = dLvl >= 3;
  G.stationState.drink.autoMode = G.upgDrinkAuto;

  // Bun storage
  const bLvl = upg.bunStorage || 0;
  G.upgBunStorage = bLvl >= 1 ? CFG.UPGRADES.bunStorage.effects[0] : 1;
  G.stationState.bun.maxStorage = G.upgBunStorage;

  // Combo / rating shields
  const csLvl = upg.comboShield || 0;
  G.upgComboShield = csLvl > 0 ? CFG.UPGRADES.comboShield.effects[csLvl-1] : 0;

  const rsLvl = upg.ratingShield || 0;
  G.upgRatingShield = rsLvl > 0 ? CFG.UPGRADES.ratingShield.effects[rsLvl-1] : CFG.RATING_ORDER_LOST;
}

function orderTimerMult(){ return G.upgOrderTimer     || 1.0; }
function perfectThresh() { return 0.5; }
function comboShieldMin(){ return G.upgComboShield    || 0; }
function ratingLostPenalty(){ return G.upgRatingShield || CFG.RATING_ORDER_LOST; }

// Grill timing helpers — account for upgrades
function pattyPerfectStart() { return CFG.PATTY_COOK / G.upgGrillSpeedMult; }
function pattyPerfectEnd()   { return (CFG.PATTY_PERFECT + G.upgGrillPerfectBonus) / G.upgGrillSpeedMult; }
function pattyDoneEnd()      { return (CFG.PATTY_DONE + G.upgGrillPerfectBonus) / G.upgGrillSpeedMult; }
function pattyBurntAt()      { return (CFG.PATTY_BURNT + G.upgGrillPerfectBonus) / G.upgGrillSpeedMult; }

// Drink zone helpers
function drinkPerfectLo() { return CFG.DRINK_PERFECT_LO - G.upgDrinkPerfectWiden; }
function drinkPerfectHi() { return CFG.DRINK_PERFECT_HI + G.upgDrinkPerfectWiden; }
function drinkFillSpeed() { return CFG.DRINK_FILL_SPEED * G.upgDrinkSpeedMult; }

// ----------------------------------------------------------------
// GAME STATE
// ----------------------------------------------------------------
let G = {};

function initState() {
  G = {
    phase:         'menu',
    coins:         0,
    combo:         0,
    maxCombo:      0,
    rating:        100,
    gameTime:      0,
    currentPhase:  'early',

    orders:        [],
    tray:          [],
    trayQuality:   [],  // 'perfect'|'normal' per tray item
    matchId:       null,
    trayViable:    true,

    // ── Station cooking state ──
    stationState: {
      patty: {
        slots: [null],  // each slot: { phase:'cooking'|'perfect'|'done'|'burnt'|'cleanup', elapsed:0 }
      },
      drink: {
        filling: false,
        fillLevel: 0,
        autoMode: false,
      },
      bun:     { storage: 0, maxStorage: 1 },
      topping: { storage: 0, maxStorage: 1 },
    },

    // Dining tables
    tables:        [],
    diningTips:    0,

    cooldowns:     { bun:0, topping:0 },
    sauceCooldowns:{},
    jamStation:    null,
    jamLeft:       0,

    rushHour:      { active: false },
    chaosMode:     false,
    chaosLeft:     0,

    nextOrderIn:   500,
    orderSeq:      0,
    totalServed:   0,
    perfectStreak: 0,

    lastTs:        null,
    raf:           null,

    career:        loadCareer(),

    // Runtime upgrade values (populated by applyUpgrades)
    upgOrderTimer:    1.0,
    upgComboShield:   0,
    upgRatingShield:  CFG.RATING_ORDER_LOST,
    // Grill upgrades
    upgGrillSlots:    1,
    upgGrillPerfectBonus: 0,   // extra ms in perfect zone
    upgGrillSpeedMult:    1.0, // cooking speed multiplier (>1 = faster)
    // Drink upgrades
    upgDrinkPerfectWiden: 0,
    upgDrinkSpeedMult:    1.0,
    upgDrinkAuto:         false,
    // Bun storage
    upgBunStorage:        1,
  };
}

// ----------------------------------------------------------------
// SCREEN MANAGEMENT
// ----------------------------------------------------------------
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s =>
    s.classList.toggle('active', s.id === id));
}

// ----------------------------------------------------------------
// GAME LIFECYCLE
// ----------------------------------------------------------------
function initMenu() {
  const career = loadCareer();
  G.career = career;
  const best = career.bestDayScore || 0;
  const nextDay = (career.dayCount || 0) + 1;
  const L = LANG[currentLang];
  setText('menu-highscore', best.toLocaleString() + ' 金币');
  document.getElementById('btn-start').textContent = L.startBtn(nextDay);
  showScreen('screen-menu');
}

function startGame() {
  initState();
  G.phase = 'playing';
  applyUpgrades();

  document.getElementById('order-list').innerHTML = '';
  document.getElementById('feedback-layer').innerHTML = '';
  document.getElementById('event-banner').className = 'hidden';
  document.getElementById('screen-game').classList.remove('chaos-mode');
  resetTrayUI();
  renderHUD();
  renderRating();
  renderStations();
  updateServeBtn();
  document.getElementById('order-empty-msg').style.display = 'flex';

  updateSauceBar();
  initDiningArea();
  showScreen('screen-game');
  document.getElementById('pause-overlay').classList.add('hidden');

  const career = G.career;
  const dayN = (career.dayCount || 0) + 1;
  showDayBanner(dayN, () => {
    if (dayN === 1 && !localStorage.getItem('gbgr_tutorial_done')) {
      startTutorial();
    } else {
      setTimeout(() => showPhaseBanner('early'), 500);
      BGM.start();
      G.raf = requestAnimationFrame(tick);
    }
  });
}

function showDayBanner(dayN, onDone) {
  const L = LANG[currentLang];
  const overlay = document.createElement('div');
  overlay.className = 'day-banner-overlay';
  overlay.innerHTML = `<div class="day-banner-text">${L.dayBanner(dayN)}</div>`;
  document.getElementById('screen-game').appendChild(overlay);
  setTimeout(() => overlay.classList.add('day-banner-show'), 50);
  setTimeout(() => {
    overlay.classList.remove('day-banner-show');
    overlay.classList.add('day-banner-hide');
    setTimeout(() => { overlay.remove(); if (onDone) onDone(); }, 400);
  }, 1500);
}

function pauseGame() {
  if (G.phase !== 'playing') return;
  G.phase = 'paused';
  cancelAnimationFrame(G.raf);
  BGM.stop();

  const L = LANG[currentLang];
  const career = G.career;
  const dayN = (career.dayCount || 0) + 1;
  setText('pause-title', L.pauseTitle);
  setText('pause-day-info', L.pauseDay(dayN));
  document.getElementById('btn-resume').textContent = L.resumeBtn;
  document.getElementById('btn-quit').textContent = L.quitBtn;
  document.getElementById('pause-overlay').classList.remove('hidden');
}

function resumeGame() {
  if (G.phase !== 'paused') return;
  G.phase = 'playing';
  G.lastTs = 0;
  document.getElementById('pause-overlay').classList.add('hidden');
  BGM.start();
  G.raf = requestAnimationFrame(tick);
}

function quitToMenu() {
  G.phase = 'menu';
  cancelAnimationFrame(G.raf);
  BGM.stop();
  document.getElementById('pause-overlay').classList.add('hidden');
  initState();
  initMenu();
}

function endDay() {
  G.phase = 'settling';
  cancelAnimationFrame(G.raf);
  BGM.stop();
  SFX.settle(); HFX.heavy();
  const sg = document.getElementById('screen-game');
  sg.classList.remove('combo-lv1','combo-lv2','combo-lv3','combo-lv4');

  const career = G.career;
  career.dayCount    = (career.dayCount    || 0) + 1;
  career.totalServed = (career.totalServed || 0) + G.totalServed;
  career.bestCombo   = Math.max(career.bestCombo || 0, G.maxCombo);

  const diningTips  = G.diningTips || 0;
  const orderCoins  = G.coins - diningTips;
  let staffCost = 0;
  if (career.upgCleaner) staffCost += CFG.CLEANER_DAILY;
  if (career.upgWaiter)  staffCost += CFG.WAITER_DAILY;
  const totalCoins  = Math.max(0, orderCoins + diningTips - staffCost);
  const isNewBest = totalCoins > (career.bestDayScore || 0);
  if (isNewBest) career.bestDayScore = totalCoins;

  career.totalTips   = (career.totalTips  || 0) + totalCoins;
  career.walletTips  = (career.walletTips || 0) + totalCoins;

  // Update shop rating (1.0~5.0) based on today's approval rate
  const oldShopRating = career.shopRating || 3.0;
  let ratingDelta = 0;
  if      (G.rating >= 90) ratingDelta = +0.3;
  else if (G.rating >= 80) ratingDelta = +0.2;
  else if (G.rating >= 60) ratingDelta = +0.1;
  else if (G.rating >= 40) ratingDelta =  0;
  else if (G.rating >= 20) ratingDelta = -0.2;
  else                     ratingDelta = -0.4;
  career.shopRating = Math.max(1.0, Math.min(5.0,
    Math.round((oldShopRating + ratingDelta) * 10) / 10));

  saveCareer(career);
  localStorage.setItem('gbgr_hi', career.bestDayScore);

  const L = LANG[currentLang];
  const dayN = career.dayCount;
  setText('settle-title',      L.settleTitle(dayN));
  setText('settle-day-badge',  L.settleDay(dayN));
  setText('settle-score',      orderCoins.toLocaleString() + ' 金币');
  setText('settle-served',     G.totalServed);
  setText('settle-rating-val', Math.round(G.rating) + '%');
  setText('settle-base-tips',  orderCoins.toLocaleString() + ' 金币');
  setText('settle-dining-tips', diningTips.toLocaleString() + ' 金币');

  const staffRow = document.getElementById('settle-staff-row');
  if (staffRow) {
    if (staffCost > 0) {
      staffRow.classList.remove('hidden');
      setText('settle-staff-cost', '-' + staffCost.toLocaleString() + ' 金币');
    } else {
      staffRow.classList.add('hidden');
    }
  }

  setText('settle-total-tips', totalCoins.toLocaleString() + ' 金币');
  setText('settle-wallet-val', career.walletTips.toLocaleString() + ' 金币');

  const ratingLbl = document.getElementById('settle-rating-quality');
  if (ratingLbl) {
    if      (G.rating >= 80) ratingLbl.textContent = L.ratingExcellent;
    else if (G.rating >= 60) ratingLbl.textContent = L.ratingGood;
    else if (G.rating >= 40) ratingLbl.textContent = L.ratingOkay;
    else                     ratingLbl.textContent = L.ratingBad;
    ratingLbl.className = 'rating-quality-label ' +
      (G.rating >= 80 ? 'rq-excellent' : G.rating >= 60 ? 'rq-good' : G.rating >= 40 ? 'rq-okay' : 'rq-bad');
  }
  document.getElementById('settle-new-best').classList.toggle('hidden', !isNewBest);

  // Shop rating stars display
  const sr = career.shopRating || 3.0;
  const fullStars = Math.floor(sr);
  const halfStar  = (sr - fullStars) >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  const starsStr = '★'.repeat(fullStars) + (halfStar ? '☆' : '') + '☆'.repeat(emptyStars);
  setText('settle-shop-stars', starsStr);
  setText('settle-shop-num', sr.toFixed(1));
  const shopStarsEl = document.getElementById('settle-shop-stars');
  if (shopStarsEl) {
    shopStarsEl.className = 'settle-shop-rating-stars ' +
      (sr >= 4.5 ? 'stars-excellent' : sr >= 3.5 ? 'stars-good' : sr >= 2.5 ? 'stars-okay' : 'stars-bad');
  }

  // Tomorrow's traffic hint
  const trafficEl = document.getElementById('settle-traffic-val');
  if (trafficEl) {
    const mult = 0.25 + (sr - 1.0) * 0.3125;
    let trafficText, trafficClass;
    if      (mult >= 1.3) { trafficText = '客流大增'; trafficClass = 'traffic-high'; }
    else if (mult >= 1.0) { trafficText = '客流正常'; trafficClass = 'traffic-normal'; }
    else if (mult >= 0.7) { trafficText = '客流偏少'; trafficClass = 'traffic-low'; }
    else                  { trafficText = '客流稀少'; trafficClass = 'traffic-very-low'; }
    trafficEl.textContent = trafficText;
    trafficEl.className = 'settle-traffic-val ' + trafficClass;
  }

  const sBar = document.getElementById('settle-rating-bar-fill');
  if (sBar) {
    sBar.style.width = Math.round(G.rating) + '%';
    sBar.style.background = G.rating >= 80 ? '#34C759' : G.rating >= 60 ? '#FFD60A' : G.rating >= 40 ? '#FF9500' : '#FF3B30';
  }

  const nextDayN = dayN + 1;
  setText('btn-next-day', L.settleNextDay(nextDayN));

  showScreen('screen-settle');
}

// ----------------------------------------------------------------
// MAIN LOOP
// ----------------------------------------------------------------
function tick(ts) {
  if (G.phase !== 'playing') return;
  if (!G.lastTs) G.lastTs = ts;
  const dt = Math.min(ts - G.lastTs, 100);
  G.lastTs = ts;
  if (!G.tutorialMode) G.gameTime += dt;

  if (G.gameTime >= CFG.DAY_DURATION) { endDay(); return; }

  // Cooldowns (bun, topping)
  for (const k in G.cooldowns)
    if (G.cooldowns[k] > 0) G.cooldowns[k] = Math.max(0, G.cooldowns[k] - dt);

  // Sauce cooldowns
  for (const k in G.sauceCooldowns)
    if (G.sauceCooldowns[k] > 0) G.sauceCooldowns[k] = Math.max(0, G.sauceCooldowns[k] - dt);

  // ── Patty cooking progression ──
  tickPattySlots(dt);

  // ── Drink fill progression ──
  tickDrinkFill(dt);

  if (G.jamStation) {
    G.jamLeft -= dt;
    if (G.jamLeft <= 0) {
      G.jamStation = null;
      showFeedback(t('stationFixed'), 'info');
      renderStations();
    }
  }

  if (G.chaosMode) {
    G.chaosLeft -= dt;
    if (G.chaosLeft <= 0) endChaos();
  }

  checkPhaseTransition();

  if (!G.tutorialMode) {
    G.nextOrderIn -= dt;
    if (G.nextOrderIn <= 0 && G.orders.length < getEffectiveMaxOrders()) {
      spawnOrder();
      G.nextOrderIn = calcSpawnInterval() + (Math.random() - 0.5) * 400;
    }
  }

  tickOrders(dt);
  updateDiningTables(dt);
  render();
  G.raf = requestAnimationFrame(tick);
}

// ── Patty slots: advance cooking timers ──
function tickPattySlots(dt) {
  const ps = G.stationState.patty;
  let changed = false;
  for (let i = 0; i < ps.slots.length; i++) {
    const slot = ps.slots[i];
    if (!slot) continue;
    slot.elapsed += dt;

    const prevPhase = slot.phase;
    if (slot.phase === 'cleanup') {
      if (slot.elapsed >= CFG.PATTY_CLEANUP) {
        ps.slots[i] = null;
        changed = true;
      }
      continue;
    }

    if (slot.elapsed >= pattyBurntAt()) {
      if (slot.phase !== 'burnt') {
        slot.phase = 'burnt';
        slot.elapsed = 0; // reset for cleanup timer
        SFX.error(); HFX.light();
        deductRating(CFG.RATING_BURNT);
        showFeedback(currentLang === 'zh' ? '烤焦了！' : 'Burnt!', 'error');
        // Start cleanup
        slot.phase = 'cleanup';
        changed = true;
      }
    } else if (slot.elapsed >= pattyDoneEnd()) {
      slot.phase = 'done'; // yellow zone — still OK but not perfect
    } else if (slot.elapsed >= pattyPerfectStart()) {
      slot.phase = 'perfect'; // green zone — best
    }
    // else stays 'cooking'

    if (slot.phase !== prevPhase) changed = true;
  }
  if (changed) renderStations();
}

// ── Drink fill: advance level ──
function tickDrinkFill(dt) {
  const ds = G.stationState.drink;
  if (!ds.filling) return;

  ds.fillLevel += drinkFillSpeed() * (dt / 1000);

  if (ds.autoMode) {
    // Auto-stop at perfect zone center
    const target = (drinkPerfectLo() + drinkPerfectHi()) / 2;
    if (ds.fillLevel >= target) {
      ds.fillLevel = target;
      ds.filling = false;
      // Auto-collect
      G.tray.push('drink');
      G.trayQuality.push('perfect');
      SFX.perfect(); HFX.medium();
      addRating(CFG.RATING_PERFECT_COOK);
      showFeedback(currentLang === 'zh' ? '自动完美！' : 'Auto-perfect!', 'perfect');
      ds.fillLevel = 0;
      flashStation('drink');
      checkMatch(); renderTray(); updateServeBtn();
    }
  } else if (ds.fillLevel >= CFG.DRINK_OVERFLOW) {
    // Overflow in manual mode
    ds.filling = false;
    ds.fillLevel = 0;
    SFX.error(); HFX.light();
    deductRating(1);
    showFeedback(currentLang === 'zh' ? '溢出了！' : 'Overflowed!', 'error');
  }

  renderStations();
}

// ----------------------------------------------------------------
// PHASE SYSTEM
// ----------------------------------------------------------------
function getPhase() {
  if (G.gameTime < CFG.PHASE_LUNCH) return 'early';
  if (G.gameTime < CFG.PHASE_RUSH)  return 'lunch';
  return 'rush';
}

function checkPhaseTransition() {
  const phase = getPhase();
  if (phase !== G.currentPhase) {
    G.currentPhase = phase;
    onPhaseChange(phase);
  }
}

function onPhaseChange(phase) {
  if (phase === 'lunch') {
    showPhaseBanner('lunch');
    showFeedback(t('phaseLunchBanner'), 'info');
    BGM.normalMode();
  } else if (phase === 'rush') {
    triggerRushHour();
    BGM.rushMode();
  }
}

function showPhaseBanner(phase) {
  const banner = document.getElementById('event-banner');
  const L = LANG[currentLang];
  if (phase === 'early') {
    banner.textContent = L.phaseEarlyBanner;
    banner.className   = 'phase-early';
    setTimeout(() => { if (!G.rushHour.active) banner.className = 'hidden'; }, 2500);
  } else if (phase === 'lunch') {
    banner.textContent = L.phaseLunchBanner;
    banner.className   = 'phase-lunch';
    setTimeout(() => { if (!G.rushHour.active) banner.className = 'hidden'; }, 2500);
  } else if (phase === 'rush') {
    banner.textContent = L.phaseRushBanner;
    banner.className   = 'rush-hour';
  }
}

// ----------------------------------------------------------------
// ORDER SYSTEM
// ----------------------------------------------------------------
function getShopRatingMult() {
  const sr = (G.career && G.career.shopRating) || 3.0;
  // 1.0 star → 0.5x traffic, 3.0 → 1.0x, 5.0 → 1.5x
  return 0.25 + (sr - 1.0) * 0.3125;
}

function getEffectiveMaxOrders() {
  const mult = getShopRatingMult();
  let max = Math.max(2, Math.min(7, Math.round(CFG.MAX_ORDERS * mult)));
  const dayNum = ((G.career && G.career.dayCount) || 0) + 1;
  if (dayNum <= 1) max = Math.min(max, 3);
  else if (dayNum <= 2) max = Math.min(max, 4);
  return max;
}

function calcSpawnInterval() {
  const phase = getPhase();
  const base  = phase === 'early' ? CFG.SPAWN_EARLY
              : phase === 'lunch' ? CFG.SPAWN_LUNCH
              : CFG.SPAWN_RUSH;
  const mult = getShopRatingMult();
  let adjusted = base / mult;
  // First 2 days: slower order pace for new players
  const dayNum = ((G.career && G.career.dayCount) || 0) + 1;
  if (dayNum <= 1) adjusted *= 1.6;
  else if (dayNum <= 2) adjusted *= 1.3;
  return Math.max(CFG.MIN_INTERVAL, adjusted);
}

// A recipe is available if its unlock conditions are met
function isRecipeAvailable(recipe) {
  const career       = G.career;
  const BASE_RECIPES = ['burger', 'cburgr', 'drink', 'snack'];
  if (BASE_RECIPES.includes(recipe.id)) return true;
  if (recipe.sauceReq) return (career.unlockedSauces  || []).includes(recipe.sauceReq);
  return (career.unlockedRecipes || []).includes(recipe.id);
}

function pickRecipe() {
  const phase   = getPhase();
  const allAvail = RECIPES.filter(isRecipeAvailable);

  const noSauce     = allAvail.filter(r => !r.sauceReq);
  const sauceSimple = allAvail.filter(r => r.sauceReq && r.tier === 3); // lunch OK
  const sauceComplex= allAvail.filter(r => r.sauceReq && r.tier === 4); // rush only
  const hasSauces   = sauceSimple.length + sauceComplex.length > 0;

  let pool;

  if (phase === 'early') {
    // Early: all tier-1 base recipes (no sauce), cburgr included from start
    pool = noSauce.filter(r => r.tier === 1);

  } else if (phase === 'lunch') {
    const rnd = Math.random();
    if (hasSauces && sauceSimple.length && rnd < 0.28) {
      pool = sauceSimple;                              // 28% sauce orders (tier-3)
    } else if (rnd < 0.55) {
      pool = noSauce.filter(r => r.tier === 2);        // 27% complex no-sauce
    } else {
      pool = noSauce.filter(r => r.tier === 1);        // 45% simple base
    }

  } else {
    // Rush: full mix, favour high-value orders
    const rnd = Math.random();
    if (hasSauces && sauceComplex.length && rnd < 0.25) {
      pool = sauceComplex;                             // 25% tier-4 sauce
    } else if (hasSauces && sauceSimple.length && rnd < 0.50) {
      pool = sauceSimple;                              // 25% tier-3 sauce
    } else if (rnd < 0.80) {
      pool = noSauce.filter(r => r.tier === 2);        // 30% complex no-sauce
    } else {
      pool = noSauce.filter(r => r.tier === 1);        // 20% fallback base
    }
  }

  // Fallback: any tier-1 base recipe
  if (!pool || !pool.length) pool = noSauce.filter(r => r.tier === 1);
  if (!pool.length)           pool = [RECIPES[0]];
  return pool[Math.floor(Math.random() * pool.length)];
}

function spawnOrder() {
  const recipe = pickRecipe();
  const rushMult  = G.rushHour.active ? 0.8 : 1.0;
  const timerMult = orderTimerMult();
  const hasEmptyTable = G.tables.some(t => t.status === 'empty');
  const order = {
    id: ++G.orderSeq, recipe,
    timeLeft:  recipe.timeLimit * 1000 * rushMult * timerMult,
    totalTime: recipe.timeLimit * 1000 * rushMult * timerMult,
    dineIn: hasEmptyTable,
    elem: null,
  };
  G.orders.push(order);
  addOrderCard(order);
  document.getElementById('order-empty-msg').style.display = 'none';
}

function tickOrders(dt) {
  if (G.tutorialMode) return;
  const toExpire = [];
  for (const o of G.orders) {
    o.timeLeft = Math.max(0, o.timeLeft - dt);
    if (o.timeLeft === 0) { toExpire.push(o); continue; }
    if (o.elem) {
      const pct  = o.timeLeft / o.totalTime * 100;
      const fill = o.elem.querySelector('.order-timer-fill');
      if (fill) {
        fill.style.width      = pct + '%';
        fill.style.background = pct < 25 ? '#FF3B30' : pct < 50 ? '#FF9500' : '#34C759';
      }
      o.elem.classList.toggle('order-urgent', pct < 20);
    }
  }
  for (const o of toExpire) expireOrder(o);
}

function expireOrder(order) {
  if (order.elem) {
    order.elem.classList.add('order-expire');
    setTimeout(() => order.elem?.remove(), 350);
  }
  G.orders = G.orders.filter(o => o.id !== order.id);
  if (G.orders.length === 0)
    document.getElementById('order-empty-msg').style.display = 'flex';

  breakCombo();
  deductRating(ratingLostPenalty());
  SFX.expire(); HFX.medium();
  showFeedback(t('orderLost'), 'error');
  checkMatch();
}

// ----------------------------------------------------------------
// TRAY SYSTEM
// ----------------------------------------------------------------
function tapStation(stationId) {
  if (G.phase !== 'playing') return;
  if (G.jamStation === stationId) {
    showFeedback(t('stationJammed')(t('stn')[stationId]), 'error'); SFX.error(); return;
  }

  // ── PATTY: cooking state machine ──
  if (stationId === 'patty') {
    tapPattyStation(); return;
  }

  // ── DRINK: handled by pointer events (long press) ──
  if (stationId === 'drink') {
    tapDrinkStation(); return;
  }

  // ── SAUCE stations: short delay ──
  if (['ketchup','mayo','bbq'].includes(stationId)) {
    if (G.sauceCooldowns[stationId] > 0) {
      showFeedback(t('notReady'), 'warning'); SFX.error(); return;
    }
    if (G.tray.length >= CFG.MAX_TRAY) {
      showFeedback(t('trayFull'), 'warning'); SFX.error(); return;
    }
    G.sauceCooldowns[stationId] = CFG.SAUCE_DELAY;
    setTimeout(() => {
      if (G.phase !== 'playing') return;
      G.tray.push(stationId);
      G.trayQuality.push('normal');
      SFX.tap(); HFX.light();
      checkMatch(); renderTray(); updateServeBtn();
      renderStations();
    }, CFG.SAUCE_DELAY);
    flashStation(stationId);
    return;
  }

  // ── BUN / TOPPING: instant pick ──
  if (G.cooldowns[stationId] > 0) {
    showFeedback(t('notReady'), 'warning'); SFX.error(); return;
  }
  if (G.tray.length >= CFG.MAX_TRAY) {
    showFeedback(t('trayFull'), 'warning'); SFX.error(); return;
  }

  G.tray.push(stationId);
  G.trayQuality.push('normal');
  SFX.tap(); HFX.light();
  flashStation(stationId);
  checkMatch(); renderTray(); updateServeBtn();
}

// ── PATTY STATION ──
function tapPattyStation() {
  const ps = G.stationState.patty;

  // Find first slot that has a collectable item (perfect/done)
  for (let i = 0; i < ps.slots.length; i++) {
    const slot = ps.slots[i];
    if (slot && (slot.phase === 'perfect' || slot.phase === 'done')) {
      if (G.tray.length >= CFG.MAX_TRAY) {
        showFeedback(t('trayFull'), 'warning'); SFX.error(); return;
      }
      const quality = slot.phase === 'perfect' ? 'perfect' : 'normal';
      ps.slots[i] = null;
      G.tray.push('patty');
      G.trayQuality.push(quality);
      if (quality === 'perfect') {
        SFX.perfect(); HFX.medium();
        addRating(CFG.RATING_PERFECT_COOK);
        showFeedback('PERFECT cook!', 'perfect');
      } else {
        SFX.tap(); HFX.light();
      }
      flashStation('patty');
      checkMatch(); renderTray(); updateServeBtn(); renderStations();
      return;
    }
  }

  // Find first empty slot to start cooking
  for (let i = 0; i < ps.slots.length; i++) {
    if (!ps.slots[i]) {
      ps.slots[i] = { phase: 'cooking', elapsed: 0 };
      SFX.tap(); HFX.light();
      flashStation('patty');
      renderStations();
      return;
    }
  }

  // All slots busy
  const anyBurnt = ps.slots.some(s => s && s.phase === 'burnt');
  if (anyBurnt) {
    showFeedback(currentLang === 'zh' ? '烤焦了！等清理...' : 'Burnt! Cleaning...', 'warning');
  } else {
    showFeedback(currentLang === 'zh' ? '正在烤...' : 'Cooking...', 'info');
  }
  SFX.error();
}

// ── DRINK STATION (single tap for auto mode, long-press handled separately) ──
function tapDrinkStation() {
  const ds = G.stationState.drink;

  if (ds.autoMode) {
    // Auto mode: single tap starts auto-fill
    if (ds.filling) return; // already filling
    if (G.tray.length >= CFG.MAX_TRAY) {
      showFeedback(t('trayFull'), 'warning'); SFX.error(); return;
    }
    ds.filling = true;
    ds.fillLevel = 0;
    SFX.tap();
    flashStation('drink');
    return;
  }

  // Manual mode: tap to start fill (pointerup to stop)
  if (ds.filling) {
    // Already filling — stop and collect
    drinkStopFill();
    return;
  }
  if (G.tray.length >= CFG.MAX_TRAY) {
    showFeedback(t('trayFull'), 'warning'); SFX.error(); return;
  }
  ds.filling = true;
  ds.fillLevel = 0;
  SFX.tap();
  flashStation('drink');
}

function drinkStopFill() {
  const ds = G.stationState.drink;
  if (!ds.filling) return;
  ds.filling = false;

  const lo = drinkPerfectLo();
  const hi = drinkPerfectHi();
  const lv = ds.fillLevel;

  if (lv >= CFG.DRINK_OVERFLOW) {
    // Overflow — wasted
    ds.fillLevel = 0;
    SFX.error(); HFX.light();
    deductRating(1);
    showFeedback(currentLang === 'zh' ? '溢出了！' : 'Overflowed!', 'error');
    renderStations();
    return;
  }

  if (lv < 30) {
    // Too little — wasted
    ds.fillLevel = 0;
    SFX.error();
    showFeedback(currentLang === 'zh' ? '太少了...' : 'Too little...', 'warning');
    renderStations();
    return;
  }

  // Collect drink
  const quality = (lv >= lo && lv <= hi) ? 'perfect' : 'normal';
  G.tray.push('drink');
  G.trayQuality.push(quality);
  ds.fillLevel = 0;

  if (quality === 'perfect') {
    SFX.perfect(); HFX.medium();
    addRating(CFG.RATING_PERFECT_COOK);
    showFeedback(currentLang === 'zh' ? '完美倒杯！' : 'PERFECT pour!', 'perfect');
  } else {
    SFX.good(); HFX.light();
  }
  flashStation('drink');
  checkMatch(); renderTray(); updateServeBtn(); renderStations();
}

function checkMatch() {
  const sorted = [...G.tray].sort();
  G.matchId = null;
  let best = null;
  for (const o of G.orders) {
    const req = [...o.recipe.items].sort();
    if (req.length === sorted.length && req.every((v,i) => v === sorted[i])) {
      if (!best || o.timeLeft < best.timeLeft) best = o;
    }
  }
  G.matchId = best ? best.id : null;
  G.trayViable = G.tray.length === 0 || G.orders.some(o => isSubset(G.tray, o.recipe.items));

  document.querySelectorAll('.order-card').forEach(card => {
    card.classList.toggle('order-matched', parseInt(card.dataset.id) === G.matchId);
  });

  const viab = document.getElementById('tray-viability');
  if (G.tray.length === 0)  { viab.textContent = ''; viab.style.color = ''; }
  else if (G.matchId)        { viab.textContent = t('trayReady');   viab.style.color = '#34C759'; }
  else if (!G.trayViable)    { viab.textContent = t('trayNoMatch'); viab.style.color = '#FF3B30'; }
  else                       { viab.textContent = t('trayWorking'); viab.style.color = '#FF9500'; }

  const area = document.getElementById('tray-area');
  area.classList.toggle('tray-ready',   !!G.matchId);
  area.classList.toggle('tray-invalid', !G.trayViable && G.tray.length > 0);
  updateOrderIngredientDots();
}

function isSubset(tray, required) {
  const tc = {}; tray.forEach(i     => tc[i] = (tc[i]||0)+1);
  const rc = {}; required.forEach(i => rc[i] = (rc[i]||0)+1);
  return Object.entries(tc).every(([k,v]) => (rc[k]||0) >= v);
}

function updateOrderIngredientDots() {
  const tc = {};
  G.tray.forEach(i => tc[i] = (tc[i]||0)+1);
  document.querySelectorAll('.order-card').forEach(card => {
    const order = G.orders.find(o => o.id === parseInt(card.dataset.id));
    if (!order) return;
    const filled = {};
    card.querySelectorAll('.order-item').forEach(el => {
      const ing = el.dataset.ing;
      filled[ing] = (filled[ing]||0) + 1;
      el.classList.toggle('done',   (tc[ing]||0) >= filled[ing]);
      el.classList.toggle('needed', (tc[ing]||0) <  filled[ing]);
    });
  });
}

function serve() {
  if (!G.matchId || G.phase !== 'playing') return;
  const order = G.orders.find(o => o.id === G.matchId);
  if (!order) return;

  const ratio      = order.timeLeft / order.totalTime;
  // Check if ALL ingredients were collected as 'perfect'
  const allPerfectCook = G.trayQuality.length > 0 && G.trayQuality.every(q => q === 'perfect');
  const isPerfect  = ratio >= perfectThresh() && allPerfectCook;
  const speedBonus = isPerfect ? 1.8 : allPerfectCook ? 1.3 : ratio >= 0.2 ? 1.0 : 0.8;
  const comboMult  = getComboMult();
  const eventMult  = G.rushHour.active ? CFG.RUSH_COIN_MULT : 1;
  const pts        = Math.round(order.recipe.price * speedBonus * comboMult * eventMult);

  G.coins += pts;
  G.combo++;
  if (G.combo > G.maxCombo) G.maxCombo = G.combo;
  G.totalServed++;

  if (isPerfect) {
    G.perfectStreak++;
    addRating(CFG.RATING_PERFECT_GAIN);
    if (G.perfectStreak === 5) {
      addRating(CFG.RATING_STREAK_GAIN);
      showFeedback(t('perfectStreak'), 'perfect');
    }
    SFX.perfect();
    flashScreenPerfect();
  } else {
    G.perfectStreak = 0;
    if (ratio < 0.2) deductRating(CFG.RATING_CLOSE);
    SFX.good();
  }
  HFX.medium();

  const label = isPerfect ? t('perfect') : allPerfectCook ? t('good') : ratio >= 0.2 ? t('good') : t('close');
  const ratingChg = isPerfect ? ` ${t('ratingUp')(CFG.RATING_PERFECT_GAIN)}` : '';
  showFeedback(`${label}  +${pts.toLocaleString()}金币${ratingChg}`, isPerfect ? 'perfect' : 'good');
  spawnFloatScore(pts, order.elem);
  bounceCombo();

  if (order.elem) {
    order.elem.classList.add('order-served');
    setTimeout(() => order.elem?.remove(), 380);
  }
  G.orders = G.orders.filter(o => o.id !== order.id);
  if (G.orders.length === 0)
    document.getElementById('order-empty-msg').style.display = 'flex';

  const seated = seatCustomer(order.recipe.price);
  if (seated) {
    showFeedback('堂食入座', 'info');
  }

  G.tray = []; G.trayQuality = []; G.matchId = null;

  if (!G.jamStation && G.gameTime > 20000 && Math.random() < CFG.JAM_CHANCE)
    triggerJam();

  resetTrayUI();
  updateServeBtn();
  renderHUD();
  updateComboVisual();
  if (G.tutorialMode) checkTutorialProgress();
  document.querySelectorAll('.order-card').forEach(c => c.classList.remove('order-matched'));
}

// ── COMBO SCREEN EFFECTS ──
function updateComboVisual() {
  const sg = document.getElementById('screen-game');
  sg.classList.remove('combo-lv1','combo-lv2','combo-lv3','combo-lv4');
  if (G.combo >= 20)     sg.classList.add('combo-lv4');
  else if (G.combo >= 15) sg.classList.add('combo-lv3');
  else if (G.combo >= 10) sg.classList.add('combo-lv2');
  else if (G.combo >= 5)  sg.classList.add('combo-lv1');
}

function flashScreenPerfect() {
  const flash = document.createElement('div');
  flash.className = 'perfect-flash';
  document.getElementById('screen-game').appendChild(flash);
  setTimeout(() => flash.remove(), 600);
}

function clearTray() {
  if (G.phase !== 'playing' || G.tray.length === 0) return;
  deductRating(CFG.RATING_CLEAR);
  breakCombo();
  G.tray = []; G.trayQuality = []; G.matchId = null;
  SFX.error(); HFX.light();
  showFeedback(t('trayCleared'), 'warning');
  resetTrayUI();
  updateServeBtn();
  document.querySelectorAll('.order-card').forEach(c => {
    c.classList.remove('order-matched');
    c.querySelectorAll('.order-item').forEach(el => el.classList.remove('done','needed'));
  });
  document.getElementById('tray-viability').textContent = '';
  document.getElementById('tray-area').classList.remove('tray-ready','tray-invalid');
}

// ----------------------------------------------------------------
// COMBO
// ----------------------------------------------------------------
function getComboEntry() {
  const table = [...CFG.COMBO_TABLE].reverse();
  return table.find(e => G.combo >= e.min) || CFG.COMBO_TABLE[0];
}
function getComboMult() { return getComboEntry().mult; }

function breakCombo() {
  if (G.combo >= 5) SFX.combo(0);
  const shield = comboShieldMin();
  G.combo = shield > 0 ? Math.min(G.combo, shield) : 0;
  G.perfectStreak = 0;
  updateComboVisual();
}

// ----------------------------------------------------------------
// RATING SYSTEM
// ----------------------------------------------------------------
function deductRating(amount) {
  const prev = G.rating;
  G.rating   = Math.max(0, G.rating - amount);
  if (prev > 0 && G.rating === 0) triggerChaos();
}

function addRating(amount) {
  if (!G.chaosMode) G.rating = Math.min(100, G.rating + amount);
}

// ----------------------------------------------------------------
// CHAOS MODE
// ----------------------------------------------------------------
function triggerChaos() {
  G.chaosMode = true;
  G.chaosLeft = CFG.CHAOS_DURATION;
  SFX.chaos(); HFX.heavy();
  showFeedback(t('chaosMsg'), 'error');
  breakCombo();
  document.getElementById('screen-game').classList.add('chaos-mode');
}

function endChaos() {
  G.chaosMode = false;
  G.rating    = CFG.CHAOS_RESET_TO;
  document.getElementById('screen-game').classList.remove('chaos-mode');
  showFeedback(t('chaosOver'), 'info');
}

// ----------------------------------------------------------------
// EVENTS
// ----------------------------------------------------------------
function triggerRushHour() {
  G.rushHour.active = true;
  SFX.rush(); HFX.heavy();
  showPhaseBanner('rush');
  showFeedback(t('phaseRushFeedback'), 'rush');
}

function triggerJam() {
  const keys = Object.keys(INGR).filter(k => k !== G.jamStation);
  G.jamStation = keys[Math.floor(Math.random() * keys.length)];
  G.jamLeft    = CFG.JAM_DURATION;
  SFX.jam();
  showFeedback(t('stationJammed')(t('stn')[G.jamStation]), 'warning');
  renderStations();
}

// ----------------------------------------------------------------
// UPGRADE SHOP
// ----------------------------------------------------------------
const UPGRADE_DEFS = [
  { id:'grillSpeed',    icon:'烤' },
  { id:'drinkUpgrade',  icon:'饮' },
  { id:'bunStorage',    icon:'面' },
  { id:'orderTimer',    icon:'时' },
  { id:'comboShield',   icon:'盾' },
  { id:'ratingShield',  icon:'评' },
];

function showUpgrade() {
  // Reload career in case it was saved in endDay
  G.career = loadCareer();
  renderUpgradeShop();
  showScreen('screen-upgrade');
}

function renderUpgradeShop() {
  const career = G.career;
  const L = LANG[currentLang];

  setText('upg-wallet-amount', career.walletTips.toLocaleString() + ' 金币');
  setText('upg-screen-title', L.upgTitle);
  setText('upg-wallet-label', L.upgWalletLabel);
  setText('tab-btn-upgrade', L.upgTabUpgrade);
  setText('tab-btn-menu',    L.upgTabMenu);
  const nextDayN = (career.dayCount || 0) + 1;
  setText('btn-start-day',   L.upgStartDay(nextDayN));
  setText('btn-upgrade-back',L.upgBackSettle);

  // Build UPGRADES tab
  const upgTab = document.getElementById('tab-upgrades-content');
  upgTab.innerHTML = '';
  for (const def of UPGRADE_DEFS) {
    const cfgDef     = CFG.UPGRADES[def.id];
    const currentLvl = (career.upgrades[def.id] || 0);
    const maxLevel   = cfgDef.costs.length;
    const isMax      = currentLvl >= maxLevel;
    const cost       = isMax ? 0 : cfgDef.costs[currentLvl];
    const canAfford  = !isMax && career.walletTips >= cost;
    upgTab.appendChild(buildUpgradeCard(def, currentLvl, maxLevel, cost, canAfford, isMax, L));
  }

  // Dining area section
  const diningLabel = document.createElement('div');
  diningLabel.className = 'menu-section-label';
  diningLabel.textContent = '餐厅扩展';
  upgTab.appendChild(diningLabel);

  // Table count upgrade
  const tblCount = career.upgTableCount || 1;
  const tblMax   = CFG.TABLE_COSTS.length + 1;
  const tblIsMax = tblCount >= tblMax;
  const tblCost  = tblIsMax ? 0 : CFG.TABLE_COSTS[tblCount - 1];
  const tblCard  = buildDiningUpgradeCard({
    icon: '桌', name: '餐桌数量',
    desc: `当前 ${tblCount} 张 → ${tblIsMax ? '已满' : (tblCount+1) + ' 张'}`,
    cost: tblCost, canAfford: !tblIsMax && career.walletTips >= tblCost,
    isMax: tblIsMax, action: 'buy-table',
    daily: null,
  });
  upgTab.appendChild(tblCard);

  // Cleaner hire
  const hasCleaner = !!career.upgCleaner;
  const clnCard = buildDiningUpgradeCard({
    icon: '扫', name: '雇佣清洁工',
    desc: hasCleaner ? '已雇佣 · 自动清理脏桌子' : '脏桌子自动清理（每天扣 ' + CFG.CLEANER_DAILY + ' 金币）',
    cost: CFG.CLEANER_COST, canAfford: !hasCleaner && career.walletTips >= CFG.CLEANER_COST,
    isMax: hasCleaner, action: 'buy-cleaner',
    daily: hasCleaner ? CFG.CLEANER_DAILY : null,
  });
  upgTab.appendChild(clnCard);

  // Waiter hire
  const hasWaiter = !!career.upgWaiter;
  const wtrCard = buildDiningUpgradeCard({
    icon: '侍', name: '雇佣服务员',
    desc: hasWaiter ? '已雇佣 · 翻台快+小费多' : '翻台快30% · 小费多20%（每天扣 ' + CFG.WAITER_DAILY + ' 金币）',
    cost: CFG.WAITER_COST, canAfford: !hasWaiter && career.walletTips >= CFG.WAITER_COST,
    isMax: hasWaiter, action: 'buy-waiter',
    daily: hasWaiter ? CFG.WAITER_DAILY : null,
  });
  upgTab.appendChild(wtrCard);

  // Promotion section
  const promoLabel = document.createElement('div');
  promoLabel.className = 'menu-section-label';
  promoLabel.textContent = '门店推广';
  upgTab.appendChild(promoLabel);

  const currentRating = career.shopRating || 3.0;
  const promoHint = document.createElement('div');
  promoHint.className = 'promo-rating-hint';
  promoHint.textContent = `当前门店评分：${currentRating.toFixed(1)} / 5.0`;
  upgTab.appendChild(promoHint);

  for (const promo of CFG.PROMOS) {
    const wouldExceed = currentRating + promo.ratingBoost > 5.0;
    const effectiveBoost = wouldExceed
      ? Math.round((5.0 - currentRating) * 10) / 10
      : promo.ratingBoost;
    const atMax = currentRating >= 5.0 || effectiveBoost <= 0;
    const canBuy = !atMax && career.walletTips >= promo.cost;
    const card = buildDiningUpgradeCard({
      icon: '宣', name: promo.name,
      desc: atMax ? '评分已满' : `${promo.desc}（当前 ${currentRating.toFixed(1)} → ${(currentRating + effectiveBoost).toFixed(1)}）`,
      cost: promo.cost, canAfford: canBuy,
      isMax: atMax, action: 'promo-' + promo.id,
      daily: null,
    });
    upgTab.appendChild(card);
  }

  // Build MENU UNLOCK tab
  const menuTab = document.getElementById('tab-menu-content');
  menuTab.innerHTML = '';

  // Show locked recipes
  for (const unlockDef of CFG.UNLOCK_RECIPES) {
    const recipe    = RECIPES.find(r => r.id === unlockDef.id);
    if (!recipe) continue;
    const isUnlocked = career.unlockedRecipes.includes(unlockDef.id);
    const canAfford  = !isUnlocked && career.walletTips >= unlockDef.cost;
    menuTab.appendChild(buildMenuCard(recipe, unlockDef, isUnlocked, canAfford, L));
  }

  // Sauce station unlocks
  const sauceSectionTitle = document.createElement('div');
  sauceSectionTitle.className   = 'menu-section-label';
  sauceSectionTitle.textContent = L.upgSauceTitle || 'Sauce Stations';
  menuTab.appendChild(sauceSectionTitle);

  const sauceSub = document.createElement('div');
  sauceSub.className   = 'menu-sauce-sub';
  sauceSub.textContent = L.upgSauceSub || '';
  menuTab.appendChild(sauceSub);

  for (const sauceDef of CFG.UNLOCK_SAUCES) {
    const isUnlocked = (career.unlockedSauces || []).includes(sauceDef.id);
    const canAfford  = !isUnlocked && career.walletTips >= sauceDef.cost;
    menuTab.appendChild(buildSauceCard(sauceDef, isUnlocked, canAfford, L));
  }

  // Recipe unlock section header
  const recipeSectionTitle = document.createElement('div');
  recipeSectionTitle.className   = 'menu-section-label';
  recipeSectionTitle.textContent = currentLang === 'zh' ? '高级套餐解锁' : 'Premium Recipes';
  menuTab.appendChild(recipeSectionTitle);

  // Show already-unlocked base recipes (read-only display)
  const baseSection = document.createElement('div');
  baseSection.className = 'menu-base-section';
  const baseLabel = document.createElement('div');
  baseLabel.className   = 'menu-section-label';
  baseLabel.textContent = currentLang === 'zh' ? '基础菜单（已解锁）' : 'Base Menu (Unlocked)';
  baseSection.appendChild(baseLabel);
  const baseGrid = document.createElement('div');
  baseGrid.className = 'menu-base-grid';
  for (const r of RECIPES.filter(rec => !CFG.UNLOCK_RECIPES.find(u => u.id === rec.id))) {
    const chip = document.createElement('div');
    chip.className   = 'menu-base-chip';
    const itemImgs = r.items.map(i => ingrImg(i, '', 20)).join('');
    chip.innerHTML   = `<span class="menu-chip-emojis">${itemImgs}</span>
                        <span class="menu-chip-name">${(L.recipes||{})[r.id] || r.id}</span>`;
    baseGrid.appendChild(chip);
  }
  baseSection.appendChild(baseGrid);
  menuTab.appendChild(baseSection);
}

function buildUpgradeCard(def, currentLvl, maxLevel, cost, canAfford, isMax, L) {
  const cfgDef = CFG.UPGRADES[def.id];

  const effectFn = L[`upg${def.id.charAt(0).toUpperCase()}${def.id.slice(1)}Fx`];
  let effectText = '';
  if (effectFn) {
    if (currentLvl > 0) {
      effectText = effectFn(cfgDef.effects[currentLvl - 1]);
    } else {
      // Base state description
      if (def.id === 'grillSpeed')     effectText = currentLang === 'zh' ? '基础烤架' : 'Base grill';
      else if (def.id === 'orderTimer')  effectText = effectFn(1.0);
      else if (def.id === 'drinkUpgrade') effectText = currentLang === 'zh' ? '手动注饮' : 'Manual pour';
      else if (def.id === 'bunStorage')  effectText = currentLang === 'zh' ? '无储存' : 'No storage';
      else if (def.id === 'comboShield')   effectText = effectFn(0);
      else if (def.id === 'ratingShield')  effectText = effectFn(CFG.RATING_ORDER_LOST);
    }
  }
  let nextEffectText = '';
  if (!isMax && effectFn) {
    nextEffectText = effectFn(cfgDef.effects[currentLvl]);
  }

  // Level dots
  const dotsHtml = Array.from({length: maxLevel}, (_, i) =>
    `<span class="lvl-dot ${i < currentLvl ? 'active' : ''}"></span>`).join('');

  const card = document.createElement('div');
  card.className = `upg-card ${isMax ? 'upg-maxed' : ''}`;
  card.innerHTML = `
    <div class="upg-card-icon">${def.icon}</div>
    <div class="upg-card-body">
      <div class="upg-card-name">${L['upg' + def.id.charAt(0).toUpperCase() + def.id.slice(1) + 'Name'] || def.id}</div>
      <div class="upg-card-effect">${effectText}${!isMax && nextEffectText ? ` → <span class="upg-next">${nextEffectText}</span>` : ''}</div>
      <div class="upg-dots">${dotsHtml}</div>
    </div>
    <button class="upg-buy-btn ${isMax ? 'upg-max' : canAfford ? 'upg-can-buy' : 'upg-cant'}"
            data-upgrade="${def.id}"
            ${isMax || !canAfford ? 'disabled' : ''}>
      ${isMax ? L.upgMaxLevel : canAfford ? L.upgBuy(cost) : L.upgCantAfford}
    </button>`;
  return card;
}

function buildDiningUpgradeCard(opts) {
  const card = document.createElement('div');
  card.className = `upg-card ${opts.isMax ? 'upg-maxed' : ''}`;
  const dailyHtml = opts.daily ? `<span class="upg-daily-cost">日薪 ${opts.daily}金币</span>` : '';
  card.innerHTML = `
    <div class="upg-card-icon">${opts.icon}</div>
    <div class="upg-card-body">
      <div class="upg-card-name">${opts.name}</div>
      <div class="upg-card-effect">${opts.desc} ${dailyHtml}</div>
    </div>
    <button class="upg-buy-btn ${opts.isMax ? 'upg-max' : opts.canAfford ? 'upg-can-buy' : 'upg-cant'}"
            data-dining-action="${opts.action}"
            ${opts.isMax || !opts.canAfford ? 'disabled' : ''}>
      ${opts.isMax ? '已拥有' : opts.canAfford ? `${opts.cost} 金币` : '金币不足'}
    </button>`;
  return card;
}

function buildMenuCard(recipe, unlockDef, isUnlocked, canAfford, L) {
  const recipeName = (L.recipes || {})[recipe.id] || recipe.id;
  const itemImgs = recipe.items.map(i => ingrImg(i, '', 18)).join(' + ');
  const priceInfo  = `${recipe.price} 金币`;

  const card = document.createElement('div');
  card.className = `menu-card ${isUnlocked ? 'menu-unlocked' : 'menu-locked'}`;
  card.innerHTML = `
    <div class="menu-card-visual">
      <div class="menu-card-emojis">${recipe.items.map(i => ingrImg(i, '', 24)).join('')}</div>
      ${!isUnlocked ? '<div class="menu-lock-icon"></div>' : '<div class="menu-unlocked-badge"></div>'}
    </div>
    <div class="menu-card-body">
      <div class="menu-card-name">${recipeName}</div>
      <div class="menu-card-items">${itemImgs}</div>
      <div class="menu-card-score">${priceInfo} · ${recipe.timeLimit}s</div>
    </div>
    <button class="menu-unlock-btn ${isUnlocked ? 'menu-owned' : canAfford ? 'menu-can-buy' : 'menu-cant'}"
            data-recipe="${recipe.id}"
            ${isUnlocked || !canAfford ? 'disabled' : ''}>
      ${isUnlocked ? L.upgAlreadyUnlocked : canAfford ? L.upgUnlockBtn(unlockDef.cost) : `未解锁 ${unlockDef.cost}金币`}
    </button>`;
  return card;
}

function buildSauceCard(sauceDef, isUnlocked, canAfford, L) {
  const capId   = sauceDef.id.charAt(0).toUpperCase() + sauceDef.id.slice(1);
  const name    = L[`sauce${capId}Name`] || sauceDef.id;
  const desc    = L[`sauce${capId}Desc`] || '';
  const sauceImg = ingrImg(sauceDef.id, '', 34);

  const previewRows = sauceDef.recipes.map(rid => {
    const r = RECIPES.find(rr => rr.id === rid);
    if (!r) return '';
    const recipeName = (L.recipes || {})[rid] || rid;
    const itemImgs = r.items.map(i => ingrImg(i, '', 16)).join('');
    return `<div class="sauce-preview-row">${itemImgs} <span>${recipeName}</span></div>`;
  }).join('');

  const card = document.createElement('div');
  card.className = `menu-card sauce-unlock-card ${isUnlocked ? 'menu-unlocked' : 'menu-locked'}`;
  card.innerHTML = `
    <div class="menu-card-visual sauce-visual">
      <div class="sauce-big-emoji">${sauceImg}</div>
      ${!isUnlocked ? '<div class="menu-lock-icon"></div>' : '<div class="menu-unlocked-badge"></div>'}
    </div>
    <div class="menu-card-body">
      <div class="menu-card-name">${name}</div>
      <div class="menu-card-items">${desc}</div>
      <div class="sauce-recipe-preview">${previewRows}</div>
    </div>
    <button class="menu-unlock-btn ${isUnlocked ? 'menu-owned' : canAfford ? 'menu-can-buy' : 'menu-cant'}"
            data-sauce="${sauceDef.id}"
            ${isUnlocked || !canAfford ? 'disabled' : ''}>
      ${isUnlocked ? L.upgAlreadyUnlocked : canAfford ? L.upgUnlockBtn(sauceDef.cost) : `未解锁 ${sauceDef.cost}金币`}
    </button>`;
  return card;
}

function unlockSauce(sauceId) {
  const career   = G.career;
  const sauceDef = CFG.UNLOCK_SAUCES.find(s => s.id === sauceId);
  if (!sauceDef) return;
  if (!career.unlockedSauces) career.unlockedSauces = [];
  if (career.unlockedSauces.includes(sauceId)) return;
  if (career.walletTips < sauceDef.cost) return;

  career.walletTips -= sauceDef.cost;
  career.unlockedSauces.push(sauceId);
  saveCareer(career);
  SFX.unlock(); HFX.heavy();
  updateSauceBar();
  renderUpgradeShop();

  const btn = document.querySelector(`[data-sauce="${sauceId}"]`);
  if (btn) { btn.textContent = LANG[currentLang].upgJustUnlocked; btn.classList.add('upg-flash'); }
}

// Show/hide sauce bar and individual sauce station buttons based on unlock state
function updateSauceBar() {
  const unlockedSauces = G.career.unlockedSauces || [];
  const sauceBar = document.getElementById('sauce-bar');
  if (!sauceBar) return;

  if (unlockedSauces.length === 0) {
    sauceBar.classList.add('hidden');
    return;
  }
  sauceBar.classList.remove('hidden');

  for (const sid of ['ketchup', 'mayo', 'bbq']) {
    const btn = document.getElementById(`sauce-btn-${sid}`);
    if (btn) btn.style.display = unlockedSauces.includes(sid) ? 'flex' : 'none';
  }
}

function buyUpgrade(upgradeId) {
  const career  = G.career;
  const cfgDef  = CFG.UPGRADES[upgradeId];
  const curLvl  = career.upgrades[upgradeId] || 0;
  if (curLvl >= cfgDef.costs.length) return;
  const cost = cfgDef.costs[curLvl];
  if (career.walletTips < cost) return;

  career.walletTips -= cost;
  career.upgrades[upgradeId] = curLvl + 1;
  saveCareer(career);
  SFX.upgrade(); HFX.medium();
  renderUpgradeShop();

  // Quick visual feedback on the card
  const btn = document.querySelector(`[data-upgrade="${upgradeId}"]`);
  if (btn) {
    btn.textContent = '✓';
    btn.classList.add('upg-flash');
    setTimeout(() => btn.classList.remove('upg-flash'), 600);
  }
}

function buyDiningUpgrade(action) {
  const career = G.career;
  let cost = 0;
  if (action === 'buy-table') {
    const count = career.upgTableCount || 1;
    const maxTbl = CFG.TABLE_COSTS.length + 1;
    if (count >= maxTbl) return;
    cost = CFG.TABLE_COSTS[count - 1];
    if (career.walletTips < cost) return;
    career.walletTips -= cost;
    career.upgTableCount = count + 1;
  } else if (action === 'buy-cleaner') {
    if (career.upgCleaner) return;
    cost = CFG.CLEANER_COST;
    if (career.walletTips < cost) return;
    career.walletTips -= cost;
    career.upgCleaner = true;
  } else if (action === 'buy-waiter') {
    if (career.upgWaiter) return;
    cost = CFG.WAITER_COST;
    if (career.walletTips < cost) return;
    career.walletTips -= cost;
    career.upgWaiter = true;
  } else if (action.startsWith('promo-')) {
    const promoId = action.replace('promo-', '');
    const promo = CFG.PROMOS.find(p => p.id === promoId);
    if (!promo) return;
    const cur = career.shopRating || 3.0;
    if (cur >= 5.0) return;
    cost = promo.cost;
    if (career.walletTips < cost) return;
    career.walletTips -= cost;
    const boost = Math.min(promo.ratingBoost, 5.0 - cur);
    career.shopRating = Math.round((cur + boost) * 10) / 10;
  }
  saveCareer(career);
  SFX.upgrade(); HFX.medium();
  renderUpgradeShop();
}

function unlockRecipe(recipeId) {
  const career    = G.career;
  const unlockDef = CFG.UNLOCK_RECIPES.find(r => r.id === recipeId);
  if (!unlockDef) return;
  if (career.unlockedRecipes.includes(recipeId)) return;
  if (career.walletTips < unlockDef.cost) return;

  career.walletTips -= unlockDef.cost;
  career.unlockedRecipes.push(recipeId);
  saveCareer(career);
  SFX.unlock(); HFX.heavy();
  renderUpgradeShop();

  const btn = document.querySelector(`[data-recipe="${recipeId}"]`);
  if (btn) {
    btn.textContent = LANG[currentLang].upgJustUnlocked;
    btn.classList.add('upg-flash');
  }
}

// Tab switching for upgrade screen
function switchUpgradeTab(tabId) {
  document.querySelectorAll('.upg-tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.upg-tab-panel').forEach(p =>
    p.classList.toggle('hidden', p.id !== tabId));
}

// ----------------------------------------------------------------
// RENDERING
// ----------------------------------------------------------------
function render() {
  renderHUD();
  renderRating();
  renderStations();
}

function renderHUD() {
  setText('val-score', G.coins.toLocaleString());

  const entry = getComboEntry();
  const el    = document.getElementById('val-combo');
  el.textContent = entry.label;
  el.style.color = entry.color;

  const remaining = Math.max(0, CFG.DAY_DURATION - G.gameTime);
  const m = Math.floor(remaining / 60000);
  const s = String(Math.floor((remaining % 60000) / 1000)).padStart(2,'0');
  setText('val-time', `${m}:${s}`);

  document.getElementById('hud-time').classList.toggle('timer-urgent', remaining < 30000 && remaining > 0);
}

function renderRating() {
  const pct  = Math.round(G.rating);
  const fill = document.getElementById('stress-fill');
  const pctEl= document.getElementById('stress-pct');

  fill.style.width = pct + '%';
  if (pctEl) pctEl.textContent = pct + '%';

  if      (pct >= 80) fill.style.background = 'linear-gradient(90deg, #34C759, #2EC4B6)';
  else if (pct >= 60) fill.style.background = 'linear-gradient(90deg, #FFD60A, #FF9500)';
  else if (pct >= 40) fill.style.background = 'linear-gradient(90deg, #FF9500, #FF6B35)';
  else                fill.style.background = 'linear-gradient(90deg, #FF3B30, #FF2D55)';

  document.getElementById('stress-wrap').classList.toggle('stress-critical', pct < 40);
}

// ----------------------------------------------------------------
// DINING AREA
// ----------------------------------------------------------------
function initDiningArea() {
  const count = G.career.upgTableCount || 1;
  G.tables = [];
  for (let i = 0; i < count; i++) {
    G.tables.push({
      id: i,
      status: 'empty',
      npcImg: null,
      eatTimer: 0,
      totalEatTime: 0,
      dirtyTimer: 0,
      lastPrice: 0,
    });
  }
  G.diningTips = 0;
  renderDiningArea();
}

function renderDiningArea() {
  const area = document.getElementById('dining-area');
  if (!area) return;
  area.innerHTML = '';

  const label = document.createElement('div');
  label.className = 'dining-area-label';
  label.textContent = '堂食区';
  area.appendChild(label);

  for (const tbl of G.tables) {
    const el = document.createElement('div');
    el.className = 'dining-table table-' + tbl.status;
    el.dataset.tableId = tbl.id;

    const imgSrc = TABLE_IMGS[tbl.id % TABLE_IMGS.length];
    el.innerHTML = `<img class="dining-table-img" src="${imgSrc}" draggable="false">`;

    if (tbl.status === 'eating' && tbl.npcImg) {
      const npc = document.createElement('img');
      npc.className = 'table-npc';
      npc.src = tbl.npcImg;
      npc.draggable = false;
      el.appendChild(npc);

      const prog = document.createElement('div');
      prog.className = 'table-eat-progress';
      prog.innerHTML = '<div class="table-eat-fill" style="width:100%"></div>';
      el.appendChild(prog);
    }

    if (tbl.status === 'dirty') {
      const dirt = document.createElement('img');
      dirt.className = 'table-dirty-icon';
      dirt.src = DIRTY_IMG;
      dirt.draggable = false;
      el.appendChild(dirt);

      const badge = document.createElement('span');
      badge.className = 'table-clean-badge';
      badge.textContent = '点击清理';
      el.appendChild(badge);
    }

    el.addEventListener('click', () => onTableClick(tbl.id));
    area.appendChild(el);
  }
}

function updateDiningTableDOM(tbl) {
  const area = document.getElementById('dining-area');
  if (!area) return;
  const el = area.querySelector(`[data-table-id="${tbl.id}"]`);
  if (!el) { renderDiningArea(); return; }

  el.className = 'dining-table table-' + tbl.status;

  const existingNpc = el.querySelector('.table-npc');
  const existingDirt = el.querySelector('.table-dirty-icon');
  const existingBadge = el.querySelector('.table-clean-badge');
  const existingProg = el.querySelector('.table-eat-progress');

  if (tbl.status === 'eating' && tbl.npcImg) {
    if (!existingNpc) {
      const npc = document.createElement('img');
      npc.className = 'table-npc';
      npc.src = tbl.npcImg;
      npc.draggable = false;
      el.appendChild(npc);
    }
    if (!existingProg) {
      const prog = document.createElement('div');
      prog.className = 'table-eat-progress';
      prog.innerHTML = '<div class="table-eat-fill" style="width:100%"></div>';
      el.appendChild(prog);
    }
    if (existingDirt) existingDirt.remove();
    if (existingBadge) existingBadge.remove();
  } else if (tbl.status === 'dirty') {
    if (existingNpc) {
      existingNpc.classList.add('npc-leaving');
      setTimeout(() => existingNpc.remove(), 350);
    }
    if (existingProg) existingProg.remove();
    if (!existingDirt) {
      const dirt = document.createElement('img');
      dirt.className = 'table-dirty-icon';
      dirt.src = DIRTY_IMG;
      dirt.draggable = false;
      el.appendChild(dirt);
      const badge = document.createElement('span');
      badge.className = 'table-clean-badge';
      badge.textContent = '点击清理';
      el.appendChild(badge);
    }
  } else {
    if (existingNpc) existingNpc.remove();
    if (existingDirt) existingDirt.remove();
    if (existingBadge) existingBadge.remove();
    if (existingProg) existingProg.remove();
  }
}

function seatCustomer(orderPrice) {
  const empty = G.tables.find(t => t.status === 'empty');
  if (!empty) return false;

  const hasWaiter = G.career.upgWaiter;
  const baseTime = CFG.EAT_TIME_MIN + Math.random() * (CFG.EAT_TIME_MAX - CFG.EAT_TIME_MIN);
  const eatTime = hasWaiter ? baseTime * CFG.WAITER_EAT_MULT : baseTime;
  empty.status = 'eating';
  empty.npcImg = NPC_IMGS[Math.floor(Math.random() * NPC_IMGS.length)];
  empty.eatTimer = eatTime;
  empty.totalEatTime = eatTime;
  empty.lastPrice = orderPrice;
  empty.dirtyTimer = 0;
  updateDiningTableDOM(empty);
  return true;
}

function updateDiningTables(dt) {
  const hasCleaner = G.career.upgCleaner;
  const hasWaiter = G.career.upgWaiter;
  const area = document.getElementById('dining-area');
  for (const tbl of G.tables) {
    if (tbl.status === 'eating') {
      tbl.eatTimer -= dt;
      if (tbl.eatTimer <= 0) {
        const ratio = CFG.TIP_RATIO_MIN + Math.random() * (CFG.TIP_RATIO_MAX - CFG.TIP_RATIO_MIN);
        let tip = Math.max(1, Math.round(tbl.lastPrice * ratio));
        if (hasWaiter) tip = Math.round(tip * CFG.WAITER_TIP_MULT);
        G.diningTips += tip;
        G.coins += tip;
        tbl.status = 'dirty';
        tbl.dirtyTimer = 0;
        updateDiningTableDOM(tbl);
        spawnTableTip(tbl.id, tip);
        SFX.tap();
        renderHUD();
      } else if (area) {
        const el = area.querySelector(`[data-table-id="${tbl.id}"]`);
        const fill = el?.querySelector('.table-eat-fill');
        if (fill && tbl.totalEatTime > 0) {
          const pct = Math.max(0, tbl.eatTimer / tbl.totalEatTime * 100);
          fill.style.width = pct + '%';
          fill.style.background = pct > 50 ? '#34C759' : pct > 25 ? '#FFD60A' : '#FF9500';
        }
      }
    } else if (tbl.status === 'dirty' && hasCleaner) {
      tbl.dirtyTimer += dt;
      if (tbl.dirtyTimer >= CFG.CLEANER_AUTO_DELAY) {
        tbl.status = 'empty';
        tbl.npcImg = null;
        updateDiningTableDOM(tbl);
      }
    }
  }
}

function spawnTableTip(tableId, amount) {
  const area = document.getElementById('dining-area');
  if (!area) return;
  const el = area.querySelector(`[data-table-id="${tableId}"]`);
  if (!el) return;
  const tip = document.createElement('div');
  tip.className = 'table-tip-float';
  tip.textContent = `+${amount}金币`;
  el.appendChild(tip);
  setTimeout(() => tip.remove(), 800);
}

function onTableClick(tableId) {
  const tbl = G.tables.find(t => t.id === tableId);
  if (!tbl || tbl.status !== 'dirty' || G.phase !== 'playing') return;

  const el = document.getElementById('dining-area')?.querySelector(`[data-table-id="${tableId}"]`);
  if (el) el.classList.add('table-cleaning');

  setTimeout(() => {
    tbl.status = 'empty';
    tbl.npcImg = null;
    tbl.dirtyTimer = 0;
    updateDiningTableDOM(tbl);
    if (el) el.classList.remove('table-cleaning');
    SFX.tap();
  }, CFG.CLEAN_ANIM_MS);
}

function renderTray() {
  const container = document.getElementById('tray-contents');
  const hint      = document.getElementById('tray-hint');
  if (G.tray.length === 0) {
    hint.style.display = 'block';
    container.querySelectorAll('.tray-item').forEach(el => el.remove());
    return;
  }
  hint.style.display = 'none';
  const existing = container.querySelectorAll('.tray-item');
  const diff     = G.tray.length - existing.length;
  if (diff > 0) {
    for (let i = 0; i < diff; i++) {
      const idx   = G.tray.length - diff + i;
      const ingId = G.tray[idx];
      const qual  = G.trayQuality[idx];
      const el    = document.createElement('span');
      el.className = 'tray-item animate-pop' + (qual === 'perfect' ? ' tray-perfect' : '');
      el.innerHTML = ingrImg(ingId, 'tray-img');
      container.appendChild(el);
      setTimeout(() => el.classList.remove('animate-pop'), 350);
    }
  } else if (diff < 0) {
    for (let i = 0; i < -diff; i++) container.lastElementChild?.remove();
  }
  if (G.tutorialMode) checkTutorialProgress();
}

function resetTrayUI() {
  document.getElementById('tray-contents').querySelectorAll('.tray-item').forEach(el => el.remove());
  document.getElementById('tray-hint').style.display = 'block';
  document.getElementById('tray-area').classList.remove('tray-ready','tray-invalid');
  document.getElementById('tray-viability').textContent = '';
}

function renderStations() {
  document.querySelectorAll('.station-btn').forEach(btn => {
    const id = btn.dataset.station;
    const isJammed = G.jamStation === id;
    btn.classList.toggle('jammed', isJammed);

    // ── PATTY: show cooking slot state ──
    if (id === 'patty') {
      renderPattyStation(btn);
      return;
    }

    // ── DRINK: show fill meter ──
    if (id === 'drink') {
      renderDrinkStation(btn);
      return;
    }

    // ── BUN / TOPPING: simple cooldown ──
    const cd = G.cooldowns[id] || 0;
    btn.classList.toggle('on-cooldown', cd > 0 && !isJammed);

    // ── SAUCE: cooldown ──
    const sauceCd = G.sauceCooldowns[id] || 0;
    btn.classList.toggle('on-cooldown', sauceCd > 0 && !isJammed);
  });
}

function renderPattyStation(btn) {
  const ps = G.stationState.patty;
  const slotsEl = btn.querySelector('.cook-slots');
  if (!slotsEl) return;

  const slotEls = slotsEl.querySelectorAll('.cook-slot');
  for (let i = 0; i < ps.slots.length; i++) {
    const el = slotEls[i];
    if (!el) continue;
    const slot = ps.slots[i];
    const bar = el.querySelector('.cook-progress-fill');
    const emoji = el.querySelector('.cook-emoji');
    const smoke = el.querySelector('.cook-smoke');

    if (!slot) {
      el.className = 'cook-slot cook-empty';
      if (bar) bar.style.width = '0%';
      if (emoji) emoji.innerHTML = '<span style="font-size:14px;color:rgba(255,255,255,0.2)">+</span>';
      if (smoke) smoke.classList.add('hidden');
      continue;
    }

    if (slot.phase === 'cleanup') {
      el.className = 'cook-slot cook-cleanup';
      if (bar) bar.style.width = '0%';
      if (emoji) emoji.innerHTML = '~';
      if (smoke) smoke.classList.remove('hidden');
      continue;
    }

    // Calculate progress percentage within cooking timeline
    const total = pattyBurntAt();
    const pct = Math.min(100, (slot.elapsed / total) * 100);

    el.className = 'cook-slot cook-' + slot.phase;
    if (bar) {
      bar.style.width = pct + '%';
      if (slot.phase === 'cooking')  bar.style.background = '#666';
      else if (slot.phase === 'perfect') bar.style.background = '#34C759';
      else if (slot.phase === 'done')    bar.style.background = '#FFD60A';
    }
    if (emoji) {
      const imgSrc = slot.phase === 'cooking' ? COOK_IMGS.raw : COOK_IMGS.cooked;
      const curImg = emoji.querySelector('img');
      if (!curImg || !curImg.src.endsWith(imgSrc)) {
        emoji.innerHTML = `<img src="${imgSrc}" draggable="false">`;
      }
    }
    if (smoke) smoke.classList.add('hidden');
  }

  // Show/hide second slot element based on upgrade
  if (slotEls[1]) {
    slotEls[1].style.display = ps.slots.length >= 2 ? 'flex' : 'none';
  }
}

function renderDrinkStation(btn) {
  const ds = G.stationState.drink;
  const meter = btn.querySelector('.fill-meter-fill');
  const label = btn.querySelector('.fill-meter-label');
  if (!meter) return;

  const lv = ds.fillLevel;
  meter.style.height = lv + '%';

  const lo = drinkPerfectLo();
  const hi = drinkPerfectHi();

  if (lv <= 0) {
    meter.style.background = 'transparent';
    if (label) label.textContent = '';
  } else if (lv >= lo && lv <= hi) {
    meter.style.background = '#34C759';
    if (label) label.textContent = '✓';
  } else if (lv > hi) {
    meter.style.background = '#FF3B30';
    if (label) label.textContent = '!';
  } else {
    meter.style.background = '#0A84FF';
    if (label) label.textContent = '';
  }

  btn.classList.toggle('drink-filling', ds.filling);
}

function updateServeBtn() {
  const btn = document.getElementById('btn-serve');
  btn.disabled = !G.matchId;
  btn.classList.toggle('serve-ready', !!G.matchId);
}

// ----------------------------------------------------------------
// ORDER CARD DOM
// ----------------------------------------------------------------
function addOrderCard(order) {
  const list = document.getElementById('order-list');
  const card = document.createElement('div');
  card.className  = 'order-card animate-pop';
  card.dataset.id = order.id;

  const header = document.createElement('div');
  header.className = 'order-header';
  const name = document.createElement('span');
  name.className   = 'order-name';
  name.textContent = (t('recipes') || {})[order.recipe.id] || order.recipe.id;

  const typeTag = document.createElement('span');
  typeTag.className = 'order-type-tag ' + (order.dineIn ? 'order-tag-dine' : 'order-tag-takeout');
  typeTag.textContent = order.dineIn ? '堂' : '外';
  name.appendChild(typeTag);

  const priceTag = document.createElement('span');
  priceTag.className   = 'order-price';
  priceTag.textContent = order.recipe.price + '金币';
  header.appendChild(name);
  header.appendChild(priceTag);

  const items = document.createElement('div');
  items.className = 'order-items';
  for (const ingId of order.recipe.items) {
    const span = document.createElement('span');
    span.className   = 'order-item needed';
    span.dataset.ing = ingId;
    span.innerHTML = ingrImg(ingId, 'order-img');
    items.appendChild(span);
  }

  const timerTrack = document.createElement('div');
  timerTrack.className = 'order-timer-track';
  const timerFill = document.createElement('div');
  timerFill.className  = 'order-timer-fill';
  timerTrack.appendChild(timerFill);

  card.appendChild(header); card.appendChild(items); card.appendChild(timerTrack);
  list.appendChild(card);
  order.elem = card;
  setTimeout(() => card.classList.remove('animate-pop'), 350);
}

// ----------------------------------------------------------------
// ANIMATIONS & FEEDBACK
// ----------------------------------------------------------------
function showFeedback(text, type) {
  const layer = document.getElementById('feedback-layer');
  const el    = document.createElement('div');
  el.className   = `feedback-popup feedback-${type}`;
  el.textContent = text;
  el.style.left  = (15 + Math.random() * 55) + '%';
  el.style.top   = (35 + Math.random() * 20) + '%';
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

function spawnFloatScore(pts, sourceElem) {
  const el = document.createElement('div');
  el.className   = 'float-score';
  el.textContent = '+' + pts.toLocaleString() + '金币';
  if (sourceElem) {
    const r = sourceElem.getBoundingClientRect();
    el.style.left     = (r.left + r.width / 2) + 'px';
    el.style.top      = r.top + 'px';
    el.style.position = 'fixed';
  } else {
    el.style.left = '50%'; el.style.top = '30%'; el.style.position = 'absolute';
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}

function flashStation(id) {
  const btn = document.querySelector(`.station-btn[data-station="${id}"]`);
  if (!btn) return;
  btn.classList.add('station-flash');
  setTimeout(() => btn.classList.remove('station-flash'), 300);
}

function bounceCombo() {
  const el = document.getElementById('val-combo');
  el.classList.remove('combo-bounce');
  void el.offsetWidth;
  el.classList.add('combo-bounce');
  setTimeout(() => el.classList.remove('combo-bounce'), 400);
}

// ----------------------------------------------------------------
// CONTROLS
// ----------------------------------------------------------------
function setupControls() {
  document.querySelectorAll('.station-btn').forEach(btn => {
    btn.addEventListener('pointerdown', e => { e.preventDefault(); tapStation(btn.dataset.station); });
    // Drink: stop filling on pointer up
    if (btn.dataset.station === 'drink') {
      btn.addEventListener('pointerup',     e => { e.preventDefault(); drinkStopFill(); });
      btn.addEventListener('pointerleave',  e => { e.preventDefault(); drinkStopFill(); });
      btn.addEventListener('pointercancel', e => { e.preventDefault(); drinkStopFill(); });
    }
  });

  document.getElementById('btn-serve').addEventListener('pointerdown', e => { e.preventDefault(); serve(); });
  document.getElementById('btn-clear').addEventListener('pointerdown', e => { e.preventDefault(); clearTray(); });

  // Swipe up to serve
  let touchStartY = 0;
  document.getElementById('tray-area').addEventListener('touchstart',
    e => { touchStartY = e.touches[0].clientY; }, { passive:true });
  document.getElementById('tray-area').addEventListener('touchend',
    e => { if (touchStartY - e.changedTouches[0].clientY > 50) serve(); }, { passive:true });

  // Lifecycle buttons
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-new-game').addEventListener('click', () => {
    if (!confirm('确定要重新开始吗？所有进度将被清除。')) return;
    localStorage.removeItem(CAREER_KEY);
    localStorage.removeItem('gbgr_hi');
    localStorage.removeItem('gbgr_tutorial_done');
    initState();
    initMenu();
  });
  document.getElementById('btn-next-day').addEventListener('click', startGame);
  document.getElementById('btn-to-upgrade').addEventListener('click', showUpgrade);
  document.getElementById('btn-settle-menu').addEventListener('click', () => { initState(); initMenu(); });

  // Upgrade screen
  document.getElementById('btn-start-day').addEventListener('click', startGame);
  document.getElementById('btn-upgrade-back').addEventListener('click', () => showScreen('screen-settle'));

  // Upgrade shop: buy / unlock (event delegation)
  document.getElementById('tab-upgrades-content').addEventListener('click', e => {
    const btn = e.target.closest('[data-upgrade]');
    if (btn && !btn.disabled) buyUpgrade(btn.dataset.upgrade);
    const dBtn = e.target.closest('[data-dining-action]');
    if (dBtn && !dBtn.disabled) buyDiningUpgrade(dBtn.dataset.diningAction);
  });
  document.getElementById('tab-menu-content').addEventListener('click', e => {
    const recipeBtn = e.target.closest('[data-recipe]');
    if (recipeBtn && !recipeBtn.disabled) unlockRecipe(recipeBtn.dataset.recipe);
    const sauceBtn  = e.target.closest('[data-sauce]');
    if (sauceBtn  && !sauceBtn.disabled)  unlockSauce(sauceBtn.dataset.sauce);
  });

  // Tab buttons
  document.querySelectorAll('.upg-tab-btn').forEach(btn =>
    btn.addEventListener('click', () => switchUpgradeTab(btn.dataset.tab)));

  // Language buttons
  // Mute toggle
  const muteBtn = document.getElementById('btn-mute');
  if (muteBtn) {
    let _isMuted = false;
    muteBtn.addEventListener('click', () => {
      _isMuted = !_isMuted;
      SFX.setMuted(_isMuted);
      BGM.setMuted(_isMuted);
      muteBtn.textContent = _isMuted ? '♪' : '♫';
    });
  }

  document.getElementById('btn-pause').addEventListener('click', pauseGame);
  document.getElementById('btn-resume').addEventListener('click', resumeGame);
  document.getElementById('btn-quit').addEventListener('click', quitToMenu);
}

// ----------------------------------------------------------------
// TUTORIAL (first day only)
// ----------------------------------------------------------------
const TUTORIAL_STEPS = [
  { text: '欢迎来到手忙脚乱快餐店！\n让我们来完成第一份订单', target: null, action: 'tap' },
  { text: '上方是顾客订单\n看看他们需要什么食材', target: '#order-queue', action: 'tap' },
  { text: '点击「面包」工位\n取一个面包放到托盘', target: '[data-station="bun"]', action: 'wait-tray', waitItem: 'bun' },
  { text: '点击「烤肉」工位\n开始烤一块肉饼', target: '[data-station="patty"]', action: 'wait-tray', waitItem: 'patty' },
  { text: '太棒了！托盘上的食材匹配了订单\n点击「出单」交给顾客', target: '#btn-serve', action: 'wait-serve' },
  { text: '完美！你完成了第一单！', target: null, action: 'tap' },
  { text: '注意右上角的「好评率」\n它代表顾客的满意度', target: '#hud-rating', action: 'tap' },
  { text: '快速完成订单 → 好评率上升\n订单超时或清空托盘 → 好评率下降', target: null, action: 'tap' },
  { text: '每天结束后，好评率会影响\n你的「门店评分」（1~5分）', target: null, action: 'tap' },
  { text: '门店评分越高，明天来的顾客越多\n赚得也越多！', target: null, action: 'tap' },
  { text: '赚到的金币可以升级厨房、\n解锁菜单、推广门店', target: null, action: 'tap' },
  { text: '好了，开始营业吧！加油！', target: null, action: 'tap' },
];

let tutorialStep = -1;
let tutorialOverlay = null;

function startTutorial() {
  tutorialStep = -1;
  G.tutorialMode = true;

  // Force-spawn a simple burger order for the tutorial
  const burgerRecipe = RECIPES.find(r => r.id === 'burger');
  const order = {
    id: ++G.orderSeq, recipe: burgerRecipe,
    timeLeft:  60000,
    totalTime: 60000,
    dineIn: false,
    elem: null,
  };
  G.orders.push(order);
  addOrderCard(order);
  document.getElementById('order-empty-msg').style.display = 'none';

  // Start game loop for cooking interactions
  G.raf = requestAnimationFrame(tick);

  nextTutorialStep();
}

function nextTutorialStep() {
  tutorialStep++;
  if (tutorialStep >= TUTORIAL_STEPS.length) {
    endTutorial();
    return;
  }
  showTutorialStep(TUTORIAL_STEPS[tutorialStep]);
}

function showTutorialStep(step) {
  removeTutorialOverlay();

  const overlay = document.createElement('div');
  overlay.className = 'tutorial-overlay';
  overlay.id = 'tutorial-overlay';

  const bubble = document.createElement('div');
  bubble.className = 'tutorial-bubble';
  bubble.innerHTML = step.text.replace(/\n/g, '<br>');

  if (step.action === 'tap') {
    const hint = document.createElement('div');
    hint.className = 'tutorial-tap-hint';
    hint.textContent = '点击任意处继续';
    bubble.appendChild(hint);
  }

  // Highlight target element
  if (step.target) {
    const el = document.querySelector(step.target);
    if (el) {
      el.classList.add('tutorial-highlight');
      const rect = el.getBoundingClientRect();
      // Position bubble relative to target
      if (rect.top > window.innerHeight / 2) {
        bubble.style.top = Math.max(80, rect.top - 100) + 'px';
      } else {
        bubble.style.top = Math.min(window.innerHeight - 150, rect.bottom + 16) + 'px';
      }
    }
  }

  overlay.appendChild(bubble);
  document.getElementById('screen-game').appendChild(overlay);
  tutorialOverlay = overlay;

  if (step.action === 'tap') {
    overlay.addEventListener('pointerdown', e => {
      e.stopPropagation();
      nextTutorialStep();
    });
  } else if (step.action === 'wait-tray') {
    // Allow clicks through to stations
    overlay.style.pointerEvents = 'none';
    bubble.style.pointerEvents = 'auto';
    G._tutorialWaitItem = step.waitItem;
  } else if (step.action === 'wait-serve') {
    overlay.style.pointerEvents = 'none';
    bubble.style.pointerEvents = 'auto';
    G._tutorialWaitServe = true;
  }
}

function checkTutorialProgress() {
  if (!G.tutorialMode || tutorialStep < 0) return;
  const step = TUTORIAL_STEPS[tutorialStep];
  if (!step) return;

  if (step.action === 'wait-tray' && G._tutorialWaitItem) {
    if (G.tray.includes(G._tutorialWaitItem)) {
      G._tutorialWaitItem = null;
      clearHighlights();
      nextTutorialStep();
    }
  }
  if (step.action === 'wait-serve' && G._tutorialWaitServe) {
    if (G.orders.length === 0 || G.totalServed > 0) {
      G._tutorialWaitServe = false;
      clearHighlights();
      nextTutorialStep();
    }
  }
}

function clearHighlights() {
  document.querySelectorAll('.tutorial-highlight').forEach(el =>
    el.classList.remove('tutorial-highlight'));
}

function removeTutorialOverlay() {
  clearHighlights();
  if (tutorialOverlay) {
    tutorialOverlay.remove();
    tutorialOverlay = null;
  }
}

function endTutorial() {
  removeTutorialOverlay();
  G.tutorialMode = false;
  localStorage.setItem('gbgr_tutorial_done', '1');
  setTimeout(() => showPhaseBanner('early'), 300);
  BGM.start();
}

// ----------------------------------------------------------------
// ENTRY POINT
// ----------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  initState();
  setupControls();
  applyLang();
  initMenu();
});
