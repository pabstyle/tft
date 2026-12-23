// Switches tabs, and brings back what was on the page after a reload. The tab is in the address, so each can be bookmarked.
const views = { sim: 'viewSim', fights: 'viewFights', odds: 'viewOdds' }, links = [...document.querySelectorAll('nav a')];
function go() {
  const now = location.hash.slice(1) in views ? location.hash.slice(1) : 'sim';
  for (const [k, id] of Object.entries(views)) document.getElementById(id).hidden = k !== now;
  for (const a of links) if (a.hash === '#' + now) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  scrollTo(0, 0);
}
addEventListener('hashchange', go); go();
// Older versions of this page kept only the simulator's board, not one part per tab.
const start = h => { app.sim.start(h?.spec ? h : h?.sim); app.odds.start(h?.odds); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ sim: app.sim.keep(), odds: app.odds.keep() })); if (hot?.ready) hot.ready(start); else start(hot?.data);
