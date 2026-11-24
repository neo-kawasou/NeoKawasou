// サイト全体で使う設定。ここを書き換えれば全ページに反映される

const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

export const LOGO = img('ロゴ.jpg')

export const SNS = {
  instagram: { label: 'Instagram', handle: '@neo_kawasou', href: 'https://www.instagram.com/neo_kawasou' },
  x: { label: 'X', handle: '@kawaso_geki', href: 'https://x.com/kawaso_geki' },
}

// お問い合わせフォームのURL（決まったらここに入れる。空の間はお問い合わせページへ移動）
export const CONTACT_FORM_URL = ''

// お問い合わせ先のメールアドレス（お問い合わせページのフォームもここ宛てにメールを作る）
export const CONTACT_EMAIL = 'neokawasou@gmail.com'

// お問い合わせの種類（フォームで選ぶもの）
export const CONTACT_TYPES = ['公演・チケットについて', 'ネオ・カワソウについて', 'その他']

// スマホメニューの下に出す、今の公演へのボタン
export const CURRENT_STAGE_LABEL = '第三回公演『THE BEDTIME STORIES』'

// ネオ・カワソウについて（トップページと紹介ページで使う）
export const ABOUT_TEXT = '2025年9月に結成された、とある高校演劇部のOG・OBを主軸に構成された演劇集団'

// スライド（上から順に表示）
export type Slide = {
  title: string
  image: string
  page?: 'next' // サイト内のページへ
  href?: string // 外部サイトへ
}

export const SLIDES: Slide[] = [
  { title: '第三回公演 THE BEDTIME STORIES', image: img('第三回公演スライド.png'), page: 'next' },
  { title: 'Instagram', image: img('インスタスライド.png'), href: SNS.instagram.href },
  { title: 'X', image: img('Xスライド.png'), href: SNS.x.href },
]

// 演目1つ分（credit：作・演出など／text：紹介文。どちらも省略できる）
export type Program = {
  title: string
  credit?: string
  text?: string
}

// 第一回公演の演目（これまでの公演の詳細に出る。作品が複数あれば { } を足す）
export const FIRST_STAGE_PROGRAMS: Program[] = [
  {
    title: '吾妻照美のタイムマシン',
    text: [
      '十歳だった友人が、今、高校生になって目の前にいる。',
      '「未来から来たの。貴方に会うために」',
      'そう言って笑う彼女は、自分が手に入れたタイムマシンについて語り始める。',
    ].join('\n'),
  },
    {
    title: '貯水槽のマーメイド',
    text: [
      '山奥にある薄汚れた貯水槽。',
      '暗い水の中から、幼い女の子が現れる。',
      '「ねぇ、キスってしたことある？」',
      '意味不明の質問を投げ掛けてきた彼女は、自分は人魚なのだという。',
    ].join('\n'),
  },
    {
    title: '七日間の勉強合宿～オビカの場合～',
    text: [
      'お姫様が眠りから目を覚ますと、そこは見知らぬ部屋。',
      '召使兼家庭教師の青年曰く国王に口答えした罰として補習授業が始まるのだという。',
      'でも、この勉強合宿……何か変！？',
    ].join('\n'),
  },
]

// 第二回公演の演目（次回公演ページと、これまでの公演の詳細の両方に出る）
// 改行したいところで区切って、1行ずつ書く
export const SECOND_STAGE_PROGRAMS: Program[] = [
  {
    title: '演劇部へようこそ！',
    // 改行したいところで区切って、1行ずつ書く
    text: [
      '華のある演技をする美鳥。',
      '創造的な演技をする文歌。',
      'とある演劇部で、二人の役者が主役争いをしている。',
      'そんな折、脚本家志望の斉藤が入部し、配役の決定権が彼女に委ねられる。',
      '「お芝居ゲームで決着をつけましょう。ルールは簡単！芝居で人を騙せた方が勝ち」',
      '斉藤の提案に乗る二人。今ここに、熱い演劇バトルの火蓋が切って落とされる！',
    ].join('\n'),
  },
  { title: '「『夢』三部作」文芸俱楽部活動報告五月号より', 
    text: ['これは、文芸倶楽部の活動報告記録。' ,
      '「彼女は何故、同じ本を一か月も読んでいるんだろう？」',
      '同じクラスの女子生徒が「夢」という題の本をずっと読み続けていることに、疑問を抱いていた市村。',
      '理由が思い付かず、他の部員に意見を求めるが……',
      '「じゃあ、その理由を想像して、みんなで小説を書くのはどうですか？」',
      'と、話は想定外の方向に。果たして、三人はどんな「夢」を創り出すのか______',
    ].join('\n'),
  },
]

export const THIRD_STAGE_PROGRAMS: Program[] = [
  { title: '演目のタイトル', text: 'あらすじ' },
]


// これまでの公演（新しい公演はいちばん下に足す）
export type StageStatus = '終演' | '上演予定' | '準備中'

export type Stage = {
  no: number
  title: string // カードに出すタイトル
  subtitle?: string // タイトルの下に小さく出す（読みがななど）
  status: StageStatus
  info: string // 時期や会場など、カードのタイトルの下に出す1行
  image?: string // 公演写真・キービジュアル（なければ仮の枠）
  page?: 'next' // 詳細の小窓に「公演ページへ」ボタンを出す

  // ↓ カードを押したときに開く詳細（準備中の公演は詳細なし）
  genre?: string // 「朗読劇」など、タイトルの上に小さく出す
  name?: string // 詳細でのタイトル（なければ title を使う）
  date?: string
  venue?: string
  cast?: string
  story?: string
  programs?: Program[] // 演目（あらすじの代わりに、作品ごとに並べる）。空 [] なら「COMING SOON」
  gallery?: string[] // 公演写真（何枚でも）
}

export const STAGES: Stage[] = [
  {
    no: 1,
    title: '朗読劇『三つの秘密とその真実』',
    status: '終演',
    info: '2026.03 / あなたの店グループ 最上階イベントホール',
    image: img('第一回公演.png'),
    genre: '朗読劇',
    name: '三つの秘密とその真実',
    date: '2026年3月8日（日）',
    venue: 'あなたの店グループ 最上階イベントホール',
    programs: FIRST_STAGE_PROGRAMS,
    gallery: [],
  },
  {
    no: 2,
    title: '放課後クリエイタァズ',
    status: '終演',
    info: '2026.11 / JOY JOY THEATER',
    image: img('第二回公演.png'),
    date: '2026年11月21日（土）〜 22日（日）',
    venue: 'JOY JOY THEATER',
    programs: SECOND_STAGE_PROGRAMS,
    gallery: [],
  },
  {
    no: 3,
    title: 'THE BEDTIME STORIES',
    subtitle: '-ザ・ベッドタイム・ストーリーズ-',
    status: '上演予定',
    info: '2027.03 / 北池袋新生館シアター',
    image: img('第三回公演.png'),
    page: 'next',
    date: '2027年3月28日（日）15:00',
    venue: '北池袋新生館シアター',
    programs: [], // 演目が決まるまでは空 [] にしておくと「COMING SOON」と表示される
    gallery: [],
  },
]

// 次回公演ページの中身（[ ] の部分は決まったら書き換える）
export const NEXT_STAGE = {
  label: 'ネオ・カワソウ 第三回公演', // タイトル上のハンコ風ラベル
  labelShort: '第三回公演', // スマホ用
  titleLines: ['THE BEDTIME', 'STORIES'], // 2行目に色の帯がつく
  subtitle: '-ザ・ベッドタイム・ストーリーズ-', // タイトルの下に小さく出す（空 '' なら出さない）
  date: '2027年 3月28日（日）15:00',
  dateShort: '2027.3.28（日）15:00', // スマホ用
  venue: '北池袋新生館シアター',
  // 料金（タイムテーブルの下の「料金」の欄に並ぶ。不要なら [] にする）
  prices: [
    { name: '一般', price: '2,500円' },
    { name: '応援チケット', price: '3,000円' },
    { name: 'U-22', price: '2,000円' },
    { name: '演劇祭リピーター', price: '1,000円' },
  ],
  keyVisual: img('第三回公演.png'),
  ticketUrl: '', // チケット予約フォームのURL（空の間はボタンが「準備中」になる）

  // 演目（決まるまでは空 [] にしておくと「COMING SOON」と表示される）
  programs: [] as Program[],

  // タイムテーブル（1日目は黒、2日目は赤）
  schedule: [{ date: '3.28', weekday: '日曜日', short: '日', times: ['開演 15:00'] }],
  doorsOpen: '開場時間は決まり次第お知らせします',
  duration: '上演時間：ネオ・カワソウの上演は30分程度（予定）',

  // 特典（応援チケット）。内容が決まったら書く。表示したくないときは null
  perk: null as {
    name: string
    lead: string
    items: { name: string; price: string; note?: string; image?: string }[]
    set: { name: string; price: string; note: string } | null
    howTo: string
  } | null,

  access: {
    name: '北池袋新生館シアター',
    address: '東京都豊島区池袋本町1-37-8 中村ビル2F',
    station: ['◎北池袋駅より徒歩1分', '◎板橋駅より徒歩10分'].join('\n'),
    // Googleマップで検索する言葉（住所にすると正確）
    mapQuery: '東京都豊島区池袋本町1-37-8',
  },

  // ご来場のみなさまへ（[文字](URL) と書くとリンクになる）
  notes: [
    '本公演は「名前のない演劇祭E」での、他団体との合同出演です。',
    'ネオ・カワソウの上演は30分程度です。',
    '演劇祭については、[「名前のない演劇祭」公式サイト](https://www.namaehanaigekidan.com/)をご確認ください。',
  ],
}

// よくあるご質問（お問い合わせページ。[ ] の部分は決まったら書き換える）
// a の中で改行したいときは、演目と同じく [ ].join('\n') の形で書く
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'チケットはどうやって予約できますか？',
    // 次回公演の設定（NEXT_STAGE）から自動で作る：予約フォームがあれば「こちら」がリンクになる
    a: NEXT_STAGE.ticketUrl
      ? `公演ごとのチケット注文フォームからご予約いただけます。${NEXT_STAGE.labelShort}のフォームは[こちら](${NEXT_STAGE.ticketUrl})から。`
      : `公演ごとのチケット注文フォームからご予約いただけます。${NEXT_STAGE.labelShort}の予約受付は、決まり次第お知らせします。`,
  },
  {
    q: '料金はいくらですか？',
    // 次回公演の料金（NEXT_STAGE.prices）から自動で作る
    a:
      NEXT_STAGE.prices.length > 0
        ? [`${NEXT_STAGE.labelShort}の料金は次のとおりです。`, ...NEXT_STAGE.prices.map((p) => `・${p.name}　${p.price}`)].join('\n')
        : `${NEXT_STAGE.labelShort}の料金は、決まり次第お知らせします。`,
  },
  // {
  //   q: '応援チケットの支払い方法は？',
  //   a: '当日、現地で現金でお支払いいただく形になります。オンライン決済はございません。',
  // },
]
