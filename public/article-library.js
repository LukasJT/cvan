const query = document.querySelector('#article-query');
if (query) {
  const navigation = document.querySelector('#article-topics');
  const topics = [...document.querySelectorAll('[data-topic]')].map((section) => ({
    section,
    entries: [...section.querySelectorAll('li')].map((item) => ({
      item,
      title: (item.textContent + ' ' + section.querySelector('h2').textContent).toLowerCase(),
    })),
  }));
  const status = document.querySelector('#article-results');

  query.addEventListener('input', () => {
    const search = query.value.trim().toLowerCase();
    const words = search.split(/\s+/);
    let count = 0;
    for (const { section, entries } of topics) {
      let matches = 0;
      for (const { item, title } of entries) {
        item.hidden = !words.every((word) => title.includes(word));
        if (!item.hidden) matches++;
      }
      section.hidden = matches === 0;
      count += matches;
    }
    navigation.hidden = Boolean(search);
    status.textContent = !search ? ''
      : count === 0 ? 'No articles found. Try a different name or topic.'
      : count === 1 ? '1 article found' : count + ' articles found';
  });
  document.querySelector('#article-search').hidden = false;
}

const adViewport = window.matchMedia('(min-width: 1280px) and (min-height: 620px)');
let ad;
function updateAd() {
  if (!adViewport.matches) {
    ad?.remove();
    ad = undefined;
    return;
  }
  if (ad) return;

  ad = document.createElement('aside');
  ad.className = 'library-ad';
  ad.setAttribute('aria-label', 'Advertisement');
  const frame = document.createElement('iframe');
  frame.title = 'Advertisement';
  frame.width = '160';
  frame.height = '600';
  frame.loading = 'lazy';
  frame.src = '/ad-160x600.html';
  ad.append(frame);
  document.body.append(ad);
}

adViewport.addEventListener('change', updateAd);
updateAd();
