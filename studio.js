// Diagnostic capillaire : une question par écran, réponse en un geste.
const questions = [
  {id:'texture', kicker:'Ta matière', title:'Tes cheveux, quand ils sèchent à l’air libre, ils sont…', hint:'Regarde une mèche sans brushing ni produit.', options:[
    ['Lisses','Ils tombent bien droit','M4 4v16 M10 4v16 M16 4v16'],
    ['Ondulés','Ils forment des vagues souples','M4 4c3 3-3 5 0 8s-3 5 0 8 M11 4c3 3-3 5 0 8s-3 5 0 8 M18 4c3 3-3 5 0 8s-3 5 0 8'],
    ['Bouclés','Des boucles bien dessinées','M7 3a3 3 0 1 1 0 6 3 3 0 1 0 0 6 3 3 0 1 1 0 6 M16 3a3 3 0 1 1 0 6 3 3 0 1 0 0 6 3 3 0 1 1 0 6'],
    ['Crépus','Des frisures très serrées, beaucoup de volume','M4 4l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 M11 4l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 M18 4l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2']]},
  {id:'length', kicker:'Ta longueur', title:'Ils arrivent jusqu’où ?', hint:'Une fois secs, sans les attacher.', options:[
    ['Courts','Au-dessus des oreilles ou de la nuque','M8 9a4 4 0 1 1 8 0c0 1-1 1-1 1H9s-1 0-1-1z M9 21v-3a3 3 0 0 1 6 0v3'],
    ['Mi-longs','Entre le menton et les épaules','M7 14V9a5 5 0 0 1 10 0v5 M9 21v-3a3 3 0 0 1 6 0v3'],
    ['Longs','Plus bas que les épaules','M6 20V9a6 6 0 0 1 12 0v11 M10 21v-3a2 2 0 0 1 4 0v3']]},
  {id:'scalp', kicker:'Ton cuir chevelu', title:'Deux jours après le shampoing, tes racines…', hint:'C’est ce qui choisit le bon shampoing.', options:[
    ['Regraissent vite','Elles collent ou s’aplatissent','M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z'],
    ['Restent normales','Rien de spécial à signaler','M5 12l4 4 10-10'],
    ['Tiraillent','Le cuir chevelu est sec ou sensible','M12 3v4 M12 17v4 M3 12h4 M17 12h4 M6 6l2.5 2.5 M15.5 15.5L18 18 M18 6l-2.5 2.5 M8.5 15.5L6 18']]},
  {id:'ends', kicker:'Tes pointes', title:'Quand tu les démêles, tes pointes…', hint:'Les longueurs ne se comportent pas toujours comme les racines.', options:[
    ['Glissent facilement','Le peigne passe sans souci','M4 12h16 M14 6l6 6-6 6'],
    ['Font des nœuds','Il faut s’y reprendre à plusieurs fois','M8 8c4-4 8 0 4 4s0 8 4 4 M4 16c2 2 4 2 6 0'],
    ['Sont rêches ou cassent','Sèches au toucher, fourchues','M5 19L19 5 M8 5l2 3 M14 16l3 3 M16 9l3-1']]},
  {id:'goal', kicker:'Ton envie', title:'Le matin, tu aimerais surtout…', hint:'Choisis ce qui te ferait le plus plaisir.', options:[
    ['Des cheveux tout doux','Des longueurs souples et brillantes','M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z'],
    ['Plus de volume','Des racines qui ne s’aplatissent pas','M12 20V4 M6 10l6-6 6 6 M4 20h16'],
    ['Des boucles définies','Un ressort net, sans paquets','M7 3a3 3 0 1 1 0 6 3 3 0 1 0 0 6 3 3 0 1 1 0 6 M14 8h6 M14 12h6 M14 16h6'],
    ['Moins de frisottis','Une chevelure plus disciplinée','M4 8c2-2 4 2 6 0s4 2 6 0 4 2 4 2 M4 16h16']]},
  {id:'color', kicker:'Ta couleur', title:'Tes cheveux sont colorés ?', hint:'La coloration change les besoins des longueurs.', options:[
    ['Non, couleur naturelle','Jamais colorés ou presque','M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'],
    ['Coloration ou mèches','Une couleur ou un balayage','M4 20l7-7 M14 4l6 6-9 9H5v-6z'],
    ['Décoloration','Éclaircis, blonds polaires…','M12 4v2 M12 18v2 M4 12h2 M18 12h2 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z']]},
  {id:'salon', kicker:'Ton prochain rendez-vous', title:'Au salon, tu aimerais…', hint:'Rien ne t’engage : ça nous aide à te proposer une inspiration.', options:[
    ['Raccourcir franchement','Changer de tête !','M6 6a3 3 0 1 0 0 .1 M6 18a3 3 0 1 0 0 .1 M8.5 7.5L20 19 M8.5 16.5L20 5'],
    ['Garder ma longueur','Juste rafraîchir les pointes','M4 12h16 M8 8l-4 4 4 4 M16 8l4 4-4 4'],
    ['Changer autour du visage','Une frange, un dégradé…','M12 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M7 9c2-2 8-2 10 0 M9 20h6'],
    ['Me faire tresser','Tresses, nattes, twists','M8 3c4 3-4 6 0 9s-4 6 0 9 M16 3c-4 3 4 6 0 9s4 6 0 9']]}
];
const kidQuestions = ['texture','ends'];
const QKEY = 'nhDiag2';
let quizState = (() => { try { const v = JSON.parse(load(QKEY)); if (v && typeof v === 'object' && v.answers) return v; } catch {} return {who:'', answers:{}, step:0}; })();
let audience = quizState.who === 'kid' ? 'Enfant' : quizState.who === 'me' ? 'Moi' : '';
const route = () => quizState.who === 'kid' ? questions.filter(q => kidQuestions.includes(q.id)) : questions;
function routeLength() { return route().length; }
let step = quizState.step;
// Kept for the salon suggestions: answers by question id.
const ans = id => quizState.answers[id];
const quizDone = () => !!quizState.who && route().every(q => Number.isInteger(ans(q.id)));
function persistQuiz() { quizState.step = step; store(QKEY, JSON.stringify(quizState)); }
function quizView() { return document.getElementById('quiz'); }
const qsvg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function restartConsultation() { quizState = {who:'', answers:{}, step:0}; audience = ''; step = 0; persistQuiz(); openQuiz(); }
function chooseAudience(who) { quizState.who = who; audience = who === 'kid' ? 'Enfant' : 'Moi'; step = 0; persistQuiz(); openQuiz(); focusQuiz(); }
function openQuiz() {
  const v = quizView(); if (!v) return;
  if (!quizState.who) {
    v.innerHTML = `<div class="dx-start"><span class="eyebrow">DIAGNOSTIC GRATUIT · 1 MINUTE</span><h3>Découvre la routine faite pour tes cheveux</h3><p>Quelques questions en un clic chacune, et on te propose les bons gestes, les bons soins et une idée de coupe à montrer au salon.</p><div class="dx-who"><button class="dx-card big" onclick="chooseAudience('me')"><span class="dx-ico">${qsvg('M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0')}</span><b>Pour moi</b><small>7 questions · ado ou adulte</small></button><button class="dx-card big" onclick="chooseAudience('kid')"><span class="dx-ico">${qsvg('M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20a6 6 0 0 1 12 0 M17 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M14 20a4 4 0 0 1 8 0')}</span><b>Pour mon enfant</b><small>2 questions · à faire ensemble</small></button></div></div>`;
    return;
  }
  if (step >= routeLength() && quizDone()) return quizState.who === 'kid' ? kidResult() : routine();
  if (step >= routeLength()) step = route().findIndex(q => !Number.isInteger(ans(q.id)));
  quiz();
}
function quiz() {
  const list = route(), q = list[step], total = list.length;
  quizView().innerHTML = `<div class="dx-q" data-dir="${quizView().dataset.direction || 'next'}">
    <div class="dx-top"><button class="dx-back" onclick="${step ? 'moveQuiz(-1)' : 'restartConsultation()'}" aria-label="Question précédente">←</button><div class="dx-bar" role="progressbar" aria-label="Progression" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${step + 1}">${list.map((_, k) => `<i class="${k < step ? 'done' : k === step ? 'now' : ''}"></i>`).join('')}</div><span class="dx-num">${step + 1}/${total}</span></div>
    <span class="eyebrow">${q.kicker.toUpperCase()}</span><h3 id="dxTitle" tabindex="-1">${q.title}</h3><p class="dx-hint">${q.hint}</p>
    <div class="dx-options${q.options.length === 3 ? ' three' : ''}" role="radiogroup" aria-labelledby="dxTitle">${q.options.map(([label, sub, icon], k) => `<button class="dx-card${ans(q.id) === k ? ' picked' : ''}" role="radio" aria-checked="${ans(q.id) === k}" onclick="pickAnswer(${k}, this)"><span class="dx-ico">${qsvg(icon)}</span><b>${label}</b><small>${sub}</small></button>`).join('')}</div>
    <small class="dx-save">Tes réponses restent sur cet appareil.</small></div>`;
}
let pickTimer;
function pickAnswer(k, btn) {
  const q = route()[step];
  quizState.answers[q.id] = k; persistQuiz();
  btn.parentElement.querySelectorAll('.dx-card').forEach(c => { c.classList.toggle('picked', c === btn); c.setAttribute('aria-checked', String(c === btn)); });
  clearTimeout(pickTimer);
  pickTimer = setTimeout(() => moveQuiz(1), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280);
}
function focusQuiz() { const el = quizView()?.querySelector('h3'); if (!el) return; el.tabIndex = -1; el.focus({preventScroll: true}); const top = quizView().getBoundingClientRect().top; if (top < 0 || top > innerHeight * .5) quizView().scrollIntoView({block: 'start', behavior: 'smooth'}); }
function moveQuiz(delta) {
  quizView().dataset.direction = delta < 0 ? 'back' : 'next';
  step = Math.min(routeLength(), Math.max(0, step + delta));
  persistQuiz(); openQuiz(); focusQuiz();
}
function profileChips() {
  return route().map(q => `<span>${q.options[ans(q.id)][0]}</span>`).join('');
}
function kidResult() {
  const curly = ans('texture') >= 2, knots = ans('ends') > 0;
  quizView().innerHTML = `<div class="results dx-result"><div class="dx-hero"><span class="eyebrow">LE CARNET FAMILLE</span><h3>La routine de ton enfant</h3><div class="dx-chips">${profileChips()}</div><p>Des gestes simples, à faire ensemble, pour laver et démêler sans larmes.</p></div>
    <div class="steps">${[['01 · LAVER','Un shampoing doux','Une petite noisette suffit. Masse le cuir chevelu, puis rince bien.'],['02 · DÉMÊLER', knots ? 'Par petites sections' : 'En douceur', (curly ? 'Démêle les boucles mèche par mèche, sur cheveux mouillés avec le démêlant. ' : 'Commence par les pointes et remonte petit à petit. ') + 'Tiens la mèche au-dessus du nœud pour ne pas tirer.'],['03 · LE SOIR','Préparer le lendemain', curly ? 'Une tresse lâche pour la nuit garde les boucles et évite les nœuds.' : 'Une queue de cheval basse et souple évite les nœuds au réveil.']].map(([k,t,p])=>`<article><span class="eyebrow">${k}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div>
    <h2>Les soins conseillés</h2><div class="grid">${cards([products[7], products[13]])}</div><button class="cta" onclick="addToCart([7,13])">Ajouter les 2 soins au panier</button>
    <p class="dx-note">Vérifie toujours l’âge indiqué sur la notice du produit.</p>${salonSuggestions()}<button class="dx-restart" onclick="restartConsultation()">↺ Refaire le diagnostic</button></div>`;
  draw();
}
function styleNotes() {
  const wish = ans('salon'), tex = ans('texture'), len = ans('length');
  const look = wish === 3 ? 2 : wish === 2 ? 4 : wish === 0 ? (tex <= 1 ? 3 : 6) : tex === 3 ? 5 : tex === 2 ? 0 : len === 0 ? 6 : 1;
  return `<div class="salonnote"><span class="eyebrow">À MONTRER AU SALON</span><h3>Ton idée de coupe : ${styles[look][0]}</h3><p>${styles[look][2]} ${styles[look][3]}</p>${A('Voir toutes les coupes', 'inspiration', 'link')}</div>`;
}
function careKit() {
  const tex = ans('texture'), len = ans('length'), scalp = ans('scalp'), ends = ans('ends'), goal = ans('goal'), color = ans('color');
  const kit = [];
  kit.push(scalp === 2 ? 7 : 1);
  if (tex >= 2 || ends === 2 || color === 2) kit.push(0);
  else if (ends === 1 || (len > 0 && tex <= 1)) kit.push(3);
  if (goal === 1) kit.push(len === 0 ? 6 : 12);
  else if (goal === 2) kit.push(tex === 3 ? 9 : 4);
  else if (goal === 3 || goal === 0 || color > 0) kit.push(2);
  if (len === 0 && tex <= 1 && goal !== 1 && kit.length < 4) kit.push(11);
  if (tex === 3 && !kit.includes(9) && kit.length < 4) kit.push(9);
  if (goal === 2 && tex !== 3 && kit.length < 4) kit.push(8);
  return [...new Set(kit)].slice(0, 4);
}
function routine() {
  const tex = ans('texture'), len = ans('length'), scalp = ans('scalp'), ends = ans('ends'), goal = ans('goal'), color = ans('color');
  const kit = careKit();
  const wash = ['Tous les 2 jours, c’est normal pour toi : masse bien les racines et rince à l’eau tiède, jamais trop chaude.', 'Deux à trois shampoings par semaine suffisent. Masse les racines, sans frotter les longueurs.', 'Espace les shampoings et choisis une base très douce. Masse du bout des doigts, sans gratter.'][scalp];
  const care = kit.includes(0) ? 'Applique le masque sur les longueurs, jamais sur les racines. Laisse poser 5 minutes, puis rince.' : kit.includes(3) ? 'Mets l’après-shampoing sur les longueurs et démêle à ce moment-là, avec un peigne à dents larges.' : 'Presse tes cheveux dans une serviette, sans les frotter.';
  const finish = ['Une goutte d’huile chauffée entre les mains, sur les pointes seulement.', len === 0 ? 'Une touche de poudre aux racines, puis soulève du bout des doigts.' : 'La mousse sur cheveux humides, tête en bas pour sécher les racines.', 'Froisse les mèches humides avec le produit, puis ne touche plus jusqu’au séchage.', 'Lisse une goutte d’huile sur la surface des cheveux pour calmer les frisottis.'][goal];
  const night = tex >= 2 ? 'Dors sur une taie en satin ou fais un ananas (chignon lâche sur le haut de la tête) pour garder tes boucles.' : ends > 0 ? 'Attache tes cheveux avec un chouchou souple : fini les nœuds au réveil.' : 'Brosse doucement avant de dormir pour répartir le sébum sur les longueurs.';
  const intro = `${['Tes cheveux lisses', 'Tes ondulations', 'Tes boucles', 'Tes cheveux crépus'][tex]} ${['ont surtout besoin de légèreté', 'aiment l’hydratation sans être alourdis', 'ont soif d’hydratation', 'demandent beaucoup de nutrition'][tex]}${color === 2 ? ', et la décoloration les a fragilisés' : color === 1 ? ', et ta coloration mérite d’être protégée' : ''}. Voici ta routine en 4 gestes.`;
  quizView().innerHTML = `<div class="results dx-result"><div class="dx-hero"><span class="eyebrow">TON PROFIL CAPILLAIRE</span><h3>Ta routine sur mesure</h3><div class="dx-chips">${profileChips()}</div><p>${intro}</p></div>
    <div class="steps">${[['01 · LE LAVAGE', scalp === 0 ? 'Des racines nettes' : scalp === 2 ? 'Un cuir chevelu apaisé' : 'Un lavage doux', wash], ['02 · LE SOIN', 'Nourrir les longueurs', care], ['03 · LA FINITION', ['Douceur', 'Volume', 'Définition', 'Discipline'][goal], finish], ['04 · LA NUIT', 'Préparer le lendemain', night]].map(([k,t,p])=>`<article><span class="eyebrow">${k}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}</div>
    ${styleNotes()}<h2>Tes ${kit.length} soins conseillés</h2><ul class="kit-uses">${kit.map(i=>`<li><strong>${products[i][0]}</strong> · ${products[i][4]}</li>`).join('')}</ul><div class="grid">${cards(kit.map(n => products[n]))}</div><button class="cta" onclick="addToCart([${kit.join(',')}])">Ajouter toute ma sélection au panier</button>${salonSuggestions()}<button class="dx-restart" onclick="restartConsultation()">↺ Refaire le diagnostic</button></div>`;
  draw();
}
function readOrders() {
  return list(
    "nhOrders",
    (o) =>
      o &&
      typeof o.owner === "string" &&
      /^NH-[A-Z0-9]+$/.test(o.ref) &&
      Number.isInteger(o.qty) &&
      o.qty > 0 &&
      Number.isFinite(o.amount),
  );
}
const price = (n) =>
    n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" }),
  total = () => cart.reduce((s, n) => s + products[n][3], 0);
let alias = load("nhAlias") || "";
function accountLabel() {
  accountBtn.textContent = alias || "Mon compte";
}
function account(resumePayment = false) {
  if (!alias) {
    pop(
      `${head("ESPACE PERSONNEL", "Mon compte")}<p>${resumePayment ? "Votre panier est conservé. Ouvrez votre espace personnel, puis confirmez le paiement. " : ""}Choisissez un pseudo pour retrouver vos commandes simulées sur cet appareil. Aucun mot de passe nécessaire.</p><form id="profileForm"><label>Pseudo <input id="pseudo" required maxlength="24" autocomplete="off"></label><button class="cta">Ouvrir mon espace</button></form>`,
    );
    profileForm.onsubmit = (e) => {
      e.preventDefault();
      const v = pseudo.value.trim();
      if (!v) return;
      alias = v;
      store("nhAlias", v);
      accountLabel();
      resumePayment ? checkout() : account();
    };
    return;
  }
  let orders = readOrders().filter((o) => o.owner === alias);
  pop(
    `${head("MON ESPACE LOCAL", "Mon carnet beauté")}<p id="welcome"></p><h3>Mes commandes simulées</h3>${orders.length ? orders.map((o) => `<div class="row"><span>${o.ref} · ${o.qty} article(s)</span><b>${price(o.amount)}</b></div>`).join("") : "<p>Aucune commande pour le moment.</p>"}<button onclick="alias='';store('nhAlias',null);accountLabel();modal.close()">Se déconnecter</button>`,
  );
  welcome.textContent = "Bienvenue, " + alias + " !";
}
function quantity(n, d) {
  if (d > 0) cart.push(n);
  else cart.splice(cart.indexOf(n), 1);
  save();
  bag();
}
function bag() {
  pop(
    head("MA SÉLECTION", "Mon panier") +
      (cart.length
        ? [...new Set(cart)]
            .map(
              (n) =>
                `<div class="row"><div><b>${products[n][0]}</b><small class="sub">${price(products[n][3])} / unité</small></div><div><button aria-label="Retirer une unité" onclick="quantity(${n},-1)">−</button> ${cart.filter((i) => i === n).length} <button aria-label="Ajouter une unité" onclick="quantity(${n},1)">+</button></div></div>`,
            )
            .join("") +
          `<div class="row">Total <b>${price(total())}</b></div><button class="cta" onclick="checkout()">Passer au paiement →</button>`
        : "<p>Votre sélection est encore vide.</p><button onclick=\"modal.close();location.hash='boutique'\">Explorer les soins</button>"),
  );
}
function checkout() {
  if (!cart.length) return bag();
  pop(
    `${head("CAISSE · SIMULATION", "Finaliser ma commande")}<p>Aucun débit, aucune livraison. N’entrez pas de coordonnées bancaires.</p><div class="testcard">CARTE DE DÉMONSTRATION<br><strong>•••• &nbsp; •••• &nbsp; •••• &nbsp; 4242</strong></div><div class="row">${cart.length} article(s) · Total <b>${price(total())}</b></div><button class="cta" onclick="pay()">Simuler le paiement de ${price(total())}</button> <button onclick="bag()">Retour</button>`,
  );
}
function pay() {
  if (!cart.length) return bag();
  if (!alias) return account(true);
  let o = {
    owner: alias,
    ref: "NH-" + Date.now().toString(36).toUpperCase(),
    qty: cart.length,
    amount: total(),
  };
  if (alias) store("nhOrders", JSON.stringify([o, ...readOrders()]));
  cart = [];
  save();
  pop(
    `${head("PAIEMENT SIMULÉ", "Merci pour votre commande !")}<p>Référence <b>${o.ref}</b><br>${o.qty} article(s) · ${price(o.amount)}<br>Aucun montant n’a été débité.</p><button onclick="modal.close()">Continuer ma visite</button>`,
  );
}
accountLabel();
render();
