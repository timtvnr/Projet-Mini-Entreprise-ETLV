// Profil Instagram de démonstration de New H'air, sur le modèle de l'application.
// Tout reste sur l'appareil : abonnement, j'aime, enregistrements, commentaires et messages.
const d = definitions.instagram;
const ME = 'newhair.grenoble';
const posts = [
  {img:['afro','gel'], title:'Porter son volume au naturel', place:'Grenoble, France', date:'17 décembre', ago:'2 j', likes:412, pinned:true,
   text:'On garde du volume sur les côtés pour dessiner une forme bien ronde ✨ Swipe pour voir le gel qu’on utilise pour définir 👉\nQuel détail tu montrerais à ton coiffeur ?\n#cheveuxcrepus #afro #newhair #grenoble',
   comments:[["lou.carnet","Le volume sur les côtés, c’est exactement la forme que je cherchais 😍","2 j",14],["jade.l","On peut garder un peu de longueur dessus ?","2 j",3],[ME,"@jade.l oui ! Montre au salon la hauteur que tu veux garder, avec ta main à plat au-dessus de la tête 🙌","1 j",5,1],["amina.b","Le gel en 2e photo, il fige ou il reste souple ?","2 j",4],[ME,"@amina.b il reste souple si tu froisses les boucles une fois sèches 😉","1 j",3,1],["kenza.curls","Enfin une coupe afro qui n’est pas juste « on coupe tout » 👏👏","1 j",9],["yanis.38","Ma sœur a exactement cette coupe, je lui montre","1 j",1],["rose.alpes","La lumière sur cette photo 🔥","22 h",2]]},
  {img:['pate'], title:'Le court texturé', place:'Lycée Philippine Duchesne', date:'14 décembre', ago:'5 j', likes:356, pinned:true, reel:true, views:'2 874',
   text:'Trois mèches, un peu de pâte, et c’est tout 💪 La pâte se chauffe d’abord entre les doigts, puis on pince quelques mèches plutôt que toute la coupe.\n#coupecourte #hairtips #newhair',
   comments:[["milo.38","Tu mets la pâte avant ou après le séchage ?","5 j",2],[ME,"@milo.38 sur cheveux secs ! Commence par 2-3 mèches seulement, sinon tu ne vois plus où ajouter du relief","5 j",6,1],["sam.atelier","Le geste est super clair 🔥","4 j",4],["nathan.r","Ça tient toute la journée au lycée ? 😅","4 j",7],[ME,"@nathan.r testé par Cameron du matin au soir, même en EPS 💪","4 j",11,1],["lucas_drt","Pâte ou cire pour des cheveux épais ?","3 j",1],[ME,"@lucas_drt plutôt la cire si tes cheveux sont très épais, elle tient plus","3 j",2,1],["enzo.gnb","Je viens de commander 🙏","2 j",3]]},
  {img:['mousse'], title:'Argenté et aérien', place:'Grenoble, France', date:'10 décembre', ago:'1 sem.', likes:298,
   text:'Un mouvement léger sur des cheveux argentés : notre inspiration du jour 🤍 Le gris, ça se porte avec fierté.\n#cheveuxblancs #silverhair #newhair',
   comments:[["iris.gris","Enfin une inspiration avec des cheveux argentés ! 🙏","1 sem.",21],["rose.alpes","Ce gris avec le volume sur le dessus 🤍","1 sem.",7],["mamie.claude38","Ma petite-fille m’a montré votre page, très joli travail les jeunes","1 sem.",16],[ME,"@mamie.claude38 merci beaucoup, ça nous touche énormément 🥹","1 sem.",6,1],["patrick.v","On a souvent l’impression que les cheveux blancs c’est « laisser tomber », ici c’est tout l’inverse","6 j",8],["iris.gris","@patrick.v exactement !","6 j",2,1]]},
  {img:['demelant','conditioner'], title:'Le rituel du démêlage', place:'Grenoble, France', date:'6 décembre', ago:'1 sem.', likes:241,
   text:'Les matins pressés avec les enfants 😅 Notre astuce : on commence par les pointes et on remonte petit à petit, sans tirer.\n#routinefamille #demelage #newhair',
   comments:[["noa.family","Je garde cette idée pour le démêlage du matin, merci !","1 sem.",9],["ines.c","Vous commencez par les racines ou les pointes ?","1 sem.",1],[ME,"@ines.c toujours par les pointes, en tenant la mèche au-dessus du nœud 😉","1 sem.",4,1],["sophie.m.38","Ma fille hurle à chaque démêlage 😩 on essaie demain","1 sem.",5],[ME,"@sophie.m.38 courage ! Le démêlant sur cheveux bien mouillés change tout, tiens-nous au courant","1 sem.",3,1],["sophie.m.38","@newhair.grenoble zéro cri ce matin, je n’y croyais pas 😂","6 j",12,1],["karim.b","Le peigne à dents larges, ça change vraiment ?","6 j",2]]},
  {img:['rideau'], title:'Une frange qui s’ouvre', place:'Grenoble, France', date:'2 décembre', ago:'2 sem.', likes:387,
   text:'La frange rideau, on l’adore 😍 Pour l’expliquer au salon : indique à quelle hauteur doit tomber la mèche la plus courte.\n#frangerideau #curtainbangs #newhair',
   comments:[["lia.studio","Je montrerais cette longueur de frange au salon !","2 sem.",11],["max.l","Je garde la photo pour mon prochain rendez-vous 📌","2 sem.",3],["clara.vnt","C’est galère à coiffer le matin ou pas ?","2 sem.",4],[ME,"@clara.vnt 2 minutes au sèche-cheveux avec une brosse ronde, en écartant vers l’extérieur 👌","2 sem.",6,1],["manon.lpt","J’ai fait la même la semaine dernière, je valide à 100 %","12 j",5],["jade.l","Trop belle 😍","12 j",1]]},
  {img:['huile'], title:'Le geste en finition', place:'Grenoble, France', date:'28 novembre', ago:'3 sem.', likes:205,
   text:'Une goutte dans les paumes, on frotte, puis un passage léger sur les pointes. On en rajoute seulement si besoin 💧\n#huilecapillaire #pointes #newhair',
   comments:[["camille.r","Juste sur les pointes ?","3 sem.",1],[ME,"@camille.r oui, juste les pointes, et une seule goutte pour commencer","3 sem.",3,1],["sacha.notes","Bonne idée de commencer par une seule goutte, j’en mettais beaucoup trop 🙈","3 sem.",2],["emma.blonde","Ça marche sur cheveux décolorés ?","3 sem.",3],[ME,"@emma.blonde oui, c’est même là qu’elle est la plus utile ✨","3 sem.",2,1],["louis.dlr","Le flacon est trop beau","2 sem.",4]]},
  {img:['tresses'], title:'Les tresses sculptées', place:'Grenoble, France', date:'24 novembre', ago:'3 sem.', likes:468,
   text:'Des tresses comme des sculptures 🖤 Avant de réserver, précise la taille des tresses et demande une tension confortable.\n#tresses #braids #coiffureafro',
   comments:[["amina.b","Magnifique 😍😍","3 sem.",8],["theo.s","Ça prend combien de temps à faire ?","3 sem.",0],[ME,"@theo.s ça dépend de la taille : de 3 h à toute une journée ! Demande au salon au moment de réserver","3 sem.",2,1],["fatou.d","Le motif est incroyable, c’est où à Grenoble ?","3 sem.",6],[ME,"@fatou.d on a mis nos adresses dans le carnet grenoblois sur notre site 📍","3 sem.",3,1],["kenza.curls","Pensez au bonnet en satin la nuit pour les garder plus longtemps 💡","2 sem.",14],[ME,"@kenza.curls super conseil, merci 🙏","2 sem.",2,1]]},
  {img:['solide','shampoing'], title:'La trousse du week-end', place:'Annecy, France', date:'19 novembre', ago:'4 sem.', likes:176,
   text:'Le shampoing solide part en week-end avec nous 🧳 Pense à le sortir de sa boîte en arrivant pour qu’il sèche bien.\n#zerodechet #shampoingsolide #newhair',
   comments:[["theo.s","La boîte reste ouverte après la douche ?","4 sem.",1],[ME,"@theo.s oui, laisse-le sécher avant de refermer 👍","4 sem.",2,1],["zoe.green","Le zéro déchet 🌱 trop bien","4 sem.",5],["hugo.trail","Parfait pour les sorties en montagne, ça prend pas de place","4 sem.",3],["marie.annecy","Il dure combien de lavages environ ?","3 sem.",1],[ME,"@marie.annecy à peu près autant qu’un flacon de 250 ml si tu le laisses bien sécher","3 sem.",2,1]]},
  {img:['pixie'], title:'La coupe pixie', place:'Grenoble, France', date:'15 novembre', ago:'5 sem.', likes:322,
   text:'Courte à la nuque, du relief sur le dessus ✂️ Choisis la longueur que tu veux garder sur le front avant la coupe.\n#pixiecut #coupecourte #newhair',
   comments:[["jade.l","J’ose pas encore mais un jour 😂","5 sem.",6],["lou.carnet","Trop belle cette coupe","5 sem.",2],[ME,"@jade.l on t’attend 😏✂️","5 sem.",4,1],["oceane.r","Je l’ai fait l’an dernier, meilleure décision de ma vie","5 sem.",11],["nina.k","Ça repousse vite si on regrette ? 😬","4 sem.",3],["oceane.r","@nina.k environ 1 cm par mois, mais on ne regrette pas 😄","4 sem.",5,1]]},
  {img:['brume'], title:'Le réveil des boucles', place:'Grenoble, France', date:'10 novembre', ago:'6 sem.', likes:189, reel:true, views:'1 932',
   text:'Pas besoin de tout remouiller le matin 🌿 Quelques pressions de brume dans les mains, puis sur les mèches aplaties.\n#boucles #curlyhair #routine',
   comments:[["sarah.m","Il faut remouiller toute la tête ?","6 sem.",0],[ME,"@sarah.m non, seulement les mèches à remettre en forme !","6 sem.",3,1],["kenza.curls","Le refresh du matin, indispensable pour les bouclées","6 sem.",7],["lea.wavy","Ça sent bon ?","5 sem.",1],[ME,"@lea.wavy une odeur très légère, ça ne reste pas","5 sem.",1,1]]},
  {img:['carre'], title:'Le carré graphique', place:'Grenoble, France', date:'4 novembre', ago:'7 sem.', likes:301,
   text:'Une ligne nette qui souligne la mâchoire 🖤 Montre où tu veux que le carré arrive une fois les cheveux secs.\n#carre #bob #newhair',
   comments:[["alice.b","Il peut rester assez long pour être attaché ?","7 sem.",2],[ME,"@alice.b oui, dis-le au salon avant la coupe : on garde quelques centimètres de plus derrière","7 sem.",1,1],["sam.atelier","La ligne de cette coupe est très nette","7 sem.",4],["julie.prof","Le carré, c’est intemporel 👌","7 sem.",3],["thomas.gr","Ma copine veut la même, je lui envoie","6 sem.",1]]},
  {img:['hero','logo'], title:'Notre toute première publication', place:'Grenoble, France', date:'28 octobre', ago:'8 sem.', likes:537,
   text:'Bienvenue chez New H’air ✨ On est Pauline, Cameron, Louise et Timothée, et on lance notre mini-entreprise au lycée ! Notre idée : comprendre ses cheveux avant de choisir un soin.\nAbonne-toi pour suivre l’aventure 💛\n#minientreprise #newhair #grenoble',
   comments:[["lou.carnet","Trop fière de vous !! 👏👏","8 sem.",32],["mme.durand","Bravo à toute l’équipe, beau projet","8 sem.",18],[ME,"@mme.durand merci madame 🙏","8 sem.",6,1],["noa.family","Hâte de tester le diagnostic","8 sem.",7],["pauline.nh","Fière de faire partie de cette aventure avec vous 💛","8 sem.",24],["cameron.nh","Ça commence 🚀","8 sem.",19],["louise.nh","On vous prépare plein de choses, restez connectés ✨","8 sem.",17],["timothee.nh","Merci pour tous vos messages !!","8 sem.",21]]}
];
const tagged = [
  {img:'masque', by:'lou.carnet', text:'Mon dimanche soin avec le masque @newhair.grenoble 🧖‍♀️'},
  {img:'lait', by:'amina.b', text:'Le lait de coiffage avant les twists, validé ✅ @newhair.grenoble'},
  {img:'shampoing', by:'theo.s', text:'Reçu le shampoing douceur @newhair.grenoble 🙌'},
  {img:'cire', by:'milo.38', text:'Petite coiffure du lundi avec la cire @newhair.grenoble'}
];
const highlights = {
  'Nous': [['hero','On est New H’air 👋'],['logo','4 élèves, 1 mini-entreprise'],['demelant','Des gestes pour toute la famille']],
  'Produits': [['pate','La pâte souple'],['brume','La brume du matin'],['solide','Le shampoing solide']],
  'Prix': [['gel','Gel définition · 14 €'],['masque','Masque nutritif · 24 €'],['huile','Huile sublime · 29 €']],
  'Avis': [['afro','« Exactement la forme que je cherchais »\nlou.carnet'],['mousse','« Enfin des cheveux argentés ! »\niris.gris'],['carre','« Une ligne très nette »\nsam.atelier']],
  'Grenoble': [['carre','Nos salons à Grenoble 📍'],['rideau','Prépare ton rendez-vous'],['tresses','Spécialistes coiffure afro']]
};
const highlightCover = {Nous:'logo', Produits:'pate', Prix:'shampoing', Avis:'afro', Grenoble:'carre'};
const highlightLink = {Nous:['Notre histoire','accueil'], Produits:['Voir la boutique','boutique'], Prix:['Voir les prix','boutique'], Avis:['Inspirations','inspiration'], Grenoble:['Voir la carte','coiffeurs']};

const P = {
  back:'M15 5l-7 7 7 7', chev:'M6 9l6 6 6-6', more:'M5 12h.01M12 12h.01M19 12h.01', bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4',
  heart:'M12 20.5s-8-4.7-8-11A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 20 9.5c0 6.3-8 11-8 11z',
  comment:'M20.6 16.5A9 9 0 1 0 17 20l4 1z', send:'M22 3L9.2 10.1 M22 3l-7 18-4.2-9.6L2 7.8z', save:'M19 21l-7-5-7 5V3h14z',
  repost:'M17 2l3 3-3 3 M4 11V9a4 4 0 0 1 4-4h12 M7 22l-3-3 3-3 M20 13v2a4 4 0 0 1-4 4H4',
  grid:'M3 3h18v18H3z M9 3v18 M15 3v18 M3 9h18 M3 15h18', reels:'M3 3h18v18H3z M3 8h18 M8 3l3 5 M14 3l3 5 M10 11.5l5 3-5 3z',
  tag:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6.5 18.5a6.5 6.5 0 0 1 11 0',
  home:'M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z', search:'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z M21 21l-5.2-5.2',
  plus:'M3 3h18v18H3z M12 7.5v9 M7.5 12h9', explore:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M15.5 8.5l-2 5-5 2 2-5z',
  person:'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M3 21a7 7 0 0 1 14 0 M19 8v6 M16 11h6', link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  carousel:'M7 7h12v12H7z M4 16V4h12', pin:'M15 3l6 6-3 1-4 4 1 5-2 1-4-4-5 5 M9 11l-4-4', play:'M7 4l13 8-13 8z', close:'M6 6l12 12 M18 6L6 18', pause:'M8 5v14 M16 5v14', menu:'M3 6h18 M3 12h18 M3 18h18'
};
const svg = (k, cls='') => `<svg class="ic ${cls}" aria-hidden="true" viewBox="0 0 24 24"><path d="${P[k]}"/></svg>`;
const pic = k => `../assets/${k}.webp`;
const num = n => n.toLocaleString('fr-FR');
const esc = t => t.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const colors = ['#f4d9cf','#dde7f3','#e6def4','#dcefe2','#f6e7c8','#f3dbe6'];
const face = u => u === ME ? `<img class="av" src="${pic('logo')}" alt="">` : `<span class="av" style="background:${colors[[...u].reduce((a,c)=>a+c.charCodeAt(0),0)%colors.length]}">${u[0].toUpperCase()}</span>`;
const caption = t => esc(t).replace(/#([\wÀ-ÿ]+)/g,'<a class="hash">#$1</a>').replace(/@([\w.]+)/g,'<a class="hash">@$1</a>').replace(/\n/g,'<br>');

const KEY = 'nhClub:instagram';
let s = {}; try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const mine = i => Array.isArray(s['comments'+i]) ? s['comments'+i] : [];
const liked = i => !!s['like'+i], saved = i => !!s['save'+i];
const likeCount = i => posts[i].likes + Number(liked(i));
const commentCount = i => posts[i].comments.length + mine(i).length;
const wide = matchMedia('(min-width: 900px)');
let tab = 'grid';

// ---------- Cadre de page ----------
document.querySelector('.desktop-rail').innerHTML = `<strong class="wordmark">Instagram</strong>
  ${[['home','Accueil','../index.html'],['search','Boutique','../index.html#boutique'],['explore','Inspirations','../index.html#inspiration'],['reels','Diagnostic','../index.html#diagnostic']].map(([k,t,h])=>`<a href="${h}">${svg(k)}<span>${t}</span></a>`).join('')}
  <button data-act="dm">${svg('send')}<span>Messages</span></button>
  <button data-act="notif">${svg('heart')}<span>Notifications</span></button>
  <a href="#page" aria-current="page"><img src="${pic('logo')}" alt=""><span>Profil</span></a>
  <a class="rail-bottom" href="facebook.html">${svg('menu')}<span>Facebook</span></a>`;
document.querySelector('header').innerHTML = `<a href="../index.html" aria-label="Retour au site">${svg('back')}</a><b>${ME}</b><button data-act="notif" aria-label="Notifications">${svg('bell')}</button><button data-act="menu" aria-label="Options">${svg('more')}</button>`;
const tabbar = document.createElement('div');
tabbar.className = 'tabbar'; tabbar.setAttribute('role','navigation'); tabbar.setAttribute('aria-label','Raccourcis');
tabbar.innerHTML = `<a href="../index.html" aria-label="Accueil">${svg('home')}</a><a href="../index.html#boutique" aria-label="Boutique">${svg('search')}</a><a href="../index.html#diagnostic" aria-label="Diagnostic">${svg('plus')}</a><a href="../index.html#inspiration" aria-label="Inspirations">${svg('reels')}</a><a href="#page" aria-current="page" aria-label="Profil"><img src="${pic('logo')}" alt=""></a>`;
document.body.append(tabbar);

// ---------- Profil ----------
const page = document.getElementById('page');
page.innerHTML = `<section class="profile">
  <button class="ring" data-story="Nous" aria-label="Voir la story de New H’air"><img src="${pic('logo')}" alt="Logo New H’air"></button>
  <div class="userline"><h1>${ME}</h1><div class="btns"><button id="follow"></button><button data-act="dm">Message</button><button class="sq" data-act="suggest" aria-label="Comptes suggérés">${svg('person')}</button><button class="sq plain" data-act="menu" aria-label="Options">${svg('more')}</button></div></div>
  <div class="head-right"><b class="dname">New H’air</b><ul class="stats"><li><b>${posts.length}</b><span>publications</span></li><li><b id="followers"></b><span>followers</span></li><li><b>${d.following}</b><span>suivi(e)s</span></li></ul></div>
  <div class="bio"><b class="dname">New H’air · For your Hair</b><span class="cat">Santé/beauté</span>
    <p>💇 Des soins et des conseils pour toutes les textures<br>🧪 Mini-entreprise ETLV · Lycée Philippine Duchesne<br>📍 Grenoble<br>👇 Fais ton diagnostic capillaire gratuit</p>
    <a class="biolink" href="../index.html#diagnostic">${svg('link')}timtvnr.github.io/new-hair</a>
    <p class="followed"><span class="faces">${['lou.carnet','iris.gris','sam.atelier'].map(face).join('')}</span>Suivi(e) par <b>lou.carnet</b>, <b>iris.gris</b> et <b>28 autres personnes</b></p></div>
  <div class="btns mobile-btns"><button class="follow-twin"></button><button data-act="dm">Message</button><button class="sq" data-act="suggest" aria-label="Comptes suggérés">${svg('person')}</button></div>
</section>
<section class="highlights" aria-label="Stories à la une">${Object.keys(highlights).map(h=>`<button data-story="${h}"><span><img src="${pic(highlightCover[h])}" alt=""></span>${h}</button>`).join('')}</section>
<nav class="tabs" aria-label="Contenus du profil"><button data-tab="grid" aria-label="Publications">${svg('grid')}<span>Publications</span></button><button data-tab="reels" aria-label="Reels">${svg('reels')}<span>Reels</span></button><button data-tab="tagged" aria-label="Identifié(e)">${svg('tag')}<span>Identifié(e)</span></button></nav>
<div id="grid"></div>`;
bindFollowerCount('instagram', s, persist);
// The mobile layout shows a second follow button under the bio, kept in step with the first.
const follow = document.getElementById('follow'), twin = page.querySelector('.follow-twin');
const syncTwin = () => { twin.textContent = follow.textContent; twin.setAttribute('aria-pressed', follow.getAttribute('aria-pressed')); };
new MutationObserver(syncTwin).observe(follow, {childList:true, attributes:true}); syncTwin();
twin.onclick = () => follow.click();

function renderGrid() {
  page.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
  const grid = document.getElementById('grid');
  if (tab === 'tagged') {
    grid.innerHTML = tagged.map((t,i)=>`<button class="tile" data-tagged="${i}" aria-label="Publication de ${t.by}"><img loading="lazy" src="${pic(t.img)}" alt=""></button>`).join('');
    return;
  }
  const list = posts.map((p,i)=>i).filter(i => tab === 'grid' || posts[i].reel);
  grid.innerHTML = list.map(i => { const p = posts[i];
    const badge = p.pinned ? svg('pin','badge') : p.reel ? svg('reels','badge') : p.img.length > 1 ? svg('carousel','badge') : '';
    return `<button class="tile${tab==='reels'?' tall':''}" data-post="${i}" aria-label="${esc(p.title)}"><img loading="lazy" decoding="async" src="${pic(p.img[0])}" alt="${esc(p.title)}">${badge}${tab==='reels'?`<span class="views">${svg('play')} ${p.views}</span>`:''}<span class="hover">${svg('heart')} ${num(likeCount(i))}　${svg('comment')} ${commentCount(i)}</span></button>`; }).join('');
}
renderGrid();

// ---------- Publications ----------
const feed = document.getElementById('post');
function postMarkup(i) {
  const p = posts[i];
  const media = p.img.map(k => `<img src="${pic(k)}" alt="${esc(p.title)}" decoding="async">`).join('');
  return `<article class="ig-post" id="ig-post-${i}" data-i="${i}">
    <div class="phead">${`<span class="ring small">${face(ME)}</span>`}<div><b>${ME}</b>${s.follow?'':' • <button class="link-follow" data-act="follow">Suivre</button>'}<small>${p.reel?'Son original · New H’air':p.place}</small></div><button data-act="menu" aria-label="Options">${svg('more')}</button></div>
    <div class="media" data-media>${media}${p.img.length>1?`<span class="count">1/${p.img.length}</span>`:''}${p.reel?`<span class="reel-tag">${svg('reels')}</span>`:''}<span class="burst">${svg('heart')}</span></div>
    ${p.img.length>1?`<div class="dots">${p.img.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</div>`:''}
    <div class="actions"><button data-act="like" aria-pressed="${liked(i)}" aria-label="J’aime">${svg('heart')}<span>${num(likeCount(i))}</span></button><button data-act="comments" aria-label="Commenter">${svg('comment')}<span>${commentCount(i)}</span></button><button data-act="repost" aria-pressed="${!!s['repost'+i]}" aria-label="Republier">${svg('repost')}</button><button data-act="share" aria-label="Partager">${svg('send')}<span>${5+i+Number(s['shares'+i]||0)}</span></button><button class="end" data-act="save" aria-pressed="${saved(i)}" aria-label="Enregistrer">${svg('save')}</button></div>
    <p class="likedby">Aimé par <b>${p.comments[0][0]===ME?'lou.carnet':p.comments[0][0]}</b> et <b>d’autres personnes</b></p>
    <p class="cap clamp"><b>${ME}</b> ${caption(p.text)}</p><button class="morecap" data-act="expand">plus</button>
    <button class="seecom" data-act="comments">Afficher les ${commentCount(i)} commentaires</button>
    <time>${p.date}</time><p class="note" role="status"></p>
    <div class="side-comments">${commentsMarkup(i)}</div><form class="addc desk"><input name="c" maxlength="240" required placeholder="Ajouter un commentaire…" aria-label="Ajouter un commentaire"><button>Publier</button></form>
  </article>`;
}
function commentsMarkup(i) {
  const p = posts[i];
  const row = ([u,t,ago,l,r]) => `<div class="crow${r?' reply':''}">${face(u)}<div><p><b>${u}</b> ${u===ME?'<span class="author">Auteur</span> ':''}<small>${ago}</small><br>${caption(t)}</p><small class="cmeta">${l?`${l} mention${l>1?'s':''} J’aime · `:''}Répondre</small></div><button class="cheart" aria-label="Aimer le commentaire">${svg('heart')}</button></div>`;
  return `<div class="crow first">${face(ME)}<div><p><b>${ME}</b> ${caption(p.text)}</p><small class="cmeta">${p.ago}</small></div></div>` + p.comments.map(row).join('') + mine(i).map(t => row(['vous', t, 'maintenant', 0], 0)).join('');
}
function openFeed(i) {
  feed.classList.toggle('single', wide.matches);
  const order = wide.matches ? [i] : posts.map((_,k)=>k);
  feed.innerHTML = `<div class="feedtop"><button data-act="close" aria-label="Fermer">${svg(wide.matches?'close':'back')}</button><div><small>${ME.toUpperCase()}</small><b id="feedTitle">Publications</b></div></div>
    ${wide.matches?`<button class="nav prev" data-step="-1" aria-label="Publication précédente">‹</button><button class="nav next" data-step="1" aria-label="Publication suivante">›</button>`:''}
    <div class="feedbody">${order.map(postMarkup).join('')}</div>`;
  feed.setAttribute('aria-labelledby','feedTitle');
  if (!feed.open) feed.showModal();
  bindPosts();
  if (!wide.matches) document.getElementById('ig-post-'+i).scrollIntoView({block:'start'});
  else feed.querySelector('input')?.focus({preventScroll:true});
}
function refreshPost(i) {
  const old = document.getElementById('ig-post-'+i);
  if (!old) return;
  const media = old.querySelector('[data-media]').scrollLeft;
  old.outerHTML = postMarkup(i);
  const fresh = document.getElementById('ig-post-'+i);
  fresh.querySelector('[data-media]').scrollLeft = media;
  bindPosts(fresh);
  if (document.getElementById('sheet').open && sheetPost === i) commentsSheet(i);
}
function bindPosts(root = feed) {
  root.querySelectorAll('.ig-post').forEach(post => {
    const i = +post.dataset.i, media = post.querySelector('[data-media]');
    // Double tap on the photo likes it, as in the app.
    let last = 0;
    media.addEventListener('click', () => { const now = Date.now(); if (now - last < 320) { if (!liked(i)) { s['like'+i] = true; persist(); } heartBurst(post); refreshLater(i); } last = now; });
    media.addEventListener('scroll', () => { const k = Math.round(media.scrollLeft / media.clientWidth); post.querySelectorAll('.dots i').forEach((dot,n)=>dot.classList.toggle('on', n===k)); const c = post.querySelector('.count'); if (c) c.textContent = `${k+1}/${posts[i].img.length}`; }, {passive:true});
    const cap = post.querySelector('.cap'); if (cap.scrollHeight <= cap.clientHeight + 2) post.querySelector('.morecap').hidden = true;
    post.querySelector('.addc').onsubmit = e => { e.preventDefault(); const v = e.target.elements.c.value.trim(); if (!v) return; s['comments'+i] = [...mine(i), v]; persist(); refreshPost(i); document.getElementById('ig-post-'+i).querySelector('.addc input').focus(); };
  });
}
let burstTimer;
function heartBurst(post) { const b = post.querySelector('.burst'); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
function refreshLater(i) { clearTimeout(burstTimer); burstTimer = setTimeout(() => { const post = document.getElementById('ig-post-'+i); if (!post) return; const btn = post.querySelector('[data-act=like]'); btn.setAttribute('aria-pressed','true'); btn.querySelector('span').textContent = num(likeCount(i)); renderGrid(); }, 60); }

// ---------- Feuilles (commentaires, menus, messages) ----------
const sheet = document.getElementById('sheet');
let sheetPost = -1;
function openSheet(html, label) {
  sheet.innerHTML = `<div class="grab" aria-hidden="true"></div><h2 id="sheetTitle">${label}</h2>${html}`;
  sheet.setAttribute('aria-labelledby','sheetTitle');
  if (!sheet.open) sheet.showModal();
}
function commentsSheet(i) {
  sheetPost = i;
  openSheet(`<div class="clist">${commentsMarkup(i)}</div><div class="emojis">${['❤️','🙌','🔥','👏','😢','😍','😮','😂'].map(e=>`<button data-emoji="${e}">${e}</button>`).join('')}</div><form class="addc">${face('vous')}<input name="c" maxlength="240" required placeholder="Ajouter un commentaire pour ${ME}…" aria-label="Ajouter un commentaire"><button>Publier</button></form>`, 'Commentaires');
  const form = sheet.querySelector('form');
  form.onsubmit = e => { e.preventDefault(); const v = form.elements.c.value.trim(); if (!v) return; s['comments'+i] = [...mine(i), v]; persist(); refreshPost(i); commentsSheet(i); const l = sheet.querySelector('.clist'); l.scrollTop = l.scrollHeight; sheet.querySelector('input').focus(); };
  sheet.querySelectorAll('[data-emoji]').forEach(b => b.onclick = () => { const inp = form.elements.c; inp.value += b.dataset.emoji; inp.focus(); });
}
function menuSheet() {
  openSheet(`<div class="menu"><button data-act="about">À propos de ce compte</button><button data-act="copy">Copier l’URL du profil</button><button data-act="fb">Voir la page Facebook</button><button data-act="closesheet">Annuler</button></div>`, 'Options');
}
function aboutSheet() {
  openSheet(`<div class="about-acc"><img src="${pic('logo')}" alt=""><b>${ME}</b><p>Pour garantir la transparence de la communauté, voici des informations sur ce compte.</p><dl><div><dt>Date d’inscription</dt><dd>Octobre 2026</dd></div><div><dt>Compte basé en</dt><dd>France</dd></div><div><dt>Géré par</dt><dd>Pauline, Cameron, Louise et Timothée, élèves du lycée Philippine Duchesne ITEC Boisfleury</dd></div></dl><p class="fine">Profil pédagogique créé pour la mini-entreprise New H’air. Les publications, abonnés et commentaires sont scénarisés ; vos actions restent sur cet appareil.</p></div>`, 'À propos de ce compte');
}
function dmSheet() {
  const msgs = Array.isArray(s.messages) ? s.messages : [];
  openSheet(`<div class="dm"><div class="dmhead"><img src="${pic('logo')}" alt=""><b>New H’air</b><small>${ME} · Instagram</small><a href="../index.html#diagnostic">Voir le site</a></div>
    <div class="bubbles"><p class="them">Salut ! 👋 Merci de passer sur notre profil.</p><p class="them">Une question sur tes cheveux ? Le diagnostic gratuit sur notre site te propose une routine en 1 minute ✨</p>${msgs.map(m=>`<p class="me">${esc(m)}</p>`).join('')}${msgs.length?'<p class="them">Merci pour ton message ! L’équipe te répond très vite 💬</p>':''}</div>
    <form><input name="m" maxlength="400" required placeholder="Votre message…" aria-label="Votre message"><button>Envoyer</button></form><small class="fine">Messages conservés sur cet appareil uniquement.</small></div>`, 'Messages');
  const f = sheet.querySelector('form');
  f.onsubmit = e => { e.preventDefault(); const v = f.elements.m.value.trim(); if (!v) return; s.messages = [...msgs, v]; persist(); dmSheet(); const b = sheet.querySelector('.bubbles'); b.scrollTop = b.scrollHeight; sheet.querySelector('input').focus(); };
}
function suggestSheet() {
  const list = [['lou.carnet','Suivi(e) par iris.gris'],['iris.gris','Cheveux argentés & fiers'],['sam.atelier','Coiffeur · Grenoble'],['amina.b','Tresses & twists']];
  openSheet(`<div class="suggest">${list.map(([u,t])=>`<div class="srow">${face(u)}<div><b>${u}</b><small>${t}</small></div><button class="mini" aria-pressed="${!!s['sug_'+u]}" data-sug="${u}">${s['sug_'+u]?'Suivi(e)':'Suivre'}</button></div>`).join('')}</div>`, 'Suggestions pour vous');
}
function taggedSheet(k) {
  const t = tagged[k];
  openSheet(`<div class="tagpost"><div class="phead">${face(t.by)}<div><b>${t.by}</b></div></div><img src="${pic(t.img)}" alt=""><p class="cap"><b>${t.by}</b> ${caption(t.text)}</p></div>`, 'Publication identifiée');
}
let toastT;
function toast(msg) { let t = document.getElementById('igtoast'); if (!t) { t = document.createElement('div'); t.id='igtoast'; t.setAttribute('role','status'); } (document.querySelector('dialog[open]:last-of-type') || document.body).append(t); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('on'), 2200); }

// ---------- Stories ----------
const viewer = document.createElement('dialog');
viewer.className = 'story'; viewer.setAttribute('aria-label','Story'); document.body.append(viewer);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sName = '', sIdx = 0, sPaused = false, sTimer = null, sStart = 0, sLeft = 5000, opener = null;
function storyDraw() {
  const slides = highlights[sName], [img, text] = slides[sIdx], [label, route] = highlightLink[sName];
  viewer.innerHTML = `<div class="sbars">${slides.map((_,k)=>`<i class="${k<sIdx?'done':k===sIdx?'now':''}"><b></b></i>`).join('')}</div>
    <div class="shead"><img src="${pic('logo')}" alt=""><b>${ME}</b><small>${sName} · ${['2 j','5 j','1 sem.'][sIdx]||'1 sem.'}</small><button data-s="pause" aria-label="${sPaused?'Lire':'Pause'}">${svg(sPaused?'play':'pause')}</button><button data-s="close" aria-label="Fermer">${svg('close')}</button></div>
    <img class="sphoto" src="${pic(img)}" alt="">
    <button class="tap left" data-s="prev" aria-label="Précédente"></button><button class="tap right" data-s="next" aria-label="Suivante"></button>
    <div class="sticker">${esc(text).replace(/\n/g,'<br><small>')}${text.includes('\n')?'</small>':''}</div>
    <a class="slink" href="../index.html#${route}">${svg('link')} ${label}</a>
    <form class="sreply"><input name="r" placeholder="Envoyer un message…" aria-label="Répondre à la story" maxlength="200"><button type="button" data-s="like" aria-label="J’aime">${svg('heart')}</button><button aria-label="Envoyer">${svg('send')}</button></form>`;
  viewer.classList.toggle('paused', sPaused);
  sLeft = 5000; storyRun();
  viewer.querySelector('.sreply').onsubmit = e => { e.preventDefault(); const v = e.target.elements.r.value.trim(); if (!v) return; s.messages = [...(Array.isArray(s.messages)?s.messages:[]), `↪ Réponse à la story « ${sName} » : ${v}`]; persist(); e.target.reset(); toast('Message envoyé'); };
  const inp = viewer.querySelector('input'); inp.onfocus = () => storyPause(true); inp.onblur = () => storyPause(false);
}
function storyRun() { clearTimeout(sTimer); if (sPaused || document.hidden) return; sStart = Date.now(); sTimer = setTimeout(() => storyStep(1), sLeft); }
function storyPause(p) { if (p === sPaused) return; sPaused = p; viewer.classList.toggle('paused', p); if (p) { clearTimeout(sTimer); sLeft -= Date.now() - sStart; } else storyRun(); const b = viewer.querySelector('[data-s=pause]'); if (b) { b.innerHTML = svg(p?'play':'pause'); b.setAttribute('aria-label', p?'Lire':'Pause'); } }
function storyStep(n) { const next = sIdx + n; if (next >= highlights[sName].length) { const keys = Object.keys(highlights), k = keys.indexOf(sName); if (k < keys.length - 1) { sName = keys[k+1]; sIdx = 0; storyDraw(); } else viewer.close(); return; } if (next < 0) { sIdx = 0; storyDraw(); return; } sIdx = next; storyDraw(); }
function openStory(name, from) { opener = from; sName = name; sIdx = 0; sPaused = reduced.matches; storyDraw(); viewer.showModal(); s['seen_'+name] = true; persist(); from?.classList.add('seen'); }
viewer.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const a = b.dataset.s; if (a==='close') viewer.close(); else if (a==='pause') storyPause(!sPaused); else if (a==='like') { b.classList.toggle('on'); } else storyStep(a==='next'?1:-1); });
// Press and hold pauses, as in the app.
let holdT;
viewer.addEventListener('pointerdown', e => { if (e.target.closest('.tap')) holdT = setTimeout(() => { storyPause(true); viewer.dataset.held = '1'; }, 250); });
viewer.addEventListener('pointerup', () => { clearTimeout(holdT); if (viewer.dataset.held) { delete viewer.dataset.held; viewer.dataset.wasHeld = '1'; storyPause(false); } });
viewer.addEventListener('click', e => { if (viewer.dataset.wasHeld) { delete viewer.dataset.wasHeld; if (e.target.closest('.tap')) e.stopImmediatePropagation(); } }, true);
viewer.addEventListener('keydown', e => { if (e.target.matches('input')) return; if (e.key==='ArrowRight') storyStep(1); else if (e.key==='ArrowLeft') storyStep(-1); else if (e.key===' ') { e.preventDefault(); storyPause(!sPaused); } });
viewer.addEventListener('close', () => { clearTimeout(sTimer); viewer.replaceChildren(); opener?.focus(); });
document.addEventListener('visibilitychange', () => { if (viewer.open) { if (document.hidden) storyPause(true); } });
Object.keys(highlights).forEach(h => { if (s['seen_'+h]) page.querySelector(`.highlights [data-story="${h}"]`)?.classList.add('seen'); });

// ---------- Actions ----------
document.addEventListener('click', async e => {
  const b = e.target.closest('button,a[data-act]'); if (!b || viewer.contains(b)) return;
  const x = b.dataset, post = b.closest('.ig-post'), i = post ? +post.dataset.i : -1;
  if (x.tab) { tab = x.tab; renderGrid(); return; }
  if (x.post !== undefined) return openFeed(+x.post);
  if (x.tagged !== undefined) return taggedSheet(+x.tagged);
  if (x.story) return openStory(x.story, b);
  if (x.step) { const cur = +feed.querySelector('.ig-post').dataset.i; return openFeed((cur + +x.step + posts.length) % posts.length); }
  if (x.emoji) return;
  if (b.classList.contains('cheart')) { b.classList.toggle('on'); return; }
  if (x.sug) { s['sug_'+x.sug] = !s['sug_'+x.sug]; persist(); return suggestSheet(); }
  switch (x.act) {
    case 'close': return feed.close();
    case 'closesheet': return sheet.close();
    case 'follow': follow.click(); return feed.querySelectorAll('.ig-post').forEach(p => refreshPost(+p.dataset.i));
    case 'like': case 'save': case 'repost': s[x.act+i] = !s[x.act+i]; persist(); refreshPost(i); renderGrid(); if (x.act==='like' && s['like'+i]) heartBurst(document.getElementById('ig-post-'+i)); if (x.act!=='like') toast(s[x.act+i] ? (x.act==='save'?'Enregistré dans vos collections':'Republié sur votre profil') : (x.act==='save'?'Retiré des enregistrements':'Republication annulée')); document.getElementById('ig-post-'+i)?.querySelector(`[data-act=${x.act}]`)?.focus(); return;
    case 'comments': return wide.matches && feed.open ? feed.querySelector('.addc input').focus() : commentsSheet(i);
    case 'expand': post.querySelector('.cap').classList.remove('clamp'); b.hidden = true; return;
    case 'share': { const url = new URL(location.href); url.hash = 'post-'+(i+1); try { if (navigator.share) await navigator.share({title: posts[i].title, url: url.href}); else await navigator.clipboard.writeText(url.href); s['shares'+i] = Number(s['shares'+i]||0) + 1; persist(); refreshPost(i); toast(navigator.share ? 'Publication partagée' : 'Lien copié'); } catch (err) { if (err.name !== 'AbortError') toast('Copie impossible : ' + url.href); } return; }
    case 'menu': return menuSheet();
    case 'about': return aboutSheet();
    case 'copy': try { await navigator.clipboard.writeText(location.href.split('#')[0]); toast('Lien copié'); } catch { toast(location.href.split('#')[0]); } return sheet.close();
    case 'fb': location.href = 'facebook.html'; return;
    case 'dm': return dmSheet();
    case 'suggest': return suggestSheet();
    case 'notif': s.notif = !s.notif; persist(); return toast(s.notif ? 'Notifications activées pour ce compte' : 'Notifications désactivées');
  }
});
feed.addEventListener('close', () => { renderGrid(); if (/^#post-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); });
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
feed.addEventListener('keydown', e => { if (!wide.matches || e.target.matches('input')) return; if (e.key === 'ArrowRight') feed.querySelector('.next')?.click(); if (e.key === 'ArrowLeft') feed.querySelector('.prev')?.click(); });
const deep = location.hash.match(/^#post-(\d+)$/);
if (deep && posts[+deep[1]-1]) openFeed(+deep[1]-1);
