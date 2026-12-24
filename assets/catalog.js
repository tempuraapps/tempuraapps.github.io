(function () {
  // ひらがなはカタカナに寄せる（「ぴたわり」でもピタワリに当たる）。
  var normalize = function (value) {
    return value.normalize('NFKC').toLocaleLowerCase().replace(/[ぁ-ゖ]/g, function (char) {
      return String.fromCharCode(char.charCodeAt(0) + 0x60);
    });
  };
  var controls = document.querySelectorAll('button[data-category]');
  var cards = document.querySelectorAll('.card');
  var groups = document.querySelectorAll('[data-group]');
  // 照合する文字列は変わらないので、打鍵のたびに正規化し直さない。
  var haystacks = [];
  var input = document.querySelector('[data-search]');
  var count = document.querySelector('[data-result-count]');
  var empty = document.querySelector('[data-empty]');
  var catalogue = document.querySelector('.catalogue');
  // 矢印まわりは、古い index.html がキャッシュに残っていると無い。無くても絞り込みは動かす。
  var scroller = document.querySelector('.filter-scroller');
  var row = document.querySelector('.filter-row');
  var next = document.querySelector('[data-filter-next]');
  var selected = 'all';

  function update() {
    // 空白で区切った語は「すべて含む」で当てる。1つの文字列として照合すると
    // 「散歩 記録」のように用途を2語で探したときに当たらない。NFKC で全角空白も空白になる。
    var terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    var visible = 0;
    var soon = 0;

    cards.forEach(function (card, index) {
      var matchesCategory = selected === 'all' || card.dataset.category === selected;
      var haystack = haystacks[index];
      var matchesQuery = terms.every(function (term) { return haystack.indexOf(term) !== -1; });
      var show = matchesCategory && matchesQuery;

      card.classList.toggle('is-hidden', !show);
      if (show) {
        visible += 1;
        if (card.dataset.soon) soon += 1;
      }
    });

    var template = visible === 1 ? count.dataset.singularTemplate : count.dataset.template;
    var text = template.replace('{count}', visible);
    // 件数は読み上げ専用。画面では一覧そのもので分かる。
    // 全部が近日公開のときは内訳ではなく状態を書き、全部が配信中のときは何も足さない。
    // テンプレートが無い HTML（キャッシュに古い index.html が残っている場合）でも
    // 絞り込み自体は動かす。ここで投げると、以降のクリックがすべて死ぬ。
    if (soon > 0 && visible - soon > 0) {
      text += (count.dataset.breakdownTemplate || '').replace('{live}', visible - soon).replace('{soon}', soon);
    } else if (soon > 0) {
      text += count.dataset.allSoonTemplate || '';
    }
    count.textContent = text;
    // 表示中が0件になったグループは、見出しごと隠す。
    groups.forEach(function (group) {
      group.classList.toggle('is-hidden', !group.querySelector('.card:not(.is-hidden)'));
    });
    // 検索語かカテゴリで絞っている間だけ、注目行も通常行の寸法で出す。
    catalogue.classList.toggle('is-filtering', terms.length > 0 || selected !== 'all');
    empty.classList.toggle('is-hidden', visible !== 0);
  }

  controls.forEach(function (control) {
    control.addEventListener('click', function () {
      selected = control.dataset.category;
      controls.forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === control));
      });
      update();
    });
  });

  cards.forEach(function (card) { haystacks.push(normalize(card.dataset.search)); });

  input.addEventListener('input', update);
  document.querySelector('[data-reset]').addEventListener('click', function () {
    input.value = '';
    selected = 'all';
    controls.forEach(function (item) {
      item.setAttribute('aria-pressed', String(item.dataset.category === 'all'));
    });
    if (row) row.scrollLeft = 0;
    input.focus();
    update();
  });

  // カテゴリ行があふれたときだけ矢印を出す。末尾まで送ったら、先頭へ戻す矢印に替える。
  // 無効にはしない（キーボードで押している途中にフォーカスが外れるため）。
  if (scroller && row && next) {
    var atEnd = false;
    var syncArrow = function () {
      atEnd = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
      next.classList.toggle('is-end', atEnd);
      next.setAttribute('aria-label', atEnd ? next.dataset.labelBack : next.dataset.labelMore);
    };
    // 矢印を出すと行が狭くなる。あふれの判定は、矢印を外した幅で行う。
    var measure = function () {
      var left = row.scrollLeft;
      next.hidden = true;
      scroller.classList.remove('has-more');
      var overflows = row.scrollWidth - row.clientWidth > 1;
      next.hidden = !overflows;
      scroller.classList.toggle('has-more', overflows);
      row.scrollLeft = left;
      syncArrow();
    };
    next.addEventListener('click', function () {
      if (atEnd) {
        row.scrollLeft = 0;
        return;
      }
      var edge = row.getBoundingClientRect().right;
      var target = Array.prototype.find.call(controls, function (control) {
        return control.getBoundingClientRect().right > edge + 1;
      });
      // 最後のカテゴリが見えるところまで来たら、端の余白も含めて末尾まで送る。
      var isLast = !target || target === controls[controls.length - 1];
      row.scrollLeft = isLast ? row.scrollWidth : row.scrollLeft + target.getBoundingClientRect().right - edge + 6;
    });
    row.addEventListener('scroll', syncArrow, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    measure();
  }

  update();
})();
