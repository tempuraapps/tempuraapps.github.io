const fs = require('fs');
const path = require('path');
const { apps: rawApps } = require('./apps-data');
// 配信中 → 近日公開の安定ソート。comingSoon を外したアプリは自動で配信中グループに入る。
// 配信中の中の並びは apps-data.js の配列順（推したい順）。
const apps = [...rawApps.filter((app) => !app.comingSoon), ...rawApps.filter((app) => app.comingSoon)];

const root = path.resolve(__dirname, '..');
// 「|」は日本語の文節の境目（apps-data.js）。見出し・検索・読み上げでは除き、一覧の表示だけ <wbr> にする。
const plain = (value) => String(value).replace(/\|/g, '');
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const MAIL = 'tempuraapps.support@gmail.com';
const pages = {
  ja: {
    output: 'index.html', prefix: './', lang: 'ja', alternate: './en/',
    title: 'TempuraApps — 毎日がちょっと便利に、楽しくなる iPhone アプリ',
    description: '毎日がちょっと便利に、楽しくなるようなアプリをつくっています。',
    ogLocale: 'ja_JP', ogAlt: 'en_US', ogAltText: 'TempuraApps のブランドバナー',
    apps: 'アプリ', contact: '連絡先', language: 'English', navLabel: 'サイト内リンク',
    heroTitle: ['TempuraApps の', 'iPhone アプリ'],
    catalogTitle: 'アプリ一覧',
    search: 'アプリを検索', searchLabel: 'アプリを検索', count: '{count} 件のアプリ', countSingular: '{count} 件のアプリ', countBreakdown: '（配信中 {live}・近日公開 {soon}）', countAllSoon: '（すべて近日公開）', comingSoon: '近日公開', groupLive: '配信中', groupSoon: '近日公開', groupCount: '{count}',
    categories: [['all', 'すべて'], ['life', '暮らし'], ['records', '記録・習慣'], ['outings', 'おでかけ'], ['tools', 'ツール・趣味']],
    categoryLabel: 'カテゴリで絞り込む', moreCategories: '次のカテゴリ',
    noResults: '条件に合うアプリが見つかりませんでした。', reset: '絞り込みをリセット',
    skip: 'アプリ一覧へ移動',
    policies: 'プライバシーポリシー', policyLabel: 'アプリごとのプライバシーポリシー',
    privacy: 'privacy.html',
    social: [['https://x.com/TempuraApps', 'X'], ['https://www.instagram.com/tempuraapps/', 'Instagram'], ['https://www.facebook.com/profile.php?id=61592551509905', 'Facebook']]
  },
  en: {
    output: 'en/index.html', prefix: '../', lang: 'en', alternate: '../',
    title: 'TempuraApps — iPhone apps that make every day a little easier',
    description: 'We make iPhone apps that make every day a little easier and a little more fun.',
    ogLocale: 'en_US', ogAlt: 'ja_JP', ogAltText: 'TempuraApps brand banner',
    apps: 'Apps', contact: 'Contact', language: '日本語', navLabel: 'Site links',
    heroTitle: ['iPhone apps', 'by TempuraApps'],
    catalogTitle: 'All apps',
    search: 'Search apps', searchLabel: 'Search apps', count: '{count} apps', countSingular: '{count} app', countBreakdown: ' ({live} available, {soon} coming soon)', countAllSoon: ' (all coming soon)', comingSoon: 'Coming soon', groupLive: 'Available now', groupSoon: 'Coming soon', groupCount: '({count})',
    categories: [['all', 'All'], ['life', 'Everyday life'], ['records', 'Records & habits'], ['outings', 'Outings'], ['tools', 'Tools & hobbies']],
    categoryLabel: 'Filter by category', moreCategories: 'More categories',
    noResults: 'No apps match those filters.', reset: 'Reset filters',
    skip: 'Skip to apps',
    policies: 'Privacy policies', policyLabel: 'Privacy policy for each app',
    privacy: 'en/privacy.html',
    social: [['https://x.com/TempuraApps', 'X'], ['https://www.instagram.com/tempuraapps/', 'Instagram'], ['https://www.facebook.com/profile.php?id=61592551509905', 'Facebook']]
  }
};

const liveApps = apps.filter((app) => !app.comingSoon);
const soonApps = apps.filter((app) => app.comingSoon);

function categoryName(page, category) { return page.categories.find(([id]) => id === category)[1]; }
function appLink(page, app) { return `${page.prefix}${app.slug}/${page.lang === 'en' ? 'en/' : ''}`; }
function phraseHtml(value) {
  const parts = String(value).split('|');
  if (parts.length === 1) return esc(value);
  return parts.map((part) => `<span class="nowrap">${esc(part)}</span>`).join('<wbr>');
}
function card(page, app, featured) {
  const [name, eyebrow, tagline] = app[page.lang].map(plain);
  const [, eyebrowRaw, taglineRaw] = app[page.lang];
  // 検索は日英どちらの語でも当たるようにする（日本語ページで "Pitawari" と打っても出る）。
  const other = app[page.lang === 'ja' ? 'en' : 'ja'];
  const search = `${name} ${eyebrow} ${tagline} ${other.map(plain).join(' ')} ${categoryName(page, app.category)}${app.comingSoon ? ` ${page.comingSoon}` : ''}`;
  const size = featured ? 88 : 56;
  // 注目行の1本だけは遅延読み込みにしない（最初の画面に入る）。
  const icon = `<img class="card-icon" src="${page.prefix}${app.slug}/icon-180.png" width="${size}" height="${size}" alt="" ${featured ? '' : 'loading="lazy" '}decoding="async">`;
  // 並びは「説明句 → アプリ名 → 一言」。説明句は用途そのもので、名前だけでは何のアプリか分からない。
  // 公開状態はグループ見出し（配信中／近日公開）が示す。読み上げ名は説明句とアプリ名にする。
  const label = `${eyebrow}${page.lang === 'ja' ? '、' : ', '}${name}`;
  return `<li class="card${featured ? ' card--featured' : ''}" data-category="${app.category}"${app.comingSoon ? ' data-soon="true"' : ''} data-search="${esc(search)}"><a href="${appLink(page, app)}" aria-label="${esc(label)}">${icon}<div class="card-copy"><p class="app-eyebrow">${phraseHtml(eyebrowRaw)}</p><h3>${esc(name)}</h3><p class="tagline">${phraseHtml(taglineRaw)}</p></div></a></li>`;
}
function group(page, id, title, list, featuredFirst) {
  if (!list.length) return '';
  return `<div class="card-group" data-group><p class="group-title" id="group-${id}"><span class="group-label">${esc(title)}</span> <span class="group-count" data-group-count data-template="${esc(page.groupCount)}">${page.groupCount.replace('{count}', list.length)}</span></p><ul class="cards" role="list" aria-labelledby="group-${id}">${list.map((app, index) => card(page, app, featuredFirst && index === 0)).join('')}</ul></div>`;
}
function socialLinks(page) { return page.social.map(([href, label]) => `<a href="${href}" rel="me noopener" target="_blank">${esc(label)}</a>`).join(''); }
function policyLinks(page) { return apps.map((app) => `<a href="${page.prefix}${app.slug}/${page.privacy}">${esc(plain(app[page.lang][0]))}</a>`).join(''); }
// 日本語の紹介文は最後の文節（つくっています。）を1つにまとめ、語の途中で切らない。
function footDesc(page) { const text = esc(page.description); return page.lang === 'ja' ? text.replace('つくっています。', '<wbr><span class="nowrap">つくっています。</span>') : text; }

// ヒーロー見出しは屋号だけを置く。何をつくっているかは、下の本数と一覧で見せる（2026-12-24 ユーザー決定）。
function heroHtml(page) {
  return page.heroTitle.map((part) => `<span class="nowrap">${esc(part)}</span>`).join(' ');
}
// 文の境目だけで折り返せるよう、1文ずつ .nowrap にする。
function heroNote(page) {
  const live = liveApps.length;
  const soon = soonApps.length;
  let sentences;
  if (page.lang === 'ja') sentences = [live ? `配信中${live}本。` : '', soon ? `近日公開${soon}本。` : ''];
  else sentences = [live ? `${live} available now.` : '', soon ? `${soon} coming soon.` : ''];
  return sentences.filter(Boolean).map((text) => `<span class="nowrap">${esc(text)}</span>`).join(page.lang === 'ja' ? '<wbr>' : ' ');
}
function render(page) {
  const filters = page.categories.map(([id, label], index) => `<button class="filter" type="button" data-category="${id}" aria-pressed="${index === 0}"><span class="filter-label">${esc(label)}</span></button>`).join('');
  const liveCount = liveApps.length;
  const soonCount = soonApps.length;
  // catalog.js の update() と同じ条件で組む（総数1本は単数、配信中0本なら「すべて近日公開」）。
  const initialCount = (apps.length === 1 ? page.countSingular : page.count).replace('{count}', apps.length)
    + (soonCount && liveCount ? page.countBreakdown.replace('{live}', liveCount).replace('{soon}', soonCount) : soonCount ? page.countAllSoon : '');
  return `<!doctype html>
<html lang="${page.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="theme-color" content="#f6f8f7" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#181d1b" media="(prefers-color-scheme: dark)">
  <link rel="canonical" href="https://tempuraapps.github.io/${page.lang === 'en' ? 'en/' : ''}">
  <link rel="alternate" hreflang="ja" href="https://tempuraapps.github.io/">
  <link rel="alternate" hreflang="en" href="https://tempuraapps.github.io/en/">
  <link rel="alternate" hreflang="x-default" href="https://tempuraapps.github.io/">
  <link rel="icon" type="image/png" sizes="64x64" href="${page.prefix}icon-64.png">
  <link rel="apple-touch-icon" href="${page.prefix}icon-180.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TempuraApps">
  <meta property="og:locale" content="${page.ogLocale}">
  <meta property="og:locale:alternate" content="${page.ogAlt}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="https://tempuraapps.github.io/${page.lang === 'en' ? 'en/' : ''}">
  <meta property="og:image" content="https://tempuraapps.github.io/ogp.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="480">
  <meta property="og:image:alt" content="${page.ogAltText}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="${page.prefix}assets/catalog.css">
</head>
<body>
  <a class="skip" href="#apps">${page.skip}</a>
  <header class="site-head"><div class="wrap head-inner"><a class="brand" href="./"><img src="${page.prefix}icon-64.png" width="32" height="32" alt="">TempuraApps</a><nav class="head-nav" aria-label="${page.navLabel}"><a href="#apps">${page.apps}</a><a href="#links">${page.contact}</a><a href="${page.alternate}" lang="${page.lang === 'ja' ? 'en' : 'ja'}" hreflang="${page.lang === 'ja' ? 'en' : 'ja'}">${page.language}</a></nav></div></header>
  <main>
    <section class="hero"><div class="wrap"><h1>${heroHtml(page)}</h1>${heroNote(page) ? `<p class="hero-note">${heroNote(page)}</p>` : ''}</div></section>
    <section class="catalogue" id="apps" aria-labelledby="apps-title"><div class="wrap"><h2 class="sr-only" id="apps-title">${page.catalogTitle}</h2><div class="filters"><label class="search-field"><span class="sr-only">${page.searchLabel}</span><input class="search" data-search type="search" placeholder="${page.search}" aria-label="${page.searchLabel}" autocomplete="off"></label><div class="filter-scroller"><div class="filter-row" role="group" aria-label="${page.categoryLabel}">${filters}</div><button class="filter-next" type="button" data-filter-next aria-label="${page.moreCategories}" hidden></button></div></div><p class="result-count" data-result-count data-template="${esc(page.count)}" data-singular-template="${esc(page.countSingular)}" data-breakdown-template="${esc(page.countBreakdown)}" data-all-soon-template="${esc(page.countAllSoon)}" role="status" aria-live="polite">${initialCount}</p><div class="groups">${group(page, 'live', page.groupLive, liveApps, true)}${group(page, 'soon', page.groupSoon, soonApps, false)}</div><div class="empty is-hidden" data-empty><p>${page.noResults}</p><button class="reset" type="button" data-reset>${page.reset}</button></div></div></section>
  </main>
  <footer class="site-foot" id="links"><div class="wrap"><div class="foot-row"><div class="foot-about"><p class="foot-brand"><img src="${page.prefix}icon-64.png" width="32" height="32" alt=""><span>TempuraApps</span></p><p class="foot-desc">${footDesc(page)}</p></div><div class="foot-links"><a class="foot-mail" href="mailto:${MAIL}">${MAIL}</a><p class="foot-social">${socialLinks(page)}</p><details><summary>${page.policies}</summary><div class="policy-links" role="group" aria-label="${page.policyLabel}">${policyLinks(page)}</div></details></div></div><p class="foot-copy">© 2026 TempuraApps</p></div></footer>
  <script src="${page.prefix}assets/catalog.js" defer></script>
</body>
</html>
`;
}

Object.values(pages).forEach((page) => fs.writeFileSync(path.join(root, page.output), render(page)));
