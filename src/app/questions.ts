// questions.ts
export type Option = { label: string; score: number };

export type Question = {
  id: string;
  question: string;
  options: Option[]; // 2〜4択OK
};

export type FinalQuestion = {
  id: string;
  question: string;
  yesLabel: string;
  noLabel: string;
  yesScore: number; // 例: 0
  noScore: number;  // -100
};

export const QUESTION_POOL: Question[] = [
  // 1
  {
    id: "ramen_count",
    question: "本八幡のラーメン屋、何件“店名で”言える？",
    options: [
      { label: "1〜4件", score: 0 },
      { label: "5〜9件", score: 1 },
      { label: "10〜14件", score: 2 },
      { label: "15件以上", score: 3 },
    ],
  },
  // 2
  {
    id: "station_routes",
    question: "本八幡駅の「JR / 都営新宿線 / 京成八幡」の乗り換え導線、全部スムーズに説明できる？",
    options: [
      { label: "いや、だいたい迷う", score: 0 },
      { label: "説明は無理だけど行ける", score: 1 },
      { label: "人を案内できる", score: 2 },
      { label: "最短ルートを複数知ってる", score: 3 },
    ],
  },
  // 3（2択）
  {
    id: "shapo_look",
    question: "駅に行けばだいたい「シャポー本八幡」を“つい見に行く”。",
    options: [
      { label: "×（見に行かない）", score: 0 },
      { label: "〇（見に行く）", score: 3 },
    ],
  },
  // 4
  {
    id: "rainy_day_route",
    question: "雨の日の本八幡、“濡れにくい動き方”がある？",
    options: [
      { label: "毎回ずぶ濡れ", score: 0 },
      { label: "なんとなく工夫してる", score: 1 },
      { label: "ほぼ濡れない導線がある", score: 2 },
      { label: "濡れない導線を言語化できる", score: 3 },
    ],
  },
  // 5
  {
    id: "late_night_food",
    question: "本八幡で「遅い時間でも助かる飯」候補、何個ある？",
    options: [
      { label: "0〜1個", score: 0 },
      { label: "2個", score: 1 },
      { label: "3〜4個", score: 2 },
      { label: "5個以上（使い分け）", score: 3 },
    ],
  },
  // 6（2択）
  {
    id: "keisei_vs_jr",
    question: "総武線が遅れてるとき、京成八幡に切り替える判断が即できる。",
    options: [
      { label: "×（切り替えない）", score: 0 },
      { label: "〇（切り替える）", score: 3 },
    ],
  },
  // 7
  {
    id: "best_meeting_spot",
    question: "本八幡の待ち合わせ場所、何パターン持ってる？",
    options: [
      { label: "いつもその場で決める", score: 0 },
      { label: "1ヶ所固定", score: 1 },
      { label: "2ヶ所くらい", score: 2 },
      { label: "相手/天気で使い分ける", score: 3 },
    ],
  },
  // 8
  {
    id: "izakaya_count",
    question: "本八幡で「ここは強い」居酒屋・酒場、何件言える？",
    options: [
      { label: "1件", score: 0 },
      { label: "2〜3件", score: 1 },
      { label: "4〜6件", score: 2 },
      { label: "7件以上", score: 3 },
    ],
  },
  // 9（2択）
  {
    id: "cuts_through",
    question: "駅前の“抜け道”を1つ以上、いつでも使える。",
    options: [
      { label: "×（知らない）", score: 0 },
      { label: "〇（使える）", score: 3 },
    ],
  },
  // 10
  {
    id: "coffee_spots",
    question: "本八幡で「作業できるカフェ/休憩スポット」候補は？",
    options: [
      { label: "ない", score: 0 },
      { label: "1つ", score: 1 },
      { label: "2〜3つ", score: 2 },
      { label: "4つ以上（用途で使い分け）", score: 3 },
    ],
  },
  // 11（2択）
  {
    id: "cashless_aware",
    question: "本八幡の店、現金オンリー/キャッシュレス強い店をだいたい把握してる。",
    options: [
      { label: "×（把握してない）", score: 0 },
      { label: "〇（把握してる）", score: 3 },
    ],
  },
  // 12
  {
    id: "lunch_line_strategy",
    question: "本八幡の人気ランチ、並び回避（時間/店/導線）できる？",
    options: [
      { label: "並びは無理", score: 0 },
      { label: "時間ずらすくらい", score: 1 },
      { label: "店を複数候補で回す", score: 2 },
      { label: "ほぼ並ばず入れる術がある", score: 3 },
    ],
  },
  // 13
  {
    id: "hand_gift",
    question: "本八幡で手土産買うなら、候補いくつある？",
    options: [
      { label: "コンビニでOK", score: 0 },
      { label: "チェーン系で1候補", score: 1 },
      { label: "地元で2候補", score: 2 },
      { label: "相手別に使い分ける", score: 3 },
    ],
  },
  // 14（2択）
  {
    id: "weekday_night",
    question: "「本八幡の真価は平日夜」だと思う。",
    options: [
      { label: "×（そうでもない）", score: 0 },
      { label: "〇（そう思う）", score: 3 },
    ],
  },
  // 15
  {
    id: "supermarket_rotation",
    question: "本八幡周辺のスーパー/買い出し先、使い分けしてる？",
    options: [
      { label: "してない", score: 0 },
      { label: "1つ固定", score: 1 },
      { label: "2つ使い分け", score: 2 },
      { label: "3つ以上＋時間帯も使い分け", score: 3 },
    ],
  },
  // 16
  {
    id: "barber_or_salon",
    question: "本八幡で美容室/床屋の“推し”は？",
    options: [
      { label: "決まってない", score: 0 },
      { label: "なんとなく1つ", score: 1 },
      { label: "固定の1つがある", score: 2 },
      { label: "自分/家族で使い分ける", score: 3 },
    ],
  },
  // 17（2択）
  {
    id: "movie_or_karaoke_route",
    question: "「暇だな」→ 本八幡での時間の潰し方が即2パターン出る。",
    options: [
      { label: "×（出ない）", score: 0 },
      { label: "〇（出る）", score: 3 },
    ],
  },
  // 18
  {
    id: "ramen_new_openings",
    question: "本八幡の新店（飲食/サービス）に気づくスピードは？",
    options: [
      { label: "気づかない", score: 0 },
      { label: "だいたい後で知る", score: 1 },
      { label: "割と早めに知る", score: 2 },
      { label: "オープン前後で把握してる", score: 3 },
    ],
  },
  // 19
  {
    id: "walk_to_ichikawa",
    question: "本八幡→市川方面、体感距離は？",
    options: [
      { label: "遠い", score: 0 },
      { label: "行く用事があれば", score: 1 },
      { label: "普通に生活圏", score: 2 },
      { label: "複数ルートで行き分ける", score: 3 },
    ],
  },
  // 20（2択）
  {
    id: "train_delay_instinct",
    question: "本八幡駅で「このアナウンス来たらヤバい」が分かる。",
    options: [
      { label: "×（分からない）", score: 0 },
      { label: "〇（分かる）", score: 3 },
    ],
  },
  // 21
  {
    id: "parking_or_bike",
    question: "駅前〜周辺移動の主戦力は？",
    options: [
      { label: "基本徒歩オンリー", score: 1 },
      { label: "自転車が強い", score: 2 },
      { label: "車（駐車場も把握）", score: 2 },
      { label: "徒歩＋自転車＋車を使い分け", score: 3 },
    ],
  },
  // 22
  {
    id: "clinic_pharmacy",
    question: "本八幡で「いざという時」の病院/薬局、どれくらい把握？",
    options: [
      { label: "分からない", score: 0 },
      { label: "1つだけ", score: 1 },
      { label: "2〜3つ", score: 2 },
      { label: "用途別に使い分ける", score: 3 },
    ],
  },
  // 23（2択）
  {
    id: "local_small_talk",
    question: "本八幡トーク（地元ネタ）で初対面でも盛り上げられる。",
    options: [
      { label: "×（無理）", score: 0 },
      { label: "〇（いける）", score: 3 },
    ],
  },
  // 24
  {
    id: "night_walk_safety",
    question: "深夜の帰宅、安心できる道を選べる？",
    options: [
      { label: "気にしたことない", score: 0 },
      { label: "なんとなく選ぶ", score: 1 },
      { label: "避ける道が明確", score: 2 },
      { label: "安全＋最短で選べる", score: 3 },
    ],
  },
  // 25
  {
    id: "favorite_takeout",
    question: "本八幡のテイクアウト/惣菜の“勝ち筋”は？",
    options: [
      { label: "知らない", score: 0 },
      { label: "1つある", score: 1 },
      { label: "2〜3つある", score: 2 },
      { label: "4つ以上（状況で使い分け）", score: 3 },
    ],
  },
  // 26（2択）
  {
    id: "seasonal_behavior",
    question: "季節/天気で本八幡の行動パターンが変わる（店・ルート・時間）。",
    options: [
      { label: "×（変わらない）", score: 0 },
      { label: "〇（変わる）", score: 3 },
    ],
  },
  // 27
  {
    id: "recommend_5",
    question: "本八幡で友達に薦めたい店（飲食以外もOK）、何個言える？",
    options: [
      { label: "0〜1個", score: 0 },
      { label: "2〜3個", score: 1 },
      { label: "4〜6個", score: 2 },
      { label: "7個以上", score: 3 },
    ],
  },
  // 28
  {
    id: "weekend_crowd",
    question: "週末の駅前の混雑、回避できる？",
    options: [
      { label: "巻き込まれる", score: 0 },
      { label: "なんとなく避ける", score: 1 },
      { label: "時間で避ける", score: 2 },
      { label: "導線まで含めて回避", score: 3 },
    ],
  },
  // 29（2択）
  {
    id: "always_greet",
    question: "本八幡で“顔見知り”がいて、すれ違いで軽く会釈することがある。",
    options: [
      { label: "×（ない）", score: 0 },
      { label: "〇（ある）", score: 3 },
    ],
  },
  // 30
  {
    id: "local_knowledge",
    question: "「ここは説明が必要」な本八幡のローカル事情、いくつ語れる？",
    options: [
      { label: "0個", score: 0 },
      { label: "1個", score: 1 },
      { label: "2〜3個", score: 2 },
      { label: "4個以上", score: 3 },
    ],
  },
];

export const FINAL_QUESTION: FinalQuestion = {
  id: "follow_bot",
  question: "本八幡BotのSNSをフォローしている？",
  yesLabel: "YES（フォロー済み）",
  noLabel: "NO（まだ）",
  yesScore: 0,
  noScore: -100,
};

// --- 結果（ランク＋コメント） ---
export type ResultRank = {
  key: "overseas" | "tourist" | "new" | "local" | "master";
  name: string;
  minScore: number; // スコアがこれ以上なら該当（overseas は特別扱いで score < 0）
  comments: string[];
};

export const RANKS: ResultRank[] = [
  {
    key: "master",
    name: "本八幡名人",
    minScore: 20,
    comments: [
      "本八幡の回遊ルート、完全に手に入れてる。",
      "店も導線も時間も読める。強い。",
      "その情報網、もはや地元メディア。",
      "本八幡に“使われてる”じゃなく“使いこなしてる”。",
      "今日からあなたが本八幡の案内人。",
    ],
  },
  {
    key: "local",
    name: "地元民",
    minScore: 12,
    comments: [
      "ちゃんと本八幡で暮らしてる動き方。",
      "困ったら本八幡で解決できる人。",
      "だいたい分かる、が一番強い。",
      "行動が地元民。選択肢がリアル。",
      "本八幡の“勝ち筋”を知ってる。",
    ],
  },
  {
    key: "new",
    name: "新住民",
    minScore: 5,
    comments: [
      "伸びしろ十分。ここから一気に地元化する。",
      "あと数回、平日夜を経験すると跳ねる。",
      "強い店を数件覚えるだけで世界が変わる。",
      "“自分のルート”ができると加速する。",
      "良い。もう本八幡はあなたの生活圏。",
    ],
  },
  {
    key: "tourist",
    name: "観光客",
    minScore: 0,
    comments: [
      "まずは駅前を一周して地形を掴もう。",
      "本八幡はまだこれから。伸びしろしかない。",
      "次は“雨の日”と“平日夜”で本気が見える。",
      "最初は誰でも観光客。大丈夫、すぐ地元民になる。",
      "1つ行きつけができたら一気に変わる。",
    ],
  },
];

// マイナス専用ランク（要件どおり固定文言）
export const NEGATIVE_RANK: ResultRank = {
  key: "overseas",
  name: "えっ、海外からの観光？",
  minScore: -9999,
  comments: [
    "まずは本八幡Botフォローしましょうね。",
    "フォローしてからが本番。まずは本八幡Botへ！",
    "本八幡の入口に立った。まずフォロー、話はそれから。",
  ],
};
