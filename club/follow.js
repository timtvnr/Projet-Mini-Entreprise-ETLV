// Both profiles use the same toggle. Keep each network's local state separate.
function bindFollowerCount(network, state, persist) {
  const count = document.getElementById('followers');
  const button = document.getElementById('follow');
  const storageKey = `nhClub:${network}`;
  const number = new Intl.NumberFormat('fr-FR');
  count.setAttribute('aria-live', 'polite');
  count.setAttribute('aria-atomic', 'true');
  function draw() {
    const following = state.follow === true;
    count.textContent = number.format(definitions[network].followers + Number(following));
    button.textContent = following ? (network === 'instagram' ? 'Suivi(e)' : 'Abonné(e) ✓') : 'Suivre';
    button.setAttribute('aria-pressed', String(following));
    button.title = following ? 'Se désabonner' : 'Suivre le profil';
  }
  function sync() {
    try {
      state.follow = JSON.parse(localStorage.getItem(storageKey))?.follow === true;
    } catch { /* Local-only session when storage is unavailable. */ }
    draw();
  }
  button.onclick = () => {
    state.follow = state.follow !== true;
    persist();
    draw();
  };
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) sync();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  draw();
}
