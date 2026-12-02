// Diseño "Destacado": hoja de vida como portafolio web animado.
// Usa esc(), safeUrl() y list() de cv.js.
(function () {
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
  const TECH = {
    javascript: 'javascript/javascript-original', typescript: 'typescript/typescript-original',
    react: 'react/react-original', 'next.js': 'nextjs/nextjs-original', nextjs: 'nextjs/nextjs-original',
    angular: 'angular/angular-original', vue: 'vuejs/vuejs-original', 'vue.js': 'vuejs/vuejs-original',
    css: 'css3/css3-original', css3: 'css3/css3-original', html: 'html5/html5-original', html5: 'html5/html5-original',
    tailwind: 'tailwindcss/tailwindcss-original', tailwindcss: 'tailwindcss/tailwindcss-original', sass: 'sass/sass-original',
    java: 'java/java-original', php: 'php/php-original', python: 'python/python-original', 'c#': 'csharp/csharp-original',
    nestjs: 'nestjs/nestjs-original', 'node.js': 'nodejs/nodejs-original', nodejs: 'nodejs/nodejs-original', node: 'nodejs/nodejs-original',
    express: 'express/express-original', laravel: 'laravel/laravel-original', spring: 'spring/spring-original',
    'spring boot': 'spring/spring-original', django: 'django/django-plain', fastapi: 'fastapi/fastapi-original', flask: 'flask/flask-original',
    mysql: 'mysql/mysql-original', postgresql: 'postgresql/postgresql-original', postgres: 'postgresql/postgresql-original',
    oracle: 'oracle/oracle-original', mongodb: 'mongodb/mongodb-original', sqlite: 'sqlite/sqlite-original', redis: 'redis/redis-original',
    docker: 'docker/docker-original', git: 'git/git-original', github: 'github/github-original', 'github actions': 'githubactions/githubactions-original', postman: 'postman/postman-original',
    jest: 'jest/jest-plain', junit: 'junit/junit-original', linux: 'linux/linux-original', figma: 'figma/figma-original',
    firebase: 'firebase/firebase-original', flutter: 'flutter/flutter-original', dart: 'dart/dart-original',
    'react native': 'react/react-original', expo: 'expo/expo-original', prisma: 'prisma/prisma-original', electron: 'electron/electron-original', aws: 'amazonwebservices/amazonwebservices-original-wordmark', kotlin: 'kotlin/kotlin-original',
  };
  const INVERT = new Set(['next.js', 'nextjs', 'github', 'express', 'flask', 'expo', 'prisma']);
  const techIcon = name => { const p = TECH[String(name).trim().toLowerCase()]; return p ? DEVICON + p + '.svg' : ''; };
  const initials = name => String(name).replace(/[^A-Za-z0-9#+ ]/g, ' ').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '•';

  const I = {
    mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
    tel: '<path d="M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    loc: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    down: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    spark: '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  };
  I.check = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';
  I.rocket = '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>';
  I.book = '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>';
  const STRENGTH_ICONS = ['code', 'db', 'check', 'server', 'rocket', 'book'];
  const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.link}</svg>`;

  const contactKind = c => {
    const e = String(c.etiqueta || '').toLowerCase(), u = String(c.url || '').toLowerCase();
    if (/mail|correo/.test(e) || u.startsWith('mailto:')) return 'mail';
    if (/tel|cel|whats/.test(e) || u.startsWith('tel:')) return 'tel';
    if (/git/.test(e) || u.includes('github.com')) return 'github';
    if (e === 'in' || /linked/.test(e) || u.includes('linkedin.com')) return 'linkedin';
    return 'link';
  };
  const groupIcon = g => { g = String(g).toLowerCase(); return /front/.test(g) ? 'code' : /back/.test(g) ? 'server' : /dato|data|db/.test(g) ? 'db' : /m[oó]vil|mobile|escritorio/.test(g) ? 'tel' : /devops|test|herram/.test(g) ? 'tools' : 'spark'; };
  const GROUP_COLORS = ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fbbf24'];

  window.renderPro = function (d, cv) {
    if (window.__proCleanup) window.__proCleanup();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hover = matchMedia('(hover: hover)').matches;
    const ac = new AbortController();
    const on = (t, e, f, o = {}) => t.addEventListener(e, f, { ...o, signal: ac.signal });
    let raf = 0, typeTimer = 0, toastTimer = 0, shotTimer = 0;
    const observers = [];
    window.__proCleanup = () => {
      ac.abort(); cancelAnimationFrame(raf); clearTimeout(typeTimer); clearTimeout(toastTimer); clearInterval(shotTimer);
      document.body.style.overflow = '';
      observers.forEach(o => o.disconnect());
      document.body.classList.remove('pro-body');
      delete window.__proCleanup;
    };
    document.body.classList.add('pro-body');

    const p = d.perfil || {};
    const contacts = list(d.contacto);
    const mail = contacts.find(c => contactKind(c) === 'mail');
    const mailAddr = mail ? String(mail.texto || mail.url || '').replace(/^mailto:/i, '') : '';
    const mailHref = mail ? (safeUrl(mail.url) || 'mailto:' + mailAddr) : '';
    const fullName = [d.nombre, d.apellido].filter(Boolean).join(' ');
    const ini = d.iniciales || initials(fullName);
    const roles = list(d.roles).filter(Boolean).length ? list(d.roles).filter(Boolean) : [d.cargo].filter(Boolean);
    const stack = list(d.stack);
    const hasProj = list(d.proyectos).length > 0;

    // Agrupar tecnologías
    const groups = [];
    stack.forEach(s => {
      let g = groups.find(x => x.name === (s.grupo || 'Tecnologías'));
      if (!g) groups.push(g = { name: s.grupo || 'Tecnologías', items: [] });
      g.items.push(s);
    });

    const techTile = (name, i) => {
      const u = techIcon(name);
      const inv = INVERT.has(String(name).toLowerCase()) ? ' inv' : '';
      return `<div class="p-tech" style="--d:${i * 45}ms">${u ? `<img src="${u}" alt="" loading="lazy" class="p-ti${inv}" data-ini="${esc(initials(name))}">` : `<b>${esc(initials(name))}</b>`}<span>${esc(name)}</span></div>`;
    };

    // Íconos que orbitan alrededor de la foto
    const orbitTechs = stack.map(s => s.nombre).filter(n => techIcon(n)).slice(0, 8);
    const orbit = orbitTechs.map((n, i) => {
      const inv = INVERT.has(n.toLowerCase()) ? ' inv' : '';
      return `<div class="p-orb" style="--a:${(360 / orbitTechs.length) * i}deg"><div title="${esc(n)}"><img src="${techIcon(n)}" alt="${esc(n)}" class="p-ti${inv}" data-ini="${esc(initials(n))}"></div></div>`;
    }).join('');

    const stats = [
      [list(d.proyectos).length, 'Proyectos desarrollados', 'folder'],
      [stack.length, 'Tecnologías que manejo', 'code'],
      [list(d.educacion).length, 'Títulos académicos', 'cap'],
      [list(d.cursos).length, 'Cursos y certificaciones', 'award'],
      [list(d.experiencia).length, 'Experiencias laborales', 'briefcase'],
    ].filter(s => s[0] > 0);

    // Sobre mí
    const parrafos = list(p.parrafos).filter(Boolean).length ? list(p.parrafos).filter(Boolean) : (p.resumen ? [p.resumen] : []);
    const years = list(d.experiencia).flatMap(j => String(j.fechas || '').match(/\b(19|20)\d{2}\b/g) || []).map(Number);
    const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
    const facts = [
      d.ubicacion && ['loc', 'Ubicación', d.ubicacion],
      list(d.educacion)[0] && ['cap', 'Formación', list(d.educacion)[0].titulo],
      years.length && ['briefcase', 'En tecnología desde', String(Math.min(...years))],
      p.estado && ['spark', 'Estado', cap(p.estado)],
    ].filter(Boolean);
    const fortalezas = list(d.fortalezas).filter(f => f && f.titulo);
    const trayectoria = list(d.trayectoria).filter(t => t && (t.anio || t.texto));

    let n = 0;
    const head =(kicker, title, sub = '') => `<div class="p-head reveal"><span class="p-kicker">${String(++n).padStart(2, '0')} // ${kicker}</span><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>`;
    const navLinks = [['sobre-mi', 'Sobre mí'], ['stack', 'Stack'], hasProj && ['proyectos', 'Proyectos'], ['experiencia', 'Experiencia'], ['formacion', 'Formación'], ['contacto', 'Contacto']].filter(Boolean);
    const socials = contacts.map(c => {
      const k = contactKind(c), url = safeUrl(c.url);
      return url ? `<a href="${esc(url)}" target="_blank" rel="noopener" title="${esc(c.texto)}" aria-label="${esc(c.texto)}">${svg(k)}</a>` : '';
    }).join('');
    const year = new Date().getFullYear();
    // PDF ya generado por GitHub Actions: se descarga directo, sin ventana de impresión
    const pdfName = `Hoja de vida - ${fullName}.pdf`;
    const pdfLink = `href="hoja-de-vida.pdf?v=${Date.now()}" download="${esc(pdfName)}" data-pdf`;

    cv.className = 'pro';
    cv.innerHTML = `
    <canvas class="p-bg" aria-hidden="true"></canvas>
    <div class="p-blobs" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="p-grid" aria-hidden="true"></div>
    <div class="p-spot" aria-hidden="true"></div>
    <div class="p-progress" aria-hidden="true"></div>

    <nav class="p-nav">
      <a class="p-logo" href="#inicio">${esc(ini)}<span>.</span></a>
      <div class="p-links">${navLinks.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div>
      <a class="p-btn sm primary" ${pdfLink}>${svg('download')}<span>PDF</span></a>
    </nav>

    <div class="p-wrap">
      <header id="inicio" class="p-hero" data-sec>
        <div class="p-hero-text">
          ${p.estado ? `<div class="p-status reveal"><i></i>${esc(p.estado.charAt(0).toUpperCase() + p.estado.slice(1))}</div>` : ''}
          <p class="p-hello reveal" style="--d:80ms">Hola, soy</p>
          <h1 class="reveal" style="--d:160ms"><span>${esc(d.nombre)}</span><span class="p-grad">${esc(d.apellido)}</span></h1>
          <div class="p-typed reveal" style="--d:240ms"><span class="p-typed-text">${esc(roles[0] || '')}</span><span class="p-caret"></span></div>
          ${d.ubicacion ? `<p class="p-sub reveal" style="--d:300ms">${svg('loc')}${esc(d.ubicacion)}</p>` : ''}
          <div class="p-cta reveal" style="--d:360ms">
            ${mailHref ? `<a class="p-btn primary" href="${esc(mailHref)}">${svg('send')}<span>Contáctame</span></a>` : ''}
            <a class="p-btn" href="#experiencia">${svg('briefcase')}<span>Ver experiencia</span></a>
            <a class="p-btn" ${pdfLink}>${svg('download')}<span>Descargar PDF</span></a>
          </div>
          ${socials ? `<div class="p-socials reveal" style="--d:440ms">${socials}</div>` : ''}
        </div>
        <div class="p-photo reveal" style="--d:200ms">
          <div class="p-ring"></div>
          <div class="p-img">${d.foto ? `<img src="${esc(d.foto)}" alt="Foto de ${esc(fullName)}">` : `<b>${esc(ini)}</b>`}</div>
          ${orbit ? `<div class="p-orbit">${orbit}</div>` : ''}
        </div>
        <a class="p-scroll" href="#sobre-mi" aria-label="Bajar"><span></span></a>
      </header>

      ${stats.length ? `<div class="p-stats">${stats.map(([v, l, ic], i) => `
        <div class="reveal" style="--d:${i * 90}ms"><div class="p-card p-stat tilt">${svg(ic, 'p-stat-ico')}<b data-count="${v}">${calm ? v : 0}</b><span>${l}</span></div></div>`).join('')}
      </div>` : ''}

      <section id="sobre-mi" class="p-sec" data-sec>
        ${head('sobre mí', 'Construyo software de <span class="p-hl">principio a fin</span>')}
        <div class="p-about">
          <div class="reveal"><div class="p-card p-about-main">
            ${parrafos.map((t, i) => `<p${i === 0 ? ' class="p-lead"' : ''}>${esc(t)}</p>`).join('')}
            ${facts.length ? `<div class="p-facts">${facts.map(([ic, k, v]) => `<div class="p-fact"><i>${svg(ic)}</i><div><small>${k}</small><b>${esc(v)}</b></div></div>`).join('')}</div>` : ''}
            ${p.buscando ? `<div class="p-goal">${svg('target')}<div><b>Objetivo</b><br>${esc(p.buscando)}</div></div>` : ''}
          </div></div>
          <div class="p-side">
            ${list(d.idiomas).length ? `<div class="reveal" style="--d:100ms"><div class="p-card p-mini tilt"><h3>${svg('globe')}Idiomas</h3>
              ${list(d.idiomas).map(i => `<div class="p-lang"><b>${esc(i.idioma)}</b><span>${esc(i.nivel)}</span></div>`).join('')}</div></div>` : ''}
            ${list(d.soft).length ? `<div class="reveal" style="--d:180ms"><div class="p-card p-mini tilt"><h3>${svg('heart')}Habilidades blandas</h3>
              <div class="p-pills">${list(d.soft).map(s => `<span class="p-pill">${esc(s)}</span>`).join('')}</div></div></div>` : ''}
          </div>
        </div>

        ${fortalezas.length ? `<div class="p-subhead reveal"><h3>Lo que aporto</h3></div>
        <div class="p-strengths">${fortalezas.map((f, i) => `<div class="reveal" style="--d:${i * 90}ms"><div class="p-card p-strength tilt">
          <span class="p-str-ico">${svg(I[f.icono] ? f.icono : STRENGTH_ICONS[i % STRENGTH_ICONS.length])}</span>
          <h4>${esc(f.titulo)}</h4>${f.texto ? `<p>${esc(f.texto)}</p>` : ''}
          <span class="p-str-n">${String(i + 1).padStart(2, '0')}</span>
        </div></div>`).join('')}</div>` : ''}

        ${trayectoria.length ? `<div class="p-subhead reveal"><h3>Mi trayectoria</h3></div>
        <div class="p-journey reveal"><ol>${trayectoria.map((t, i) => `<li style="--d:${300 + i * 140}ms">
          <span class="p-j-year">${esc(t.anio)}</span><span class="p-j-dot"></span><p>${esc(t.texto)}</p></li>`).join('')}</ol></div>` : ''}
      </section>

      ${stack.length || list(d.herramientas).length ? `<section id="stack" class="p-sec" data-sec>
        ${head('tech stack', 'Tecnologías con las que <span class="p-hl">trabajo</span>', 'Del frontend al backend, bases de datos, contenedores y pruebas.')}
        <div class="p-stack">
          ${groups.map((g, gi) => `<div class="reveal" style="--d:${gi * 90}ms"><div class="p-card p-group tilt" style="--g:${GROUP_COLORS[gi % GROUP_COLORS.length]}">
            <h3><span>${svg(groupIcon(g.name))}${esc(g.name)}</span><small>${g.items.length}</small></h3>
            <div class="p-techs">${g.items.map((s, i) => techTile(s.nombre, i)).join('')}</div>
          </div></div>`).join('')}
        </div>
        ${list(d.herramientas).length ? `<div class="p-also reveal"><span>${svg('tools')}También:</span>${list(d.herramientas).map(h => `<span class="p-pill">${esc(h)}</span>`).join('')}</div>` : ''}
      </section>` : ''}

      ${hasProj ? `<section id="proyectos" class="p-sec" data-sec>
        ${head('proyectos', 'Cosas que he <span class="p-hl">construido</span>', 'Aplicaciones web, móviles y de escritorio que he desarrollado.')}
        <div class="p-projects">${list(d.proyectos).map((pr, i) => {
          const url = safeUrl(pr.link);
          const col = /^#[0-9a-f]{3,8}$/i.test(pr.color || '') ? pr.color : '#22d3ee';
          const techs = list(pr.tecnologias).filter(Boolean);
          const puntos = list(pr.destacados).filter(Boolean);
          const tag = url ? `a href="${esc(url)}" target="_blank" rel="noopener"` : 'div';
          const imgs = list(pr.imagenes).filter(Boolean);
          const shots = imgs.length ? `<div class="p-shots" data-shots>${imgs.map((src, k) => `<img src="${esc(src)}" alt="Captura ${k + 1} de ${esc(pr.nombre)}" loading="lazy" data-zoom data-k="${k}"${k === 0 ? ' class="on"' : ''}>`).join('')}`
            + `<span class="p-shots-hint">${svg('ext')}Ampliar</span>`
            + (imgs.length > 1 ? `<div class="p-shots-dots">${imgs.map((_, k) => `<button type="button" data-shot="${k}" aria-label="Ver captura ${k + 1}"${k === 0 ? ' class="on"' : ''}></button>`).join('')}</div>` : '') + '</div>' : '';
          return `<div class="reveal${i === 0 ? ' p-feat' : ''}" style="--d:${(i % 2) * 110}ms"><${tag} class="p-card p-proj tilt${imgs.length ? ' has-shots' : ''}">
            ${shots}<div class="p-proj-body">
            <div class="p-proj-top">
              <span class="p-proj-ico">${svg(/móvil|movil|android|ios/i.test(pr.tipo || '') ? 'tel' : /sitio|landing|página/i.test(pr.tipo || '') ? 'globe' : 'folder')}</span>
              <div class="p-proj-right">${pr.tipo ? `<span class="p-proj-type">${esc(pr.tipo)}</span>` : ''}${url ? svg('ext', 'p-proj-ext') : ''}</div>
            </div>
            <h3>${esc(pr.nombre)}</h3>
            ${pr.descripcion ? `<p>${esc(pr.descripcion)}</p>` : ''}
            ${puntos.length ? `<ul class="p-proj-list">${puntos.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
            ${techs.length ? `<div class="p-proj-techs">${techs.map(t => { const u = techIcon(t); const inv = INVERT.has(t.toLowerCase()) ? ' inv' : '';
              return `<span>${u ? `<img src="${u}" alt="" loading="lazy" class="p-ti${inv}" data-ini="${esc(initials(t))}">` : ''}${esc(t)}</span>`; }).join('')}</div>`
              : `<div class="p-proj-meta">${pr.lenguaje ? `<span><i style="background:${esc(col)}"></i>${esc(pr.lenguaje)}</span>` : ''}${pr.estrellas ? `<span>${svg('star')}${esc(pr.estrellas)}</span>` : ''}</div>`}
          </div></${url ? 'a' : 'div'}></div>`;
        }).join('')}</div>
      </section>` : ''}

      ${list(d.experiencia).length ? `<section id="experiencia" class="p-sec" data-sec>
        ${head('experiencia', 'Dónde he <span class="p-hl">trabajado</span>')}
        <div class="p-timeline">
          ${list(d.experiencia).map((j, i) => `<article class="p-job reveal from-left" style="--d:${i * 80}ms">
            <span class="p-dot"></span>
            <div class="p-card tilt">
              <div class="p-job-top"><div><h3>${esc(j.cargo)}</h3>${j.empresa ? `<p class="p-co">${svg('briefcase')}${esc(j.empresa)}</p>` : ''}</div>${j.fechas ? `<span class="p-date">${esc(j.fechas)}</span>` : ''}</div>
              ${list(j.logros).length ? `<ul>${list(j.logros).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
              ${list(j.stack).length ? `<div class="p-tags">${list(j.stack).map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''}
            </div>
          </article>`).join('')}
        </div>
      </section>` : ''}


      ${list(d.educacion).length || list(d.cursos).length ? `<section id="formacion" class="p-sec" data-sec>
        ${head('formación', 'Educación y <span class="p-hl">certificaciones</span>')}
        <div class="p-edu">
          ${[['Educación', 'cap', d.educacion], ['Cursos y certificaciones', 'award', d.cursos]].filter(x => list(x[2]).length).map(([t, ic, arr], ci) => `
          <div class="reveal" style="--d:${ci * 100}ms"><div class="p-card p-edu-col tilt"><h3>${svg(ic)}${t}</h3>
            ${list(arr).map(e => `<div class="p-ed"><i>${svg(ic)}</i><div><h4>${esc(e.titulo)}</h4><p>${esc(e.institucion)}</p></div>${e.fechas ? `<span class="p-date">${esc(e.fechas)}</span>` : ''}</div>`).join('')}
          </div></div>`).join('')}
        </div>
      </section>` : ''}

      <footer id="contacto" class="p-sec p-contact" data-sec>
        <div class="reveal"><div class="p-card p-contact-card">
          <span class="p-kicker">// contacto</span>
          <h2>¿Trabajamos <span class="p-hl">juntos</span>?</h2>
          <p>${esc(p.buscando || 'Estoy abierto a nuevas oportunidades.')}</p>
          <div class="p-cta">
            ${mailHref ? `<a class="p-btn primary" href="${esc(mailHref)}">${svg('send')}<span>Escríbeme</span></a>` : ''}
            ${mailAddr ? `<button class="p-btn" data-copy="${esc(mailAddr)}">${svg('copy')}<span>Copiar correo</span></button>` : ''}
          </div>
          <div class="p-clist">
            ${contacts.map(c => { const url = safeUrl(c.url); const k = contactKind(c); return url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${svg(k)}${esc(c.texto)}</a>` : `<span>${svg(k)}${esc(c.texto)}</span>`; }).join('')}
            ${d.ubicacion ? `<span>${svg('loc')}${esc(d.ubicacion)}</span>` : ''}
          </div>
        </div></div>
        <p class="p-foot">© ${year} ${esc(fullName)}</p>
      </footer>
    </div>
    <div class="p-toast" role="status"></div>
    <div class="p-lb" role="dialog" aria-modal="true" aria-label="Captura ampliada">
      <img alt="">
      <button type="button" class="p-lb-x" data-lb="close" aria-label="Cerrar">✕</button>
      <button type="button" class="p-lb-prev" data-lb="-1" aria-label="Anterior">‹</button>
      <button type="button" class="p-lb-next" data-lb="1" aria-label="Siguiente">›</button>
      <p class="p-lb-cap"></p>
    </div>`;

    // Íconos que no carguen: mostrar iniciales
    cv.querySelectorAll('img.p-ti').forEach(img => on(img, 'error', () => {
      const b = document.createElement('b'); b.textContent = img.dataset.ini || '•'; img.replaceWith(b);
    }));

    // Aparición al hacer scroll + contadores
    const countUp = el => {
      const end = +el.dataset.count; if (calm) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      e.target.querySelectorAll('[data-count]').forEach(countUp);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    cv.querySelectorAll('.reveal').forEach(el => io.observe(el));
    observers.push(io);

    // Texto que se escribe solo
    const typed = cv.querySelector('.p-typed-text');
    if (!calm && roles.length) {
      let r = 0, c = roles[0].length, del = true;
      const tick = () => {
        const word = roles[r];
        c += del ? -1 : 1;
        typed.textContent = word.slice(0, c);
        let t = del ? 30 : 65;
        if (!del && c >= word.length) { del = true; t = 2200; }
        else if (del && c <= 0) { del = false; r = (r + 1) % roles.length; t = 350; }
        typeTimer = setTimeout(tick, t);
      };
      typeTimer = setTimeout(tick, 2600);
    }

    // Fondo de partículas conectadas que reaccionan al mouse
    const canvas = cv.querySelector('.p-bg');
    const ctx = canvas.getContext('2d');
    const mouse = { x: -1e4, y: -1e4 };
    let W = 0, H = 0, pts = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(85, (W * H) / 17000));
      pts = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (!calm) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; }
        ctx.fillStyle = 'rgba(148,163,184,.55)'; ctx.beginPath(); ctx.arc(a.x, a.y, 1.4, 0, 6.3); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy;
          if (dd < 16900) { ctx.strokeStyle = `rgba(56,189,248,${(1 - Math.sqrt(dd) / 130) * 0.2})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
        if (md < 32400) { ctx.strokeStyle = `rgba(167,139,250,${(1 - Math.sqrt(md) / 180) * 0.5})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      if (!calm) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    on(window, 'resize', () => { resize(); if (calm) draw(); });

    // Luz que sigue al mouse
    const spot = cv.querySelector('.p-spot');
    on(window, 'pointermove', e => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      spot.style.setProperty('--x', e.clientX + 'px'); spot.style.setProperty('--y', e.clientY + 'px');
    }, { passive: true });
    on(document, 'pointerleave', () => { mouse.x = mouse.y = -1e4; });

    // Barra de progreso, menú activo y línea de tiempo que se llena
    const nav = cv.querySelector('.p-nav'), prog = cv.querySelector('.p-progress');
    const links = [...cv.querySelectorAll('.p-links a')], secs = [...cv.querySelectorAll('[data-sec]')];
    const tl = cv.querySelector('.p-timeline');
    const onScroll = () => {
      const st = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? st / max : 0})`;
      nav.classList.toggle('scrolled', st > 30);
      let cur = 'inicio';
      secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
      links.forEach(a => a.classList.toggle('active', a.hash === '#' + cur));
      if (tl) {
        const r = tl.getBoundingClientRect();
        tl.style.setProperty('--fill', Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height)).toFixed(3));
      }
    };
    on(window, 'scroll', onScroll, { passive: true }); onScroll();

    // Desplazamiento suave para los enlaces internos
    on(cv, 'click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (a) { const t = document.querySelector(a.hash); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); } }
      const pr = e.target.closest('[data-print]');
      if (pr) window.print();
      const cp = e.target.closest('[data-copy]');
      if (cp) {
        const show = msg => { const t = cv.querySelector('.p-toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200); };
        (navigator.clipboard ? navigator.clipboard.writeText(cp.dataset.copy) : Promise.reject())
          .then(() => show('✓ Correo copiado: ' + cp.dataset.copy), () => show(cp.dataset.copy));
      }
    });

    // Tarjetas con efecto 3D y brillo que sigue al mouse
    if (hover && !calm) cv.querySelectorAll('.tilt').forEach(el => {
      on(el, 'pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
        el.style.setProperty('--mx', (x + 0.5) * 100 + '%'); el.style.setProperty('--my', (y + 0.5) * 100 + '%');
      });
      on(el, 'pointerleave', () => { el.style.transform = ''; });
    });

    // Galerías de capturas: cambian solas y se pueden ampliar
    const galleries = [...cv.querySelectorAll('[data-shots]')];
    const showShot = (g, k) => {
      const imgs = g.querySelectorAll('img'); k = (k + imgs.length) % imgs.length;
      imgs.forEach((im, j) => im.classList.toggle('on', j === k));
      g.querySelectorAll('[data-shot]').forEach((b, j) => b.classList.toggle('on', j === k));
      g.dataset.cur = k;
    };
    galleries.forEach(g => { g.dataset.cur = 0; on(g, 'pointerenter', () => { g.dataset.hold = 1; }); on(g, 'pointerleave', () => { delete g.dataset.hold; }); });
    if (!calm && galleries.some(g => g.querySelectorAll('img').length > 1)) {
      shotTimer = setInterval(() => galleries.forEach(g => {
        if (g.querySelectorAll('img').length > 1 && !g.dataset.hold && !lb.classList.contains('open')) showShot(g, +g.dataset.cur + 1);
      }), 3800);
    }
    const lb = cv.querySelector('.p-lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('.p-lb-cap');
    let lbGallery = null, lbIdx = 0;
    const lbShow = k => {
      const imgs = [...lbGallery.querySelectorAll('img')]; lbIdx = (k + imgs.length) % imgs.length;
      lbImg.src = imgs[lbIdx].src; lbImg.alt = imgs[lbIdx].alt;
      lbCap.textContent = imgs[lbIdx].alt + (imgs.length > 1 ? `  ·  ${lbIdx + 1} / ${imgs.length}` : '');
      lb.classList.toggle('single', imgs.length < 2);
    };
    const lbClose = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    on(cv, 'click', e => {
      const dot = e.target.closest('[data-shot]');
      if (dot) { e.preventDefault(); e.stopPropagation(); showShot(dot.closest('[data-shots]'), +dot.dataset.shot); return; }
      const z = e.target.closest('img[data-zoom]');
      if (z) { e.preventDefault(); lbGallery = z.closest('[data-shots]'); lbShow(+z.dataset.k); lb.classList.add('open'); document.body.style.overflow = 'hidden'; return; }
      const b = e.target.closest('[data-lb]');
      if (b) { b.dataset.lb === 'close' ? lbClose() : lbShow(lbIdx + +b.dataset.lb); return; }
      if (e.target === lb) lbClose();
    }, { capture: true });
    on(document, 'keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
      if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    });

    // Antes de imprimir: mostrar todo y poner los números finales
    on(window, 'beforeprint', () => {
      cv.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      cv.querySelectorAll('[data-count]').forEach(el => { el.textContent = el.dataset.count; });
    });
  };
})();
