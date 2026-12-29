(() => {
  "use strict";

  const STORAGE_KEY = "hiroshima_guide_dojo_state_v1";
  const DB_NAME = "HiroshimaGuideAudioDB";
  const DB_STORE = "recordings";

  const DEFAULT_STATE = {
    lang: "en", // "en" | "zh"
    level: "beginner", // "beginner" | "intermediate" | "advanced"
    enAccent: "en-US", // "en-US" | "en-GB" | "en-AU" | "non-native"
    zhAccent: "zh-TW", // "zh-TW" | "zh-CN"
    rate: 0.85,
    showKana: true,
    showJa: true,
    selectedMicId: "",
    course: "standard", // "light" | "standard" | "deep"
    clearedIds: [],
    weakIds: [],
    bookmarks: {}, // { [newsId]: { item, memo, savedAt } }
    dailyLogs: {}  // { "YYYY-MM-DD": { news: bool, enCount: n, zhCount: n, rpCount: n } }
  };

  let state = loadState();
  let availableVoices = [];
  let newsData = null;
  let lastNewsFetchAt = 0;
  let lastNewsFetchDay = "";
  let isLoadingNews = false;
  let activeNewsCat = "all";
  let showBookmarksOnly = false;
  let activeDojoCat = "all";
  let dojoIndex = 0;
  let rpIndex = 0;
  let activeTodayIds = [];
  let repeatStopFlag = false;

  // 録音＆認識のランタイム状態
  let mediaStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let recognition = null;
  let isRecording = false;
  let currentRecMode = null; // "dojo" | "roleplay"
  let audioCtx = null;
  let meterRaf = null;
  let latestSpokenText = "";
  let latestRecordingBlob = null;
  let latestRecordingUrl = null;
  let latestRpBlob = null;
  let latestRpUrl = null;
  let activeObjectUrls = [];

  // ===== ユーティリティ =====
  const $ = (id) => document.getElementById(id);

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${y}/${m}/${day} ${hh}:${mm}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        bookmarks: parsed.bookmarks || {},
        dailyLogs: parsed.dailyLogs || {}
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("状態保存エラー:", e);
    }
  }

  function getTodayLog() {
    const k = todayKey();
    if (!state.dailyLogs[k]) {
      state.dailyLogs[k] = { news: false, enCount: 0, zhCount: 0, rpCount: 0 };
    }
    return state.dailyLogs[k];
  }

  // ===== IndexedDB（録音音声の端末内永久保存） =====
  function openAudioDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (ev) => {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          const store = db.createObjectStore(DB_STORE, { keyPath: "id", autoIncrement: true });
          store.createIndex("createdAt", "createdAt", { unique: false });
          store.createIndex("lang", "lang", { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveRecordingToDb(record) {
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      const store = tx.objectStore(DB_STORE);
      const req = store.add(record);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAllRecordingsFromDb() {
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const store = tx.objectStore(DB_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => b.createdAt - a.createdAt);
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteRecordingFromDb(id) {
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      const store = tx.objectStore(DB_STORE);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  // ===== 音声合成（米・英・豪・非ネイティブ / 普通話・台湾華語） =====
  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    availableVoices = window.speechSynthesis.getVoices() || [];
    updateVoiceNote();
  }

  function pickVoice(langCode) {
    if (!availableVoices.length) return { voice: null, note: "標準音声を使用" };
    const lower = (s) => (s || "").toLowerCase();

    if (langCode === "non-native") {
      // 非ネイティブ英語（アジア・欧州英語音声があれば優先、なければ標準英語で明瞭再生）
      const nonNativePrefs = ["en-in", "en-sg", "en-hk", "en-ie", "en-za", "en-ph"];
      for (const pref of nonNativePrefs) {
        const hit = availableVoices.find((v) => lower(v.lang).startsWith(pref));
        if (hit) return { voice: hit, note: `非ネイティブ英語: ${hit.name} (${hit.lang})` };
      }
      const fallback = availableVoices.find((v) => lower(v.lang).startsWith("en-gb"))
        || availableVoices.find((v) => lower(v.lang).startsWith("en"));
      return {
        voice: fallback || null,
        note: fallback
          ? `グローバル明瞭英語（ゆっくり設定）: ${fallback.name}`
          : "グローバル明瞭英語"
      };
    }

    const target = lower(langCode);
    const exact = availableVoices.find((v) => lower(v.lang) === target);
    if (exact) return { voice: exact, note: `使用音声: ${exact.name} (${exact.lang})` };

    const prefix = target.split("-")[0];
    const partial = availableVoices.find((v) => lower(v.lang).startsWith(prefix));
    if (partial) return { voice: partial, note: `使用音声: ${partial.name} (${partial.lang})` };

    return { voice: null, note: "ブラウザ標準音声を使用" };
  }

  function getActiveAccent() {
    return state.lang === "en" ? state.enAccent : state.zhAccent;
  }

  function updateVoiceNote() {
    const el = $("activeVoiceNote");
    if (!el) return;
    const { note } = pickVoice(getActiveAccent());
    el.textContent = note;
  }

  function speakText(text, options = {}) {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window)) {
        showToast("お使いのブラウザは音声読み上げに非対応です。");
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const accent = options.accent || getActiveAccent();
      const u = new SpeechSynthesisUtterance(text);
      const { voice } = pickVoice(accent);
      if (voice) u.voice = voice;

      if (accent === "non-native") {
        u.lang = voice ? voice.lang : "en-US";
        u.rate = options.rate || Math.max(0.7, state.rate * 0.92);
        u.pitch = 1.04;
      } else {
        u.lang = accent;
        u.rate = options.rate || state.rate;
      }

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      // 念のための安全タイムアウト
      setTimeout(finish, 18000);
    });
  }

  // ===== USB Type-Cマイク選択＆リアルタイム音量メーター =====
  async function refreshMicDevices(requestPerm = false) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      if (requestPerm && navigator.mediaDevices.getUserMedia) {
        const tmp = await navigator.mediaDevices.getUserMedia({ audio: true });
        tmp.getTracks().forEach((t) => t.stop());
      }
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices.filter((d) => d.kind === "audioinput");
      const sel = $("micDeviceSelect");
      const currentVal = state.selectedMicId;
      sel.innerHTML = `<option value="">標準マイク（自動選択）</option>`;
      inputs.forEach((dev, i) => {
        const opt = document.createElement("option");
        opt.value = dev.deviceId;
        opt.textContent = dev.label || `マイク ${i + 1}（許可後に名称表示）`;
        sel.appendChild(opt);
      });
      if (inputs.some((d) => d.deviceId === currentVal)) {
        sel.value = currentVal;
      }
      updateMicDeviceLabel(inputs);
    } catch (err) {
      console.warn("マイク一覧取得エラー:", err);
      showToast("マイクの使用許可が必要です（ブラウザの許可ボタンを押してください）。");
    }
  }

  function updateMicDeviceLabel(inputs = []) {
    const shortEl = $("micDeviceShort");
    if (!shortEl) return;
    if (!state.selectedMicId) {
      shortEl.textContent = "標準マイク";
      return;
    }
    const found = inputs.find((d) => d.deviceId === state.selectedMicId);
    shortEl.textContent = found && found.label ? found.label : "選択済みマイク";
  }

  function startMeter(stream, fillEl) {
    stopMeter();
    try {
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCls) return;
      audioCtx = new AudioContextCls();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const dataArr = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        analyser.getByteTimeDomainData(dataArr);
        let sum = 0;
        for (let i = 0; i < dataArr.length; i++) {
          const v = (dataArr[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / dataArr.length);
        const pct = Math.min(100, Math.round(rms * 380));
        if (fillEl) fillEl.style.width = `${pct}%`;
        meterRaf = requestAnimationFrame(tick);
      };
      tick();
    } catch (e) {
      console.warn("音量メーター起動スキップ:", e);
    }
  }

  function stopMeter() {
    if (meterRaf) {
      cancelAnimationFrame(meterRaf);
      meterRaf = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    const fill1 = $("micLevelFill");
    const fill2 = $("testMicFill");
    if (fill1) fill1.style.width = "0%";
    if (fill2) fill2.style.width = "0%";
  }

  // ===== 発音採点ロジック（英語：単語一致率 / 中国語：漢字一致率） =====
  function normalizeEn(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizeZh(str) {
    // 簡体字・繁体字の簡易吸収のため記号・空白除去
    return String(str || "")
      .replace(/[\s，。！？、,.!?《》「」]/g, "")
      .trim();
  }

  // レーベンシュタイン距離（誤認識された似た単語の特定用）
  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  const JAPAN_PROPER_WORDS = new Set([
    "hiroshima", "miyajima", "itsukushima", "hatsukaichi", "sakurao", "saijo",
    "onomichi", "shimanami", "tobishima", "mitarai", "kure", "takehara", "shimane",
    "motonari", "mori", "misen", "suzu", "yamato", "simose", "okonomiyaki",
    "anagomeshi", "bishu", "nabe", "torii", "shigeru", "taniguchi", "yoshio",
    "miyajimaguchi", "seto", "kaido", "teppan", "naka", "ban"
  ]);

  function diagnoseEnglishWord(targetWord, heardWord) {
    const t = targetWord.toLowerCase();
    const h = (heardWord || "").toLowerCase();
    const tips = [];

    if (JAPAN_PROPER_WORDS.has(t)) {
      tips.push("日本の固有名詞は英語の音声認識で別単語に化けやすいです。1音ずつ区切り、強弱（アクセント）をはっきりつけてゆっくり言うと通じやすくなります。");
    }

    // R / L の混同
    if (
      (h && ((t.includes("r") && h.includes("l")) || (t.includes("l") && h.includes("r")))) ||
      (!h && /[rl]/.test(t))
    ) {
      if (t.includes("r") && t.includes("l")) {
        tips.push("「R」と「L」が両方入る要注意単語です。Rは舌先をどこにも付けず軽く奥へ丸め、Lは舌先を上の前歯の裏にしっかり付けて区別しましょう。");
      } else if (t.includes("r")) {
        tips.push("「R」の音：日本語のラ行のように舌先を上あごに弾くとLに聞こえます。舌先をどこにも付けず軽く奥へ引いて『ゥル』と出しましょう。");
      } else if (t.includes("l")) {
        tips.push("「L」の音：舌先を上の前歯の裏にしっかり押し当ててから離すとクリアに通じます。");
      }
    }

    // TH 音
    if (t.includes("th")) {
      tips.push("「TH」の音：サ行・ザ行・タ行（s/z/t/d）に聞こえやすい箇所です。舌先を上下の前歯で軽く挟んで息を『スッ／ズッ』と抜く意識で発音しましょう。");
    }

    // V / F 音
    if (/[vf]/.test(t)) {
      if (t.includes("v")) {
        tips.push("「V」の音：バ行（B）に聞こえると別単語になります。上の前歯を下唇の内側に軽く当てて声を振動させましょう。");
      }
      if (t.includes("f")) {
        tips.push("「F」の音：ハ行（H）にならないよう、上の前歯を下唇に軽く当てて隙間から息を『フッ』と出します。");
      }
    }

    // 語尾の -s / -ed / 破裂音落ち
    if (h && (t === `${h}s` || t === `${h}es` || t === `${h}ed` || t === `${h}d` || (t.startsWith(h) && t.length - h.length <= 2))) {
      tips.push(`語尾の音（-${t.slice(h.length)}）が弱くて落ちています。最後の音を小さくてもハッキリ言い切ると一発で認識されます。`);
    } else if (/(ed|s|t|d|k|p)$/.test(t) && tips.length === 0) {
      tips.push("語尾の子音が弱くなると別の単語に聞こえたり消えたりします。最後の音まで息を止めずに言い切りましょう。");
    }

    // よくある母音・子音ペア
    if ((t === "sea" || t === "see") && h === "she") {
      tips.push("「S」と「SH」の混同です。sea は唇を横に引いて『スィー』、she は唇を丸く前に突き出して『シー』と区別します。");
    } else if ((t === "sit" && h === "seat") || (t === "live" && h === "leave")) {
      tips.push("母音を伸ばしすぎています。短く鋭く『イッ』と切ると正しく伝わります。");
    } else if ((t === "walk" || t === "walked") && h.startsWith("work")) {
      tips.push("walk は口を縦に大きく開けて『ウォーク』、work は唇をすぼめて舌を丸める『ワーク』です。口をしっかり縦に開けましょう。");
    }

    if (!tips.length) {
      if (h) {
        tips.push("母音の強弱やアクセント位置がズレて別単語として聞こえました。0.7倍お手本で強く読む音節を確認して真似してみましょう。");
      } else {
        tips.push("この単語が拾われませんでした（声量不足・早口で前の単語とくっついた・言い落としの可能性）。単語の前後を少し区切ってハッキリ話してみてください。");
      }
    }

    return {
      target: targetWord,
      heard: heardWord || "",
      issue: heardWord
        ? `「${targetWord}」が「${heardWord}」と聞こえました`
        : `「${targetWord}」が聞き取れませんでした（脱落・不明瞭）`,
      advice: tips.slice(0, 2).join(" ")
    };
  }

  function detectPinyinTone(syllable) {
    if (/[āēīōūǖĀĒĪŌŪǕ]/.test(syllable)) return { tone: "第1声（高く平ら）", tip: "音の高さを下げず、まっすぐ高めにキープしましょう。" };
    if (/[áéíóúǘÁÉÍÓÚǗ]/.test(syllable)) return { tone: "第2声（尻上がり）", tip: "『えっ？』と聞き返すように下から上へ一気に上げます。" };
    if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(syllable)) return { tone: "第3声（低く抑える）", tip: "日本語よりずっと低く喉の奥で抑え込むと通じやすいです。" };
    if (/[àèìòùǜÀÈÌÒÙǛ]/.test(syllable)) return { tone: "第4声（強く下げる）", tip: "高い位置からスパッと短く強く振り下ろすように発音します。" };
    return { tone: "軽声（軽く短く）", tip: "力を抜いて軽く短く添えます。" };
  }

  // つながった中国語ピンイン（例: "xiǎoxīn jiǎoxià"）を1漢字＝1音節へ正確に分解
  function splitPinyinSyllables(pinyinStr) {
    const cleaned = String(pinyinStr || "").replace(/[，。！？、,.!?《》「」']/g, " ");
    const re = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+)(?:ng(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|n(?![aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]))?/gi;
    return cleaned.match(re) || [];
  }

  function diagnoseChineseChar(char, pinyinSyllable, heardChar) {
    const tips = [];
    const py = (pinyinSyllable || "").toLowerCase();

    if (py) {
      const tInfo = detectPinyinTone(py);
      tips.push(`ピンイン「${pinyinSyllable}」は${tInfo.tone}です。${tInfo.tip}`);

      if (/^(zh|ch|sh|r)/.test(py)) {
        tips.push("そり舌音（zh/ch/sh/r）：舌先を上の歯茎の少し奥へ反らせて発音します。");
      } else if (/^(p|t|k|q|c)/.test(py)) {
        tips.push("有気音（p/t/k/q/c）：口の前に手をかざして風が強く当たるくらい息を強く吐き出しましょう。");
      } else if (/^(j|q|x)/.test(py)) {
        tips.push("舌面音（j/q/x）：口角を横に引いて『イ』の口の形から出すとクリアになります。");
      }
      if (py.endsWith("ng")) {
        tips.push("語尾の -ng は口を少し開けたまま喉の奥へ響かせる鼻音です。");
      }
    } else {
      tips.push("声調（音の上げ下げ）が日本語の平坦なイントネーションになると別漢字に誤認識されます。0.7倍お手本で音の高低を大げさに真似しましょう。");
    }

    return {
      target: char,
      heard: heardChar || "",
      issue: heardChar
        ? `「${char}」が「${heardChar}」と認識されました`
        : `「${char}」が聞き取れませんでした（声調・発音ズレ）`,
      advice: tips.slice(0, 2).join(" ")
    };
  }

  function buildPronunciationFeedback(targetText, spokenText, lang, evalResult, options = {}) {
    if (options.recordOnly) {
      return {
        allGood: true,
        items: [
          {
            target: "録音保存完了",
            heard: "",
            issue: "録音が正常に完了し、端末内に保存されました！",
            advice: "「🆚 お手本 → 自分の声を連続聞き比べ」で声の抑揚を確認できます。文字での採点や直し方を見たいときは「📝 1. 発音チェック（採点＆直し方）」を押してください。"
          }
        ]
      };
    }

    if (!spokenText || !spokenText.trim()) {
      const errDetail = options.recError || "";
      const errHints = {
        "no-speech": "声が聞き取れませんでした（no-speech）。スマホに近づいて、開始後すぐに少し大きめの声で話してみてください。",
        "audio-capture": "マイクを起動できませんでした（audio-capture）。Pixel/Xiaomiの「Google」アプリと「Speech Services by Google」のマイク権限を許可してください。",
        "not-allowed": "マイク使用がブロックされています（not-allowed）。Chromeアドレスバー左のマーク→権限→マイクを許可してください。",
        "service-not-allowed": "ブラウザの音声認識サービスが許可されていません（service-not-allowed）。下の入力欄でスマホキーボードのマイク🎤を使うと確実に採点できます。",
        "network": "音声認識サーバーと通信できませんでした（network）。Wi-Fiやモバイル通信を確認してください。",
        "language-not-supported": "選択中の音声言語が端末の音声認識で非対応です（language-not-supported）。"
      };
      return {
        allGood: false,
        items: [
          {
            target: "音声認識なし",
            heard: "",
            issue: errDetail
              ? `音声認識エラー（${errDetail}）で止まりました`
              : "言葉が文字として認識されませんでした",
            advice: errHints[errDetail] ||
              "上のボタンで認識されない場合は、すぐ下の入力欄をタップして「スマホのキーボードのマイク🎤」で話してから「採点する」を押すと100%採点＆直し方が見られます！"
          }
        ]
      };
    }

    const missed = (evalResult.tokens || []).filter((t) => !t.ok);
    if (!missed.length) {
      return {
        allGood: true,
        items: [
          {
            target: "全単語クリア！",
            heard: "",
            issue: "間違い・聞き取り漏れは0箇所でした！",
            advice: "とてもクリアに通じています。次は速度を 1.0x に上げて、お手本と連続聞き比べをしながら自然なリズムと笑顔の抑揚を仕上げましょう。"
          }
        ]
      };
    }

    const items = [];
    if (lang === "en") {
      const targetWords = normalizeEn(targetText).split(" ").filter(Boolean);
      const targetSet = new Set(targetWords);
      const spokenWords = normalizeEn(spokenText).split(" ").filter(Boolean);
      const extraSpoken = spokenWords.filter((w) => !targetSet.has(w));
      const usedExtra = new Set();

      const seenTarget = new Set();
      missed.forEach((m) => {
        if (seenTarget.has(m.text)) return;
        seenTarget.add(m.text);

        // 最も音の近い誤認識単語を探す
        let bestHeard = "";
        let bestDist = Infinity;
        extraSpoken.forEach((cand, idx) => {
          if (usedExtra.has(idx)) return;
          const d = levenshtein(m.text, cand);
          const maxAllowed = Math.max(2, Math.ceil(m.text.length * 0.6));
          if (d <= maxAllowed && d < bestDist) {
            bestDist = d;
            bestHeard = cand;
          }
        });
        if (bestHeard) {
          const foundIdx = extraSpoken.findIndex((c, i) => c === bestHeard && !usedExtra.has(i));
          if (foundIdx >= 0) usedExtra.add(foundIdx);
        }
        items.push(diagnoseEnglishWord(m.text, bestHeard));
      });
    } else {
      const primaryChars = Array.from(normalizeZh(targetText));
      const altChars = Array.from(normalizeZh(options.altText || targetText));
      const spokenChars = Array.from(normalizeZh(spokenText));
      const targetSet = new Set([...primaryChars, ...altChars]);
      const extraChars = spokenChars.filter((c) => !targetSet.has(c));
      const pinyinList = splitPinyinSyllables(options.pinyin || "");

      const seenCh = new Set();
      (evalResult.tokens || []).forEach((tok, idx) => {
        if (tok.ok || seenCh.has(tok.text)) return;
        seenCh.add(tok.text);
        const py = pinyinList[idx] || "";
        const heardChar = extraChars.shift() || "";
        items.push(diagnoseChineseChar(tok.text, py, heardChar));
      });
    }

    return {
      allGood: false,
      items: items.slice(0, 6)
    };
  }

  function renderFeedbackList(boxEl, listEl, feedbackObj, lang, accent) {
    if (!boxEl || !listEl) return;
    if (!feedbackObj || !feedbackObj.items || !feedbackObj.items.length) {
      boxEl.classList.add("hidden");
      return;
    }
    boxEl.classList.remove("hidden");
    boxEl.classList.toggle("all-good", Boolean(feedbackObj.allGood));
    listEl.innerHTML = "";

    feedbackObj.items.forEach((fb) => {
      const li = document.createElement("li");
      li.className = "feedback-item";
      const canSpeakSingle = !feedbackObj.allGood && fb.target && fb.target !== "音声認識なし";
      li.innerHTML = `
        <div class="feedback-item-head">
          <div>
            <span class="feedback-target">${escapeHtml(fb.issue)}</span>
          </div>
          ${canSpeakSingle ? `<button type="button" class="btn-mini-speak">🔊 「${escapeHtml(fb.target)}」だけ聞く</button>` : ""}
        </div>
        <p class="feedback-advice">👉 ${escapeHtml(fb.advice)}</p>
      `;
      if (canSpeakSingle) {
        li.querySelector(".btn-mini-speak").onclick = () => {
          speakText(fb.target, { accent: accent || getActiveAccent(), rate: 0.72 });
        };
      }
      listEl.appendChild(li);
    });
  }

  function evaluateSpeech(targetText, spokenText, lang, altText = "") {
    if (!spokenText || !spokenText.trim()) {
      return {
        score: 0,
        tokens: [{ text: "音声が認識されませんでした（録音は保存済み）", ok: false }]
      };
    }

    if (lang === "en") {
      const targetWords = normalizeEn(targetText).split(" ").filter(Boolean);
      const spokenWords = new Set(normalizeEn(spokenText).split(" ").filter(Boolean));
      let hit = 0;
      const tokens = targetWords.map((w) => {
        const cleanW = w.replace(/'/g, "");
        const ok = spokenWords.has(w) || spokenWords.has(cleanW);
        if (ok) hit++;
        return { text: w, ok };
      });
      const score = targetWords.length ? Math.round((hit / targetWords.length) * 100) : 0;
      return { score, tokens };
    } else {
      const primary = normalizeZh(targetText);
      const alt = normalizeZh(altText || targetText);
      const spoken = normalizeZh(spokenText);
      const spokenChars = new Set(Array.from(spoken));
      const targetChars = Array.from(primary);
      const altChars = Array.from(alt);

      let hit = 0;
      const tokens = targetChars.map((ch, idx) => {
        const ok = spokenChars.has(ch) || (altChars[idx] && spokenChars.has(altChars[idx]));
        if (ok) hit++;
        return { text: ch, ok };
      });
      const score = targetChars.length ? Math.round((hit / targetChars.length) * 100) : 0;
      return { score, tokens };
    }
  }

  // ===== 録音＋音声認識 開始・停止（Androidマイク競合ゼロ設計） =====
  let currentCaptureType = "record"; // "record" | "recognize"
  let lastRecError = "";

  async function getSafeMicStream() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("この環境ではマイク録音APIが利用できません（HTTPSまたはlocalhost起動が必要です）");
    }
    if (state.selectedMicId) {
      try {
        return await navigator.mediaDevices.getUserMedia({
          audio: { deviceId: { ideal: state.selectedMicId } }
        });
      } catch (e) {
        console.warn("指定マイクでの取得に失敗したため標準マイクへ自動切替:", e);
      }
    }
    return await navigator.mediaDevices.getUserMedia({ audio: true });
  }

  function pickSupportedAudioMime() {
    if (typeof MediaRecorder === "undefined") return "";
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4",
      "audio/ogg;codecs=opus"
    ];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(c)) return c;
    }
    return "";
  }

  function releaseMediaStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
  }

  async function startCapture(mode, captureType = "record") {
    if (isRecording) return;
    repeatStopFlag = true;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    latestSpokenText = "";
    recordedChunks = [];
    currentRecMode = mode;
    currentCaptureType = captureType;

    // モード1：自分の声を確実に録音（SpeechRecognitionと同時起動しないためAndroidでも無音にならない）
    if (captureType === "record") {
      try {
        mediaStream = await getSafeMicStream();
        isRecording = true;

        if (mode === "dojo") {
          $("btnStartCheck").classList.add("hidden");
          $("btnStartSpeechOnly").classList.add("hidden");
          $("btnStopCheck").classList.remove("hidden");
          $("micStatusBadge").textContent = "🔴 録音中...（話し終えたら停止）";
          $("micStatusBadge").className = "badge badge-danger";
          startMeter(mediaStream, $("micLevelFill"));
        } else {
          $("btnRpRecordStart").classList.add("hidden");
          $("btnRpSpeechOnly").classList.add("hidden");
          $("btnRpRecordStop").classList.remove("hidden");
          $("rpRecStatus").textContent = "🔴 録音中...（話し終えたら停止）";
          $("rpRecStatus").className = "badge badge-danger";
        }

        const mimeType = pickSupportedAudioMime();
        mediaRecorder = mimeType
          ? new MediaRecorder(mediaStream, { mimeType })
          : new MediaRecorder(mediaStream);

        mediaRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mediaRecorder.onstop = () => {
          const finalType = (mediaRecorder && mediaRecorder.mimeType) || mimeType || "audio/webm";
          const blob = new Blob(recordedChunks, { type: finalType });
          // Androidで音声データ欠落を防ぐため、onstop完了後にストリームを閉じる
          releaseMediaStream();
          handleRecordingFinished(blob, mode);
        };
        mediaRecorder.onerror = (ev) => {
          console.error("MediaRecorder error:", ev);
          releaseMediaStream();
          showToast("録音中にエラーが発生しました。標準マイクでお試しください。");
        };
        mediaRecorder.start(250);
      } catch (err) {
        isRecording = false;
        releaseMediaStream();
        console.error("マイク開始失敗:", err);
        const msg = err && err.name === "NotAllowedError"
          ? "マイク許可がオフです。アドレスバー左のマーク→権限→マイクを「許可」にしてください。"
          : `マイクを使用できませんでした (${err.message || err.name || "エラー"})`;
        if (mode === "dojo") {
          $("micStatusBadge").textContent = "⚠️ マイクエラー";
          $("micStatusBadge").className = "badge badge-danger";
        } else {
          $("rpRecStatus").textContent = "⚠️ マイクエラー";
          $("rpRecStatus").className = "badge badge-danger";
        }
        showToast(msg);
      }
      return;
    }

    // モード2：発音文字チェック専用（Android Chrome 安定設定：interimResults=false / continuous=false）
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast("このブラウザはWeb音声認識に非対応です。下の入力欄でキーボードのマイク🎤をお使いください。");
      return;
    }

    lastRecError = "";
    try {
      if (recognition) {
        try {
          recognition.abort();
        } catch {}
        recognition = null;
      }
      recognition = new SpeechRec();
      recognition.lang = state.lang === "en"
        ? (state.enAccent === "non-native" ? "en-US" : state.enAccent)
        : state.zhAccent;
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;
      isRecording = true;

      if (mode === "dojo") {
        $("btnStartCheck").classList.add("hidden");
        $("btnStartSpeechOnly").classList.add("hidden");
        $("btnStopCheck").classList.remove("hidden");
        $("micStatusBadge").textContent = "📝 聞き取り中...（話すと自動採点）";
        $("micStatusBadge").className = "badge badge-primary";
      } else {
        $("btnRpRecordStart").classList.add("hidden");
        $("btnRpSpeechOnly").classList.add("hidden");
        $("btnRpRecordStop").classList.remove("hidden");
        $("rpRecStatus").textContent = "📝 聞き取り中...（話すと自動採点）";
        $("rpRecStatus").className = "badge badge-primary";
      }

      recognition.onresult = (ev) => {
        if (!ev.results) return;
        let full = "";
        for (let i = 0; i < ev.results.length; i++) {
          if (ev.results[i] && ev.results[i][0] && ev.results[i][0].transcript) {
            full += ev.results[i][0].transcript + " ";
          }
        }
        if (full.trim()) {
          latestSpokenText = full.trim();
        }
      };
      recognition.onerror = (ev) => {
        lastRecError = ev.error || "unknown";
        console.warn("音声認識エラー:", lastRecError);
      };
      recognition.onend = () => {
        if (isRecording && currentCaptureType === "recognize") {
          finishRecognitionOnly(mode);
        }
      };
      recognition.start();
    } catch (recErr) {
      isRecording = false;
      lastRecError = recErr.name || "start-failed";
      console.warn("SpeechRecognition開始失敗:", recErr);
      showToast("音声認識を開始できませんでした。下の入力欄のキーボードマイクをお試しください。");
    }
  }

  function resetCaptureButtons(mode, statusText, badgeClass) {
    if (mode === "dojo") {
      $("btnStartCheck").classList.remove("hidden");
      $("btnStartSpeechOnly").classList.remove("hidden");
      $("btnStopCheck").classList.add("hidden");
      $("micStatusBadge").textContent = statusText;
      $("micStatusBadge").className = badgeClass;
    } else {
      $("btnRpRecordStart").classList.remove("hidden");
      $("btnRpSpeechOnly").classList.remove("hidden");
      $("btnRpRecordStop").classList.add("hidden");
      $("rpRecStatus").textContent = statusText;
      $("rpRecStatus").className = badgeClass;
    }
  }

  function finishRecognitionOnly(mode) {
    isRecording = false;
    recognition = null;
    resetCaptureButtons(mode, latestSpokenText ? "採点完了" : (lastRecError ? `エラー(${lastRecError})` : "認識なし"), latestSpokenText ? "badge badge-success" : "badge badge-danger");

    if (mode === "dojo") {
      const phrase = getCurrentDojoPhrase();
      if (!phrase) return;
      const result = evaluateSpeech(phrase.text, latestSpokenText, state.lang, phrase.zhTw || "");
      const feedback = buildPronunciationFeedback(phrase.text, latestSpokenText, state.lang, result, {
        altText: phrase.zhTw || "",
        pinyin: phrase.pinyin || "",
        recError: lastRecError
      });
      renderDojoEval(result, latestSpokenText, feedback);

      const log = getTodayLog();
      if (state.lang === "en") log.enCount += 1;
      else log.zhCount += 1;
      if (result.score >= 80) {
        markCleared(phrase.id);
        showToast(`素晴らしい！${result.score}%でクリアしました！`);
      } else if (latestSpokenText) {
        addWeak(phrase.id);
        showToast(`スコア ${result.score}%：下の「具体的な直し方」を確認してみましょう！`);
      } else {
        showToast(lastRecError ? `認識エラー (${lastRecError})：下の詳細をご確認ください` : "言葉が認識されませんでした。");
      }
      saveState();
      renderDojo();
      renderToday();
    } else {
      const rp = getCurrentRoleplay();
      if (!rp) return;
      const evalRes = evaluateSpeech(rp.model, latestSpokenText, state.lang, rp.modelTw || "");
      const rpFeedback = buildPronunciationFeedback(rp.model, latestSpokenText, state.lang, evalRes, {
        altText: rp.modelTw || "",
        pinyin: rp.modelPinyin || "",
        recError: lastRecError
      });
      $("rpUserSpoken").classList.remove("hidden");
      $("rpUserSpokenText").textContent = latestSpokenText || (lastRecError ? `（エラー: ${lastRecError}）` : "（認識されませんでした）");
      $("rpModelAnswerBox").classList.remove("hidden");
      renderFeedbackList($("rpFeedbackBox"), $("rpFeedbackList"), rpFeedback, state.lang, getActiveAccent());
      const log = getTodayLog();
      log.rpCount += 1;
      saveState();
      renderToday();
      showToast("発音・表現チェック完了！模範回答と見比べてみましょう。");
    }
  }

  function stopCapture() {
    if (!isRecording) return;

    if (currentCaptureType === "recognize") {
      if (recognition) {
        try {
          recognition.stop();
        } catch {
          finishRecognitionOnly(currentRecMode || "dojo");
        }
      } else {
        finishRecognitionOnly(currentRecMode || "dojo");
      }
      return;
    }

    isRecording = false;
    stopMeter();
    resetCaptureButtons(currentRecMode || "dojo", "録音完了・保存済み", "badge badge-success");

    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    } else {
      releaseMediaStream();
    }
  }

  async function handleRecordingFinished(blob, mode) {
    if (mode === "dojo") {
      const phrase = getCurrentDojoPhrase();
      if (!phrase) return;

      const targetText = getDisplayMainText(phrase);
      const result = { score: null, tokens: [], recordOnly: true };
      const feedback = buildPronunciationFeedback(phrase.text, "", state.lang, result, {
        recordOnly: true
      });

      if (latestRecordingUrl) URL.revokeObjectURL(latestRecordingUrl);
      latestRecordingBlob = blob;
      latestRecordingUrl = URL.createObjectURL(blob);

      renderDojoEval(result, "", feedback);

      // IndexedDBへ永久保存
      try {
        await saveRecordingToDb({
          phraseId: phrase.id,
          mode: "dojo",
          recordOnly: true,
          lang: state.lang,
          accent: getActiveAccent(),
          targetText,
          rawTargetText: phrase.text,
          altTargetText: phrase.zhTw || "",
          pinyin: phrase.pinyin || "",
          ja: phrase.ja,
          recognizedText: "",
          score: null,
          feedback,
          createdAt: Date.now(),
          audioBlob: blob
        });
      } catch (e) {
        console.warn("IndexedDB保存エラー:", e);
      }

      const log = getTodayLog();
      if (state.lang === "en") log.enCount += 1;
      else log.zhCount += 1;
      showToast("🎙️ 録音を保存しました！「🆚 お手本→自分」で聞き比べてみましょう。");

      saveState();
      renderDojo();
      renderToday();
      renderRecordingsTab();
    } else if (mode === "roleplay") {
      const rp = getCurrentRoleplay();
      if (!rp) return;

      if (latestRpUrl) URL.revokeObjectURL(latestRpUrl);
      latestRpBlob = blob;
      latestRpUrl = URL.createObjectURL(blob);

      $("rpUserSpoken").classList.add("hidden");
      $("rpModelAnswerBox").classList.remove("hidden");
      $("btnRpCompare").classList.remove("hidden");

      const modelText = state.lang === "zh" && state.zhAccent === "zh-TW" && rp.modelTw
        ? rp.modelTw
        : rp.model;
      const rpFeedback = buildPronunciationFeedback(rp.model, "", state.lang, { score: null, tokens: [] }, {
        recordOnly: true
      });
      renderFeedbackList($("rpFeedbackBox"), $("rpFeedbackList"), rpFeedback, state.lang, getActiveAccent());

      try {
        await saveRecordingToDb({
          phraseId: rp.id,
          mode: "roleplay",
          recordOnly: true,
          lang: state.lang,
          accent: getActiveAccent(),
          targetText: `【模擬案内】${modelText}`,
          rawTargetText: rp.model,
          altTargetText: rp.modelTw || "",
          pinyin: rp.modelPinyin || "",
          ja: rp.modelJa,
          recognizedText: "",
          score: null,
          feedback: rpFeedback,
          createdAt: Date.now(),
          audioBlob: blob
        });
      } catch (e) {
        console.warn("ロールプレイ録音保存エラー:", e);
      }

      const log = getTodayLog();
      log.rpCount += 1;
      saveState();
      renderToday();
      renderRecordingsTab();
      showToast("🎙️ 回答を録音保存しました！「🆚 模範回答→自分」で聞き比べてみましょう。");
    }
  }

  function markCleared(phraseId) {
    if (!state.clearedIds.includes(phraseId)) state.clearedIds.push(phraseId);
    state.weakIds = state.weakIds.filter((id) => id !== phraseId);
  }

  function addWeak(phraseId) {
    if (!state.weakIds.includes(phraseId)) state.weakIds.push(phraseId);
  }

  function renderDojoEval(result, spokenText, feedback) {
    $("evalResultBox").classList.remove("hidden");
    const isRecOnly = Boolean(result && result.recordOnly);
    $("evalScore").textContent = isRecOnly
      ? "録音保存済み"
      : spokenText
        ? `${result.score}%`
        : "認識なし";

    const judgeEl = $("evalJudge");
    if (isRecOnly) {
      judgeEl.textContent = "🎙️ 聞き比べOK";
      judgeEl.className = "badge badge-success";
    } else if (!spokenText) {
      judgeEl.textContent = "⚠️ 聞き取れませんでした";
      judgeEl.className = "badge badge-danger";
    } else if (result.score >= 80) {
      judgeEl.textContent = "🎉 80%突破・クリア！";
      judgeEl.className = "badge badge-success";
    } else {
      judgeEl.textContent = "🔥 苦手復習に追加（あと一歩！）";
      judgeEl.className = "badge badge-danger";
    }

    const diffEl = $("evalWordDiff");
    diffEl.innerHTML = "";
    if (!isRecOnly) {
      result.tokens.forEach((t) => {
        const span = document.createElement("span");
        span.className = t.ok ? "w-ok" : "w-miss";
        span.textContent = t.text;
        diffEl.appendChild(span);
      });
    }

    const heardLine = $("evalRecognized").closest(".eval-heard");
    if (isRecOnly) {
      if (heardLine) heardLine.classList.add("hidden");
    } else {
      if (heardLine) heardLine.classList.remove("hidden");
      $("evalRecognized").textContent = spokenText || "（認識されませんでした）";
    }
    renderFeedbackList($("evalFeedbackBox"), $("evalFeedbackList"), feedback, state.lang, getActiveAccent());
    if (latestRecordingUrl && isRecOnly) {
      $("latestAudioActions").classList.remove("hidden");
    } else {
      $("latestAudioActions").classList.add("hidden");
    }
  }

  // ===== 毎朝ニュースタブ =====
  function buildNewsFetchUrls() {
    const bust = `t=${Date.now()}`;
    const urls = [];
    const host = (location.hostname || "").toLowerCase();
    // GitHub Pages 上ではリポジトリ直結（raw.githubusercontent.com）を優先し、
    // Pages の再デプロイを待たず毎朝の更新を即反映させる
    if (host.endsWith(".github.io")) {
      const owner = host.slice(0, -".github.io".length);
      const repo = (location.pathname.split("/").filter(Boolean)[0] || "").trim();
      if (owner && repo) {
        urls.push(`https://raw.githubusercontent.com/${owner}/${repo}/main/news.json?${bust}`);
      }
    }
    urls.push(`./news.json?${bust}`);
    return urls;
  }

  async function fetchLatestNewsJson() {
    const urls = buildNewsFetchUrls();
    let lastErr = null;
    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          return data;
        }
        throw new Error("empty news items");
      } catch (err) {
        lastErr = err;
        console.warn("ニュース取得フォールバック:", url, err);
      }
    }
    throw lastErr || new Error("ニュース取得に失敗しました");
  }

  async function loadNews(forceToast = false, silent = false) {
    if (isLoadingNews) return;
    isLoadingNews = true;
    const listEl = $("newsList");
    if (!silent || !newsData) {
      listEl.innerHTML = `<div class="card"><p class="muted">最新ニュースを読み込み中...</p></div>`;
    }
    try {
      const prevUpdated = newsData ? newsData.updatedAt : "";
      const fresh = await fetchLatestNewsJson();
      newsData = fresh;
      lastNewsFetchAt = Date.now();
      lastNewsFetchDay = todayKey();
      $("newsUpdatedAt").textContent = `最終更新：${newsData.updatedAt || "不明"}（全${(newsData.items || []).length}件／毎朝自動更新）`;
      renderNewsCategories();
      renderNewsList();
      if (forceToast) {
        showToast("最新ニュースを再読み込みしました！");
      } else if (silent && prevUpdated && newsData.updatedAt && prevUpdated !== newsData.updatedAt) {
        showToast("📰 最新ニュースに自動更新しました！");
      }
    } catch (err) {
      console.warn("news.json 読込失敗:", err);
      if (!silent || !newsData) {
        $("newsUpdatedAt").textContent = "ニュースファイル未読み込み（ローカルファイル直開きまたは未取得）";
        listEl.innerHTML = `
          <div class="card">
            <h3>📰 ニュースを読み込めませんでした</h3>
            <p class="muted">PCでは <code>start_app.bat</code> から起動するか、GitHub Pages（HTTPS）で開くと毎朝の最新ニュースが自動表示されます。</p>
          </div>`;
      }
    } finally {
      isLoadingNews = false;
    }
  }

  function maybeAutoRefreshNews() {
    const now = Date.now();
    const dayChanged = lastNewsFetchDay && lastNewsFetchDay !== todayKey();
    const stale = !lastNewsFetchAt || (now - lastNewsFetchAt) >= 30 * 60 * 1000;
    if (dayChanged) {
      renderToday();
    }
    if (dayChanged || stale) {
      loadNews(false, true);
    }
  }

  function renderNewsCategories() {
    const wrap = $("newsCategoryChips");
    wrap.innerHTML = "";
    if (!newsData) return;

    const allChip = document.createElement("button");
    allChip.type = "button";
    allChip.className = `chip ${activeNewsCat === "all" ? "active" : ""}`;
    allChip.textContent = "🌐 すべて";
    allChip.onclick = () => {
      activeNewsCat = "all";
      showBookmarksOnly = false;
      renderNewsCategories();
      renderNewsList();
    };
    wrap.appendChild(allChip);

    (newsData.categories || []).forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip ${activeNewsCat === c.id && !showBookmarksOnly ? "active" : ""}`;
      btn.textContent = `${c.icon} ${c.label}`;
      btn.onclick = () => {
        activeNewsCat = c.id;
        showBookmarksOnly = false;
        renderNewsCategories();
        renderNewsList();
      };
      wrap.appendChild(btn);
    });
  }

  function renderNewsList() {
    const listEl = $("newsList");
    const bmCount = Object.keys(state.bookmarks).length;
    $("bookmarkCount").textContent = String(bmCount);
    $("btnNewsBookmarkFilter").classList.toggle("btn-primary", showBookmarksOnly);
    $("btnNewsBookmarkFilter").classList.toggle("btn-outline", !showBookmarksOnly);

    const q = ($("newsSearchInput").value || "").trim().toLowerCase();
    let items = [];

    if (showBookmarksOnly) {
      items = Object.values(state.bookmarks)
        .sort((a, b) => b.savedAt - a.savedAt)
        .map((b) => b.item);
    } else if (newsData && Array.isArray(newsData.items)) {
      items = newsData.items.filter((it) => activeNewsCat === "all" || it.category === activeNewsCat);
    }

    if (q) {
      items = items.filter((it) => {
        const memo = state.bookmarks[it.id]?.memo || "";
        return (
          (it.title || "").toLowerCase().includes(q) ||
          (it.source || "").toLowerCase().includes(q) ||
          memo.toLowerCase().includes(q)
        );
      });
    }

    if (!items.length) {
      listEl.innerHTML = `<div class="card"><p class="muted">該当するニュースはありません。</p></div>`;
      return;
    }

    const catMap = {};
    (newsData?.categories || []).forEach((c) => (catMap[c.id] = `${c.icon} ${c.label}`));

    listEl.innerHTML = "";
    items.forEach((it) => {
      const isSaved = Boolean(state.bookmarks[it.id]);
      const card = document.createElement("article");
      card.className = "news-card";
      card.innerHTML = `
        <div>
          <div class="news-meta">
            <span class="badge badge-soft">${escapeHtml(catMap[it.category] || it.category)}</span>
            <span>${escapeHtml(it.publishedAt || "")}</span>
          </div>
          <h3 class="news-title" style="margin-top:8px;">
            <a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(it.title)}</a>
          </h3>
        </div>
        <div>
          <div class="news-footer">
            <span>📰 ${escapeHtml(it.source || "")}</span>
            <button type="button" class="btn btn-sm ${isSaved ? "btn-primary" : "btn-outline"} btn-bm">
              ${isSaved ? "★ ネタ帳保存済" : "☆ ネタ帳へ"}
            </button>
          </div>
          ${
            isSaved
              ? `<div class="news-memo-box">
                   <input type="text" class="news-memo-input" placeholder="ガイド用メモ（例：宮島ツアーの雑談に使う）" value="${escapeHtml(state.bookmarks[it.id].memo || "")}" />
                 </div>`
              : ""
          }
        </div>
      `;

      // 記事リンククリックで今日のニュース確認チェックON
      const linkEl = card.querySelector("a");
      linkEl.addEventListener("click", () => {
        getTodayLog().news = true;
        saveState();
        renderToday();
      });

      const bmBtn = card.querySelector(".btn-bm");
      bmBtn.addEventListener("click", () => {
        if (state.bookmarks[it.id]) {
          delete state.bookmarks[it.id];
          showToast("ネタ帳から外しました");
        } else {
          state.bookmarks[it.id] = { item: it, memo: "", savedAt: Date.now() };
          getTodayLog().news = true;
          showToast("★ ガイドネタ帳に保存しました！");
        }
        saveState();
        renderNewsList();
        renderToday();
      });

      const memoInput = card.querySelector(".news-memo-input");
      if (memoInput) {
        memoInput.addEventListener("change", (ev) => {
          if (state.bookmarks[it.id]) {
            state.bookmarks[it.id].memo = ev.target.value;
            saveState();
            showToast("ガイド用メモを保存しました");
          }
        });
      }

      listEl.appendChild(card);
    });
  }

  // ===== 今日のタスクタブ =====
  function getCourseGoal() {
    if (state.course === "light") return { phrases: 3, rp: 0 };
    if (state.course === "deep") return { phrases: 8, rp: 2 };
    return { phrases: 5, rp: 1 };
  }

  function computeStreak() {
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const log = state.dailyLogs[key];
      const active = log && (log.news || log.enCount > 0 || log.zhCount > 0 || log.rpCount > 0);
      if (active) streak++;
      else if (i > 0) break;
    }
    return streak;
  }

  function buildTodayPhrases(shuffle = false) {
    const allList = state.lang === "en" ? window.GUIDE_DATA.enPhrases : window.GUIDE_DATA.zhPhrases;
    const lvList = allList.filter((p) => p.level === state.level);
    const list = lvList.length ? lvList : allList;
    const goal = Math.min(getCourseGoal().phrases, list.length);
    if (!shuffle && activeTodayIds.length === goal) {
      const matched = activeTodayIds.map((id) => list.find((p) => p.id === id)).filter(Boolean);
      if (matched.length === goal) return matched;
    }
    // 苦手＆未クリアを優先
    const weak = list.filter((p) => state.weakIds.includes(p.id));
    const uncleared = list.filter((p) => !state.clearedIds.includes(p.id) && !state.weakIds.includes(p.id));
    const cleared = list.filter((p) => state.clearedIds.includes(p.id));
    let pool = [...weak, ...uncleared, ...cleared];
    if (shuffle) {
      pool = [...list].sort(() => Math.random() - 0.5);
    }
    const picked = pool.slice(0, goal);
    activeTodayIds = picked.map((p) => p.id);
    return picked;
  }

  function renderToday(shuffle = false) {
    document.querySelectorAll(".course-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.course === state.course);
    });

    const log = getTodayLog();
    $("chkNews").checked = Boolean(log.news);
    $("chkEn").checked = log.enCount > 0;
    $("chkZh").checked = log.zhCount > 0;
    $("chkRp").checked = log.rpCount > 0;
    $("todayEnCount").textContent = String(log.enCount);
    $("todayZhCount").textContent = String(log.zhCount);
    $("todayRpCount").textContent = String(log.rpCount);

    const checks = [log.news, log.enCount > 0, log.zhCount > 0, log.rpCount > 0];
    const pct = Math.round((checks.filter(Boolean).length / checks.length) * 100);
    $("todayPercent").textContent = `${pct}%`;
    $("todayProgressBar").style.width = `${pct}%`;
    $("streakDays").textContent = `${computeStreak()}日`;

    const lvMeta = window.GUIDE_DATA.levelMeta[state.level] || window.GUIDE_DATA.levelMeta.beginner;
    $("todayLangBadge").textContent = state.lang === "en" ? "英語" : "中国語";
    if ($("todayLevelBadge")) $("todayLevelBadge").textContent = lvMeta.badge;
    const picks = buildTodayPhrases(shuffle);
    const listEl = $("todayPhraseList");
    listEl.innerHTML = "";
    picks.forEach((p) => {
      const cleared = state.clearedIds.includes(p.id);
      const div = document.createElement("div");
      div.className = "mini-item";
      div.innerHTML = `
        <div class="mini-item-text">
          <div class="mini-item-main">${cleared ? "✅ " : ""}${escapeHtml(getDisplayMainText(p))}</div>
          <div class="mini-item-sub">${escapeHtml(p.ja)}</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-sm btn-outline btn-play-mini">🔊 聞く</button>
          <button type="button" class="btn btn-sm btn-primary btn-go-dojo">🎙️ 練習</button>
        </div>
      `;
      div.querySelector(".btn-play-mini").onclick = () => speakText(getDisplayMainText(p));
      div.querySelector(".btn-go-dojo").onclick = () => jumpToPhrase(p.id, state.lang);
      listEl.appendChild(div);
    });

    // 14日間カレンダー
    const calEl = $("calendarGrid");
    calEl.innerHTML = "";
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const lg = state.dailyLogs[key];
      const count = lg ? (lg.news ? 1 : 0) + lg.enCount + lg.zhCount + lg.rpCount : 0;
      const cell = document.createElement("div");
      cell.className = `cal-day ${count > 0 ? "done" : ""} ${i === 0 ? "today" : ""}`;
      cell.innerHTML = `<div>${d.getMonth() + 1}/${d.getDate()}</div><div>${count > 0 ? "🌸" : "・"}</div>`;
      calEl.appendChild(cell);
    }
  }

  // ===== 発音＆録音道場タブ =====
  function getActiveCategories() {
    if (state.lang === "zh") {
      return window.GUIDE_DATA.zhCategories.filter((c) => c.level === state.level);
    }
    const lvPhrases = getLevelPhrasesAll();
    const present = new Set(lvPhrases.map((p) => p.category));
    return window.GUIDE_DATA.enCategories.filter((c) => present.has(c.id));
  }

  function getActivePhrasesAll() {
    return state.lang === "en" ? window.GUIDE_DATA.enPhrases : window.GUIDE_DATA.zhPhrases;
  }

  function getLevelPhrasesAll() {
    const all = getActivePhrasesAll();
    const filtered = all.filter((p) => p.level === state.level);
    return filtered.length ? filtered : all;
  }

  function getFilteredDojoPhrases() {
    const lvAll = getLevelPhrasesAll();
    if (activeDojoCat === "all") return lvAll;
    const list = lvAll.filter((p) => p.category === activeDojoCat);
    return list.length ? list : lvAll;
  }

  function getCurrentDojoPhrase() {
    const list = getFilteredDojoPhrases();
    if (!list.length) return null;
    if (dojoIndex >= list.length) dojoIndex = 0;
    if (dojoIndex < 0) dojoIndex = list.length - 1;
    return list[dojoIndex];
  }

  function getDisplayMainText(p) {
    if (state.lang === "zh" && state.zhAccent === "zh-TW" && p.zhTw) {
      return p.zhTw;
    }
    return p.text;
  }

  function renderDojo() {
    const lvMeta = window.GUIDE_DATA.levelMeta[state.level] || window.GUIDE_DATA.levelMeta.beginner;
    $("dojoHeading").textContent =
      state.lang === "en"
        ? `🎙️ ステップ別・発音＆録音道場（英語・${lvMeta.badge}）`
        : `🎙️ ステップ別・発音＆録音道場（中国語・${lvMeta.badge}）`;
    if ($("dojoSubText")) {
      $("dojoSubText").textContent = state.lang === "en" ? lvMeta.enDesc : lvMeta.zhDesc;
    }

    const lvAll = getLevelPhrasesAll();
    const cleared = lvAll.filter((p) => state.clearedIds.includes(p.id)).length;
    $("dojoClearedCount").textContent = String(cleared);
    $("dojoTotalCount").textContent = String(lvAll.length);

    // カテゴリチップ
    const cats = getActiveCategories();
    if (activeDojoCat !== "all" && !cats.some((c) => c.id === activeDojoCat)) {
      activeDojoCat = "all";
      dojoIndex = 0;
    }
    const chipWrap = $("dojoCategoryChips");
    chipWrap.innerHTML = "";
    if (state.lang === "en") {
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = `chip ${activeDojoCat === "all" ? "active" : ""}`;
      allBtn.textContent = `すべて (${lvAll.length})`;
      allBtn.onclick = () => {
        activeDojoCat = "all";
        dojoIndex = 0;
        $("evalResultBox").classList.add("hidden");
        renderDojo();
      };
      chipWrap.appendChild(allBtn);
    }
    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip ${(activeDojoCat === c.id || (state.lang === "zh" && activeDojoCat === "all")) ? "active" : ""}`;
      btn.textContent = c.label;
      btn.onclick = () => {
        activeDojoCat = c.id;
        dojoIndex = 0;
        $("evalResultBox").classList.add("hidden");
        renderDojo();
      };
      chipWrap.appendChild(btn);
    });

    const list = getFilteredDojoPhrases();
    const p = getCurrentDojoPhrase();
    if (!p) return;

    const catObj = cats.find((c) => c.id === p.category);
    $("phraseStepBadge").textContent = p.step;
    $("phraseCatBadge").textContent = catObj ? catObj.label : p.category;
    $("phraseClearBadge").classList.toggle("hidden", !state.clearedIds.includes(p.id));
    $("phraseIndexText").textContent = `${dojoIndex + 1} / ${list.length}`;

    const mainEl = $("phraseMainText");
    mainEl.textContent = getDisplayMainText(p);
    mainEl.classList.toggle("blurred", $("toggleBlindListen").checked);

    const subEl = $("phraseSubText");
    if (state.lang === "zh" && p.zhTw) {
      subEl.classList.remove("hidden");
      subEl.textContent =
        state.zhAccent === "zh-TW" ? `簡体字：${p.text}` : `台湾繁体字：${p.zhTw}`;
    } else {
      subEl.classList.add("hidden");
    }

    const pinyinEl = $("phrasePinyin");
    if (state.lang === "zh" && p.pinyin && state.showKana) {
      pinyinEl.classList.remove("hidden");
      pinyinEl.textContent = `ピンイン：${p.pinyin}`;
    } else {
      pinyinEl.classList.add("hidden");
    }

    const kanaEl = $("phraseKana");
    if (state.showKana && p.kana) {
      kanaEl.classList.remove("hidden");
      kanaEl.textContent = `発音ヒント：${p.kana}`;
    } else {
      kanaEl.classList.add("hidden");
    }

    const jaEl = $("phraseJa");
    if (state.showJa) {
      jaEl.classList.remove("hidden");
      jaEl.textContent = p.ja;
    } else {
      jaEl.classList.add("hidden");
    }

    $("phraseTip").textContent = `💡 現場ポイント：${p.tip}`;
    updateVoiceNote();

    // クイック一覧
    const qList = $("dojoPhraseQuickList");
    qList.innerHTML = "";
    list.forEach((item, idx) => {
      const isCur = idx === dojoIndex;
      const isClr = state.clearedIds.includes(item.id);
      const isWeak = state.weakIds.includes(item.id);
      const row = document.createElement("div");
      row.className = "mini-item";
      if (isCur) row.style.borderColor = "var(--primary)";
      row.innerHTML = `
        <div class="mini-item-text">
          <div class="mini-item-main">${isClr ? "✅ " : isWeak ? "🔥 " : ""}${idx + 1}. ${escapeHtml(getDisplayMainText(item))}</div>
          <div class="mini-item-sub">${escapeHtml(item.ja)}</div>
        </div>
        <button type="button" class="btn btn-sm ${isCur ? "btn-primary" : "btn-outline"}">選ぶ</button>
      `;
      row.querySelector("button").onclick = () => {
        dojoIndex = idx;
        $("evalResultBox").classList.add("hidden");
        renderDojo();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      qList.appendChild(row);
    });
  }

  function jumpToPhrase(phraseId, targetLang) {
    if (targetLang && targetLang !== state.lang) {
      setLanguage(targetLang);
    }
    const all = getActivePhrasesAll();
    const found = all.find((p) => p.id === phraseId);
    if (!found) return;
    if (found.level && found.level !== state.level) {
      setLevel(found.level, false);
    }
    activeDojoCat = found.category;
    const list = getFilteredDojoPhrases();
    dojoIndex = Math.max(0, list.findIndex((p) => p.id === phraseId));
    $("evalResultBox").classList.add("hidden");
    switchTab("dojo");
    renderDojo();
  }

  // ===== 模擬案内ロールプレイタブ (STEP 4) =====
  function getActiveRoleplays() {
    const all = state.lang === "en" ? window.GUIDE_DATA.enRoleplays : window.GUIDE_DATA.zhRoleplays;
    const filtered = all.filter((r) => r.level === state.level);
    return filtered.length ? filtered : all;
  }

  function getCurrentRoleplay() {
    const list = getActiveRoleplays();
    if (!list.length) return null;
    if (rpIndex >= list.length) rpIndex = 0;
    if (rpIndex < 0) rpIndex = list.length - 1;
    return list[rpIndex];
  }

  function renderRoleplay() {
    const lvMeta = window.GUIDE_DATA.levelMeta[state.level] || window.GUIDE_DATA.levelMeta.beginner;
    if ($("rpHeading")) {
      $("rpHeading").textContent =
        state.lang === "en"
          ? `🗣️ 模擬案内ロールプレイ（英語・${lvMeta.badge}）`
          : `🗣️ 模擬案内ロールプレイ（中国語・${lvMeta.badge}）`;
    }
    if ($("rpSubText")) {
      $("rpSubText").textContent = state.lang === "en" ? lvMeta.enRpDesc : lvMeta.zhRpDesc;
    }

    const list = getActiveRoleplays();
    const rp = getCurrentRoleplay();
    if (!rp) return;

    const chips = $("rpScenarioChips");
    chips.innerHTML = "";
    list.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip ${idx === rpIndex ? "active" : ""}`;
      btn.textContent = `${idx + 1}. ${item.scene}`;
      btn.onclick = () => {
        rpIndex = idx;
        resetRoleplayView();
        renderRoleplay();
      };
      chips.appendChild(btn);
    });

    $("rpGuestBadge").textContent = rp.guestBadge;
    $("rpSceneBadge").textContent = rp.scene;
    $("rpIndexText").textContent = `${rpIndex + 1} / ${list.length}`;

    const hideText = $("toggleRpHideText").checked;
    const qEl = $("rpQuestionText");
    qEl.textContent = rp.question;
    qEl.classList.toggle("blurred", hideText);

    const qJa = $("rpQuestionJa");
    qJa.textContent = `日本語訳：${rp.questionJa}`;
    qJa.classList.toggle("hidden", hideText || !state.showJa);

    $("rpHintBox").textContent = `💡 使ってみよう： ${rp.hints.join(" / ")}`;

    const modelText = state.lang === "zh" && state.zhAccent === "zh-TW" && rp.modelTw
      ? rp.modelTw
      : rp.model;
    $("rpModelText").textContent = modelText;

    if (state.lang === "zh" && rp.modelPinyin && state.showKana) {
      $("rpModelPinyin").classList.remove("hidden");
      $("rpModelPinyin").textContent = `ピンイン：${rp.modelPinyin}`;
    } else {
      $("rpModelPinyin").classList.add("hidden");
    }

    if (state.showKana && rp.modelKana) {
      $("rpModelKana").classList.remove("hidden");
      $("rpModelKana").textContent = `発音ヒント：${rp.modelKana}`;
    } else {
      $("rpModelKana").classList.add("hidden");
    }

    $("rpModelJa").textContent = rp.modelJa;
    $("rpModelTip").textContent = `💡 解説：${rp.tip}`;
  }

  function resetRoleplayView() {
    $("rpHintBox").classList.add("hidden");
    $("rpModelAnswerBox").classList.add("hidden");
    $("rpUserSpoken").classList.add("hidden");
    $("rpFeedbackBox").classList.add("hidden");
    $("btnRpCompare").classList.add("hidden");
  }

  // ===== マイ録音帳 ＆ 苦手復習タブ =====
  async function renderRecordingsTab() {
    // 1. 苦手フレーズ
    const allBoth = [
      ...window.GUIDE_DATA.enPhrases.map((p) => ({ ...p, _lang: "en" })),
      ...window.GUIDE_DATA.zhPhrases.map((p) => ({ ...p, _lang: "zh" }))
    ];
    const weakItems = state.weakIds
      .map((id) => allBoth.find((p) => p.id === id))
      .filter(Boolean);

    $("weakCountBadge").textContent = `${weakItems.length}件`;
    const weakEl = $("weakList");
    if (!weakItems.length) {
      weakEl.innerHTML = `<p class="muted">現在、苦手リストは0件です！発音道場で80%未満だったフレーズが自動でここに入ります。</p>`;
    } else {
      weakEl.innerHTML = "";
      weakItems.forEach((p) => {
        const div = document.createElement("div");
        div.className = "mini-item";
        div.innerHTML = `
          <div class="mini-item-text">
            <div class="mini-item-main">${p._lang === "en" ? "🇺🇸" : "🇹🇼"} ${escapeHtml(p.text)}</div>
            <div class="mini-item-sub">${escapeHtml(p.ja)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary">🎙️ リベンジ練習</button>
        `;
        div.querySelector("button").onclick = () => jumpToPhrase(p.id, p._lang);
        weakEl.appendChild(div);
      });
    }

    // 2. IndexedDB録音一覧
    activeObjectUrls.forEach((u) => URL.revokeObjectURL(u));
    activeObjectUrls = [];

    const recListEl = $("recordingList");
    try {
      const filterLang = $("recLangFilter").value;
      const allRecs = await getAllRecordingsFromDb();
      const filtered = filterLang === "all" ? allRecs : allRecs.filter((r) => r.lang === filterLang);
      $("recTotalCount").textContent = String(allRecs.length);

      if (!filtered.length) {
        recListEl.innerHTML = `<p class="muted">まだ保存された録音はありません。「発音道場」や「模擬案内」で声を出して録音すると、ここに自動で溜まっていきます。</p>`;
        return;
      }

      recListEl.innerHTML = "";
      filtered.forEach((rec) => {
        const blobUrl = URL.createObjectURL(rec.audioBlob);
        activeObjectUrls.push(blobUrl);

        const isRecOnlyItem = Boolean(rec.recordOnly) || (rec.score === null) || (!rec.recognizedText && rec.score === 0);
        // 旧録音データでもその場で具体的発音診断を自動生成（後方互換・phraseIdからピンインも補完）
        let recFeedback = rec.feedback;
        if (!recFeedback || isRecOnlyItem) {
          if (isRecOnlyItem) {
            recFeedback = buildPronunciationFeedback(rec.targetText || "", "", rec.lang, { score: null, tokens: [] }, {
              recordOnly: true
            });
          } else {
            const cleanRaw = (rec.rawTargetText || rec.targetText || "").replace(/^【模擬案内】/, "");
            const isPlaceholder = !rec.recognizedText || rec.recognizedText.startsWith("（");
            const spokenForDiag = isPlaceholder ? "" : rec.recognizedText;
            let fallbackPinyin = rec.pinyin || "";
            let fallbackAlt = rec.altTargetText || "";
            if (rec.lang === "zh" && !fallbackPinyin && rec.phraseId) {
              const hitZh = window.GUIDE_DATA.zhPhrases.find((z) => z.id === rec.phraseId)
                || window.GUIDE_DATA.zhRoleplays.find((z) => z.id === rec.phraseId);
              if (hitZh) {
                fallbackPinyin = hitZh.pinyin || hitZh.modelPinyin || "";
                fallbackAlt = hitZh.zhTw || hitZh.modelTw || "";
              }
            }
            const ev = evaluateSpeech(cleanRaw, spokenForDiag, rec.lang, fallbackAlt);
            recFeedback = buildPronunciationFeedback(cleanRaw, spokenForDiag, rec.lang, ev, {
              altText: fallbackAlt,
              pinyin: fallbackPinyin
            });
          }
        }

        const scoreBadgeHtml = isRecOnlyItem
          ? `<span class="badge badge-success">🎧 録音保存</span>`
          : `<span class="badge ${rec.score >= 80 ? "badge-success" : "badge-soft"}">スコア ${rec.score}%</span>`;

        const card = document.createElement("div");
        card.className = "rec-item";
        card.innerHTML = `
          <div class="rec-top">
            <div>
              <span class="badge ${rec.lang === "en" ? "badge-soft" : "badge-primary"}">${rec.lang === "en" ? "🇺🇸 英語" : "🇹🇼 中国語"}</span>
              ${scoreBadgeHtml}
              <span class="muted small"> ${escapeHtml(formatDateTime(rec.createdAt))}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary btn-cmp">🆚 お手本→自分</button>
              <a class="btn btn-sm btn-outline" href="${blobUrl}" download="guide_rec_${rec.id}.webm">⬇️ 保存</a>
              <button type="button" class="btn btn-sm btn-outline btn-del">🗑️</button>
            </div>
          </div>
          <div style="margin-top:6px;">
            <div class="mini-item-main">${escapeHtml(rec.targetText)}</div>
            <div class="mini-item-sub">日本語：${escapeHtml(rec.ja || "")}</div>
            ${isRecOnlyItem ? "" : `<div class="mini-item-sub">認識結果：${escapeHtml(rec.recognizedText || "-")}</div>`}
          </div>
          <audio class="rec-audio" controls src="${blobUrl}"></audio>
          <div class="feedback-box rec-fb-box hidden">
            <div class="feedback-title">${isRecOnlyItem ? "🎧 録音メモ" : "🔍 この録音の発音診断・直し方"}</div>
            <ul class="feedback-list rec-fb-list"></ul>
          </div>
        `;

        renderFeedbackList(
          card.querySelector(".rec-fb-box"),
          card.querySelector(".rec-fb-list"),
          recFeedback,
          rec.lang,
          rec.accent
        );

        const audioEl = card.querySelector("audio");
        card.querySelector(".btn-cmp").onclick = async () => {
          const cleanTarget = (rec.targetText || "").replace(/^【模擬案内】/, "");
          await speakText(cleanTarget, { accent: rec.accent });
          audioEl.currentTime = 0;
          audioEl.play().catch(() => {});
        };
        card.querySelector(".btn-del").onclick = async () => {
          await deleteRecordingFromDb(rec.id);
          showToast("録音を削除しました");
          renderRecordingsTab();
        };
        recListEl.appendChild(card);
      });
    } catch (e) {
      recListEl.innerHTML = `<p class="muted">録音一覧の読み込み中にエラーが発生しました。</p>`;
    }
  }

  // ===== 言語・アクセント・タブ切替 =====
  function populateAccentSelect() {
    const sel = $("accentSelect");
    sel.innerHTML = "";
    const options =
      state.lang === "en"
        ? [
            { value: "en-US", label: "🇺🇸 アメリカ英語" },
            { value: "en-GB", label: "🇬🇧 イギリス英語" },
            { value: "en-AU", label: "🇦🇺 オーストラリア英語" },
            { value: "non-native", label: "🌍 非ネイティブ・シンプル英語" }
          ]
        : [
            { value: "zh-TW", label: "🇹🇼 台湾華語（繁体字）" },
            { value: "zh-CN", label: "🇨🇳 中国普通話（簡体字）" }
          ];
    options.forEach((o) => {
      const opt = document.createElement("option");
      opt.value = o.value;
      opt.textContent = o.label;
      sel.appendChild(opt);
    });
    sel.value = getActiveAccent();
    updateVoiceNote();
  }

  function syncLevelButtons() {
    document.querySelectorAll(".level-btn, .inline-lv-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.level === state.level);
    });
  }

  function setLevel(level, notify = true) {
    if (!["beginner", "intermediate", "advanced"].includes(level)) return;
    state.level = level;
    saveState();
    syncLevelButtons();
    activeDojoCat = "all";
    dojoIndex = 0;
    rpIndex = 0;
    activeTodayIds = [];
    $("evalResultBox").classList.add("hidden");
    resetRoleplayView();
    renderToday();
    renderDojo();
    renderRoleplay();
    if (notify) {
      const badge = window.GUIDE_DATA.levelMeta[level]?.badge || level;
      showToast(`難易度を「${badge}」に切り替えました！`);
    }
  }

  function setLanguage(lang) {
    state.lang = lang;
    saveState();
    $("btnLangEn").classList.toggle("active", lang === "en");
    $("btnLangZh").classList.toggle("active", lang === "zh");
    syncLevelButtons();
    populateAccentSelect();
    activeDojoCat = "all";
    dojoIndex = 0;
    rpIndex = 0;
    activeTodayIds = [];
    $("evalResultBox").classList.add("hidden");
    resetRoleplayView();
    renderToday();
    renderDojo();
    renderRoleplay();
  }

  function switchTab(tabName) {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
    if (tabName === "news") maybeAutoRefreshNews();
    if (tabName === "recordings") renderRecordingsTab();
    if (tabName === "today") renderToday();
  }

  // ===== バックアップ・復元 =====
  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hiroshima-guide-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("学習記録・ネタ帳のバックアップを保存しました！");
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = {
          ...structuredClone(DEFAULT_STATE),
          ...imported,
          bookmarks: imported.bookmarks || {},
          dailyLogs: imported.dailyLogs || {}
        };
        saveState();
        setLanguage(state.lang);
        renderNewsList();
        renderRecordingsTab();
        showToast("バックアップを復元しました！");
      } catch {
        showToast("バックアップファイルの形式が正しくありません。");
      }
    };
    reader.readAsText(file);
  }

  // ===== 初期化＆イベント結線 =====
  function bindEvents() {
    // 言語切替
    $("btnLangEn").onclick = () => setLanguage("en");
    $("btnLangZh").onclick = () => setLanguage("zh");

    // 3段階レベル切替（ヘッダー＆各画面のボタンを全同期）
    document.querySelectorAll(".level-btn, .inline-lv-btn").forEach((btn) => {
      btn.onclick = () => setLevel(btn.dataset.level, true);
    });

    // アクセント・速度・表示トグル
    $("accentSelect").onchange = (e) => {
      if (state.lang === "en") state.enAccent = e.target.value;
      else state.zhAccent = e.target.value;
      saveState();
      updateVoiceNote();
      renderDojo();
      renderRoleplay();
    };

    $("rateRange").value = String(state.rate);
    $("rateValue").textContent = `${state.rate.toFixed(2)}x`;
    $("rateRange").oninput = (e) => {
      state.rate = parseFloat(e.target.value);
      $("rateValue").textContent = `${state.rate.toFixed(2)}x`;
      saveState();
    };

    $("toggleKana").checked = state.showKana;
    $("toggleKana").onchange = (e) => {
      state.showKana = e.target.checked;
      saveState();
      renderDojo();
      renderRoleplay();
    };

    $("toggleJa").checked = state.showJa;
    $("toggleJa").onchange = (e) => {
      state.showJa = e.target.checked;
      saveState();
      renderDojo();
      renderRoleplay();
    };

    // タブ
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    // ニュース
    $("btnReloadNews").onclick = () => loadNews(true);
    $("newsSearchInput").oninput = () => renderNewsList();
    $("btnNewsBookmarkFilter").onclick = () => {
      showBookmarksOnly = !showBookmarksOnly;
      renderNewsCategories();
      renderNewsList();
    };

    // 今日のタスク
    document.querySelectorAll(".course-btn").forEach((btn) => {
      btn.onclick = () => {
        state.course = btn.dataset.course;
        activeTodayIds = [];
        saveState();
        renderToday();
      };
    });
    $("btnShuffleToday").onclick = () => renderToday(true);
    $("chkNews").onchange = (e) => {
      getTodayLog().news = e.target.checked;
      saveState();
      renderToday();
    };
    $("chkEn").onchange = (e) => {
      getTodayLog().enCount = e.target.checked ? Math.max(1, getTodayLog().enCount) : 0;
      saveState();
      renderToday();
    };
    $("chkZh").onchange = (e) => {
      getTodayLog().zhCount = e.target.checked ? Math.max(1, getTodayLog().zhCount) : 0;
      saveState();
      renderToday();
    };
    $("chkRp").onchange = (e) => {
      getTodayLog().rpCount = e.target.checked ? Math.max(1, getTodayLog().rpCount) : 0;
      saveState();
      renderToday();
    };

    // 道場
    $("toggleBlindListen").onchange = () => renderDojo();
    $("btnPlayNormal").onclick = () => {
      repeatStopFlag = true;
      const p = getCurrentDojoPhrase();
      if (p) speakText(getDisplayMainText(p));
    };
    $("btnPlaySlow").onclick = () => {
      repeatStopFlag = true;
      const p = getCurrentDojoPhrase();
      if (p) speakText(getDisplayMainText(p), { rate: 0.7 });
    };
    $("btnPlayRepeat3").onclick = async () => {
      const p = getCurrentDojoPhrase();
      if (!p) return;
      repeatStopFlag = false;
      showToast("3回連続シャドーイング再生中...");
      for (let i = 0; i < 3; i++) {
        if (repeatStopFlag) break;
        await speakText(getDisplayMainText(p));
        await new Promise((r) => setTimeout(r, 900));
      }
    };
    $("btnStartCheck").onclick = () => startCapture("dojo", "record");
    $("btnStartSpeechOnly").onclick = () => startCapture("dojo", "recognize");
    $("btnStopCheck").onclick = () => stopCapture();
    $("btnManualEval").onclick = () => {
      const txt = ($("manualSpeechInput").value || "").trim();
      if (!txt) {
        showToast("上の欄に文字を入力（またはキーボードのマイク🎤で音声入力）してから押してください。");
        return;
      }
      lastRecError = "";
      latestSpokenText = txt;
      finishRecognitionOnly("dojo");
    };
    $("btnManualClear").onclick = () => {
      const p = getCurrentDojoPhrase();
      if (!p) return;
      markCleared(p.id);
      const log = getTodayLog();
      if (state.lang === "en") log.enCount += 1;
      else log.zhCount += 1;
      saveState();
      renderDojo();
      renderToday();
      showToast("✅ クリア済みに記録しました！");
    };
    $("btnCompareLatest").onclick = async () => {
      const p = getCurrentDojoPhrase();
      if (!p || !latestRecordingUrl) return;
      await speakText(getDisplayMainText(p));
      const a = new Audio(latestRecordingUrl);
      a.play().catch(() => {});
    };
    $("btnPlayLatestOnly").onclick = () => {
      if (!latestRecordingUrl) return;
      const a = new Audio(latestRecordingUrl);
      a.play().catch(() => {});
    };
    $("btnPrevPhrase").onclick = () => {
      dojoIndex -= 1;
      $("evalResultBox").classList.add("hidden");
      renderDojo();
    };
    $("btnNextPhrase").onclick = () => {
      dojoIndex += 1;
      $("evalResultBox").classList.add("hidden");
      renderDojo();
    };

    // ロールプレイ
    $("toggleRpHideText").onchange = () => renderRoleplay();
    $("btnRpPlayGuest").onclick = () => {
      const rp = getCurrentRoleplay();
      if (rp) speakText(rp.question, { accent: rp.accent });
    };
    $("btnRpPlayGuestSlow").onclick = () => {
      const rp = getCurrentRoleplay();
      if (rp) speakText(rp.question, { accent: rp.accent, rate: 0.7 });
    };
    $("btnRpShowHint").onclick = () => $("rpHintBox").classList.toggle("hidden");
    $("btnRpRecordStart").onclick = () => startCapture("roleplay", "record");
    $("btnRpSpeechOnly").onclick = () => startCapture("roleplay", "recognize");
    $("btnRpRecordStop").onclick = () => stopCapture();
    $("btnRpRevealAnswer").onclick = () => $("rpModelAnswerBox").classList.toggle("hidden");
    $("btnRpPlayModel").onclick = () => {
      const rp = getCurrentRoleplay();
      if (!rp) return;
      const text = state.lang === "zh" && state.zhAccent === "zh-TW" && rp.modelTw ? rp.modelTw : rp.model;
      speakText(text);
    };
    $("btnRpCompare").onclick = async () => {
      const rp = getCurrentRoleplay();
      if (!rp || !latestRpUrl) return;
      const text = state.lang === "zh" && state.zhAccent === "zh-TW" && rp.modelTw ? rp.modelTw : rp.model;
      await speakText(text);
      const a = new Audio(latestRpUrl);
      a.play().catch(() => {});
    };
    $("btnRpPrev").onclick = () => {
      rpIndex -= 1;
      resetRoleplayView();
      renderRoleplay();
    };
    $("btnRpNext").onclick = () => {
      rpIndex += 1;
      resetRoleplayView();
      renderRoleplay();
    };

    // 録音フィルタ
    $("recLangFilter").onchange = () => renderRecordingsTab();

    // 設定モーダル
    $("btnOpenSettings").onclick = () => {
      $("settingsModal").classList.remove("hidden");
      refreshMicDevices(false);
    };
    $("btnCloseSettings").onclick = () => {
      $("settingsModal").classList.add("hidden");
      stopMeter();
    };
    $("settingsModal").onclick = (e) => {
      if (e.target === $("settingsModal")) {
        $("settingsModal").classList.add("hidden");
        stopMeter();
      }
    };
    $("btnRefreshMics").onclick = () => refreshMicDevices(true);
    $("micDeviceSelect").onchange = (e) => {
      state.selectedMicId = e.target.value;
      saveState();
      refreshMicDevices(false);
      showToast("使用するマイクを保存しました");
    };
    $("btnTestMicMeter").onclick = async () => {
      try {
        const st = await getSafeMicStream();
        startMeter(st, $("testMicFill"));
        showToast("5秒間マイク音量テスト中…話しかけてみてください！");
        setTimeout(() => {
          stopMeter();
          st.getTracks().forEach((t) => t.stop());
        }, 5000);
      } catch (err) {
        showToast(`マイクテスト失敗: ${err.message || "Chromeのマイク許可を確認してください"}`);
      }
    };
    $("btnExportData").onclick = exportBackup;
    $("inputImportData").onchange = (e) => {
      if (e.target.files && e.target.files[0]) {
        importBackup(e.target.files[0]);
        e.target.value = "";
      }
    };

    // PWAを開きっぱなしで翌朝を迎えた場合や画面復帰時に最新ニュースを自動確認
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        maybeAutoRefreshNews();
      }
    });
    window.addEventListener("online", () => {
      loadNews(false, true);
    });
  }

  function registerPwa() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch((e) => {
        console.warn("SW登録スキップ:", e);
      });
    }
  }

  // 起動
  document.addEventListener("DOMContentLoaded", () => {
    if ("speechSynthesis" in window) {
      refreshVoices();
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
    bindEvents();
    setLanguage(state.lang);
    loadNews(false);
    renderRecordingsTab();
    registerPwa();
  });
})();
