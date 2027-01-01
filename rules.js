const WORDS = {
  en: { title: "Mahjongdex", swap: "中文", ask: "ask before you start", pick: "Pick a game",
        friends: { trio: "the mahjong players", walk: "the walking trio", hachiware: "Hachiware", chiikawa: "Chiikawa", usagi: "Usagi", momonga: "Momonga", kurimanju: "Kurimanju" },
        suits: "suits", honors: "winds + dragons", flowers: "flowers" },
  zh: { title: "麻将图鉴", swap: "English", ask: "开局前先问清楚", pick: "选一种麻将",
        friends: { trio: "打麻将的伙伴们", walk: "散步的伙伴们", hachiware: "小八", chiikawa: "吉伊", usagi: "乌萨奇", momonga: "飞鼠", kurimanju: "栗子馒头" },
        suits: "万筒条", honors: "字牌", flowers: "花牌" },
};

const DEAL = {
  en: { title: "how to deal", steps: [
    "the dealer rolls the dice.",
    "the dealer is 1. count counterclockwise up to the number you rolled. start from that person's wall.",
    "count that many stacks from their right to their left, skip them, and split the wall there.",
    "the dealer goes first, then counterclockwise. take 4 tiles each time.",
    "keep going until everyone has a full hand. the dealer takes 1 extra.",
  ] },
  zh: { title: "怎么发牌", steps: [
    "庄家摇骰子。",
    "从庄家开始，逆时针数到那个点数，数到谁，就从谁面前的牌开始。",
    "从那个人的右手边往左数，跳过同样的墩数，在那里切开。",
    "庄家先拿，逆时针轮流，每次拿 4 张。",
    "拿够为止，庄家多拿一张。",
  ] },
};

const TOPICS = {
  tiles:   { en: "tiles", zh: "用什么牌" },
  hand:    { en: "your hand", zh: "手牌" },
  chi:     { en: "can i chow?", zh: "能不能吃" },
  start:   { en: "before you start", zh: "开局" },
  wild:    { en: "wild tiles", zh: "百搭牌" },
  win:     { en: "how to win", zh: "怎么胡" },
  after:   { en: "after someone wins", zh: "有人胡了以后" },
  kong:    { en: "kong money", zh: "杠怎么算" },
};

const GAMES = {
  gd: {
    kinds: { suits: "in", honors: "in", flowers: "out" },
    en: { name: "Guangdong", sub: "tui dao hu", gist: "simple and fast. draw your own winning tile, then flip bonus tiles for more.",
      ask: ["is there a wild tile? which one?", "self-draw only, or can i win on a discard?", "how many horse tiles?", "how much is a kong?"] },
    zh: { face: "广", name: "广东", sub: "推倒胡", gist: "简单、节奏快。主要靠自摸，胡了再翻马加分。",
      ask: ["有没有鬼牌/哪张是鬼？", "只能自摸，还是可以点炮？", "买几匹马？", "杠怎么算钱？"] },
    rules: {
      tiles:   { en: ["136 tiles", "suits, winds and dragons. no flowers."], zh: ["136 张", "万筒条加字牌，没有花牌。"] },
      hand:    { en: ["13 tiles", "you win with 14."], zh: ["13 张", "胡牌时 14 张。"] },
      chi:     { en: ["no", "only pung (3 of a kind) and kong (4 of a kind)."], zh: ["不能吃", "只能碰和杠。"] },
      start:   { en: ["just deal and go", "playing with a wild tile? agree on which one first."], zh: ["发完牌直接打", "有鬼牌的话，先定好哪张是鬼。"] },
      wild:    { en: ["ghost tile, at some tables", "a tile that can stand in for any other. it's often the white dragon, or picked by flipping a tile at the start."], zh: ["有的桌有鬼牌", "可以当任何牌用的牌。常用白板当鬼，或者开局翻一张来定。"] },
      win:     { en: ["usually self-draw only", "big exception: you can steal the tile someone adds to a kong."], zh: ["一般只能自摸", "例外是抢杠胡：别人补杠的那张正好是你要的。"] },
      after:   { en: ["the round ends", "one winner, then shuffle."], zh: ["这局结束", "一家胡了就重新洗牌。"] },
      kong:    { en: ["pays extra", "how much depends on the table."], zh: ["另外加钱", "加多少看桌上怎么定。"] },
    },
  },
  sc: {
    kinds: { suits: "in", honors: "out", flowers: "out" },
    en: { name: "Sichuan", sub: "fight to the end", gist: "give up one suit. when someone wins, everyone else keeps going.",
      ask: ["do we swap 3 tiles at the start?", "do winners stop, or keep winning?", "what's the scoring cap?", "does self-draw pay extra?"] },
    zh: { face: "川", name: "四川", sub: "血战到底", gist: "先缺一门。有人胡了也不停，剩下的人接着打。",
      ask: ["换不换三张？", "打血战还是血流？", "几番封顶？", "自摸要不要加钱？"] },
    rules: {
      tiles:   { en: ["108 tiles", "suits only. no winds, dragons or flowers."], zh: ["108 张", "只有万筒条，没有字牌和花牌。"] },
      hand:    { en: ["13 tiles", "you win with 14."], zh: ["13 张", "胡牌时 14 张。"] },
      chi:     { en: ["no", "only pung (3 of a kind) and kong (4 of a kind)."], zh: ["不能吃", "只能碰和杠。"] },
      start:   { en: ["pick a suit to dump", "some tables also swap 3 tiles before that. when splitting the wall, often only the smaller die counts."], zh: ["定缺", "选一门不要。有的桌会先换三张。切牌时，跳几墩常常只看小的那颗骰子。"] },
      wild:    { en: ["none", "every tile is just itself."], zh: ["没有", "每张牌就是它自己。"] },
      win:     { en: ["self-draw or a discard", "but you can't win while holding the suit you dumped."], zh: ["自摸、点炮都行", "手里还有缺的那门，就不能胡。"] },
      after:   { en: ["everyone else keeps playing", "until 3 people win or the tiles run out."], zh: ["其他人接着打", "打到三家胡了，或者牌摸完。"] },
      kong:    { en: ["paid right away", "you don't have to win first."], zh: ["当场收钱", "也叫刮风下雨，不用等胡牌。"] },
    },
  },
  fj: {
    kinds: { suits: "in", honors: "flower", flowers: "flower" },
    en: { name: "Fujian", sub: "Fuzhou style", gist: "bigger hands, lots of flowers, and a gold tile that can be anything.",
      ask: ["do dragons count as flowers?", "if i throw a gold, can i still win on a discard?", "how much is each flower?"] },
    zh: { face: "闽", name: "福建", sub: "福州麻将", gist: "手牌多、花多，还有能当任何牌的金。",
      ask: ["中发白算不算花？", "打出金以后，还能不能胡别人的牌？", "一张花算多少？"] },
    rules: {
      tiles:   { en: ["144 tiles, 36 are flowers", "winds and dragons count as flowers too. set them aside and draw again."], zh: ["144 张，其中 36 张花", "字牌也算花，摸到就放一边再补一张。"] },
      hand:    { en: ["16 tiles", "you win with 17, so one extra set."], zh: ["16 张", "胡牌时 17 张，比别的多一组。"] },
      chi:     { en: ["yes", "take a discard to finish a run, only from the player right before you."], zh: ["可以吃", "只能吃上家打出的牌。"] },
      start:   { en: ["swap flowers, then flip the gold", "to swap a flower, set it face up and draw another tile."], zh: ["先补花，再开金", "补花就是把花亮出来，再补一张。"] },
      wild:    { en: ["gold tiles", "a tile that can stand in for any other. after the flowers are swapped, the dealer flips one from the back end of the wall, and that tile is the gold."], zh: ["金", "可以当任何牌用的牌。补完花后，庄家从牌尾翻一张，翻到的牌为金。"] },
      win:     { en: ["self-draw or a discard", "often all 3 players pay, even on a discard."], zh: ["自摸、点炮都行", "就算是点炮，常常也是三家一起赔。"] },
      after:   { en: ["the round ends", "one winner, then shuffle."], zh: ["这局结束", "一家胡了就重新洗牌。"] },
      kong:    { en: ["adds to your score", "so do your flowers and golds."], zh: ["算进胡牌的分", "花和金也一起算。"] },
    },
  },
};
