// 広島ガイド 語学ステップアップ道場 データセット（3段階レベル完全対応）
// レベル: beginner（🌱 初級：中学1年・3〜6語） / intermediate（⛩️ 中級：自然な1文） / advanced（🔥 上級：実戦プロVIP）
// 英語（米・英・豪＋非ネイティブシンプル英語）＆ 中国語（普通話・台湾繁体字・ピンイン・カタカナヒント）

window.GUIDE_DATA = {
  levelMeta: {
    beginner: {
      badge: "🌱 初級",
      enDesc: "まずは3〜6語の超シンプルな中学英語から！声に出して「通じた！」を毎日積み上げましょう。",
      enRpDesc: "初級：ゲストの短い質問に、3〜6語のシンプルなひと言で即答する練習です。",
      zhDesc: "初級（Lv.1）：まずは挨拶・トイレ・写真など、現場で1番使う超基本のひと言から！",
      zhRpDesc: "初級：台湾・中華圏ゲストのシンプルな質問に短い中国語で返す練習です。"
    },
    intermediate: {
      badge: "⛩️ 中級",
      enDesc: "中級：7〜12語の自然な1文で、宮島・毛利氏・グルメ・聖地の魅力を伝えるステップです。",
      enRpDesc: "中級：よくある質問に、理由や特徴を1つ添えてシンプル英語1〜2文で答える練習です。",
      zhDesc: "中級（Lv.2）：宮島・広島お好み焼き・あなごめし・休憩と集合時間の案内を練習します。",
      zhRpDesc: "中級：グルメや休憩・アクセスについて基本フレーズをつなげて答える練習です。"
    },
    advanced: {
      badge: "🔥 上級",
      enDesc: "上級：欧米豪VIP・映画/建築・牡蠣の現状・空港ドライバー連携まで語る実戦プロ表現です。",
      enRpDesc: "上級：欧米富裕層・映画＆アニメファン・クルーズ客からの本格的な質問に対応する練習です。",
      zhDesc: "上級（Lv.3）：アレルギー確認・映画/アニメ聖地・桜尾蒸留所・丁寧なお見送りまで対応します。",
      zhRpDesc: "上級：桜尾蒸留所やアニメ聖地など一歩踏み込んだ質問に自信を持って答える練習です。"
    }
  },

  enCategories: [
    { id: "basic", label: "挨拶・安全・案内" },
    { id: "miyajima", label: "宮島・毛利元就" },
    { id: "gourmet", label: "広島グルメ・お酒" },
    { id: "art_cycle", label: "美術館・自転車・空港" },
    { id: "anime", label: "アニメ聖地（呉・尾道・竹原）" },
    { id: "movie", label: "映画聖地（ドライブ・マイ・カー等）" },
    { id: "non_native", label: "非ネイティブ向けシンプル英語" }
  ],

  zhCategories: [
    { id: "zh_lv1", label: "Lv.1 超初歩ひと言", level: "beginner" },
    { id: "zh_lv2", label: "Lv.2 宮島・グルメ・時間", level: "intermediate" },
    { id: "zh_lv3", label: "Lv.3 聖地・空港・安心対応", level: "advanced" }
  ],

  enPhrases: [
    // =========================================================
    // 🌱 初級（beginner）：3〜6語の超シンプル中学英語（24フレーズ）
    // =========================================================
    {
      id: "en_beg_1", level: "beginner", step: "初級", category: "basic",
      text: "Welcome to Hiroshima!",
      kana: "ウェルカム トゥ ヒロシマ！",
      ja: "広島へようこそ！",
      tip: "まずはこれ3語だけ！明るく笑顔で言うと一気に空気が和みます。"
    },
    {
      id: "en_beg_2", level: "beginner", step: "初級", category: "basic",
      text: "I am your guide today.",
      kana: "アイ アム ユア ガイド トゥデイ。",
      ja: "今日のあなたのガイドです。",
      tip: "短い5語。guide（ガイド）をはっきり発音しましょう。"
    },
    {
      id: "en_beg_3", level: "beginner", step: "初級", category: "basic",
      text: "Please come this way.",
      kana: "プリーズ カム ディス ウェイ。",
      ja: "どうぞこちらへお越しください。",
      tip: "手を差し出しながら1日何十回も使える最強の4語！"
    },
    {
      id: "en_b3", level: "beginner", step: "初級", category: "basic",
      text: "Please watch your step.",
      kana: "プリーズ ウォッチ ユア ステップ。",
      ja: "足元にお気をつけください。",
      tip: "フェリー・階段・山道で必須の安全フレーズ。短くはっきり！"
    },
    {
      id: "en_b5", level: "beginner", step: "初級", category: "basic",
      text: "The restroom is over there.",
      kana: "ザ レストルーム イズ オーヴァー ゼア。",
      ja: "お手洗いはあちらです。",
      tip: "there（ゼア）は舌先を前歯で軽く挟んで発音すると一発で通じます。"
    },
    {
      id: "en_beg_6", level: "beginner", step: "初級", category: "basic",
      text: "Shall I take a photo?",
      kana: "シャル アイ テイク ア フォト？",
      ja: "写真をお撮りしましょうか？",
      tip: "Would you like... よりずっと短くて覚えやすい超実戦フレーズ！"
    },
    {
      id: "en_beg_7", level: "beginner", step: "初級", category: "basic",
      text: "Let us rest ten minutes.",
      kana: "レット アス レスト テン ミニッツ。",
      ja: "10分間休みましょう。",
      tip: "rest（休む）のRは舌先を丸めて。指で10を見せれば100%通じます。"
    },
    {
      id: "en_beg_8", level: "beginner", step: "初級", category: "basic",
      text: "Any food allergies?",
      kana: "エニー フード アラージーズ？",
      ja: "食べ物のアレルギーはありますか？",
      tip: "たった3語でも現場の安全確認として100%通じます！"
    },

    // 初級：宮島・毛利元就
    {
      id: "en_beg_9", level: "beginner", step: "初級", category: "miyajima",
      text: "Miyajima is a sacred island.",
      kana: "ミヤジマ イズ ア セイクリッド アイランド。",
      ja: "宮島は神聖な島です。",
      tip: "sacred（神聖な）を覚えると神社仏閣すべてに応用できます。"
    },
    {
      id: "en_beg_10", level: "beginner", step: "初級", category: "miyajima",
      text: "Look at the red gate!",
      kana: "ルック アット ザ レッド ゲイト！",
      ja: "あの赤い鳥居を見てください！",
      tip: "Look（L）と red（R）の区別を練習するのに最高の5語！"
    },
    {
      id: "en_beg_11", level: "beginner", step: "初級", category: "miyajima",
      text: "Mori was a great samurai.",
      kana: "モーリ ワズ ア グレイト サムライ。",
      ja: "毛利は偉大なサムライでした。",
      tip: "毛利元就を紹介する最初のひと言。短くてかっこいい！"
    },
    {
      id: "en_beg_12", level: "beginner", step: "初級", category: "miyajima",
      text: "The sea view is beautiful!",
      kana: "ザ シー ヴュー イズ ビューティフル！",
      ja: "海の眺めが美しいですね！",
      tip: "view（ヴュー）は上の前歯を下唇に軽く当ててVの音を出します。"
    },

    // 初級：広島グルメ・お酒
    {
      id: "en_beg_13", level: "beginner", step: "初級", category: "gourmet",
      text: "This is Hiroshima okonomiyaki.",
      kana: "ディス イズ ヒロシマ オコノミヤキ。",
      ja: "これが広島のお好み焼きです。",
      tip: "This（TH）を舌先で軽く挟んで、あとは自信を持って発音！"
    },
    {
      id: "en_beg_14", level: "beginner", step: "初級", category: "gourmet",
      text: "It is hot and delicious!",
      kana: "イット イズ ホット アンド デリシャス！",
      ja: "アツアツで美味しいですよ！",
      tip: "鉄板の前でこれが出ると最高に盛り上がります。"
    },
    {
      id: "en_beg_15", level: "beginner", step: "初級", category: "gourmet",
      text: "Anagomeshi is very famous here.",
      kana: "アナゴメシ イズ ヴェリー フェイマス ヒア。",
      ja: "ここではあなごめしがとても有名です。",
      tip: "very（V）と famous（F）の2つの唇の音を意識する好練習文。"
    },
    {
      id: "en_beg_16", level: "beginner", step: "初級", category: "gourmet",
      text: "Saijo is famous for sake.",
      kana: "サイジョウ イズ フェイマス フォー サケ。",
      ja: "西条は日本酒で有名です。",
      tip: "「〜 is famous for 〜」はどの観光地にも使える万能の型！"
    },

    // 初級：美術館・自転車・空港
    {
      id: "en_beg_17", level: "beginner", step: "初級", category: "art_cycle",
      text: "Please ride on the left.",
      kana: "プリーズ ライド オン ザ レフト。",
      ja: "左側を走ってください。",
      tip: "ride（R）と left（L）が入った自転車安全案内の基本5語。"
    },
    {
      id: "en_beg_18", level: "beginner", step: "初級", category: "art_cycle",
      text: "Simose is a beautiful museum.",
      kana: "シモセ イズ ア ビューティフル ミュージアム。",
      ja: "下瀬は美しい美術館です。",
      tip: "大竹市・下瀬美術館をシンプルに紹介するひと言。"
    },
    {
      id: "en_beg_19", level: "beginner", step: "初級", category: "art_cycle",
      text: "Please relax in the car.",
      kana: "プリーズ リラックス イン ザ カー。",
      ja: "車内でリラックスしてください。",
      tip: "空港送迎や貸切タクシー同乗で必ず使う優しいひと言。"
    },
    {
      id: "en_beg_20", level: "beginner", step: "初級", category: "art_cycle",
      text: "He is a safe driver.",
      kana: "ヒー イズ ア セイフ ドライバー。",
      ja: "彼は安全な運転手です。",
      tip: "信頼できる広島空港時代のプロ運転手を紹介するときの基本！"
    },

    // 初級：アニメ＆映画聖地
    {
      id: "en_beg_21", level: "beginner", step: "初級", category: "anime",
      text: "Kure is an anime town.",
      kana: "クレ イズ アン アニメ タウン。",
      ja: "呉はアニメの町です。",
      tip: "『この世界の片隅に』の話題を切り出す超簡単な5語！"
    },
    {
      id: "en_beg_22", level: "beginner", step: "初級", category: "anime",
      text: "I walked this street before.",
      kana: "アイ ウォークト ディス ストリート ビフォー。",
      ja: "私は以前この通りを歩きました。",
      tip: "walked（歩いた）の語尾の -t 音と、before（F）を意識！"
    },
    {
      id: "en_beg_23", level: "beginner", step: "初級", category: "movie",
      text: "Drive My Car was filmed here.",
      kana: "ドライヴ マイ カー ワズ フィルムド ヒア。",
      ja: "『ドライブ・マイ・カー』はここで撮影されました。",
      tip: "filmed here（ここで撮影された）は全ロケ地で使える黄金表現！"
    },
    {
      id: "en_beg_24", level: "beginner", step: "初級", category: "movie",
      text: "Onomichi is a movie town.",
      kana: "オノミチ イズ ア ムーヴィー タウン。",
      ja: "尾道は映画の町です。",
      tip: "『東京物語』や大林映画の聖地・尾道を紹介する短い一文。"
    },

    // 初級：非ネイティブ向けシンプル英語
    {
      id: "en_beg_25", level: "beginner", step: "初級", category: "non_native",
      text: "Please speak slowly.",
      kana: "プリーズ スピーク スローリー。",
      ja: "ゆっくり話してください。",
      tip: "聞き取れないときに迷わず笑顔で言える魔法の3語！"
    },
    {
      id: "en_beg_26", level: "beginner", step: "初級", category: "non_native",
      text: "One more time, please.",
      kana: "ワン モア タイム、プリーズ。",
      ja: "もう一度お願いします。",
      tip: "聞き返しフレーズの中で最も短くて角が立たない定番表現。"
    },
    {
      id: "en_beg_27", level: "beginner", step: "初級", category: "non_native",
      text: "Are you tired?",
      kana: "アー ユー タイアード？",
      ja: "お疲れではないですか？",
      tip: "たった3語の気遣いが、世界中で星5評価を生みます。"
    },

    // =========================================================
    // ⛩️ 中級（intermediate）：7〜12語の自然な1文（22フレーズ）
    // =========================================================
    {
      id: "en_b1", level: "intermediate", step: "中級", category: "basic",
      text: "Welcome to Hiroshima. I am your local guide today.",
      kana: "ウェルカム トゥ ヒロシマ。アイ アム ユア ローカル ガイド トゥデイ。",
      ja: "広島へようこそ。本日の地元ガイドです。",
      tip: "初級に local（地元の）を1語足すだけで一気に信頼感が上がります。"
    },
    {
      id: "en_b2", level: "intermediate", step: "中級", category: "basic",
      text: "I was born and raised in Hiroshima.",
      kana: "アイ ワズ ボーン アンド レイズド イン ヒロシマ。",
      ja: "私は広島生まれ、広島育ちです。",
      tip: "born and raised（生まれ育った）は必ず喜ばれる定番表現。"
    },
    {
      id: "en_b4", level: "intermediate", step: "中級", category: "basic",
      text: "Do you have any food allergies?",
      kana: "ドゥ ユー ハヴ エニー フード アラージーズ？",
      ja: "食べ物のアレルギーはありますか？",
      tip: "丁寧な疑問文バージョン。グルメ案内の前に必ず確認しましょう。"
    },
    {
      id: "en_b6", level: "intermediate", step: "中級", category: "basic",
      text: "Let us take a ten minute break here.",
      kana: "レット アス テイク ア テン ミニット ブレイク ヒア。",
      ja: "ここで10分ほど休憩しましょう。",
      tip: "take a break（休憩する）は旅行英語の超定番です。"
    },
    {
      id: "en_b7", level: "intermediate", step: "中級", category: "basic",
      text: "Would you like me to take your photo?",
      kana: "ウッド ユー ライク ミー トゥ テイク ユア フォト？",
      ja: "お写真をお撮りしましょうか？",
      tip: "丁寧な接客表現。初級の Shall I... からレベルアップ！"
    },
    {
      id: "en_b8", level: "intermediate", step: "中級", category: "basic",
      text: "Let us meet back here at three thirty.",
      kana: "レット アス ミート バック ヒア アット スリー サーティー。",
      ja: "3時30分にまたここへ集合しましょう。",
      tip: "three thirty（THが2連続！）は舌先を意識して練習しましょう。"
    },

    // 中級：宮島・毛利元就
    {
      id: "en_mid_1", level: "intermediate", step: "中級", category: "miyajima",
      text: "At high tide, the shrine looks like it floats on water.",
      kana: "アット ハイ タイド、ザ シュライン ルックス ライク イット フローツ オン ウォーター。",
      ja: "満潮のとき、神社は水の上に浮かんでいるように見えます。",
      tip: "high tide（満潮）＋ floats（浮かぶ）で宮島の絶景を1文で表現！"
    },
    {
      id: "en_mid_2", level: "intermediate", step: "中級", category: "miyajima",
      text: "Mori Motonari won a big sea battle at Miyajima.",
      kana: "モーリ モトナリ ウォン ア ビッグ シー バトル アット ミヤジマ。",
      ja: "毛利元就は宮島で大きな海上戦に勝利しました。",
      tip: "年号を省いてシンプルに厳島合戦を伝える中級バージョン。"
    },
    {
      id: "en_mid_3", level: "intermediate", step: "中級", category: "miyajima",
      text: "He taught his sons the story of three arrows.",
      kana: "ヒー トート ヒズ サンズ ザ ストーリー オブ スリー アローズ。",
      ja: "彼は息子たちに『三本の矢』の話を教えました。",
      tip: "three arrows（三本の矢）は必ず覚えておきたい毛利キラーフレーズ。"
    },

    // 中級：広島グルメ・お酒
    {
      id: "en_mid_4", level: "intermediate", step: "中級", category: "gourmet",
      text: "Hiroshima okonomiyaki has cabbage, pork, and noodles in layers.",
      kana: "ヒロシマ オコノミヤキ ハズ キャベッジ、ポーク、アンド ヌードルズ イン レイヤーズ。",
      ja: "広島のお好み焼きは、キャベツ・豚肉・麺が層になっています。",
      tip: "in layers（層になって）だけで大阪風との違いがしっかり伝わります。"
    },
    {
      id: "en_mid_5", level: "intermediate", step: "中級", category: "gourmet",
      text: "Sakurao Distillery makes craft gin with Hiroshima lemons.",
      kana: "サクラオ ディスティラリー メイクス クラフト ジン ウィズ ヒロシマ レモンズ。",
      ja: "桜尾蒸留所は広島レモンを使ったクラフトジンを造っています。",
      tip: "廿日市の看板スポット・桜尾蒸留所を紹介する自然な1文。"
    },
    {
      id: "en_mid_6", level: "intermediate", step: "中級", category: "gourmet",
      text: "In winter, we enjoy hot sake and local hot pot in Saijo.",
      kana: "イン ウィンター、ウィ エンジョイ ホット サケ アンド ローカル ホット ポット イン サイジョウ。",
      ja: "冬には西条で温かいお酒と地元のお鍋（美酒鍋）を楽しめます。",
      tip: "冬の瀬戸内沿岸（雪ゼロ）の魅力をシンプルに伝える中級文。"
    },

    // 中級：美術館・自転車・空港
    {
      id: "en_mid_7", level: "intermediate", step: "中級", category: "art_cycle",
      text: "Shimanami Kaido is a very famous cycling route in Japan.",
      kana: "シマナミ カイドウ イズ ア ヴェリー フェイマス サイクリング ルート イン ジャパン。",
      ja: "しまなみ海道は日本でとても有名なサイクリングルートです。",
      tip: "尾道自転車の王道説明。very famous は噛まずに言えるまで練習！"
    },
    {
      id: "en_mid_8", level: "intermediate", step: "中級", category: "art_cycle",
      text: "Simose Art Museum has colorful art rooms on the water.",
      kana: "シモセ アート ミュージアム ハズ カラフル アート ルームズ オン ザ ウォーター。",
      ja: "下瀬美術館には水の上にカラフルな展示室があります。",
      tip: "movable galleries を art rooms に言い換えた分かりやすい中級表現。"
    },
    {
      id: "en_mid_9", level: "intermediate", step: "中級", category: "art_cycle",
      text: "It takes about fifty minutes from the airport to your hotel.",
      kana: "イット テイクス アバウト フィフティー ミニッツ フロム ジ エアポート トゥ ユア ホテル。",
      ja: "空港からホテルまで約50分かかります。",
      tip: "It takes about 〜（約〜分かかります）はガイド現場の超必須構文！"
    },

    // 中級：アニメ＆映画聖地
    {
      id: "en_mid_10", level: "intermediate", step: "中級", category: "anime",
      text: "Kure is the setting of In This Corner of the World.",
      kana: "クレ イズ ザ セッティング オブ イン ディス コーナー オブ ザ ワールド。",
      ja: "呉は『この世界の片隅に』の舞台です。",
      tip: "作品タイトルをしっかり言えるようになる中級の重要フレーズ！"
    },
    {
      id: "en_mid_11", level: "intermediate", step: "中級", category: "anime",
      text: "We can visit the Yamato Museum and walk old streets in Kure.",
      kana: "ウィ キャン ヴィジット ザ ヤマト ミュージアム アンド ウォーク オールド ストリーツ イン クレ。",
      ja: "呉では大和ミュージアムを訪ね、古い街並みを歩けます。",
      tip: "visit（V）と walk（口を縦に開ける）の2つがポイントです。"
    },
    {
      id: "en_mid_12", level: "intermediate", step: "中級", category: "movie",
      text: "This glass building in Hiroshima appeared in Drive My Car.",
      kana: "ディス グラス ビルディング イン ヒロシマ アピアード イン ドライヴ マイ カー。",
      ja: "広島のこのガラスの建物（中工場）は『ドライブ・マイ・カー』に登場しました。",
      tip: "難しい施設名を避け「glass building」と言い換える賢い中級テク！"
    },
    {
      id: "en_mid_13", level: "intermediate", step: "中級", category: "movie",
      text: "Onomichi is famous for the classic movie Tokyo Story.",
      kana: "オノミチ イズ フェイマス フォー ザ クラシック ムーヴィー トウキョウ ストーリー。",
      ja: "尾道は名作映画『東京物語』で有名です。",
      tip: "classic movie（名作映画）と合わせると欧米映画ファンに即通じます。"
    },

    // 中級：非ネイティブ向けシンプル英語
    {
      id: "en_nn1", level: "intermediate", step: "中級", category: "non_native",
      text: "No problem. Let us speak slowly and use simple English.",
      kana: "ノー プロブレム。レット アス スピーク スローリー アンド ユーズ シンプル イングリッシュ。",
      ja: "大丈夫ですよ。ゆっくり、シンプルな英語で話しましょう。",
      tip: "フランス・ドイツ・アジア等の非ネイティブ客を一瞬で安心させる一言。"
    },
    {
      id: "en_nn2", level: "intermediate", step: "中級", category: "non_native",
      text: "Sorry, could you say that one more time slowly?",
      kana: "ソーリー、クッド ユー セイ ザット ワン モア タイム スローリー？",
      ja: "すみません、もう一度ゆっくり言っていただけますか？",
      tip: "丁寧な聞き返し表現。初級の One more time, please からステップアップ！"
    },
    {
      id: "en_nn3", level: "intermediate", step: "中級", category: "non_native",
      text: "First we take the ferry. Next we visit the shrine.",
      kana: "ファースト ウィ テイク ザ フェリー。ネクスト ウィ ヴィジット ザ シュライン。",
      ja: "まずフェリーに乗ります。次に神社を訪れます。",
      tip: "First / Next で短く区切るのが、非ネイティブにも100%伝わるコツ。"
    },
    {
      id: "en_nn4", level: "intermediate", step: "中級", category: "non_native",
      text: "Are you tired? We can sit and rest anytime.",
      kana: "アー ユー タイアード？ ウィ キャン シット アンド レスト エニータイム。",
      ja: "お疲れではないですか？いつでも座って休めますよ。",
      tip: "sit（短く切る）と rest（R）をはっきり発音しましょう。"
    },

    // =========================================================
    // 🔥 上級（advanced）：実戦プロ・欧米VIP対応（25フレーズ）
    // =========================================================
    {
      id: "en_m1", level: "advanced", step: "上級", category: "miyajima",
      text: "Itsukushima Shrine looks like it floats on the sea at high tide.",
      kana: "イツクシマ シュライン ルックス ライク イット フローツ オン ザ シー アット ハイ タイド。",
      ja: "厳島神社は満潮のとき、海の上に浮かんでいるように見えます。",
      tip: "high tide（満潮）／low tide（干潮）は宮島ガイドの必須語彙。"
    },
    {
      id: "en_m2", level: "advanced", step: "上級", category: "miyajima",
      text: "In fifteen fifty five, the samurai leader Mori Motonari won a famous sea battle right here.",
      kana: "イン フィフティーン フィフティー ファイヴ、ザ サムライ リーダー モーリ モトナリ ウォン ア フェイマス シー バトル ライト ヒア。",
      ja: "1555年、戦国武将・毛利元就がまさにこの場所で有名な海上戦（厳島合戦）に勝利しました。",
      tip: "年号と samurai leader＋sea battle で欧米客を惹きつけます。"
    },
    {
      id: "en_m3", level: "advanced", step: "上級", category: "miyajima",
      text: "Mori Motonari taught his three sons that three arrows together will never break.",
      kana: "モーリ モトナリ トート ヒズ スリー サンズ ザット スリー アローズ トゥゲザー ウィル ネヴァー ブレイク。",
      ja: "毛利元就は3人の息子に、3本の矢を束ねれば決して折れないと教えました。",
      tip: "欧米VIPや経営者層に大ウケするリーダーシップの逸話です！"
    },
    {
      id: "en_m4", level: "advanced", step: "上級", category: "miyajima",
      text: "From the top of Mount Misen, you can enjoy a breathtaking view of the Seto Inland Sea.",
      kana: "フロム ザ トップ オブ マウント ミセン、ユー キャン エンジョイ ア ブレステイキング ヴュー オブ ザ セト インランド シー。",
      ja: "弥山の山頂からは、息をのむような瀬戸内海の絶景を楽しめます。",
      tip: "breathtaking（息をのむような）はTHとRが試される上級表現！"
    },
    {
      id: "en_g1", level: "advanced", step: "上級", category: "gourmet",
      text: "Hiroshima okonomiyaki is layered with cabbage, pork, and noodles, not mixed.",
      kana: "ヒロシマ オコノミヤキ イズ レイヤード ウィズ キャベッジ、ポーク、アンド ヌードルズ、ノット ミックスド。",
      ja: "広島のお好み焼きは混ぜずに、キャベツ・豚肉・麺を重ねて焼きます。",
      tip: "layered（重ねる）vs mixed（混ぜる）でプロらしく違いを説明。"
    },
    {
      id: "en_g2", level: "advanced", step: "上級", category: "gourmet",
      text: "Grilled sea eel over rice, called anagomeshi, is a must try dish near Miyajima.",
      kana: "グリルド シー イール オーヴァー ライス、コールド アナゴメシ、イズ ア マスト トライ ディッシュ ニア ミヤジマ。",
      ja: "あなごめし（焼き穴子丼）は、宮島周辺で絶対に食べてほしい名物です。",
      tip: "牡蠣不作の時期でも自信を持って推せる冬の王道グルメ。"
    },
    {
      id: "en_g3", level: "advanced", step: "上級", category: "gourmet",
      text: "Recently, warmer sea water has made oyster farming in Hiroshima very challenging.",
      kana: "リーセントリー、ウォーマー シー ウォーター ハズ メイド オイスター ファーミング イン ヒロシマ ヴェリー チャレンジング。",
      ja: "最近、海水温の上昇により、広島の牡蠣養殖は大きな困難に直面しています。",
      tip: "最新ニュースを踏まえたプロの誠実な解説。環境意識の高い欧米客に響きます。"
    },
    {
      id: "en_g4", level: "advanced", step: "上級", category: "gourmet",
      text: "Today I will take you to a real local teppan shop loved by Hiroshima people.",
      kana: "トゥデイ アイ ウィル テイク ユー トゥ ア リアル ローカル テッパン ショップ ラヴド バイ ヒロシマ ピープル。",
      ja: "今日は広島の地元民に愛される、本物の鉄板お好み焼き店へご案内します。",
      tip: "高級ホテル滞在客が2日目の昼に一番求める「real local」体験！"
    },
    {
      id: "en_s1", level: "advanced", step: "上級", category: "gourmet",
      text: "Sakurao Distillery in Hatsukaichi makes craft gin with local Hiroshima lemons.",
      kana: "サクラオ ディスティラリー イン ハツカイチ メイクス クラフト ジン ウィズ ローカル ヒロシマ レモンズ。",
      ja: "廿日市の桜尾蒸留所では、地元広島のレモンを使ったクラフトジンを造っています。",
      tip: "distillery（蒸留所）は冬の雪なし沿岸ツアーの必須語彙。"
    },
    {
      id: "en_s2", level: "advanced", step: "上級", category: "gourmet",
      text: "Saijo is one of the top three sake brewing towns in Japan.",
      kana: "サイジョウ イズ ワン オブ ザ トップ スリー サケ ブルーイング タウンズ イン ジャパン。",
      ja: "西条は日本三大酒処のひとつです。",
      tip: "one of the top three 〜 は紹介の格が一気に上がる上級構文。"
    },
    {
      id: "en_s3", level: "advanced", step: "上級", category: "gourmet",
      text: "Bishu nabe is a traditional winter hot pot cooked with local sake, salt, and pepper.",
      kana: "ビシュ ナベ イズ ア トラディショナル ウィンター ホット ポット クックド ウィズ ローカル サケ、ソルト、アンド ペッパー。",
      ja: "美酒鍋は地酒と塩コショウで味付けする、西条の伝統的な冬の鍋料理です。",
      tip: "冬の西条酒蔵ツアーで確実に喜ばれる食文化解説。"
    },
    {
      id: "en_a1", level: "advanced", step: "上級", category: "art_cycle",
      text: "Simose Art Museum was designed by Shigeru Ban and has colorful movable galleries on water.",
      kana: "シモセ アート ミュージアム ワズ デザインド バイ シゲル バン アンド ハズ カラフル ムーヴァブル ギャラリーズ オン ウォーター。",
      ja: "下瀬美術館は坂茂氏の設計で、水の上に浮かぶカラフルな可動展示室が特徴です。",
      tip: "建築好き富裕層に刺さる下瀬美術館（ベルサイユ賞受賞）の本格解説。"
    },
    {
      id: "en_a2", level: "advanced", step: "上級", category: "art_cycle",
      text: "The Shimanami Kaido is one of the most famous cycling routes in the world.",
      kana: "ザ シマナミ カイドウ イズ ワン オブ ザ モースト フェイマス サイクリング ルーツ イン ザ ワールド。",
      ja: "しまなみ海道は世界で最も有名なサイクリングルートのひとつです。",
      tip: "routes（ルーツ）のRと複数形Sをしっかり発音しましょう。"
    },
    {
      id: "en_a3", level: "advanced", step: "上級", category: "art_cycle",
      text: "Please ride in a single line on the left side and follow the blue line.",
      kana: "プリーズ ライド イン ア シングル ライン オン ザ レフト サイド アンド フォロー ザ ブルー ライン。",
      ja: "左側を一列で走り、青いラインに沿って進んでください。",
      tip: "自転車ガイドの本格的な安全指示フレーズ。"
    },
    {
      id: "en_a4", level: "advanced", step: "上級", category: "art_cycle",
      text: "Tobishima Kaido is a quieter hidden cycling route across peaceful islands.",
      kana: "トビシマ カイドウ イズ ア クワイエター ヒドゥン サイクリング ルート アクロス ピースフル アイランズ。",
      ja: "とびしま海道は、穏やかな島々を渡る、より静かな穴場のサイクリングルートです。",
      tip: "『ドライブ・マイ・カー』の聖地と自転車をつなぐ上級トーク。"
    },
    {
      id: "en_h1", level: "advanced", step: "上級", category: "art_cycle",
      text: "I used to drive passengers from Hiroshima Airport, so I know the best routes and trusted drivers.",
      kana: "アイ ユースト トゥ ドライヴ パッセンジャーズ フロム ヒロシマ エアポート、ソー アイ ノウ ザ ベスト ルーツ アンド トラステッド ドライバーズ。",
      ja: "私は以前広島空港で送迎運転手をしていたので、最適なルートと信頼できる運転手を知っています。",
      tip: "あなただけの最強の経歴（元広島空港プロ運転手）を語る決定打！"
    },
    {
      id: "en_h2", level: "advanced", step: "上級", category: "art_cycle",
      text: "Today our trusted licensed driver will take care of the car, and you can pay the fare directly to him.",
      kana: "トゥデイ アワー トラステッド ライセンスド ドライバー ウィル テイク ケア オブ ザ カー、アンド ユー キャン ペイ ザ フェア ダイレクトリー トゥ ヒム。",
      ja: "本日は信頼できる正規ドライバーが運転を担当します。運賃は直接ドライバーへお支払いください。",
      tip: "合法の直接払い＆同乗スルーガイドをスマートに伝える実務英語。"
    },
    {
      id: "en_h3", level: "advanced", step: "上級", category: "art_cycle",
      text: "Miyajimaguchi now has wonderful luxury stays facing the Great Torii Gate.",
      kana: "ミヤジマグチ ナウ ハズ ワンダフル ラグジュアリー ステイズ フェイシング ザ グレイト トリイ ゲイト。",
      ja: "現在の宮島口には、大鳥居を望む素晴らしい高級宿が揃っています。",
      tip: "界 宮島・FORK & KNIFE・2028年ヒルトンLXR時代の新定番フレーズ。"
    },
    {
      id: "en_an1", level: "advanced", step: "上級", category: "anime",
      text: "Kure is the setting of the famous anime film In This Corner of the World.",
      kana: "クレ イズ ザ セッティング オブ ザ フェイマス アニメ フィルム イン ディス コーナー オブ ザ ワールド。",
      ja: "呉は名作アニメ映画『この世界の片隅に』の舞台です。",
      tip: "海外タイトルを滑らかに言えるように仕上げましょう。"
    },
    {
      id: "en_an2", level: "advanced", step: "上級", category: "anime",
      text: "I actually walked these hillside streets in Kure where the main character Suzu lived.",
      kana: "アイ アクチュアリー ウォークト ディーズ ヒルサイド ストリーツ イン クレ ウェア ザ メイン キャラクター スズ リヴド。",
      ja: "私は実際に、主人公のすずが暮らした呉の坂道の街並みを歩きました。",
      tip: "あなた自身の体験談がアニメファンの心を一番動かします。"
    },
    {
      id: "en_an3", level: "advanced", step: "上級", category: "anime",
      text: "The newly renovated Yamato Museum in Kure tells the history of shipbuilding and peace.",
      kana: "ザ ニューリー リノヴェイテッド ヤマト ミュージアム イン クレ テルズ ザ ヒストリー オブ シップビルディング アンド ピース。",
      ja: "リニューアルした呉の大和ミュージアムでは、造船技術と平和の歴史を学べます。",
      tip: "2026年4月リニューアルの最新情報も自然に盛り込めます。"
    },
    {
      id: "en_an4", level: "advanced", step: "上級", category: "anime",
      text: "Takehara and Onomichi are also beloved towns for Japanese anime fans.",
      kana: "タケハラ アンド オノミチ アー オールソー ビラヴド タウンズ フォー ジャパニーズ アニメ ファンズ。",
      ja: "竹原（『たまゆら』）や尾道（『ぽんのみち』）も、日本のアニメファンに愛される町です。",
      tip: "瀬戸内沿岸の聖地をまとめて提案できる上級トーク。"
    },
    {
      id: "en_mv1", level: "advanced", step: "上級", category: "movie",
      text: "The Oscar winning film Drive My Car was mostly filmed right here in Hiroshima.",
      kana: "ジ オスカー ウィニング フィルム ドライヴ マイ カー ワズ モーストリー フィルムド ライト ヒア イン ヒロシマ。",
      ja: "アカデミー賞受賞映画『ドライブ・マイ・カー』は、ほとんどがここ広島で撮影されました。",
      tip: "欧米富裕層に一撃で刺さるキラーフレーズ！"
    },
    {
      id: "en_mv2", level: "advanced", step: "上級", category: "movie",
      text: "Naka Incineration Plant looks like a modern art museum and appeared in Drive My Car.",
      kana: "ナカ インシネレイション プラント ルックス ライク ア モダン アート ミュージアム アンド アピアード イン ドライヴ マイ カー。",
      ja: "中工場（ごみ処理施設）は現代美術館のようで、『ドライブ・マイ・カー』にも登場しました。",
      tip: "谷口吉生建築×アカデミー賞映画の王道解説。"
    },
    {
      id: "en_mv3", level: "advanced", step: "上級", category: "movie",
      text: "Mitarai on Tobishima Kaido is a historic port town featured in Drive My Car.",
      kana: "ミタライ オン トビシマ カイドウ イズ ア ヒストリック ポート タウン フィーチャード イン ドライヴ マイ カー。",
      ja: "とびしま海道の御手洗は、『ドライブ・マイ・カー』にも登場した歴史的な港町です。",
      tip: "歴史×映画×自転車のすべてに響くスポット解説。"
    },
    {
      id: "en_mv4", level: "advanced", step: "上級", category: "movie",
      text: "Onomichi is the famous setting of Tokyo Story, a masterpiece of world cinema.",
      kana: "オノミチ イズ ザ フェイマス セッティング オブ トウキョウ ストーリー、ア マスターピース オブ ワールド シネマ。",
      ja: "尾道は世界映画史の傑作『東京物語』（小津安二郎）の有名な舞台です。",
      tip: "masterpiece（傑作）は映画好きゲストに必ず喜ばれる単語です。"
    },
    {
      id: "en_mv5", level: "advanced", step: "上級", category: "movie",
      text: "In spring and autumn, Shimane offers classic film locations like Castle of Sand and hidden hot springs.",
      kana: "イン スプリング アンド オータム、シマネ オファーズ クラシック フィルム ロケイションズ ライク キャッスル オブ サンド アンド ヒドゥン ホット スプリングス。",
      ja: "春と秋には、島根で『砂の器』のような名作ロケ地と穴場の温泉を楽しめます。",
      tip: "冬は雪を避けて春秋限定と伝えるプロならではの安全表現！"
    }
  ],

  // =========================================================
  // 中国語フレーズ（初級 Lv.1 / 中級 Lv.2 / 上級 Lv.3）
  // =========================================================
  zhPhrases: [
    // 初級 Lv.1
    {
      id: "zh_1", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "你好，欢迎来到广岛！",
      zhTw: "你好，歡迎來到廣島！",
      pinyin: "Nǐ hǎo, huānyíng láidào Guǎngdǎo!",
      kana: "ニーハオ、ホワンイン ライダオ グァンダオ！",
      ja: "こんにちは、広島へようこそ！",
      tip: "まずはこれ1本！笑顔で言うと台湾・香港・大陸どのゲストも一気に心を開きます。"
    },
    {
      id: "zh_2", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "请往这边走。",
      zhTw: "請往這邊走。",
      pinyin: "Qǐng wǎng zhèbiān zǒu.",
      kana: "チン ワン ヂェビエン ゾウ。",
      ja: "どうぞこちらへお進みください。",
      tip: "手で方向を示しながら使う、ガイド現場で1日20回は使う超基本表現。"
    },
    {
      id: "zh_3", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "请小心脚下。",
      zhTw: "請小心腳下。",
      pinyin: "Qǐng xiǎoxīn jiǎoxià.",
      kana: "チン シャオシン ジャオシャー。",
      ja: "足元にお気をつけください。",
      tip: "英語の Watch your step の中国語版。階段・フェリー・坂道で大活躍！"
    },
    {
      id: "zh_4", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "洗手间在那边。",
      zhTw: "洗手間在那邊。",
      pinyin: "Xǐshǒujiān zài nàbiān.",
      kana: "シーショウジエン ザイ ナービエン。",
      ja: "お手洗いはあちらです。",
      tip: "洗手间（シーショウジエン）は丁寧で上品な言い方。台湾でも大陸でも100%通じます。"
    },
    {
      id: "zh_5", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "我帮你们拍照吧？",
      zhTw: "我幫你們拍照吧？",
      pinyin: "Wǒ bāng nǐmen pāizhào ba?",
      kana: "ウォー バン ニーメン パイジャオ バ？",
      ja: "お写真をお撮りしましょうか？",
      tip: "大鳥居や錦帯橋・尾道でこれが出ると、中華圏ゲストの満足度が爆上がりします！"
    },
    {
      id: "zh_6", level: "beginner", step: "初級 Lv.1", category: "zh_lv1",
      text: "谢谢，不客气！",
      zhTw: "謝謝，不客氣！",
      pinyin: "Xièxie, bú kèqi!",
      kana: "シェイシェイ、ブークーチー！",
      ja: "ありがとう／どういたしまして！",
      tip: "一番の基本。語尾を軽く明るく発音しましょう。"
    },

    // 中級 Lv.2
    {
      id: "zh_7", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "我是广岛本地的导游。",
      zhTw: "我是廣島本地的導遊。",
      pinyin: "Wǒ shì Guǎngdǎo běndì de dǎoyóu.",
      kana: "ウォー シー グァンダオ ベンディー ダ ダオヨウ。",
      ja: "私は広島の地元ガイドです。",
      tip: "本地（地元）＋导游（ガイド）。広島生まれの強みがそのまま伝わります。"
    },
    {
      id: "zh_8", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "严岛神社是世界遗产。",
      zhTw: "嚴島神社是世界遺產。",
      pinyin: "Yándǎo Shénshè shì shìjiè yíchǎn.",
      kana: "イエンダオ シェンシェ シー シージエ イーチャン。",
      ja: "厳島神社は世界遺産です。",
      tip: "漢字が日本語とほぼ同じなので、声調（音の上げ下げ）だけ意識して練習！"
    },
    {
      id: "zh_9", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "这是广岛烧，非常好吃！",
      zhTw: "這是廣島燒，非常好吃！",
      pinyin: "Zhè shì Guǎngdǎoshāo, fēicháng hǎochī!",
      kana: "ヂェ シー グァンダオシャオ、フェイチャン ハオチー！",
      ja: "これは広島お好み焼きです、とても美味しいですよ！",
      tip: "中華圏では広島風お好み焼きを「广岛烧（廣島燒）」と呼びます！"
    },
    {
      id: "zh_10", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "宫岛的星鳗饭很有名。",
      zhTw: "宮島的星鰻飯很有名。",
      pinyin: "Gōngdǎo de xīngmánfàn hěn yǒumíng.",
      kana: "ゴンダオ ダ シンマンファン ヘン ヨウミン。",
      ja: "宮島のあなごめしはとても有名です。",
      tip: "星鳗饭（あなごめし）は台湾・香港グルメ客に大人気！"
    },
    {
      id: "zh_11", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "我们在这里休息十分钟。",
      zhTw: "我們在這裡休息十分鐘。",
      pinyin: "Wǒmen zài zhèlǐ xiūxi shí fēnzhōng.",
      kana: "ウォーメン ザイ ヂェリー シウシ シー フェンジョン。",
      ja: "ここで10分間休憩しましょう。",
      tip: "数字だけ変えれば（十五分钟＝15分、三十分钟＝30分）応用自在です。"
    },
    {
      id: "zh_12", level: "intermediate", step: "中級 Lv.2", category: "zh_lv2",
      text: "请三点半在这里集合。",
      zhTw: "請三點半在這裡集合。",
      pinyin: "Qǐng sāndiǎn bàn zài zhèlǐ jíhé.",
      kana: "チン サンディエン バン ザイ ヂェリー ジーハー。",
      ja: "3時半にここに集合してください。",
      tip: "集合（ジーハー）は日本語と同じ漢字！時間メモを見せながら言えば完璧。"
    },

    // 上級 Lv.3
    {
      id: "zh_13", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "请问您有食物过敏吗？",
      zhTw: "請問您有食物過敏嗎？",
      pinyin: "Qǐngwèn nín yǒu shíwù guòmǐn ma?",
      kana: "チンウェン ニン ヨウ シーウー グオミン マ？",
      ja: "食べ物のアレルギーはありますか？",
      tip: "过敏（アレルギー）。食事案内の前に必ず確認できるとプロ評価が一気に上がります。"
    },
    {
      id: "zh_14", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "这里是著名电影和动画的取景地。",
      zhTw: "這裡是著名電影和動畫的取景地。",
      pinyin: "Zhèlǐ shì zhùmíng diànyǐng hé dònghuà de qǔjǐngdì.",
      kana: "ヂェリー シー ヂューミン ディエンイン ハー ドンホワ ダ チュージンディー。",
      ja: "ここは有名な映画とアニメのロケ地（聖地）です。",
      tip: "『ドライブ・マイ・カー』『この世界の片隅に』『東京物語』の案内に使える万能文！"
    },
    {
      id: "zh_15", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "樱尾蒸馏所的威士忌很受欢迎。",
      zhTw: "櫻尾蒸餾所的威士忌很受歡迎。",
      pinyin: "Yīngwěi zhēngliúsuǒ de wēishìjì hěn shòu huānyíng.",
      kana: "インウェイ ヂェンリウスオ ダ ウェイシージー ヘン ショウ ホワンイン。",
      ja: "桜尾蒸留所のウイスキーはとても人気があります。",
      tip: "台湾の富裕層はジャパニーズウイスキーが大好き！廿日市ガイドの鉄板ネタ。"
    },
    {
      id: "zh_16", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "请慢慢走，不要着急。",
      zhTw: "請慢慢走，不要著急。",
      pinyin: "Qǐng mànman zǒu, búyào zháojí.",
      kana: "チン マンマン ゾウ、ブーヤオ ジャオジー。",
      ja: "急がなくて大丈夫ですよ、ゆっくり歩きましょう。",
      tip: "シニア層や家族連れが心から安心する優しいひと言。"
    },
    {
      id: "zh_17", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "我的中文还在学习中，请多指教。",
      zhTw: "我的中文還在學習中，請多指教。",
      pinyin: "Wǒ de Zhōngwén hái zài xuéxí zhōng, qǐng duō zhǐjiào.",
      kana: "ウォー ダ ジョンウェン ハイ ザイ シュエシー ジョン、チン ドゥオ ヂージャオ。",
      ja: "私の中国語はまだ勉強中ですが、よろしくお願いします。",
      tip: "この誠実な一言を最初に言うと、相手が優しくゆっくり話してくれます！"
    },
    {
      id: "zh_18", level: "advanced", step: "上級 Lv.3", category: "zh_lv3",
      text: "今天非常感谢，祝您旅途愉快！",
      zhTw: "今天非常感謝，祝您旅途愉快！",
      pinyin: "Jīntiān fēicháng gǎnxiè, zhù nín lǚtú yúkuài!",
      kana: "ジンティエン フェイチャン ガンシエ、ジュ ニン リュートゥー ユークワイ！",
      ja: "本日は本当にありがとうございました、良い旅を！",
      tip: "ツアー最後のお見送りフレーズ。笑顔で締めて星5レビューへ！"
    }
  ],

  // =========================================================
  // 🗣️ 模擬案内ロールプレイ（英語：初級8問 / 中級8問 / 上級8問）
  // =========================================================
  enRoleplays: [
    // --- 🌱 初級（3〜6語で即答！8問）---
    {
      id: "rp_en_beg1", level: "beginner",
      guestBadge: "🇺🇸 米国ゲスト（初級）", scene: "トイレ案内", accent: "en-US",
      question: "Excuse me, where is the toilet?",
      questionJa: "すみません、トイレはどこですか？",
      hints: ["over there（あちら）", "right（すぐ）", "this way（こちら）"],
      model: "It is over there.",
      modelKana: "イット イズ オーヴァー ゼア。",
      modelJa: "あちらにあります。",
      tip: "たった4語で完璧！指で方向を示せば100%伝わります。"
    },
    {
      id: "rp_en_beg2", level: "beginner",
      guestBadge: "🇹🇼 台湾ゲスト（非ネイティブ・初級）", scene: "お好み焼き", accent: "non-native",
      question: "Is this Hiroshima okonomiyaki?",
      questionJa: "これは広島のお好み焼きですか？",
      hints: ["Yes（はい）", "very delicious（とても美味しい）", "hot（熱い）"],
      model: "Yes! It is very delicious.",
      modelKana: "イエス！イット イズ ヴェリー デリシャス。",
      modelJa: "はい！とても美味しいですよ。",
      tip: "まずは元気に「Yes!」から入るのが会話を続けるコツ！"
    },
    {
      id: "rp_en_beg3", level: "beginner",
      guestBadge: "🇦🇺 豪州カップル（初級）", scene: "おすすめ料理", accent: "en-AU",
      question: "What local food is good here?",
      questionJa: "ここのおすすめの地元料理は何ですか？",
      hints: ["Anagomeshi（あなごめし）", "very famous（とても有名）", "okonomiyaki"],
      model: "Anagomeshi is very famous here.",
      modelKana: "アナゴメシ イズ ヴェリー フェイマス ヒア。",
      modelJa: "ここではあなごめしがとても有名です。",
      tip: "単語1つ（Anagomeshi）＋ is very famous でどんな名物も紹介できます。"
    },
    {
      id: "rp_en_beg4", level: "beginner",
      guestBadge: "🇫🇷 フランス人客（非ネイティブ・初級）", scene: "宮島フェリー", accent: "non-native",
      question: "Where is the ferry to Miyajima?",
      questionJa: "宮島行きのフェリーはどこですか？",
      hints: ["go straight（まっすぐ）", "this way（こちら）", "follow me（ついてきて）"],
      model: "Please go straight this way.",
      modelKana: "プリーズ ゴー ストレイト ディス ウェイ。",
      modelJa: "こちらをまっすぐ進んでください。",
      tip: "Please follow me.（ついてきてください）でも大正解！"
    },
    {
      id: "rp_en_beg5", level: "beginner",
      guestBadge: "🇺🇸 米国・歴史好き（初級）", scene: "毛利元就", accent: "en-US",
      question: "Who is Mori Motonari?",
      questionJa: "毛利元就って誰ですか？",
      hints: ["famous samurai（有名な侍）", "Hiroshima（広島）", "great leader"],
      model: "He was a famous Hiroshima samurai.",
      modelKana: "ヒー ワズ ア フェイマス ヒロシマ サムライ。",
      modelJa: "彼は有名な広島のサムライでした。",
      tip: "難しい歴史説明の前に、まずこの6語でズバッと答えられればOK！"
    },
    {
      id: "rp_en_beg6", level: "beginner",
      guestBadge: "🇬🇧 英国ファミリー（初級）", scene: "写真のお願い", accent: "en-GB",
      question: "Can you take our photo, please?",
      questionJa: "私たちの写真を撮ってもらえますか？",
      hints: ["Sure（もちろん）", "Please smile（笑って）", "One two three"],
      model: "Sure! Please smile.",
      modelKana: "シュア！プリーズ スマイル。",
      modelJa: "もちろんです！笑ってくださいね。",
      tip: "たった3語！続けて「One, two, three!」と言えば完璧です。"
    },
    {
      id: "rp_en_beg7", level: "beginner",
      guestBadge: "🇦🇺 豪州アニメ好き（初級）", scene: "呉市への移動", accent: "en-AU",
      question: "Is Kure far from Hiroshima?",
      questionJa: "呉は広島から遠いですか？",
      hints: ["No（いいえ）", "near / close（近い）", "by train（電車で）"],
      model: "No, it is close by train.",
      modelKana: "ノー、イット イズ クロウス バイ トレイン。",
      modelJa: "いいえ、電車で近いですよ。",
      tip: "まず「No」と結論を最初に言うと英語らしくスッキリ通じます。"
    },
    {
      id: "rp_en_beg8", level: "beginner",
      guestBadge: "🇩🇪 ドイツ人客（非ネイティブ・初級）", scene: "英語に不安な客", accent: "non-native",
      question: "Sorry, my English is not good.",
      questionJa: "すみません、私の英語はあまり上手じゃないんです。",
      hints: ["No problem（大丈夫）", "slowly（ゆっくり）", "simple English"],
      model: "No problem! Let us speak slowly.",
      modelKana: "ノー プロブレム！レット アス スピーク スローリー。",
      modelJa: "大丈夫ですよ！ゆっくり話しましょう。",
      tip: "非ネイティブ客同士が一番仲良くなれる魔法の6語です！"
    },

    // --- ⛩️ 中級（シンプルな1〜2文で案内！8問）---
    {
      id: "rp_en_mid1", level: "intermediate",
      guestBadge: "🇺🇸 米国ゲスト（中級）", scene: "厳島神社と海", accent: "en-US",
      question: "Why is Itsukushima Shrine built in the sea?",
      questionJa: "どうして厳島神社は海の中に建っているのですか？",
      hints: ["sacred island（神聖な島）", "avoid cutting trees（木を切らない）"],
      model: "Long ago, people believed the island was a god. So they built the shrine over the sea.",
      modelKana: "ロング アゴー、ピープル ビリーヴド ジ アイランド ワズ ア ゴッド。ソー ゼイ ビルト ザ シュライン オーヴァー ザ シー。",
      modelJa: "昔、人々はこの島を神様だと信じていました。だから海の上に神社を建てたのです。",
      tip: "2つの短い文に分けると、中級レベルでもスラスラ言えます。"
    },
    {
      id: "rp_en_mid2", level: "intermediate",
      guestBadge: "🇫🇷 フランス人客（非ネイティブ・中級）", scene: "お好み焼きの違い", accent: "non-native",
      question: "How is Hiroshima okonomiyaki different from Osaka style?",
      questionJa: "広島のお好み焼きは大阪風とどう違うんですか？",
      hints: ["not mixed（混ぜない）", "layers（層）", "noodles（麺）"],
      model: "We do not mix it. We layer cabbage, pork, and noodles. It is light and tasty.",
      modelKana: "ウィ ドゥ ノット ミックス イット。ウィ レイヤー キャベッジ、ポーク、アンド ヌードルズ。",
      modelJa: "混ぜません。キャベツ・豚肉・麺を重ねます。軽くて美味しいですよ。",
      tip: "短い文を3つ並べるだけでプロ並みに分かりやすくなります！"
    },
    {
      id: "rp_en_mid3", level: "intermediate",
      guestBadge: "🇬🇧 英国映画好き（中級）", scene: "ドライブ・マイ・カー", accent: "en-GB",
      question: "Was Drive My Car filmed near here?",
      questionJa: "『ドライブ・マイ・カー』はこの近くで撮影されたんですか？",
      hints: ["Yes（はい）", "glass building（ガラスの建物）", "sea bridges（海の橋）"],
      model: "Yes! Many scenes were filmed in Hiroshima. You can visit the modern glass building and sea bridges.",
      modelKana: "イエス！メニー シーンズ ワー フィルムド イン ヒロシマ。ユー キャン ヴィジット ザ モダン グラス ビルディング。",
      modelJa: "はい！多くの場面が広島で撮影されました。モダンなガラスの建物や海の橋を訪ねられますよ。",
      tip: "固有名詞が難しいときは modern glass building でOK！"
    },
    {
      id: "rp_en_mid4", level: "intermediate",
      guestBadge: "🇦🇺 豪州アニメ好き（中級）", scene: "呉『この世界の片隅に』", accent: "en-AU",
      question: "What can we see in Kure from the anime?",
      questionJa: "呉ではそのアニメのどんな場所が見られますか？",
      hints: ["Suzu lived（すずが暮らした）", "hillside streets（坂道）", "Yamato Museum"],
      model: "We can walk the quiet hillside streets where Suzu lived and visit the Yamato Museum.",
      modelKana: "ウィ キャン ウォーク ザ クワイエット ヒルサイド ストリーツ ウェア スズ リヴド アンド ヴィジット ザ ヤマト ミュージアム。",
      modelJa: "すずが暮らした静かな坂道を歩き、大和ミュージアムを訪ねられますよ。",
      tip: "walk ＋ visit の2つの動詞だけでコース紹介が完成します。"
    },
    {
      id: "rp_en_mid5", level: "intermediate",
      guestBadge: "🇹🇼 台湾グルメ客（非ネイティブ・中級）", scene: "廿日市のお酒", accent: "non-native",
      question: "What local drink do you recommend in Hatsukaichi?",
      questionJa: "廿日市でおすすめの地元のお酒はありますか？",
      hints: ["Sakurao Distillery（桜尾蒸留所）", "craft gin（クラフトジン）", "lemon（レモン）"],
      model: "I recommend Sakurao Distillery in Hatsukaichi. They make great whisky and craft gin with local lemons.",
      modelKana: "アイ レコメンド サクラオ ディスティラリー イン ハツカイチ。ゼイ メイク グレイト ウィスキー アンド クラフト ジン。",
      modelJa: "廿日市の桜尾蒸留所がおすすめです。素晴らしいウイスキーと地元レモンのクラフトジンを造っています。",
      tip: "I recommend 〜（〜をおすすめします）は毎回使う最強の切り出し。"
    },
    {
      id: "rp_en_mid6", level: "intermediate",
      guestBadge: "🇺🇸 米国ゲスト（中級）", scene: "三本の矢", accent: "en-US",
      question: "What is the famous Three Arrows story?",
      questionJa: "有名な『三本の矢』の話って何ですか？",
      hints: ["one arrow breaks（1本は折れる）", "three together（3本一緒）", "stay strong（強い）"],
      model: "One arrow breaks easily, but three arrows together do not break. Mori taught his sons to work together.",
      modelKana: "ワン アロー ブレイクス イージリー、バット スリー アローズ トゥゲザー ドゥ ノット ブレイク。",
      modelJa: "1本の矢は簡単に折れますが、3本まとめると折れません。毛利は息子たちに協力することを教えました。",
      tip: "すごくシンプルなのに内容が深い、中級の傑作フレーズです！"
    },
    {
      id: "rp_en_mid7", level: "intermediate",
      guestBadge: "🇩🇪 ドイツ人サイクリスト（非ネイティブ・中級）", scene: "尾道自転車", accent: "non-native",
      question: "Is cycling Shimanami Kaido hard for beginners?",
      questionJa: "しまなみ海道の自転車は初心者には大変ですか？",
      hints: ["not hard（大変じゃない）", "e-bike（電動自転車）", "sunny winter"],
      model: "Not hard at all! With an e-bike, anyone can cross the bridges and enjoy the sea view.",
      modelKana: "ノット ハード アット オール！ウィズ アン イーバイク、エニーワン キャン クロス ザ ブリッジズ。",
      modelJa: "全く大変じゃないですよ！E-BIKEなら誰でも橋を渡って海の絶景を楽しめます。",
      tip: "Not hard at all!（全然大変じゃないよ！）を笑顔で即答！"
    },
    {
      id: "rp_en_mid8", level: "intermediate",
      guestBadge: "🇺🇸 米国・空港到着客（中級）", scene: "空港からホテル", accent: "en-US",
      question: "How can we go to our hotel with big bags?",
      questionJa: "大きな荷物があるのですが、ホテルへはどう行けますか？",
      hints: ["trusted driver（信頼できる運転手）", "pay directly（直接払い）", "I guide you"],
      model: "I know a very polite licensed taxi driver. You pay him directly, and I ride with you as your guide.",
      modelKana: "アイ ノウ ア ヴェリー ポライト ライセンスド タクシー ドライバー。ユー ペイ ヒム ダイレクトリー。",
      modelJa: "とても礼儀正しい正規タクシー運転手を知っています。運賃は直接お支払いいただき、私がガイドとして同乗します。",
      tip: "合法の直接払いスキームを中級英語でスッキリ説明！"
    },

    // --- 🔥 上級（実戦プロ・欧米VIP対応 8問）---
    {
      id: "rp_en1", level: "advanced",
      guestBadge: "🇺🇸 米国クルーズ客（上級・五日市港着）", scene: "宮島・厳島神社", accent: "en-US",
      question: "Wow, the red gate is amazing! Why did they build this shrine in the sea?",
      questionJa: "わあ、赤い鳥居がすごいですね！どうして海の中に神社を建てたんですか？",
      hints: ["sacred island（神聖な島）", "protect nature（自然を守る）", "no cutting trees（木を切らない）"],
      model: "Long ago, people believed the whole island was a god. So they built the shrine over the sea to avoid cutting trees or hurting the sacred land.",
      modelKana: "ロング アゴー、ピープル ビリーヴド ザ ホール アイランド ワズ ア ゴッド。ソー ゼイ ビルト ザ シュライン オーヴァー ザ シー トゥ アヴォイド カッティング トゥリーズ オア ハーティング ザ セイクリッド ランド。",
      modelJa: "昔、人々はこの島そのものを神様だと信じていました。だから木を切ったり神聖な土地を傷つけたりしないよう、海の上に建てたのです。",
      tip: "「whole island was a god」の一言で欧米客は深く感動します！"
    },
    {
      id: "rp_en2", level: "advanced",
      guestBadge: "🇫🇷 フランス人客（上級・非ネイティブ）", scene: "広島ランチ・お好み焼き", accent: "non-native",
      question: "Excuse me, what is difference between Osaka okonomiyaki and Hiroshima okonomiyaki?",
      questionJa: "すみません、大阪のお好み焼きと広島のお好み焼きは何が違いますか？",
      hints: ["Osaka mixes（大阪は混ぜる）", "Hiroshima layers（広島は重ねる）", "noodles inside（中に麺が入る）"],
      model: "Very easy! Osaka style mixes everything together. Hiroshima style makes layers: thin crepe, lots of cabbage, pork, and noodles. It is light and delicious.",
      modelKana: "ヴェリー イージー！オオサカ スタイル ミクシズ エヴリシング トゥゲザー。ヒロシマ スタイル メイクス レイヤーズ：シン クレープ、ロッツ オブ キャベッジ、ポーク、アンド ヌードルズ。",
      modelJa: "とても簡単ですよ！大阪風は全部混ぜます。広島風は薄い生地、たっぷりキャベツ、豚肉、麺を重ねます。軽くて美味しいですよ。",
      tip: "非ネイティブ客にも一発で通じる分かりやすい比較説明。"
    },
    {
      id: "rp_en3", level: "advanced",
      guestBadge: "🇬🇧 英国・映画＆建築VIP（上級）", scene: "広島市・ドライブ・マイ・カー聖地", accent: "en-GB",
      question: "I loved the film Drive My Car. Can we visit that modern glass building from the movie?",
      questionJa: "映画『ドライブ・マイ・カー』が大好きでした。映画に出てきたあのモダンなガラスの建物には行けますか？",
      hints: ["Naka Plant（中工場）", "designed by Yoshio Taniguchi（谷口吉生設計）", "sea view（海の眺め）"],
      model: "Yes, of course! That is the Naka Incineration Plant, designed by famous architect Yoshio Taniguchi. The glass corridor looks out to the sea, just like in the movie.",
      modelKana: "イエス、オブ コース！ザット イズ ザ ナカ インシネレイション プラント、デザインド バイ フェイマス アーキテクト ヨシオ タニグチ。ザ グラス コリドー ルックス アウト トゥ ザ シー。",
      modelJa: "もちろんです！あれは著名な建築家・谷口吉生氏が設計した中工場です。ガラスの回廊から映画そのままの海が見渡せますよ。",
      tip: "大竹の下瀬美術館（坂茂）とセット提案すると単価アップに直結！"
    },
    {
      id: "rp_en4", level: "advanced",
      guestBadge: "🇦🇺 豪州アニメファン客（上級）", scene: "呉市・『この世界の片隅に』聖地", accent: "en-AU",
      question: "I watched In This Corner of the World and cried so much. Is Kure worth visiting from Hiroshima?",
      questionJa: "『この世界の片隅に』を見てすごく泣きました。広島から呉へ行く価値はありますか？",
      hints: ["less than an hour（1時間未満）", "Suzu lived（すずが暮らした）", "Yamato Museum（大和ミュージアム）"],
      model: "Yes, definitely! Kure is less than an hour from Hiroshima by train. We can walk the quiet hillside streets where Suzu lived and visit the newly renovated Yamato Museum.",
      modelKana: "イエス、デフィニトリー！クレ イズ レス ザン アン アワー フロム ヒロシマ バイ トレイン。ウィ キャン ウォーク ザ クワイエット ヒルサイド ストリーツ ウェア スズ リヴド。",
      modelJa: "はい、絶対に価値があります！呉は広島から電車で1時間未満。すずが暮らした静かな坂道の街並みを歩き、リニューアルした大和ミュージアムも訪ねられますよ。",
      tip: "「less than an hour」で短期滞在客も即決しやすくなります。"
    },
    {
      id: "rp_en5", level: "advanced",
      guestBadge: "🇹🇼 台湾グルメ客（上級・非ネイティブ）", scene: "廿日市・牡蠣の今＆桜尾", accent: "non-native",
      question: "I heard Hiroshima oysters have problem this year. What local food or drink do you recommend?",
      questionJa: "今年は広島の牡蠣が不作だと聞きました。ほかに地元のおすすめの食べ物やお酒はありますか？",
      hints: ["anagomeshi（あなごめし）", "Sakurao whisky and gin（桜尾）", "warm sea water（高水温）"],
      model: "Good question. Oysters are facing warm sea water now, so I strongly recommend Miyajima anagomeshi, local okonomiyaki, and a whisky tasting at Sakurao Distillery right here in Hatsukaichi!",
      modelKana: "グッド クエスチョン。オイスターズ アー フェイシング ウォーム シー ウォーター ナウ、ソー アイ ストロングリー レコメンド ミヤジマ アナゴメシ、ローカル オコノミヤキ、アンド ア ウィスキー テイスティング アット サクラオ ディスティラリー！",
      modelJa: "いい質問ですね。今牡蠣は海水温上昇と戦っているので、宮島のあなごめし、本物のお好み焼き、そしてここ廿日市の桜尾蒸留所でのウイスキー試飲を強くおすすめします！",
      tip: "最新ニュースを知るプロだからこそできる信頼爆上がりの神対応！"
    },
    {
      id: "rp_en6", level: "advanced",
      guestBadge: "🇺🇸 米国・歴史好きVIP（上級）", scene: "宮島＆毛利元就", accent: "en-US",
      question: "Who is the most famous samurai from Hiroshima? I love Japanese samurai history.",
      questionJa: "広島で一番有名なサムライは誰ですか？日本の戦国史が大好きなんです。",
      hints: ["Mori Motonari（毛利元就）", "surprise sea battle（奇襲海戦）", "Three Arrows（三本の矢）"],
      model: "His name is Mori Motonari. He was a brilliant strategist. He won a surprise sea battle here at Miyajima in fifteen fifty five and taught his sons the famous lesson of the Three Arrows.",
      modelKana: "ヒズ ネーム イズ モーリ モトナリ。ヒー ワズ ア ブリリアント ストラテジスト。ヒー ウォン ア サプライズ シー バトル ヒア アット ミヤジマ イン フィフティーン フィフティー ファイヴ。",
      modelJa: "毛利元就です。天才的な軍師で、1555年にここ宮島で奇襲の海上戦に勝利し、息子たちに有名な『三本の矢』の教えを残しました。",
      tip: "brilliant strategist（天才軍師）で一気に引き込めます！"
    },
    {
      id: "rp_en7", level: "advanced",
      guestBadge: "🇩🇪 ドイツ人サイクリスト（上級・非ネイティブ）", scene: "尾道・冬のしまなみ海道", accent: "non-native",
      question: "Is cycling Shimanami Kaido difficult for beginner? How is weather in winter?",
      questionJa: "しまなみ海道のサイクリングは初心者には難しいですか？冬の天気はどうですか？",
      hints: ["e-bike（電動自転車）", "mild and sunny（温暖で晴れ）", "yellow lemons（冬レモン）"],
      model: "Not difficult at all! With an e-bike, bridges are very easy. In winter, the Seto coast is mild and sunny with almost no snow, and you can see yellow lemons along the road.",
      modelKana: "ノット ディフィカルト アット オール！ウィズ アン イーバイク、ブリッジズ アー ヴェリー イージー。イン ウィンター、ザ セト コースト イズ マイルド アンド サニー ウィズ オールモスト ノー スノウ。",
      modelJa: "全く難しくないですよ！E-BIKEなら橋の坂も楽々です。冬の瀬戸内沿岸は温暖で晴れが多く雪もほとんどなく、道沿いに黄色いレモンが見られますよ。",
      tip: "冬の瀬戸内沿岸の強み＋冬レモンを伝えるプロ解説！"
    },
    {
      id: "rp_en8", level: "advanced",
      guestBadge: "🇺🇸 米国・広島空港到着VIP（上級）", scene: "広島空港 → 宮島口ホテル", accent: "en-US",
      question: "We have big suitcases. How do we go to our hotel near Miyajima comfortably?",
      questionJa: "大きなスーツケースがあるのですが、宮島近くのホテルまで快適に行く方法はありますか？",
      hints: ["airport days（空港勤務時代）", "pay directly（直接払い）", "ride with you（同乗案内）"],
      model: "Do not worry. I can introduce a very polite licensed taxi driver I know from my airport days. You pay the taxi fare directly to him, and I ride with you to guide you along the way.",
      modelKana: "ドゥ ノット ウォーリー。アイ キャン イントロデュース ア ヴェリー ポライト ライセンスド タクシー ドライバー アイ ノウ フロム マイ エアポート デイズ。",
      modelJa: "ご安心ください。空港勤務時代から知っているとても礼儀正しい正規タクシードライバーをご紹介できます。運賃は直接お支払いいただき、私が同乗して道中をご案内します。",
      tip: "広島空港3名の人脈＋片足ルール合法＋白タクゼロの完璧な説明！"
    }
  ],

  // =========================================================
  // 🗣️ 中国語ロールプレイ（初級2問 / 中級2問 / 上級2問）
  // =========================================================
  zhRoleplays: [
    // 初級
    {
      id: "rp_zh_beg1", level: "beginner",
      guestBadge: "🇹🇼 台湾人ゲスト（初級）", scene: "トイレ案内", accent: "zh-TW",
      question: "請問洗手間在哪裡？",
      questionJa: "すみません、お手洗いはどこですか？",
      hints: ["在那边（あちら）", "请往这边走（こちらへ）"],
      model: "洗手间在那边，请往这边走。",
      modelTw: "洗手間在那邊，請往這邊走。",
      modelPinyin: "Xǐshǒujiān zài nàbiān, qǐng wǎng zhèbiān zǒu.",
      modelKana: "シーショウジエン ザイ ナービエン、チン ワン ヂェビエン ゾウ。",
      modelJa: "お手洗いはあちらです、こちらへどうぞ。",
      tip: "Lv.1で覚えた2つの短文をつなぐだけで即・実戦対応できます！"
    },
    {
      id: "rp_zh_beg2", level: "beginner",
      guestBadge: "🇭🇰 香港人カップル（初級）", scene: "写真のお願い", accent: "zh-CN",
      question: "可以帮我们拍照吗？",
      questionJa: "写真を撮ってもらえますか？",
      hints: ["没问题（大丈夫）", "谢谢（ありがとう）"],
      model: "没问题！我帮你们拍照吧。",
      modelTw: "沒問題！我幫你們拍照吧。",
      modelPinyin: "Méi wèntí! Wǒ bāng nǐmen pāizhào ba.",
      modelKana: "メイ ウェンティー！ウォー バン ニーメン パイジャオ バ。",
      modelJa: "もちろんです！お撮りしますよ。",
      tip: "「没问题！（メイウェンティー！）」は笑顔で即答できる万能語です。"
    },

    // 中級
    {
      id: "rp_zh1", level: "intermediate",
      guestBadge: "🇹🇼 台湾人カップル（中級）", scene: "宮島・ランチ", accent: "zh-TW",
      question: "請問這附近有什麼好吃的當地料理？",
      questionJa: "すみません、この近くに美味しい地元料理はありますか？",
      hints: ["广岛烧（広島お好み焼き）", "星鳗饭（あなごめし）", "非常好吃（とても美味しい）"],
      model: "我推荐广岛烧和宫岛的星鳗饭，都非常好吃！",
      modelTw: "我推薦廣島燒和宮島的星鰻飯，都非常好吃！",
      modelPinyin: "Wǒ tuījiàn Guǎngdǎoshāo hé Gōngdǎo de xīngmánfàn, dōu fēicháng hǎochī!",
      modelKana: "ウォー トゥイジエン グァンダオシャオ ハー ゴンダオ ダ シンマンファン、ドウ フェイチャン ハオチー！",
      modelJa: "広島お好み焼きと宮島のあなごめしがおすすめです、どちらもすごく美味しいですよ！",
      tip: "おすすめ2品をズバッと答える中級の基本形。"
    },
    {
      id: "rp_zh2", level: "intermediate",
      guestBadge: "🇭🇰 香港人ファミリー（中級）", scene: "休憩＆集合", accent: "zh-CN",
      question: "我们可以在这里休息一下吗？几点集合？",
      questionJa: "ここで少し休めますか？何時に集合ですか？",
      hints: ["休息十分钟（10分休憩）", "三点半集合（3時半集合）"],
      model: "我们在这里休息十分钟，请三点半在这里集合。",
      modelTw: "我們在這裡休息十分鐘，請三點半在這裡集合。",
      modelPinyin: "Wǒmen zài zhèlǐ xiūxi shí fēnzhōng, qǐng sāndiǎn bàn zài zhèlǐ jíhé.",
      modelKana: "ウォーメン ザイ ヂェリー シウシ シー フェンジョン、チン サンディエン バン ザイ ヂェリー ジーハー。",
      modelJa: "ここで10分休憩しましょう。3時半にここへ集合してください。",
      tip: "Lv.2のフレーズ2本を組み合わせた実践的な時間案内です。"
    },

    // 上級
    {
      id: "rp_zh3", level: "advanced",
      guestBadge: "🇹🇼 台湾人ウイスキー好き（上級）", scene: "廿日市・桜尾蒸留所", accent: "zh-TW",
      question: "聽說廿日市有一家很有名的威士忌蒸餾所，遠嗎？",
      questionJa: "廿日市に有名なウイスキー蒸留所があると聞いたのですが、遠いですか？",
      hints: ["不远（遠くない）", "樱尾蒸馏所（桜尾蒸留所）", "坐电车（電車で行く）"],
      model: "不远！从宫岛口坐电车很快就能到樱尾蒸馏所，非常推荐。",
      modelTw: "不遠！從宮島口坐電車很快就能到櫻尾蒸餾所，非常推薦。",
      modelPinyin: "Bù yuǎn! Cóng Gōngdǎokǒu zuò diànchē hěn kuài jiù néng dào Yīngwěi zhēngliúsuǒ, fēicháng tuījiàn.",
      modelKana: "ブー ユエン！ツォン ゴンダオコウ ズオ ディエンチェ ヘン クワイ ジウ ネン ダオ インウェイ ヂェンリウスオ、フェイチャン トゥイジエン。",
      modelJa: "遠くないですよ！宮島口から電車ですぐ桜尾蒸留所に着きます、とてもおすすめです。",
      tip: "短く「不远！（遠くないよ）」と即答してから補足すると自然です。"
    },
    {
      id: "rp_zh4", level: "advanced",
      guestBadge: "🇨🇳 アニメ好きゲスト（上級）", scene: "呉市・『この世界の片隅に』", accent: "zh-CN",
      question: "我很喜欢《在这世界的角落》，吴市好玩吗？",
      questionJa: "『この世界の片隅に』が大好きなんです。呉市は面白いですか？",
      hints: ["非常好（とても良い）", "取景地（ロケ地・聖地）", "当地美食（地元グルメ）"],
      model: "非常好！吴市就是这部动画的取景地，还有很多好吃的当地美食。",
      modelTw: "非常好！吳市就是這部動畫的取景地，還有很多好吃的當地美食。",
      modelPinyin: "Fēicháng hǎo! Wúshì jiùshì zhè bù dònghuà de qǔjǐngdì, hái yǒu hěn duō hǎochī de dāngdì měishí.",
      modelKana: "フェイチャン ハオ！ウーシー ジウシー ヂェ ブー ドンホワ ダ チュージンディー、ハイ ヨウ ヘン ドゥオ ハオチー ダ ダンディー メイシー。",
      modelJa: "すごく良いですよ！呉市はまさにこのアニメの聖地で、美味しい地元グルメもたくさんあります。",
      tip: "中国語タイトルは『在这世界的角落（在這世界的角落）』。作品名を知っているだけで感動されます！"
    }
  ]
};
