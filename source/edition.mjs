const brand = 'https://playashbel.github.io';
const backend = 'https://ashbel.texdrex1.chatgpt.site';
const instagram = 'https://www.instagram.com/ashbel.game/';
const youtube = 'https://www.youtube.com/@PlayASHBEL';
const xAccount = 'https://x.com/PlayASHBEL';
const description = 'ASHBEL is a dark fantasy action RPG for PC. Sign up for playtest dates and Steam launch news.';
const alt = 'A woodcut-style impression of a heavy bell viewed from below, with a rope cutting across its rim.';

function head(title, path, stylesheet, cover) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#14262a"><meta name="description" content="${description}">
<meta name="referrer" content="strict-origin"><link rel="canonical" href="${brand}${path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ASHBEL">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:image" content="${brand}${cover}"><meta property="og:url" content="${brand}${path}">
<meta name="twitter:card" content="summary_large_image"><title>${title}</title>${stylesheet}
</head>`;
}

function footer() {
  return `<footer class="foot"><div class="frame"><p>ASHBEL</p><nav aria-label="ASHBEL on social media">
<a href="${instagram}">Instagram</a><a href="${youtube}">YouTube</a><a href="${xAccount}">X</a>
</nav></div></footer>`;
}

function mast(home, signup, links) {
  return `<a class="skip" href="#content">Skip to content</a>
<header class="top"><div class="mast frame"><a class="wordmark" href="${home}" data-carry aria-label="ASHBEL home">ASHBEL</a>
<nav aria-label="Main navigation"><a href="${signup}" data-carry>Playtest list</a><a href="${links}" data-carry>Official links</a></nav></div></header>`;
}

function formSection(source, hosted) {
  const action = hosted ? '/register' : backend + '/register';
  const behavior = hosted ? '' : ' data-action="register" data-confirm="/registered/"';
  return `<section id="signup" class="sheet" aria-labelledby="signup-title"><div class="signup-grid frame">
<div class="intro"><h2 id="signup-title">Get playtest updates</h2><p>We’ll write when the next PC playtest opens and when ASHBEL comes to Steam.</p></div>
<form method="post" action="${action}"${behavior}>
<input type="hidden" name="source" value="${source}"><div class="trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
<label class="field-label" for="email">Email address</label>
<div class="email-row"><input id="email" name="email" type="email" maxlength="254" autocomplete="email" spellcheck="false" required><button class="primary" type="submit">Join the list</button></div>
<label class="consent"><input type="checkbox" name="consent" value="yes" required><span>Email me about ASHBEL playtests and launch.</span></label>
<p class="fine">Unsubscribe from any update.</p>
<p class="notice" role="status" aria-live="polite"></p></form></div></section>`;
}

function front(image, short) {
  return `<section class="hero" aria-labelledby="story-title"><div class="hero-art"><img src="${image}" alt="${alt}" width="1536" height="1024" fetchpriority="high"></div>
<div class="frame"><div class="hero-copy"><p class="genre">A dark fantasy action RPG for PC</p><h1 id="story-title"><span>The Hollow</span><span>Bell</span></h1>
<p class="story">Ilan counted twelve strokes in the bell tower. Out on the Grain Road, they heard thirteen.</p>
<a class="hero-link" href="${short}" data-carry>Watch the short film</a></div></div></section>`;
}

function links(image, steamAppId) {
  const steam = steamAppId
    ? `<a href="https://store.steampowered.com/app/${steamAppId}/">Steam <span>Wishlist ASHBEL</span></a>`
    : '<div>Steam <span>Store page coming soon</span></div>';
  return `<section class="hub"><div class="hub-grid frame">
<figure class="cover"><img src="${image}" alt="${alt}" width="1536" height="1024"><figcaption>The Hollow Bell</figcaption></figure>
<div><h1>Find ASHBEL</h1><p>A dark fantasy action RPG for PC. Put your name down for playtest and release news.</p>
<a class="primary" href="/ig/#signup">Join the playtest list</a>
<nav class="directory" aria-label="Films, Steam and social accounts">
<a href="/hollow-bell/?utm_source=instagram">The Thirteenth Toll <span>Short film</span></a>
<a href="/tidewatch/?utm_source=instagram">The Drowned Bell <span>Earlier film</span></a>${steam}
<a href="${instagram}">Instagram <span>@ashbel.game</span></a>
<a href="${youtube}">YouTube <span>@PlayASHBEL</span></a><a href="${xAccount}">X <span>@PlayASHBEL</span></a>
</nav></div></div></section>`;
}

function screening(archive) {
  const film = archive
    ? {title:'The Drowned Bell', logline:'The water has gone out at Tidewatch. A bronze bell still hangs above the empty harbor.', video:'tidewatch.mp4', cover:'tidewatch.jpg', captions:'tidewatch.en.vtt', next:'/hollow-bell/', nextName:'Watch The Thirteenth Toll'}
    : {title:'The Thirteenth Toll', logline:'The bell keeper heard twelve strokes. Listen for the sound that reached the Grain Road.', video:'the-thirteenth-toll.mp4', cover:'the-thirteenth-toll-poster.jpg', captions:'the-thirteenth-toll.en.vtt', next:'/tidewatch/', nextName:'Watch The Drowned Bell'};
  const prints = archive ? '' : `<details id="prints" class="prints frame"><summary>Read the three prints</summary><ol>
<li><img loading="lazy" src="/prints/tower.jpg" width="1080" height="1350" alt="The thirteenth toll. A bell hangs from rough timber, its clapper exposed and its rope bound in red."></li>
<li><img loading="lazy" src="/prints/tally.jpg" width="1080" height="1350" alt="The bell keeper counted twelve. Twelve dark notches mark the paper in two groups of five and one pair."></li>
<li><img loading="lazy" src="/prints/road.jpg" width="1080" height="1350" alt="On the Grain Road, they heard one more. Grain bends beside the road to a distant tower."></li>
</ol></details>`;
  return `<section class="film-page"><div class="screening frame"><div class="film-copy"><h1>${film.title}</h1>
<p class="lede">${film.logline}</p><a class="return" href="${film.next}" data-carry>${film.nextName}</a></div>
<figure id="film"><video controls playsinline preload="metadata" width="1080" height="1920" poster="/${film.cover}" aria-label="${film.title}">
<source src="/${film.video}" type="video/mp4"><track default kind="captions" srclang="en" label="English" src="/${film.captions}">
<a href="/${film.video}">Download the film</a></video><figcaption>ASHBEL concept film with AI-created artwork. English captions available.</figcaption></figure></div>${prints}</section>`;
}

export function receipt(heading, body, home = '/') {
  return `<section class="sheet receipt"><div class="frame"><h1>${heading}</h1>${body}<a class="return" href="${home}">Back to ASHBEL</a></div></section>`;
}

export function page({view = 'home', source = 'direct', path = '/', hosted = false, stylesheet, image = '/hollow-bell.jpg', steamAppId = null}) {
  const root = hosted ? brand : '';
  const signup = ['home','film','archive'].includes(view) ? '#signup' : (view === 'links' ? '/ig/#signup' : '/#signup');
  let title = 'ASHBEL | The Hollow Bell';
  let body;
  switch (view) {
    case 'home': body = front(image, root + '/hollow-bell/') + formSection(source, hosted); break;
    case 'links': title = 'ASHBEL | Official links'; body = links(image, steamAppId); break;
    case 'film': title = 'ASHBEL | The Thirteenth Toll'; body = screening(false) + formSection(source, hosted); break;
    case 'archive': title = 'ASHBEL | The Drowned Bell'; body = screening(true) + formSection(source, hosted); break;
    case 'registered': title = 'ASHBEL | You’re on the list'; body = receipt('You’re on the list.', '<p>We’ll email you when the next PC playtest opens or ASHBEL has a Steam release date to share.</p>'); break;
    case 'unsubscribed': title = 'ASHBEL | Unsubscribe request'; body = receipt('Request received.', '<p>If your address was on the list, we’ve removed it.</p>'); break;
    case 'unsubscribe':
      title = 'ASHBEL | Leave the list';
      body = receipt('Leave the list.', `<p>Stop ASHBEL playtest and launch emails for this address.</p><form method="post" action="${backend}/unsubscribe" data-action="unsubscribe" data-confirm="/unsubscribed/"><input type="hidden" name="key"><button class="primary">Unsubscribe</button></form><p class="notice" role="status" aria-live="polite"></p><noscript><p>Open the unsubscribe link from your ASHBEL email with JavaScript enabled.</p></noscript>`);
      break;
    default: throw new Error('Unknown ASHBEL page');
  }
  const cover = view === 'archive' ? '/tidewatch.jpg' : '/hollow-bell.jpg';
  return head(title, path, stylesheet, cover) + '<body>' + mast(root+'/', signup, root+'/links/') + '<main id="content"><!--main-->' + body + '<!--end--></main>' + footer() + (hosted ? '' : '<script src="/signup.js" defer></script>') + '</body></html>';
}
