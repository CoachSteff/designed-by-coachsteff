// Designed by CoachSteff — App framework behaviours (plain JS, no dependencies).
// Load at the end of <body>: <script src="app.js"></script>. Everything is driven by data attributes,
// so a template needs no script of its own. React projects use their own components; this file is
// for plain HTML apps and for the templates in /templates.

;(() => {
  // --- Icons: lucide paths (ISC licence, see LICENSE-lucide.txt), stroke 2. <svg class="i" data-i="plus"></svg> ------------
  const ICONS = {
    plus: '<path d="M5 12h14M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'folder-plus': '<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    'folder-input': '<path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/><path d="M2 13h10M9 16l3-3-3-3"/>',
    network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    grid: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 12h18M12 3v18"/>',
    apps: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2"/>',
    presentation: '<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/>',
    book: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    'panel-right': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    pin: '<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    pencil: '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/>',
    trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sparkles: '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M16 21h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    play: '<path d="M6 3l14 9-14 9V3z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    home: '<path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-8h6v8"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    bot: '<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    memory: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    external: '<path d="M7 7h10v10M7 17 17 7"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
    list: '<path d="M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13"/>',
    columns: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18M15 3v18"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    'check-square': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7M12 19V5"/>',
    'arrow-down': '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  }
  // The CoachSteff mark (assets/brand/icon.svg), filled with the text colour: <svg data-i="coachsteff">
  const MARK = 'M336.39,34.08c3.16,0,5.94.5,8.32,1.48,2.38.99,4.2,2.38,5.49,4.16,1.28,1.78,1.88,3.76,1.78,5.94s-1.14,4.46-3.12,6.83c-4.16,5.75-7.82,11.24-10.99,16.48-3.17,5.25-5.94,10.65-8.32,16.19-2.38,5.55-4.41,11.34-6.09,17.37-1.68,6.04-3.12,12.62-4.31,19.75-.99,4.95-1.78,13.71-2.37,26.28-.59,12.58-1.14,27.08-1.63,43.51-.5,16.44-.99,33.81-1.48,52.12-.5,18.32-.94,35.59-1.34,51.83,11.09-3.16,21.78-7.67,32.08-13.51,10.29-5.84,19.8-14.6,28.51-26.28,1.98-2.77,3.86-4.46,5.64-5.05,1.78-.59,3.07-.3,3.86.89.79,1.19.99,3.12.59,5.79s-1.59,5.89-3.56,9.65c-3.76,6.93-8.12,12.87-13.07,17.82-4.95,4.95-10.35,9.21-16.19,12.77s-12.03,6.64-18.56,9.21c-6.53,2.58-13.17,4.85-19.9,6.83-.39,11.49-.74,21.44-1.03,29.85-.3,8.42-.64,14.51-1.03,18.27-2.16,19.8-6.23,36.93-12.21,51.38-5.99,14.45-13.02,26.28-21.11,35.49s-16.69,15.79-25.8,19.75-17.82,5.35-26.14,4.16c-11.09-1.78-20-5.89-26.73-12.33-6.73-6.44-11.63-14.11-14.7-23.02s-4.46-18.66-4.16-29.25c.3-10.59,1.93-21.04,4.9-31.33,4.35-14.45,9.95-26.08,16.78-34.9,6.83-8.81,14.4-15.79,22.72-20.94s17.23-8.96,26.73-11.43,19.2-4.6,29.11-6.39c0-14.06-.1-28.51-.3-43.36-.2-14.85-.25-29.8-.15-44.85s.44-30.04,1.03-45c.59-14.95,1.77-29.55,3.54-43.81,2.16-19.01,5.54-34.55,10.15-46.63,4.61-12.07,9.57-21.48,14.88-28.22,5.31-6.73,10.54-11.33,15.69-13.81,5.15-2.47,9.3-3.71,12.47-3.71l.02.02ZM227.39,445.43c9.9-2.58,18.07-7.48,24.5-14.7,6.43-7.23,11.53-16.24,15.29-27.03s6.48-23.02,8.17-36.68c1.68-13.66,2.82-28.41,3.42-44.25-9.5,2.38-18.66,5.15-27.47,8.32s-16.98,7.28-24.5,12.33c-7.53,5.05-14.16,11.34-19.9,18.86-5.75,7.53-10.1,17.03-13.07,28.51-.79,2.97-1.39,6.68-1.78,11.14-.4,4.46-.4,8.96,0,13.51.39,4.55,1.34,9.01,2.82,13.37,1.48,4.35,3.61,8.02,6.39,10.99,2.77,2.97,6.28,5.1,10.54,6.39s9.45,1.04,15.59-.74v-.02Z'
  const paint = (root = document) => {
    root.querySelectorAll('svg[data-i]').forEach((svg) => {
      const mark = svg.dataset.i === 'coachsteff'
      svg.setAttribute('viewBox', mark ? '0 0 562 562' : '0 0 24 24')
      svg.setAttribute('aria-hidden', 'true')
      if (mark) svg.setAttribute('fill', 'currentColor')
      svg.innerHTML = mark ? `<path d="${MARK}"/>` : ICONS[svg.dataset.i] || ''
    })
  }
  paint()

  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const store = (k, v) => { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch {} }
  const read = (k) => { try { return localStorage.getItem(k) } catch { return null } }
  const shell = $('.shell')

  // --- Theme: system / light / dark, stored as cs-theme (read by theme-init.js before paint) ---------
  const showTheme = () => {
    const t = document.documentElement.dataset.theme || 'system'
    $$('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === t)))
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme-set]')
    if (!b) return
    const t = b.dataset.themeSet
    if (t === 'system') { delete document.documentElement.dataset.theme; store('cs-theme') }
    else { document.documentElement.dataset.theme = t; store('cs-theme', t) }
    showTheme()
  })
  showTheme()

  // --- Language: NL / EN / FR. Sets <html lang>; a real app swaps its strings on this event ----------
  const showLang = () => $$('[data-lang-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.langSet === document.documentElement.lang)))
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang-set]')
    if (!b) return
    document.documentElement.lang = b.dataset.langSet
    store('cs-lang', b.dataset.langSet)
    showLang()
    document.dispatchEvent(new CustomEvent('cs:lang', { detail: b.dataset.langSet }))
  })
  showLang()

  // --- Sidebar: full or rail on desktop (remembered), a sheet on phones -----------------------------
  const phone = matchMedia('(max-width: 767px)')
  if (shell && read('cs-sidebar') === 'rail') shell.dataset.sidebar = 'rail'
  document.addEventListener('click', (e) => {
    if (!shell) return
    const t = e.target.closest('[data-toggle="sidebar"]')
    const brand = e.target.closest('.shell[data-sidebar="rail"] .brand')
    if (brand) { e.preventDefault(); shell.dataset.sidebar = 'full'; store('cs-sidebar', 'full'); return }
    if (t) {
      if (phone.matches) { shell.dataset.nav = shell.dataset.nav === 'open' ? 'closed' : 'open'; return }
      shell.dataset.sidebar = shell.dataset.sidebar === 'rail' ? 'full' : 'rail'
      store('cs-sidebar', shell.dataset.sidebar)
      return
    }
    if (phone.matches && shell.dataset.nav === 'open' && !e.target.closest('.sidebar')) shell.dataset.nav = 'closed'
  })

  // --- Status bar: always on the web. In a desktop app (<html data-platform="desktop">) the native
  // View > Status Bar menu item calls CoachSteff.setStatusBar(true|false); the choice is remembered.
  const desktop = document.documentElement.dataset.platform === 'desktop'
  const setStatusBar = (show) => {
    if (!shell || !desktop) return
    shell.dataset.statusbar = show ? 'shown' : 'hidden'
    store('cs-statusbar', shell.dataset.statusbar)
  }
  if (desktop && read('cs-statusbar') === 'hidden') setStatusBar(false)
  window.CoachSteff = Object.assign(window.CoachSteff || {}, {
    setStatusBar,
    statusBarVisible: () => !shell || shell.dataset.statusbar !== 'hidden',
  })

  // --- Side panels: a panel collapses into its rail and back ----------------------------------------
  // <aside class="panel" id="assistant"> + <button class="rail" data-panel="assistant"> + a close button
  // with data-panel-close="assistant". Open/closed is remembered per panel id.
  const setPanel = (id, open, remember = !phone.matches) => {
    const p = document.getElementById(id)
    if (!p) return
    p.hidden = !open
    $$(`.rail[data-panel="${id}"]`).forEach((r) => { r.hidden = open })
    $$('.rails').forEach((rails) => { rails.hidden = $$('.rail', rails).every((r) => r.hidden) })
    if (remember) store(`cs-panel-${id}`, open ? 'open' : 'closed')
  }
  $$('.panel[id]').forEach((p) => {
    const s = read(`cs-panel-${p.id}`)
    if (s && !phone.matches) setPanel(p.id, s === 'open')
    else if (phone.matches) setPanel(p.id, false)
  })
  document.addEventListener('click', (e) => {
    const open = e.target.closest('[data-panel]')
    const close = e.target.closest('[data-panel-close]')
    if (open) setPanel(open.dataset.panel, true)
    if (close) setPanel(close.dataset.panelClose, false)
  })

  // --- Menus: <button data-menu="id" aria-expanded="false"> opens <div class="menu" id="id" hidden> --
  let openMenu = null
  const closeMenu = (focusBack) => {
    if (!openMenu) return
    openMenu.menu.hidden = true
    openMenu.btn.setAttribute('aria-expanded', 'false')
    if (focusBack) openMenu.btn.focus()
    openMenu = null
  }
  const place = (menu, btn) => {
    const r = btn.getBoundingClientRect()
    menu.hidden = false
    const w = menu.offsetWidth, h = menu.offsetHeight
    const side = btn.closest('.sidebar') && !btn.closest('.sidebar__head')
    let x = side ? r.right + 4 : r.right - w
    let y = side ? r.top : r.bottom + 6
    if (btn.dataset.menuAlign === 'start') x = r.left
    x = Math.max(8, Math.min(x, innerWidth - w - 8))
    if (y + h > innerHeight - 8) y = Math.max(8, (side ? r.bottom : r.top - 6) - h)
    menu.style.left = `${x}px`
    menu.style.top = `${y}px`
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-menu]')
    if (btn) {
      e.preventDefault(); e.stopPropagation()
      const menu = document.getElementById(btn.dataset.menu)
      const same = openMenu && openMenu.btn === btn
      closeMenu()
      if (same || !menu) return
      place(menu, btn)
      btn.setAttribute('aria-expanded', 'true')
      openMenu = { btn, menu }
      $('.menu__item', menu)?.focus()
      return
    }
    if (openMenu && (!openMenu.menu.contains(e.target) || e.target.closest('.menu__item'))) closeMenu()
  })
  document.addEventListener('keydown', (e) => {
    if (!openMenu) return
    const items = $$('.menu__item', openMenu.menu)
    const i = items.indexOf(document.activeElement)
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true) }
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length]?.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus() }
  })
  addEventListener('resize', () => closeMenu())
  document.addEventListener('scroll', () => closeMenu(), true)

  // --- Segmented controls and filter chips: one pressed per group -----------------------------------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-single] > button')
    if (!b || b.matches('[data-theme-set],[data-lang-set]')) return
    $$('button', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
  })

  // --- Tabs: [role=tablist] > .tab-item > [role=tab][aria-controls] + .tab__close (removes the tab) ---
  document.addEventListener('click', (e) => {
    const close = e.target.closest('.tab__close')
    const tab = close ? $('[role="tab"]', close.closest('.tab-item')) : e.target.closest('[role="tab"]')
    if (!tab) return
    const list = tab.closest('[role="tablist"]')
    const tabs = $$('[role="tab"]', list)
    if (close) {
      const wasActive = tab.getAttribute('aria-selected') === 'true'
      const next = tabs[tabs.indexOf(tab) + 1] || tabs[tabs.indexOf(tab) - 1]
      const panel = document.getElementById(tab.getAttribute('aria-controls'))
      if (panel) panel.hidden = true
      close.closest('.tab-item').remove()
      if (wasActive && next) next.click()
      return
    }
    tabs.forEach((t) => {
      const on = t === tab
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      const panel = document.getElementById(t.getAttribute('aria-controls'))
      if (panel) panel.hidden = !on
    })
  })
  document.addEventListener('keydown', (e) => {
    const tab = e.target.closest?.('[role="tab"]')
    if (!tab || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return
    const tabs = $$('[role="tab"]', tab.closest('[role="tablist"]'))
    const next = tabs[(tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]
    next.click(); next.focus()
  })

  // --- Selection and the bulk bar: <div data-selectable> rows with a checkbox ----------------------
  $$('[data-selectable]').forEach((scope) => {
    const bar = $('.bulkbar', scope)
    const sync = () => {
      const rows = $$('.row', scope)
      const n = rows.filter((r) => { const on = $('input[type=checkbox]', r)?.checked; r.setAttribute('aria-selected', String(!!on)); return on }).length
      if (bar) { bar.hidden = n === 0; $('[data-count]', bar).textContent = `${n} selected` }
    }
    scope.addEventListener('change', sync)
    scope.addEventListener('click', (e) => {
      const all = e.target.closest('[data-select-all]')
      const none = e.target.closest('[data-select-none]')
      if (all || none) { $$('.row input[type=checkbox]', scope).forEach((c) => { c.checked = !!all }); sync() }
    })
    sync()
  })

  // --- Confirm dialogs and the undo toast ----------------------------------------------------------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dialog]')
    if (b) document.getElementById(b.dataset.dialog)?.showModal()
    const t = e.target.closest('[data-toast]')
    if (t) {
      const toast = $('.toast')
      if (!toast) return
      $('[data-toast-text]', toast).textContent = t.dataset.toast
      const undo = $('button', toast)
      if (undo) undo.hidden = !('toastUndo' in t.dataset)
      toast.hidden = false
      clearTimeout(toast._t)
      toast._t = setTimeout(() => { toast.hidden = true }, 6000)
    }
    if (e.target.closest('.toast button')) e.target.closest('.toast').hidden = true
  })

  // --- Settings: nav links switch sections, the hash keeps the place -------------------------------
  const settingsNav = $('.settings-nav')
  if (settingsNav) {
    const show = (id) => {
      const target = document.getElementById(id) ? id : $('.settings-section')?.id
      $$('.settings-section').forEach((s) => { s.hidden = s.id !== target })
      $$('a', settingsNav).forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${target}`)))
    }
    addEventListener('hashchange', () => show(location.hash.slice(1)))
    show(location.hash.slice(1))
  }

  // --- Drawer: open/closed -------------------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toggle="drawer"]')
    if (!b) return
    const d = b.closest('.drawer')
    d.dataset.open = d.dataset.open === 'false' ? 'true' : 'false'
    b.setAttribute('aria-expanded', d.dataset.open)
  })

  // --- Composer: Enter sends, Shift+Enter is a new line; the field grows with its text --------------
  $$('.composer textarea').forEach((ta) => {
    const grow = () => { ta.style.height = 'auto'; ta.style.height = `${ta.scrollHeight}px` }
    ta.addEventListener('input', grow)
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ta.closest('form')?.requestSubmit() }
    })
  })
  $$('form.composer').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault()
    const ta = $('textarea', f)
    const text = ta.value.trim()
    const thread = document.getElementById(f.dataset.thread)
    if (!text || !thread) return
    const m = document.createElement('div')
    m.className = 'msg msg--user'
    m.innerHTML = '<div class="msg__body"><div class="msg__who">You <time>now</time></div><p></p></div>'
    $('p', m).textContent = text
    thread.append(m)
    ta.value = ''; ta.style.height = 'auto'
    thread.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }))

  // --- Keyboard: Cmd/Ctrl+K focuses search, Cmd/Ctrl+\ toggles the sidebar -----------------------
  document.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey
    if (mod && e.key.toLowerCase() === 'k') { const s = $('.search input'); if (s) { e.preventDefault(); s.focus() } }
    if (mod && e.key === '\\') { e.preventDefault(); $('[data-toggle="sidebar"]')?.click() }
  })

  // --- Canvas: click selects a node, the zoom buttons scale the stage -----------------------------
  $$('.canvas').forEach((c) => {
    c.addEventListener('click', (e) => {
      const n = e.target.closest('.node')
      $$('.node', c).forEach((x) => x.setAttribute('aria-selected', String(x === n)))
    })
  })
  const stage = $('.canvas__stage')
  const level = $('.zoom-level')
  let zoom = 1
  document.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]')
    if (!z || !stage) return
    zoom = z.dataset.zoom === 'fit' ? 1 : Math.min(2, Math.max(0.5, +(zoom + Number(z.dataset.zoom)).toFixed(1)))
    stage.style.transform = `scale(${zoom})`
    if (level) level.textContent = `${Math.round(zoom * 100)}%`
  })
})()
