const apps = [
  {
    slug: 'pitawari', category: 'life',
    ja: ['ピタワリ', '明細ごとの割り勘', '割り勘、ぴたっと。'],
    en: ['Pitawari', 'Split the bill by line item', 'Split it, to the last unit.']
  },
  {
    slug: 'koyomaru', category: 'life',
    ja: ['こよまる', '月間カレンダー', '毎日の予定を、|もっと見やすく。'],
    en: ['Koyomaru', 'A monthly calendar', 'Your days, easier to see.']
  },
  {
    slug: 'michiaruki', category: 'outings',
    ja: ['未知あるき', '散歩の記録アプリ', '知らない道を、歩きにいこう。'],
    en: ['MichiAruki – New Paths', 'Walk tracking', 'Walk somewhere new.']
  },
  {
    slug: 'kajidori', category: 'life',
    ja: ['カジドリ', '家事分担アプリ', '家事を分けて、時間でまわす。'],
    en: ['Kajidori', 'A chore-splitting app', 'Split the chores, run them by time.']
  },
  {
    slug: 'ichinichiichizen', category: 'records',
    ja: ['一日一善', '1日ひとつの善行日記', '毎日一つ、世界を少し良くする'],
    en: ['One Good Deed', 'A one-a-day good deed diary', 'One a day, and the world gets a little better.']
  },
  {
    slug: 'asalog', category: 'records',
    ja: ['朝ログ', '毎朝の目覚めの記録', '毎朝5秒。|目覚めの良さを記録しよう。'],
    en: ['AsaLog', 'A log of how you wake up', 'Five seconds each morning. Log how well you woke up.']
  },
  {
    slug: 'reeddiary', category: 'tools',
    ja: ['リード日記', 'ダブルリードの管理', '本番の成功は、|リード管理から。'],
    en: ['Reed Diary', 'A diary for double reeds', 'A good performance starts with good reeds.']
  },
  {
    slug: 'tastock', category: 'life',
    ja: ['TASTOCK', '珍しい調味料の記録', 'いつもの料理に、|まだ知らない味を。'],
    en: ['TASTOCK', 'A record of unusual seasonings', "Bring a flavor you don't know yet to everyday cooking."]
  },
  {
    slug: 'ai-noritsugi', category: 'tools',
    ja: ['AIノリツギ', 'AI間のコンテキスト引き継ぎ', '次のAIへ、|コンテキストを乗り継ごう。'],
    en: ['AI Noritsugi - AI Transfer', 'Carry context between AIs', 'Pass context to the next AI.']
  },
  {
    slug: 'omoimekuri', category: 'records',
    ja: ['おもいめくり', '写真テーマの日めくり', '大切な一枚が、|今日のあなたに会いにくる。'],
    en: ['OmoiMekuri', 'A daily photo from a theme you choose', 'The photo that matters, comes to find you today.']
  },
  {
    slug: 'oshimachi', category: 'outings',
    ja: ['推し街さがし', '住みたい街さがしの記録', '住みたいほど好きな街を、|自分でさがそう。'],
    en: ['OshiMachi', 'Rating towns you might live in', 'Find the town you’d call home.']
  },
  {
    slug: 'fukumeguri', category: 'outings',
    ja: ['服メグリ', '服屋めぐりの記録', '好きな店を、めぐりにいこう。'],
    en: ['FukuMeguri', 'Shop-hopping journal', 'Go visit the shops you love.']
  },
  {
    slug: 'osoujiaizu', category: 'life', comingSoon: true,
    ja: ['おそうじ合図', '掃除の周期リマインダー', '掃除する日を、覚えておかなくていい。'],
    en: ['OsoujiAizu', 'A cleaning-cycle reminder', "You don't have to remember cleaning days."]
  },
  {
    slug: 'ainokori', category: 'tools', comingSoon: true,
    ja: ['AINOKORI', 'AI開発ツールの|残量管理', 'AIの残りを、ひと目で。'],
    en: ['AINOKORI', 'AI coding usage monitor', 'See what your AI has left.']
  },
  {
    slug: 'dopakin', category: 'records', comingSoon: true,
    ja: ['ドパキン', 'SNS・動画のアプリロック', '決めた時間は、もう開けない。'],
    en: ['Dopakin', 'App lock for social and video apps', 'Locked until the time you set.']
  },
  {
    slug: 'mezawake', category: 'life', comingSoon: true,
    ja: ['メザワケ', '出社・在宅・学校の|目覚まし時計', '明日の予定に、|ぴったりの目覚まし。'],
    en: ['Mezawake', 'Alarms for work and school days', 'The right alarm for tomorrow.']
  },
  {
    slug: 'yumitecho', category: 'records', comingSoon: true,
    ja: ['弓手帳', '弓道の的中・矢所の記録', '一射と気づきを、|ひとつの手帳に。'],
    en: ['Yumitecho', 'Kyudo notebook', 'Every arrow and every insight, in one notebook.']
  },
  {
    slug: 'bokinote', category: 'tools', comingSoon: true,
    ja: ['簿記ノート', '仕訳を解くためのノート', '紙の問題集、|スマホで仕訳。'],
    en: ['Bokinote', 'A notepad for journal entries', 'Paper workbook, entries on your phone.']
  }
];

module.exports = { apps };
