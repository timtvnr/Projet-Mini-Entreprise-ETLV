// Page d'avis clients de New H'air. Avis scénarisés pour le projet ; ceux du visiteur restent sur l'appareil.
const REVIEWS = [
  {n:'Lina Garnier', c:4, s:5, d:'2026-12-17', x:'2026-12-14', t:'Enfin compris comment parler de ma frange au salon', b:'Je savais que je voulais une frange rideau mais je n’arrivais jamais à expliquer la longueur. Le carnet des coupes donne les mots exacts à dire (« la mèche la plus courte tombe au niveau des pommettes »). Ma coiffeuse a compris du premier coup. Le diagnostic m’a aussi conseillé l’huile pour mes pointes décolorées, très bon produit, une goutte suffit.', u:14, k:['Diagnostic','Coupe']},
  {n:'Mathis B.', c:1, s:5, d:'2026-12-16', x:'2026-12-12', t:'La pâte souple, exactement ce qu’il me fallait', b:'Je confondais cire et pâte depuis des années. Sur ma coupe courte je veux pouvoir replacer les mèches au doigt, pas tout figer. Le diagnostic m’a orienté vers la pâte souple et ça tient toute la journée au lycée, même après le sport. Le pot est petit mais il dure longtemps.', u:9, k:['Diagnostic','Coiffage']},
  {n:'Camille Roux', c:7, s:5, d:'2026-12-15', x:'2026-12-10', t:'Fini les cris au démêlage du matin', b:'Ma fille de 7 ans a les cheveux longs et très fins, chaque matin c’était un drame. Le parcours enfant du diagnostic est super court (2 questions) et nous a conseillé le démêlant junior + la technique de commencer par les pointes. Ça a changé nos matinées, sincèrement. Il sent bon et ne pique pas les yeux.', u:21, k:['Enfant','Démêlage']},
  {n:'Nour Amrani', c:2, s:4, d:'2026-12-14', x:'2026-12-08', t:'Très bon diagnostic, j’attends la suite', b:'Mes racines regraissent vite alors que mes pointes sont rêches, et c’est la première fois qu’un questionnaire sépare les deux. Le shampoing douceur me convient bien. Je mets 4 étoiles parce que j’aurais aimé un format plus grand, 250 ml ça part vite à deux dans la maison.', u:7, k:['Diagnostic','Shampoing'], r:'Merci Nour ! Un format familial fait partie de nos idées pour la prochaine série, on vous tient au courant 😊'},
  {n:'Jean-Pierre Michaud', c:1, s:5, d:'2026-12-12', x:'2026-12-05', t:'Des jeunes sérieux et à l’écoute', b:'Je suis passé au stand du lycée un peu par curiosité. J’ai 68 ans, les cheveux blancs et pas très épais, je pensais que ce n’était pas pour moi. Ils ont pris le temps de m’expliquer et m’ont conseillé la mousse aérienne. Un peu de tenue sans effet carton. Bravo à cette équipe très polie.', u:18, k:['Stand','Senior']},
  {n:'Sarah Lefèvre', c:3, s:2, d:'2026-12-11', x:'2026-12-04', t:'Il manque la composition détaillée', b:'Le site est joli et le diagnostic est bien fait. Mais j’ai le cuir chevelu très sensible et je ne trouve pas la liste complète des ingrédients sur les fiches produits. Pour moi c’est indispensable avant d’acheter. Je reviendrai quand ce sera ajouté.', u:11, k:['Fiche produit'], r:'Bonjour Sarah, merci pour ce retour très juste. Nous ajoutons la composition détaillée sur chaque fiche. En attendant, écrivez-nous sur Instagram ou Facebook et on vous l’envoie directement.'},
  {n:'Kenza Haddad', c:6, s:5, d:'2026-12-10', x:'2026-12-02', t:'Une marque qui respecte les cheveux crépus', b:'Enfin des conseils pour les cheveux crépus qui ne parlent pas de « dompter » ou de « problème ». Le lait de coiffage avant mes twists, validé. La page sur l’afro arrondi m’a donné des idées pour ma prochaine coupe. Seul bémol : le flacon de 150 ml part vite avec ma densité.', u:16, k:['Crépus','Coiffage'], r:'Merci Kenza, ton avis nous fait super plaisir 💛 On note pour le format !'},
  {n:'Thomas Girard', c:2, s:5, d:'2026-12-09', x:'2026-11-29', t:'Parfait pour la montagne', b:'Acheté le shampoing solide pour mes sorties en refuge. Il ne prend pas de place, pas de problème en avion et il mousse bien même à l’eau froide. Le conseil de le laisser sécher hors de la boîte est à respecter, sinon il ramollit.', u:6, k:['Shampoing','Voyage']},
  {n:'Élodie Perrin', c:1, s:5, d:'2026-12-08', x:'2026-12-06', t:'Mon ado a enfin lâché le gel de son père 😂', b:'Mon fils de 15 ans a fait le diagnostic tout seul en 1 minute. Les questions sont simples et les cartes sont claires. Résultat : une vraie routine pour ses boucles et il l’applique sans qu’on ait besoin de lui rappeler. Miracle de Noël avant l’heure.', u:12, k:['Diagnostic','Boucles']},
  {n:'Antoine Vidal', c:5, s:3, d:'2026-12-07', x:'2026-12-01', t:'Bonne idée, liste de salons encore courte', b:'Les produits que j’ai pris (gel définition) sont bien. Par contre la carte des salons ne m’a proposé qu’une seule adresse dans mon quartier. Pour une ville comme Grenoble c’est un peu léger. J’espère que la liste va s’agrandir.', u:3, k:['Salons'], r:'Bonjour Antoine, vous avez raison, la sélection est encore courte. Nous ajoutons des adresses au fil de nos rencontres avec les salons du secteur. Merci pour votre patience !'},
  {n:'Iris Lambert', c:3, s:5, d:'2026-12-06', x:'2026-12-03', t:'Les cheveux argentés enfin à l’honneur', b:'J’ai arrêté les colorations il y a deux ans et c’est rare de voir des inspirations avec des cheveux gris qui ne cherchent pas à les cacher. La brume du matin redonne du mouvement sans tout remouiller. Merci pour ce regard bienveillant.', u:15, k:['Senior','Brume']},
  {n:'Hugo Martin', c:1, s:4, d:'2026-12-05', x:'2026-11-30', t:'Bien mais j’aurais aimé plus de choix pour homme', b:'La cire modelante fait le travail et le diagnostic est rapide. Je mets 4 étoiles car j’aurais aimé plus de produits pour la barbe ou les dégradés très courts. Mais pour une mini-entreprise de lycéens, c’est franchement pro.', u:5, k:['Coiffage'], r:'Merci Hugo ! Les produits pour barbe reviennent souvent dans vos messages, on y réfléchit sérieusement 👀'},
  {n:'Sophie Marchand', c:2, s:5, d:'2026-12-04', x:'2026-11-28', t:'Diagnostic ludique, ma fille a adoré', b:'On l’a fait ensemble sur la tablette. Elle a adoré choisir ses réponses avec les grandes cartes. Les conseils pour la nuit (tresse lâche) ont vraiment réduit les nœuds au réveil.', u:8, k:['Enfant','Diagnostic']},
  {n:'Fatou Diallo', c:4, s:5, d:'2026-12-03', x:'2026-11-27', t:'Le carnet grenoblois m’a fait gagner du temps', b:'Je cherchais un salon pour des tresses à Grenoble et je ne savais pas par où commencer. Le diagnostic m’a proposé une adresse spécialisée et m’a donné les bonnes questions à poser (taille des tresses, tension). Rendez-vous pris !', u:10, k:['Salons','Tresses']},
  {n:'Paul Rousseau', c:1, s:5, d:'2026-12-02', x:'2026-11-26', t:'Cadeau réussi', b:'Acheté le masque nutritif et l’huile au marché de Noël du lycée pour ma compagne. Emballage soigné, petit mot écrit à la main par l’équipe. Elle a adoré les deux produits.', u:4, k:['Stand','Cadeau']},
  {n:'Manon Lopez', c:2, s:5, d:'2026-12-01', x:'2026-11-24', t:'Ma routine bouclée enfin simple', b:'J’avais une routine en 9 étapes vue sur TikTok, je ne m’y retrouvais plus. Le diagnostic m’a proposé 4 gestes et 3 produits. Mes boucles sont plus définies et je gagne 15 minutes le matin.', u:13, k:['Boucles','Diagnostic']},
  {n:'Rachid Benali', c:1, s:4, d:'2026-11-29', x:'2026-11-22', t:'Bon produit, retrait un peu compliqué', b:'Le shampoing douceur est très bien pour mon cuir chevelu. Par contre il a fallu passer au lycée pour le récupérer et les horaires du stand ne collaient pas avec mon travail. Un point de retrait le samedi serait top.', u:2, k:['Shampoing','Stand'], r:'Merci Rachid ! Nous allons proposer un créneau le samedi matin lors du prochain marché, on l’annoncera sur Instagram.'},
  {n:'Julie Fontaine', c:3, s:5, d:'2026-11-27', x:'2026-11-20', t:'Le masque nutritif est une tuerie', b:'Cheveux décolorés et très abîmés. Après trois utilisations du masque, ils sont plus souples et cassent moins au brossage. Le conseil de ne pas le mettre sur les racines est essentiel pour garder du volume.', u:9, k:['Masque','Décoloration']},
  {n:'Maxime Leroy', c:1, s:5, d:'2026-11-25', x:'2026-11-21', t:'Projet de lycéens impressionnant', b:'Je suis prof dans un autre établissement et j’ai été bluffé par le niveau du site, du diagnostic et de l’accueil au stand. On sent un vrai travail d’équipe. Les produits sont bien expliqués et sans promesses miracles, c’est rare.', u:17, k:['Stand']},
  {n:'Clara Vincent', c:2, s:5, d:'2026-11-22', x:'2026-11-18', t:'Frange rideau validée', b:'J’ai suivi les conseils de la page inspiration pour expliquer ma frange au salon. Résultat parfait. Et la brosse ronde 2 minutes le matin comme conseillé sur leur Instagram, ça marche.', u:6, k:['Coupe']},
  {n:'Nathalie Roche', c:5, s:5, d:'2026-11-20', x:'2026-11-15', t:'Le démêlant junior indispensable', b:'Trois enfants, trois types de cheveux. Le démêlant junior convient aux trois. On en est à notre deuxième flacon.', u:7, k:['Enfant','Démêlage']},
  {n:'Lucas Dumont', c:1, s:3, d:'2026-11-18', x:'2026-11-12', t:'Correct, sans plus pour mes cheveux épais', b:'La pâte souple ne tient pas assez sur mes cheveux très épais, je reviens à la cire. Le diagnostic est bien fait mais ne demande pas l’épaisseur du cheveu, ce serait un bon ajout.', u:4, k:['Coiffage','Diagnostic'], r:'Merci Lucas pour cette idée ! La question de l’épaisseur va rejoindre le diagnostic dans une prochaine version 🙏'},
  {n:'Amina Bakayoko', c:2, s:5, d:'2026-11-15', x:'2026-11-10', t:'Des conseils vraiment personnalisés', b:'Pas juste « achetez nos produits » : on m’a conseillé de dormir avec un bonnet en satin et de faire un ananas, des gestes gratuits. Ça donne confiance.', u:11, k:['Crépus','Diagnostic']},
  {n:'Gabriel Chevalier', c:1, s:4, d:'2026-11-12', x:'2026-11-08', t:'Bonne poudre volume', b:'La poudre volume donne vraiment du relief à mes cheveux fins. Attention à ne pas en mettre trop sinon effet un peu sec au toucher. 4 étoiles parce que le flacon est petit pour le prix.', u:3, k:['Coiffage']},
  {n:'Mme Durand', c:1, s:5, d:'2026-11-08', x:'2026-11-05', t:'Bravo à toute l’équipe', b:'Un projet mené avec beaucoup de sérieux et de créativité. Les quatre élèves ont su présenter leurs produits avec clarté et bienveillance au stand. Félicitations.', u:20, k:['Stand']},
  {n:'Léa Moreau', c:2, s:5, d:'2026-11-05', x:'2026-11-02', t:'Brume de réveil, mon indispensable', b:'Cheveux ondulés qui s’aplatissent la nuit. Quelques pressions de brume dans les mains et mes ondulations reviennent. L’odeur est très légère, j’adore.', u:5, k:['Brume','Boucles']},
  {n:'Victor Henry', c:1, s:1, d:'2026-11-02', x:'2026-10-30', t:'Commande pas encore récupérée', b:'J’ai commandé sur le site mais personne ne m’a recontacté pour le retrait. Déçu pour l’instant.', u:2, k:['Stand'], r:'Bonjour Victor, toutes nos excuses : votre message était arrivé dans nos courriers indésirables. Nous vous avons recontacté et votre commande vous attend au stand. Merci pour votre patience.'},
  {n:'Victor Henry', c:2, s:4, d:'2026-11-06', x:'2026-11-05', t:'Mise à jour : problème réglé', b:'Suite à mon avis précédent, l’équipe m’a recontacté très vite et s’est excusée. Produit récupéré, le gel définition est très bien. Je remonte ma note.', u:6, k:['Stand']},
  {n:'Chloé Baptiste', c:1, s:5, d:'2026-10-30', x:'2026-10-28', t:'Première commande, première bonne surprise', b:'Fait le diagnostic dès le lancement. Il m’a conseillé l’après-shampoing soyeux pour mes nœuds. Simple, efficace, et le site est super agréable à utiliser.', u:8, k:['Diagnostic']}
];
const KEY = 'nhAvis', TODAY = new Date('2026-12-19');
let st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
const mineList = () => (Array.isArray(st.mine) ? st.mine : []).filter(r => r && r.s >= 1 && r.s <= 5 && r.t && r.b);
const all = () => [...mineList().map((r, i) => ({...r, mine: true, id: 'm' + i})), ...REVIEWS.map((r, i) => ({...r, id: 'r' + i}))];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num = n => n.toLocaleString('fr-FR');
const fmt = n => n.toLocaleString('fr-FR', {minimumFractionDigits: 1, maximumFractionDigits: 1});
const label = s => s >= 4.3 ? 'Excellent' : s >= 3.8 ? 'Très bien' : s >= 3 ? 'Moyen' : s >= 2 ? 'Médiocre' : 'Mauvais';
const ago = iso => { const days = Math.round((TODAY - new Date(iso)) / 864e5); return days <= 0 ? 'Aujourd’hui' : days === 1 ? 'Hier' : days < 7 ? `Il y a ${days} jours` : days < 30 ? `Il y a ${Math.round(days / 7)} semaine${days >= 11 ? 's' : ''}` : `Il y a ${Math.round(days / 30)} mois`; };
const longDate = iso => new Date(iso).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'});
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.8 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z"/></svg>';
const stars = (v, size = '') => `<span class="stars ${size}" role="img" aria-label="Noté ${String(v).replace('.', ',')} sur 5">${[1,2,3,4,5].map(k => `<i class="${v >= k ? 'f' : v >= k - .5 ? 'h' : ''}" data-tone="${Math.max(1, Math.round(v))}">${STAR}</i>`).join('')}</span>`;
const tones = ['#e8d9cf', '#f2c5b4', '#dfe7f1', '#e5dff3', '#dcefe2', '#f5e5c4'];
const face = n => `<span class="face" style="background:${tones[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length]}">${esc(n.replace(/^Mme /, '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())}</span>`;

let filt = {stars: [], topic: '', q: '', sort: 'recent', replied: false}, pageNo = 1;
const PER = 8;

function stats() {
  const list = all(), total = list.length, avg = list.reduce((a, r) => a + r.s, 0) / total;
  const dist = [5,4,3,2,1].map(k => [k, list.filter(r => r.s === k).length]);
  const neg = list.filter(r => r.s <= 2 && !r.mine), negR = neg.filter(r => r.r).length;
  return {total, avg: Math.round(avg * 10) / 10, dist, negPct: neg.length ? Math.round(negR / neg.length * 100) : 100};
}

function renderTop() {
  const S = stats();
  document.getElementById('hero').innerHTML = `<div class="hero-in"><div class="hero-main"><img class="logo" src="../assets/logo.webp" alt="Logo New H’air"><div class="hero-txt"><span class="claimed">✓ Profil revendiqué</span><h1>New H’air</h1><p class="sum">Avis ${num(S.total)} <span class="dot">•</span> <b>${label(S.avg)}</b></p><div class="score">${stars(S.avg, 'lg')}<b>${fmt(S.avg)}</b><button class="info" data-act="howto" aria-label="Comment la note est calculée">ⓘ</button></div><p class="cats"><a href="../index.html#boutique">Soins capillaires</a> · <a href="../index.html#coiffeurs">Conseil coiffure</a></p></div></div><a class="site-card" href="../index.html"><span class="sc-url">timtvnr.github.io/new-hair <b>↗</b></span><span class="sc-sub">Visiter ce site</span></a></div>`;
  document.getElementById('side').innerHTML = `<section class="card rating"><div class="rhead"><h2>Avis</h2><b class="rtotal">${num(S.total)}</b></div><div class="rscore">${stars(S.avg)}<span>${fmt(S.avg)} · ${label(S.avg)}</span></div><div class="bars">${S.dist.map(([k, n]) => `<label class="bar${filt.stars.includes(k) ? ' on' : ''}"><input type="checkbox" data-starbox="${k}" ${filt.stars.includes(k) ? 'checked' : ''}><span>${k} étoile${k > 1 ? 's' : ''}</span><i><b style="width:${Math.round(n / S.total * 100)}%"></b></i><em>${Math.round(n / S.total * 100)} %</em></label>`).join('')}</div></section>
  <section class="card"><h2>Engagement de l’entreprise</h2><ul class="facts"><li><b>${S.negPct} %</b> des avis négatifs ont reçu une réponse</li><li>Répond généralement en <b>moins de 48 h</b></li><li>Page créée en <b>octobre 2026</b></li></ul></section>
  <section class="card"><h2>À propos de New H’air</h2><p>Mini-entreprise de quatre élèves du lycée Philippine Duchesne ITEC Boisfleury, à Grenoble. Diagnostic capillaire gratuit, conseils de coiffage et collection de soins pour toutes les textures et tous les âges.</p><p class="contact">📍 Grenoble, France<br>🌐 <a href="../index.html">timtvnr.github.io/new-hair</a><br>📸 <a href="instagram.html">@newhair.grenoble</a> · <a href="facebook.html">Facebook</a></p></section>
  <section class="card note"><h2>Comment sont recueillis ces avis ?</h2><p>Cette page fait partie du projet pédagogique de la mini-entreprise. Les avis affichés sont <b>scénarisés</b> à partir des retours de l’équipe et de son entourage pour illustrer le fonctionnement d’une page d’avis. Les avis que vous écrivez ici restent uniquement sur votre appareil.</p></section>`;
  const topics = {};
  all().forEach(r => (r.k || []).forEach(t => topics[t] = (topics[t] || 0) + 1));
  document.getElementById('topics').innerHTML = `<h2>Ce que les clients mentionnent</h2><div class="chips">${Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([t, n]) => `<button class="chip${filt.topic === t ? ' on' : ''}" data-topic="${esc(t)}" aria-pressed="${filt.topic === t}">${esc(t)} <small>${n}</small></button>`).join('')}</div>`;
}

function filtered() {
  const q = filt.q.trim().toLowerCase();
  let list = all().filter(r => (!filt.stars.length || filt.stars.includes(r.s)) && (!filt.topic || (r.k || []).includes(filt.topic)) && (!filt.replied || r.r) && (!q || (r.t + ' ' + r.b + ' ' + r.n).toLowerCase().includes(q)));
  const useful = r => r.u + Number(!!st['u' + r.id]);
  if (filt.sort === 'recent') list.sort((a, b) => b.d.localeCompare(a.d));
  else if (filt.sort === 'useful') list.sort((a, b) => useful(b) - useful(a));
  else if (filt.sort === 'high') list.sort((a, b) => b.s - a.s || b.d.localeCompare(a.d));
  else list.sort((a, b) => a.s - b.s || b.d.localeCompare(a.d));
  if (filt.sort === 'recent') list.sort((a, b) => Number(!!b.mine) - Number(!!a.mine));
  return list;
}

function reviewCard(r) {
  const useful = r.u + Number(!!st['u' + r.id]);
  return `<article class="review" id="${r.id}"><header>${face(r.n)}<div><b>${esc(r.n)}</b><small>FR · ${r.c} avis</small></div>${r.mine ? '<span class="tag">Votre avis · visible sur cet appareil</span>' : ''}</header>
    <div class="rline">${stars(r.s)}<time datetime="${r.d}" title="${longDate(r.d)}">${ago(r.d)}</time></div>
    <h3>${esc(r.t)}</h3><p>${esc(r.b).replace(/\n/g, '<br>')}</p><p class="exp"><b>Date de l’expérience :</b> ${longDate(r.x)}</p>
    <footer><button class="use" data-use="${r.id}" aria-pressed="${!!st['u' + r.id]}">👍 Utile${useful ? ` <span>${useful}</span>` : ''}</button><button data-share="${r.id}">↗ Partager</button>${r.mine ? `<button data-del="${r.id}">Supprimer</button>` : ''}</footer>
    ${r.r ? `<div class="reply"><img src="../assets/logo.webp" alt=""><div><b>Réponse de New H’air</b><small>${ago(new Date(new Date(r.d).getTime() + 864e5).toISOString().slice(0, 10))}</small><p>${esc(r.r)}</p></div></div>` : ''}</article>`;
}

function renderList() {
  const list = filtered(), pages = Math.max(1, Math.ceil(list.length / PER));
  pageNo = Math.min(pageNo, pages);
  const shown = list.slice((pageNo - 1) * PER, pageNo * PER);
  const active = [filt.stars.length && filt.stars.slice().sort((a,b)=>b-a).map(k=>k+'★').join(', '), filt.topic, filt.replied && 'Avec réponse', filt.q && `« ${filt.q} »`].filter(Boolean);
  document.getElementById('count').innerHTML = `<b>${list.length}</b> avis${active.length ? ` · ${active.map(esc).join(' · ')} <button class="clear" data-act="clear">Effacer les filtres</button>` : ''}`;
  document.getElementById('list').innerHTML = shown.map(reviewCard).join('') || '<div class="empty"><b>Aucun avis ne correspond</b><p>Essayez une autre note ou un autre mot-clé.</p><button class="btn line" data-act="clear">Voir tous les avis</button></div>';
  document.getElementById('pager').innerHTML = pages > 1 ? `<button data-page="${pageNo - 1}" ${pageNo === 1 ? 'disabled' : ''} aria-label="Page précédente">‹ Précédente</button>${Array.from({length: pages}, (_, k) => `<button data-page="${k + 1}" class="${k + 1 === pageNo ? 'on' : ''}" aria-current="${k + 1 === pageNo ? 'page' : 'false'}">${k + 1}</button>`).join('')}<button data-page="${pageNo + 1}" ${pageNo === pages ? 'disabled' : ''} aria-label="Page suivante">Suivante ›</button>` : '';
}

function renderWriteBar() {
  document.getElementById('writebar').innerHTML = `<span class="face ghost">?</span><button class="wlink" data-act="write">Écrire un avis</button><div class="wstars" aria-label="Choisir une note">${[1,2,3,4,5].map(k => `<button data-rate="${k}" aria-label="${k} étoile${k > 1 ? 's' : ''}">${STAR}</button>`).join('')}</div>`;
}
function render() { renderTop(); renderWriteBar(); renderList(); }

// ---- Écrire un avis ----
const dlg = document.getElementById('write');
function openWrite(preset = 0) {
  let rating = preset;
  dlg.innerHTML = `<form method="dialog" id="wform"><button type="button" class="x" data-act="close" aria-label="Fermer">×</button><img src="../assets/logo.webp" alt=""><h2 id="wtitle">Évaluez votre expérience récente</h2><p class="muted">New H’air · Grenoble</p>
    <fieldset class="pick"><legend>Votre note</legend><div class="pickstars">${[1,2,3,4,5].map(k => `<label><input type="radio" name="s" value="${k}" required><span>${STAR}</span><span class="sr">${k} étoile${k > 1 ? 's' : ''}</span></label>`).join('')}</div><b class="picklabel">Sélectionnez une note</b></fieldset>
    <label>Racontez-nous votre expérience<textarea name="b" required minlength="25" maxlength="1200" placeholder="Qu’avez-vous aimé ? Qu’est-ce qui pourrait être amélioré ? (25 caractères minimum)"></textarea><small class="counter">0 / 1200</small></label>
    <label>Donnez un titre à votre avis<input name="t" required maxlength="90" placeholder="Résumez en une phrase"></label>
    <div class="two"><label>Votre prénom<input name="n" required maxlength="40" autocomplete="given-name"></label><label>Date de l’expérience<input name="x" type="date" required max="2026-12-19" value="2026-12-19"></label></div>
    <p class="fine">Votre avis reste sur cet appareil : il n’est envoyé à personne. Restez courtois et ne partagez pas d’informations personnelles.</p>
    <button class="btn wide">Publier l’avis</button></form>`;
  dlg.setAttribute('aria-labelledby', 'wtitle');
  dlg.showModal();
  const f = dlg.querySelector('form'), lab = f.querySelector('.picklabel'), words = ['Mauvais', 'Médiocre', 'Moyen', 'Très bien', 'Excellent'];
  const paint = v => { f.querySelectorAll('.pickstars label').forEach((l, k) => { l.classList.toggle('lit', k < v); l.dataset.tone = v; }); lab.textContent = v ? words[v - 1] : 'Sélectionnez une note'; };
  f.querySelectorAll('.pickstars label').forEach((l, k) => { l.onmouseenter = () => paint(k + 1); });
  f.querySelector('.pickstars').onmouseleave = () => paint(rating);
  f.addEventListener('change', e => { if (e.target.name === 's') { rating = +e.target.value; paint(rating); } });
  const ta = f.elements.b, counter = f.querySelector('.counter');
  ta.oninput = () => counter.textContent = `${ta.value.length} / 1200`;
  if (preset) { f.querySelector(`input[name=s][value="${preset}"]`).checked = true; paint(preset); }
  f.onsubmit = e => {
    e.preventDefault();
    const r = {n: f.elements.n.value.trim(), s: rating, t: f.elements.t.value.trim(), b: ta.value.trim(), x: f.elements.x.value || '2026-12-19', d: '2026-12-19', c: 1, u: 0, k: []};
    if (!r.s || !r.n || !r.t || r.b.length < 25) return;
    st.mine = [r, ...mineList()]; persist();
    dlg.close(); filt = {stars: [], topic: '', q: '', sort: 'recent', replied: false}; pageNo = 1;
    document.getElementById('q').value = ''; document.getElementById('sort').value = 'recent'; document.getElementById('replied').checked = false;
    render(); toast('Merci ! Votre avis est publié sur cet appareil.');
    document.getElementById('m0')?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };
}
let tt;
function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }

document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const x = b.dataset;
  if (x.act === 'write') return openWrite();
  if (x.act === 'howto') return toast('Note = moyenne de tous les avis affichés sur cette page.');
  if (x.act === 'close') return dlg.close();
  if (x.act === 'clear') { filt = {...filt, stars: [], topic: '', q: '', replied: false}; document.getElementById('q').value = ''; document.getElementById('replied').checked = false; pageNo = 1; return render(); }
  if (x.rate) return openWrite(+x.rate);
  if (x.topic) { filt.topic = filt.topic === x.topic ? '' : x.topic; pageNo = 1; return render(); }
  if (x.page) { pageNo = +x.page; renderList(); return document.getElementById('count').scrollIntoView({behavior: 'smooth', block: 'start'}); }
  if (x.use) { st['u' + x.use] = !st['u' + x.use]; persist(); renderList(); return document.querySelector(`[data-use="${x.use}"]`)?.focus(); }
  if (x.del) { const k = +x.del.slice(1); st.mine = mineList().filter((_, i) => i !== k); persist(); render(); return toast('Avis supprimé'); }
  if (x.share) { const url = location.href.split('#')[0] + '#' + x.share; try { if (navigator.share) await navigator.share({title: 'Avis sur New H’air', url}); else { await navigator.clipboard.writeText(url); toast('Lien de l’avis copié'); } } catch (err) { if (err.name !== 'AbortError') toast(url); } }
});
document.addEventListener('change', e => { const k = e.target.dataset?.starbox; if (!k) return; const v = +k; filt.stars = e.target.checked ? [...filt.stars, v] : filt.stars.filter(x => x !== v); pageNo = 1; renderTop(); renderList(); document.querySelector(`[data-starbox="${v}"]`)?.focus(); });
document.getElementById('q').addEventListener('input', e => { filt.q = e.target.value; pageNo = 1; renderList(); });
document.getElementById('sort').addEventListener('change', e => { filt.sort = e.target.value; pageNo = 1; renderList(); });
document.getElementById('replied').addEventListener('change', e => { filt.replied = e.target.checked; pageNo = 1; renderList(); });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
render();
// Lien direct vers un avis (#r3) : ouvrir la bonne page et le mettre en évidence.
const deep = location.hash.slice(1);
if (/^r\d+$/.test(deep)) { const idx = filtered().findIndex(r => r.id === deep); if (idx >= 0) { pageNo = Math.floor(idx / PER) + 1; renderList(); const el = document.getElementById(deep); el?.classList.add('flash'); el?.scrollIntoView({block: 'center'}); } }
