// 1行が1本のアプリ。配信中の中の並びは、この配列の順（推したい順）。
// ja / en は [アプリ名, 説明句, キャッチコピー]。画面に出すのは名前と説明句だけで、コピーは検索にだけ使う。
// 説明句の「|」は、狭い画面で改行してよい位置。画面には出ない。
const apps = [
  {
    slug: 'pitawari', category: 'life',
    ja: ['ピタワリ', '明細ごとの割り勘', '割り勘、ぴたっと。'],
    en: ['Pitawari', 'Itemized bill splitting', 'Split it, to the last unit.']
  },
  {
    slug: 'koyomaru', category: 'life',
    ja: ['こよまる', '月間カレンダー', '毎日の予定を、もっと見やすく。'],
    en: ['Koyomaru', 'Monthly calendar', 'Your days, easier to see.']
  },
  {
    slug: 'michiaruki', category: 'outings',
    ja: ['未知あるき', '散歩の記録', '知らない道を、歩きにいこう。'],
    en: ['MichiAruki', 'Walk tracking', 'Walk somewhere new.']
  },
  {
    slug: 'kajidori', category: 'life',
    ja: ['カジドリ', '家事の分担', '家事を分けて、時間でまわす。'],
    en: ['Kajidori', 'Chore splitting', 'Split the chores, run them by time.']
  },
  {
    slug: 'ichinichiichizen', category: 'records',
    ja: ['一日一善', '善行日記', '毎日一つ、世界を少し良くする'],
    en: ['One Good Deed', 'Good deed diary', 'One a day, and the world gets a little better.']
  },
  {
    slug: 'asalog', category: 'records',
    ja: ['朝ログ', '目覚めの記録', '毎朝5秒。目覚めの良さを記録しよう。'],
    en: ['AsaLog', 'Wake-up log', 'Five seconds each morning. Log how well you woke up.']
  },
  {
    slug: 'reeddiary', category: 'tools',
    ja: ['リード日記', 'ダブルリードの管理', '本番の成功は、リード管理から。'],
    en: ['Reed Diary', 'Double reed log', 'A good performance starts with good reeds.']
  },
  {
    slug: 'tastock', category: 'life',
    ja: ['TASTOCK', '珍しい調味料の記録', 'いつもの料理に、まだ知らない味を。'],
    en: ['TASTOCK', 'Unusual seasoning log', "Bring a flavor you don't know yet to everyday cooking."]
  },
  {
    slug: 'ai-noritsugi', category: 'tools',
    ja: ['AIノリツギ', 'AI間のコンテキスト引き継ぎ', '次のAIへ、コンテキストを乗り継ごう。'],
    en: ['AI Noritsugi', 'Context handoff between AIs', 'Pass context to the next AI.']
  },
  {
    slug: 'omoimekuri', category: 'records',
    ja: ['おもいめくり', '写真の日めくり', '大切な一枚が、今日のあなたに会いにくる。'],
    en: ['OmoiMekuri', 'Daily photo from your collection', 'The photo that matters comes to find you today.']
  },
  {
    slug: 'oshimachi', category: 'outings',
    ja: ['推し街さがし', '住みたい街の記録', '住みたいほど好きな街を、自分でさがそう。'],
    en: ['OshiMachi', 'Ratings for towns to live in', 'Find the town you’d call home.']
  },
  {
    slug: 'fukumeguri', category: 'outings',
    ja: ['服メグリ', '服屋めぐりの記録', '好きな店を、めぐりにいこう。'],
    en: ['FukuMeguri', 'Clothing shop journal', 'Go visit the shops you love.']
  },
  {
    slug: 'osoujiaizu', category: 'life', comingSoon: true,
    ja: ['おそうじ合図', '掃除のリマインダー', '掃除する日を、覚えておかなくていい。'],
    en: ['OsoujiAizu', 'Cleaning reminders', "You don't have to remember cleaning days."]
  },
  {
    slug: 'ainokori', category: 'tools', comingSoon: true,
    ja: ['AINOKORI', 'AI開発ツールの|残量確認', 'AIの残りを、ひと目で。'],
    en: ['AINOKORI', 'AI coding usage monitor', 'See what your AI has left.']
  },
  {
    slug: 'dopakin', category: 'records', comingSoon: true,
    ja: ['ドパキン', 'SNS・動画のアプリロック', '決めた時間は、もう開けない。'],
    en: ['Dopakin', 'App lock for social and video apps', 'Locked until the time you set.']
  },
  {
    slug: 'mezawake', category: 'life', comingSoon: true,
    ja: ['メザワケ', '出社・在宅・学校の|目覚まし時計', '明日の予定に、ぴったりの目覚まし。'],
    en: ['Mezawake', 'Alarms for work and school days', 'The right alarm for tomorrow.']
  },
  {
    slug: 'yumitecho', category: 'tools', comingSoon: true,
    ja: ['弓手帳', '弓道の的中・矢所の記録', '一射と気づきを、ひとつの手帳に。'],
    en: ['Yumitecho', 'Japanese archery notebook', 'Every arrow and every insight, in one notebook.']
  },
  {
    slug: 'bokinote', category: 'tools', comingSoon: true,
    ja: ['簿記ノート', '仕訳を解くノート', '紙の問題集、スマホで仕訳。'],
    en: ['Bokinote', 'Notepad for bookkeeping practice', 'Paper workbook, entries on your phone.']
  },
  {
    slug: 'hoshiokuri', category: 'life', comingSoon: true,
    ja: ['ほしおくり', '写真つきの|ウィッシュリスト', 'ほしいものを、ひとつの場所に。'],
    en: ['Hoshiokuri', 'Wishlist with photos', 'The things you want, in one place.']
  }
];

module.exports = { apps };
