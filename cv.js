// Dibuja la hoja de vida a partir de los datos (data.json o los del panel)
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => {
  u = String(u || '').trim();
  if (!u) return '';
  return /^(https?:|mailto:|tel:)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : '';
};
const list = a => Array.isArray(a) ? a : [];

// Estilos disponibles. "terminal" es el diseño de editor de código.
const TEMAS = ['pro', 'terminal', 'moderno', 'oscuro', 'ejecutivo'];

const ICONOS = {
  mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
  tel: '<path d="M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  loc: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
};
const icono = k => {
  const key = { mail: 'mail', email: 'mail', correo: 'mail', tel: 'tel', cel: 'tel', celular: 'tel', loc: 'loc' }[String(k).toLowerCase()] || 'link';
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONOS[key]}</svg>`;
};

// opts.el y opts.tema permiten dibujar una copia en otro contenedor (versión para PDF)
function renderCV(d, opts = {}) {
  d = d || {};
  const urlTema = new URLSearchParams(location.search).get('tema');
  const tema = opts.tema || (TEMAS.includes(urlTema) ? urlTema : TEMAS.includes(d.tema) ? d.tema : 'terminal');
  const term = tema === 'terminal';
  if (!opts.el) {
    if (window.__proCleanup) window.__proCleanup();
    document.body.dataset.tema = tema;
    const pr = document.getElementById('cv-print');
    if (pr) pr.innerHTML = '';
    if (tema === 'pro' && window.renderPro) {
      window.renderPro(d, document.getElementById('cv'));
      // El diseño animado es para pantalla; al imprimir se usa un documento A4 limpio
      if (pr) renderCV(d, { el: pr, tema: 'impreso' });
      return;
    }
  }

  const L = term
    ? { contacto: 'contacto', stack: 'tech_stack', herr: 'herramientas', soft: 'soft_skills', idiomas: 'idiomas', exp: 'experiencia', proy: 'proyectos', edu: 'educación', cursos: 'cursos_y_certificaciones' }
    : { contacto: 'Contacto', stack: 'Tecnologías', herr: 'Otras habilidades', soft: 'Habilidades blandas', idiomas: 'Idiomas', exp: 'Experiencia', proy: 'Proyectos', edu: 'Educación', cursos: 'Cursos y certificaciones' };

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
  const sec = (title, body, show) => show
    ? `<section><h2>${term ? `<span class="n">${String(++n).padStart(2, '0')}.</span> ` : ''}${title}</h2>${body}</section>` : '';

  const contactItem = (k, texto, url) => {
    url = safeUrl(url);
    const txt = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(texto)}</a>` : `<span>${esc(texto)}</span>`;
    return `<li><span class="k">${term ? esc(k) : icono(k)}</span>${txt}</li>`;
  };

  const perfilHtml = !(p.resumen || p.buscando) ? '' : term
    ? `<div class="code">
        <span class="kw">const</span> <span class="var">perfil</span> = {<br>
        ${p.resumen ? `&nbsp;&nbsp;resumen: <span class="str">"${esc(p.resumen)}"</span>,<br>` : ''}
        ${p.buscando ? `&nbsp;&nbsp;buscando: <span class="str">"${esc(p.buscando)}"</span>,${p.estado ? ` <span class="cm">// ${esc(p.estado)}</span>` : ''}<br>` : ''}
        };
      </div>`
    : `<div class="about">
        ${p.resumen ? `<p>${esc(p.resumen)}</p>` : ''}
        ${p.buscando ? `<p class="goal"><b>Objetivo:</b> ${esc(p.buscando)}${p.estado ? ` <span class="badge">${esc(p.estado)}</span>` : ''}</p>` : ''}
      </div>`;

  const cv = opts.el || document.getElementById('cv');
  cv.className = tema === 'impreso' ? 'page t-moderno t-impreso' : `page t-${tema}`;
  cv.innerHTML = `
  <aside>
    ${term ? '<div class="dots"><span></span><span></span><span></span></div>' : ''}
    <div class="avatar">${avatar}</div>
    ${block(L.contacto, `<ul class="contact">${list(d.contacto).map(c => contactItem(c.etiqueta, c.texto, c.url)).join('')}${d.ubicacion ? contactItem('loc', d.ubicacion) : ''}</ul>`)}
    ${block(L.stack, stackHtml(d.stack), list(d.stack).length)}
    ${block(L.herr, chips(d.herramientas), list(d.herramientas).length)}
    ${block(L.soft, chips(d.soft), list(d.soft).length)}
    ${block(L.idiomas, list(d.idiomas).map(i => `<div class="lang"><b>${esc(i.idioma)}</b> <i>— ${esc(i.nivel)}</i></div>`).join(''), list(d.idiomas).length)}
    ${term ? block('commits', '<div class="grid-contrib"></div>') : ''}
  </aside>

  <main>
    ${term ? '<div class="prompt"><b>~/hoja-de-vida</b> $ whoami <span class="cursor"></span></div>' : ''}
    <h1>${esc(d.nombre)}<br><span>${esc(d.apellido)}</span></h1>
    ${d.cargo ? `<div class="role">${esc(d.cargo)}</div>` : ''}
    ${perfilHtml}

    ${sec(L.exp, list(d.experiencia).map(j => `
      <div class="job">
        <div class="job-head"><h3>${esc(j.cargo)}</h3>${j.fechas ? `<span class="date">${esc(j.fechas)}</span>` : ''}</div>
        ${j.empresa ? `<div class="company">${esc(j.empresa)}</div>` : ''}
        ${list(j.logros).length ? `<ul>${list(j.logros).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        ${list(j.stack).length ? `<div class="stack">${list(j.stack).map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
      </div>`).join(''), list(d.experiencia).length)}

    ${sec(L.proy, `<div class="projects">${list(d.proyectos).map(pr => {
      const url = safeUrl(pr.link);
      const name = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(pr.nombre)}</a>` : esc(pr.nombre);
      return `<div class="proj">
        <div class="t">${name}</div>
        ${pr.descripcion ? `<p>${esc(pr.descripcion)}</p>` : ''}
        ${list(pr.tecnologias).length ? `<div class="meta techs">${list(pr.tecnologias).map(esc).join(' · ')}</div>` : `<div class="meta">${pr.lenguaje ? `<span><span class="dot" style="background:${esc(/^#[0-9a-f]{3,8}$/i.test(pr.color || '') ? pr.color : '#8b949e')}"></span>${esc(pr.lenguaje)}</span>` : ''}${pr.estrellas ? `<span>★ ${esc(pr.estrellas)}</span>` : ''}</div>`}
      </div>`;
    }).join('')}</div>`, list(d.proyectos).length)}

    ${sec(L.edu, eduList(d.educacion), list(d.educacion).length)}
    ${sec(L.cursos, eduList(d.cursos), list(d.cursos).length)}
  </main>`;

  // Cuadrícula decorativa de "contribuciones" estilo GitHub (solo diseño terminal)
  const g = cv.querySelector('.grid-contrib');
  if (g) {
    const colors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];
    let seed = 7;
    const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('div');
      c.style.background = colors[Math.floor(r() * r() * 5 + r() * 1.2) % 5];
      g.appendChild(c);
    }
  }
  if (opts.el) return;
  document.body.dataset.tema = tema;
  document.title = `${[d.nombre, d.apellido].filter(Boolean).join(' ')} — Hoja de vida`;
}

window.renderCV = renderCV;

// En la página pública se cargan los datos de data.json.
// En la vista previa del panel (?preview) los datos los envía el panel.
// Para probar otro diseño sin cambiar nada: agrega ?tema=moderno (u oscuro, ejecutivo, terminal) al link.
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
