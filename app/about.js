// The version button in the top bar. build.mjs puts VERSION in front of this, from version.mjs.
const $ = id => document.getElementById(id), at = (iso, opt) => new Date(iso).toLocaleString('en-US', opt), day = { month: 'long', day: 'numeric' };
$('version').textContent = VERSION.name;
$('aboutName').textContent = `Version ${VERSION.name.replace(/^v(?=\d)/, '')}`;
$('aboutBuilt').textContent = `Built ${at(VERSION.built, { ...day, year: 'numeric', hour: 'numeric', minute: '2-digit' })}${VERSION.commit ? ` from commit ${VERSION.commit}` : ''}${VERSION.edited ? ', with changes not committed yet' : ''}.`;
$('aboutChanges').hidden = !VERSION.changes.length;
$('aboutList').replaceChildren(...VERSION.changes.map(c => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = at(c.date, day); li.append(b, ' ' + c.what); return li; }));
