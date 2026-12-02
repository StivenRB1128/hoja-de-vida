// Dibuja la hoja de vida a partir de los datos (data.json o los del panel)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => {
  u = String(u || '').trim();
  if (!u) return '';
  return /^(https?:|mailto:|tel:)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : '';
};
const list = a => Array.isArray(a) ? a : [];

function renderCV(d) {
  d = d || {};
  const p = d.perfil || {};
  const ini = d.iniciales || ((d.nombre || ' ')[0] + (d.apellido || ' ')[0]).trim();
  const avatar = d.foto ? `<img src="${esc(d.foto)}" alt="Foto">` : esc(ini);
  const block = (title, body, show = true) => show ? `<div class="side-block"><div class="side-title">${title}</div>${body}</div>` : '';
  const chips = a => `<div class="chips">${list(a).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>`;
  // Tecnologías agrupadas por "grupo". Con nivel (1-100) se dibuja barra; sin nivel, etiqueta.
  const stackHtml = a => {
    const groups = [];
    list(a).forEach(s => {
      let g = groups.find(x => x.name === (s.grupo || ''));
      if (!g) groups.push(g = { name: s.grupo || '', items: [] });
      g.items.push(s);
    });
    const lvl = s => Math.max(0, Math.min(100, Number(s.nivel) || 0));
    return groups.map(g => {
      const bars = g.items.filter(lvl).map(s => `<div class="bar"><div class="lbl"><span>${esc(s.nombre)}</span><span>${lvl(s)}%</span></div><div class="track"><div class="fill" style="width:${lvl(s)}%"></div></div></div>`).join('');
      const tags = g.items.filter(s => !lvl(s)).map(s => s.nombre);
      return `<div class="grp">${g.name ? `<div class="grp-name">${esc(g.name)}</div>` : ''}${bars}${tags.length ? chips(tags) : ''}</div>`;
    }).join('');
  };
  const eduList = a => list(a).map(e => `
      <div class="edu">
        <div><h3>${esc(e.titulo)}</h3><p>${esc(e.institucion)}</p></div>
        ${e.fechas ? `<span class="date">${esc(e.fechas)}</span>` : ''}
      </div>`).join('');
  let n = 0;
  const sec = (title, body, show) => show ? `<section><h2><span class="n">${String(++n).padStart(2, '0')}.</span> ${title}</h2>${body}</section>` : '';

  document.getElementById('cv').innerHTML = `
  <aside>
    <div class="dots"><span></span><span></span><span></span></div>
    <div class="avatar">${avatar}</div>
    ${block('contacto', `<ul class="contact">${list(d.contacto).map(c => {
      const url = safeUrl(c.url);
      const txt = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(c.texto)}</a>` : `<span>${esc(c.texto)}</span>`;
      return `<li><span class="k">${esc(c.etiqueta)}</span>${txt}</li>`;
    }).join('')}${d.ubicacion ? `<li><span class="k">loc</span><span>${esc(d.ubicacion)}</span></li>` : ''}</ul>`)}
    ${block('tech_stack', stackHtml(d.stack), list(d.stack).length)}
    ${block('herramientas', chips(d.herramientas), list(d.herramientas).length)}
    ${block('soft_skills', chips(d.soft), list(d.soft).length)}
    ${block('idiomas', list(d.idiomas).map(i => `<div class="lang"><b>${esc(i.idioma)}</b> <i>— ${esc(i.nivel)}</i></div>`).join(''), list(d.idiomas).length)}
    ${block('commits', '<div class="grid-contrib"></div>')}
  </aside>

  <main>
    <div class="prompt"><b>~/hoja-de-vida</b> $ whoami <span class="cursor"></span></div>
    <h1>${esc(d.nombre)}<br><span>${esc(d.apellido)}</span></h1>
    ${d.cargo ? `<div class="role">${esc(d.cargo)}</div>` : ''}

    ${p.resumen || p.buscando ? `<div class="code">
      <span class="kw">const</span> <span class="var">perfil</span> = {<br>
      ${p.resumen ? `&nbsp;&nbsp;resumen: <span class="str">"${esc(p.resumen)}"</span>,<br>` : ''}
      ${p.buscando ? `&nbsp;&nbsp;buscando: <span class="str">"${esc(p.buscando)}"</span>,${p.estado ? ` <span class="cm">// ${esc(p.estado)}</span>` : ''}<br>` : ''}
      };
    </div>` : ''}

    ${sec('experiencia', list(d.experiencia).map(j => `
      <div class="job">
        <div class="job-head"><h3>${esc(j.cargo)}</h3>${j.fechas ? `<span class="date">${esc(j.fechas)}</span>` : ''}</div>
        ${j.empresa ? `<div class="company">${esc(j.empresa)}</div>` : ''}
        ${list(j.logros).length ? `<ul>${list(j.logros).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        ${list(j.stack).length ? `<div class="stack">${list(j.stack).map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
      </div>`).join(''), list(d.experiencia).length)}

    ${sec('proyectos', `<div class="projects">${list(d.proyectos).map(pr => {
      const url = safeUrl(pr.link);
      const name = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(pr.nombre)}</a>` : esc(pr.nombre);
      return `<div class="proj">
        <div class="t">${name}</div>
        ${pr.descripcion ? `<p>${esc(pr.descripcion)}</p>` : ''}
        <div class="meta">${pr.lenguaje ? `<span><span class="dot" style="background:${esc(/^#[0-9a-f]{3,8}$/i.test(pr.color || '') ? pr.color : '#8b949e')}"></span>${esc(pr.lenguaje)}</span>` : ''}${pr.estrellas ? `<span>★ ${esc(pr.estrellas)}</span>` : ''}</div>
      </div>`;
    }).join('')}</div>`, list(d.proyectos).length)}

    ${sec('educación', eduList(d.educacion), list(d.educacion).length)}
    ${sec('cursos_y_certificaciones', eduList(d.cursos), list(d.cursos).length)}
  </main>`;

  // Cuadrícula decorativa de "contribuciones" estilo GitHub
  const g = document.querySelector('.grid-contrib');
  const colors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
  let seed = 7;
  const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('div');
    c.style.background = colors[Math.floor(r() * r() * 5 + r() * 1.2) % 5];
    g.appendChild(c);
  }
  document.title = `${[d.nombre, d.apellido].filter(Boolean).join(' ')} — Hoja de vida`;
}

window.renderCV = renderCV;

// En la página pública se cargan los datos de data.json.
// En la vista previa del panel (?preview) los datos los envía el panel.
if (!new URLSearchParams(location.search).has('preview')) {
  fetch('data.json', { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(renderCV)
    .catch(() => {
      document.getElementById('cv').innerHTML = '<main><p style="font-family:monospace">No se pudo cargar data.json. Si abriste el archivo con doble clic, usa un servidor local o GitHub Pages.</p></main>';
    });
} else {
  document.body.classList.add('preview');
}
