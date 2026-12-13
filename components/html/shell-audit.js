/* Designed by CoachSteff: the app shell audit.
   Runs inside a rendered page and says whether the app's shell is the template's shell: the regions, the sidebar
   in its order, the top bar, panels with rails, the assistant, the signature, one frame per region. It checks
   structure, which a token or computed-style comparison cannot: those only compare elements the app already has.

   Use: load this file in the page, then `CoachSteffShellAudit()` returns { ok, failures: [{ rule, message }] }.
   Options: { assistant: false } for an app without AI, { documents: false } for an app without user-made
   documents (no create action, Projects, Pinned or Recent), { account: false } for an app without sign-in.
   From the command line: `node scripts/audit-shell.mjs <url>` (light and dark, 1440 x 900).
   The rules are explained in ai-context/APP_FRAMEWORK.md section 0. Plain JS, no dependencies. */
(function () {
  function audit(opts) {
    opts = Object.assign({ assistant: true, documents: true, account: true }, opts || {});
    var failures = [];
    var fail = function (rule, message) { failures.push({ rule: rule, message: message }); };
    var $ = function (s, root) { return (root || document).querySelector(s); };
    var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
    var visible = function (el) {
      if (!el || !el.getClientRects().length) return false;
      var cs = getComputedStyle(el);
      return cs.visibility !== 'hidden' && cs.display !== 'none';
    };
    var before = function (a, b) { return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING); };
    var label = function (el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); };
    var serif = function (el) { return /fraunces/i.test(getComputedStyle(el).fontFamily); };

    /* S1. The regions exist, in the template's classes. */
    var shell = $('.shell');
    if (!shell) {
      fail('S1', 'No .shell. The app does not use the template shell (templates/*.html with components/html/app.css). ' +
        'Copy the template markup; restyling your own shell is not following the design system.');
      return { ok: false, failures: failures };
    }
    var sidebar = $('.shell > .sidebar');
    var topbar = $('.shell__main > .topbar');
    var view = $('.shell__view');
    var statusbar = $('.statusbar');
    [['.sidebar', sidebar], ['.topbar', topbar], ['.shell__view', view], ['.statusbar', statusbar]].forEach(function (r) {
      if (!r[1]) fail('S1', 'Region ' + r[0] + ' is missing.');
    });
    if (statusbar && statusbar.getBoundingClientRect().width < window.innerWidth * 0.98)
      fail('S1', 'The status bar does not span the full window width.');

    /* S2 to S8. The sidebar, in its order, and nothing else in it. */
    if (sidebar) {
      var brand = $('.sidebar__head .brand', sidebar);
      if (!brand || !$('.brand__mark', brand) || !$('.brand__name', brand))
        fail('S2', 'Sidebar head needs .brand with .brand__mark and .brand__name (app mark, product name).');
      else if (!serif($('.brand__name', brand))) fail('S2', 'The product name in the sidebar is not in Fraunces.');
      if (!$('.sidebar__head [data-toggle="sidebar"]', sidebar))
        fail('S2', 'Sidebar head has no collapse button ([data-toggle="sidebar"]).');

      var scroll = $('.sidebar__scroll', sidebar);
      var foot = $('.sidebar__foot', sidebar);
      var create = $('.nav-item--create', sidebar);
      var items = $$('.sidebar__scroll .nav-item:not(.nav-item--create):not(.nav-item--doc)', sidebar);
      var docs = $$('.nav-item--doc', sidebar);
      if (!scroll) fail('S3', 'Sidebar has no .sidebar__scroll.');
      if (!items.length) fail('S3', 'Sidebar has no sections: the app\'s screens as .nav-item with an icon.');
      items.forEach(function (n) { if (!$('svg', n)) fail('S3', 'Nav item "' + label(n) + '" has no icon.'); });
      if (opts.documents) {
        if (!create) fail('S3', 'No create action (.nav-item--create, "+ New <thing>") at the top of the sidebar.');
        else if (scroll && scroll.firstElementChild !== create) fail('S8', 'The create action is not the first thing in the sidebar.');
        if (!items.some(function (n) { return /^(projects|projecten|projets)\b/i.test(label(n)); }))
          fail('S4', 'No "Projects" nav item. Documents live in projects; Projects opens the library of folders.');
        if (!docs.length) fail('S5', 'No document list (Pinned, Recent) of .nav-item--doc under a .section-label.');
        docs.forEach(function (d) { if (!$('.nav-item__more', d)) fail('S5', 'Document "' + label(d) + '" has no "…" menu button.'); });
        if (docs.length && items.length && !before(items[items.length - 1], docs[0]))
          fail('S8', 'Document lists must come after the sections.');
      }
      if (!foot) fail('S6', 'Sidebar has no .sidebar__foot (Documentation, Settings).');
      else if (!$$('.nav-item', foot).some(function (n) { return /^(settings|instellingen|paramètres)/i.test(label(n)); }))
        fail('S6', 'Sidebar foot has no Settings item.');

      $$('button, select, input, textarea, h1, h2, h3, .btn', sidebar).forEach(function (el) {
        if (!visible(el)) return;
        if (el.matches('.icon-btn, .nav-item, .nav-item *')) return;
        fail('S7', 'Sidebar holds a <' + el.tagName.toLowerCase() + '> "' + label(el).slice(0, 30) + '". The sidebar holds nav items only: ' +
          'document actions (rename, delete, move) live in the "…" menu, a new document in the create action.');
      });
    }

    /* T1. The top bar: title, then share, language, theme, avatar. No layout toggles. */
    if (topbar) {
      var h1 = $('.topbar__title h1', topbar);
      if (!h1) fail('T1', 'Top bar has no .topbar__title h1 (the screen or document title).');
      else if (!serif(h1)) fail('T1', 'The top-bar title is not in Fraunces.');
      $$('select', topbar).forEach(function (s) { if (visible(s)) fail('T1', 'Top bar holds a <select>. Theme and language are segmented switches (.segmented).'); });
      $$('[data-panel], [aria-pressed]', topbar).forEach(function (b) {
        if (visible(b) && !b.closest('.segmented')) fail('T1', 'Top bar holds a panel toggle ("' + (b.getAttribute('aria-label') || label(b)) + '"). A panel closes from its header and opens from its rail.');
      });
      if (opts.account) {
        var actions = $$('.topbar__actions > *', topbar).filter(visible);
        if (!actions.length || !actions[actions.length - 1].matches('.avatar'))
          fail('T1', 'The avatar (account menu) is not the last thing in the top bar.');
      }
    }

    /* V1. One title per view: no second heading bar inside the view that repeats the top bar's job. */
    if (view && h1) {
      $$('h1', view).forEach(function (el) { if (visible(el)) fail('V1', 'The view has its own h1 ("' + label(el).slice(0, 30) + '"). The top bar holds the title.'); });
    }

    /* P1, P2. Every panel has a rail; an app with AI has the assistant. */
    var panels = $$('.panel');
    var rails = $$('.rail');
    panels.forEach(function (p) {
      if (!p.id || !$('.rail[data-panel="' + p.id + '"]')) fail('P1', 'Panel ' + (p.id ? '#' + p.id : '(no id)') + ' has no .rail[data-panel] to reopen it.');
      if (!$('.panel__head', p)) fail('P1', 'Panel ' + (p.id ? '#' + p.id : '') + ' has no .panel__head with a close button.');
    });
    rails.forEach(function (r) { if (!$('#' + CSS.escape(r.dataset.panel || ''))) fail('P1', 'Rail "' + label(r) + '" opens no panel.'); });
    if (opts.assistant && !$('.settings')) {
      var ai = /assist|agent|gesprek|conversation|conversa|chat/i;
      var aiPanel = panels.filter(function (p) { return ai.test(p.getAttribute('aria-label') || '') || ai.test(label($('.panel__head', p) || p).slice(0, 40)); })[0];
      var aiRail = rails.filter(function (r) { return ai.test(label(r)); })[0];
      if (!aiPanel && !aiRail) fail('P2', 'No assistant: an app with AI has an Assistant panel that folds into a rail with a vertical label.');
      else if (!(aiPanel && visible(aiPanel)) && !(aiRail && visible(aiRail)))
        fail('P2', 'The assistant is neither open nor visible as a rail.');
    }

    /* B1, B2. The signature: the exact snippet, last in the status bar, ink not blue, nowhere else but About. */
    var sig = statusbar && statusbar.lastElementChild;
    if (statusbar) {
      if (!sig || !sig.matches('a.designed-by'))
        fail('B1', 'The last element of the status bar is not a.designed-by (copy components/html/designed-by.html, do not type the words).');
      else {
        if (!/^https:\/\/coachsteff\.live/.test(sig.getAttribute('href') || '')) fail('B1', 'The signature does not link to https://coachsteff.live.');
        if (!$('svg', sig)) fail('B1', 'The signature has no CoachSteff mark (svg).');
        if (label(sig) !== 'Designed by CoachSteff') fail('B1', 'The signature reads "' + label(sig) + '", not "Designed by CoachSteff".');
        var probe = document.createElement('span');
        probe.style.color = 'var(--color-signature)';
        document.body.appendChild(probe);
        if (getComputedStyle(sig).color === getComputedStyle(probe).color) fail('B1', 'The signature is blue; it is ink.');
        probe.remove();
        var sr = statusbar.getBoundingClientRect(), gr = sig.getBoundingClientRect();
        if (visible(sig) && sr.right - gr.right > 24) fail('B1', 'The signature is not in the bottom-right corner.');
      }
    }
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (var t = walker.nextNode(); t; t = walker.nextNode()) {
      if (!/Designed by CoachSteff/.test(t.nodeValue)) continue;
      var host = t.parentElement;
      if (host.closest('a.designed-by, .signed')) continue;
      if (visible(host)) fail('B2', 'Loose "Designed by CoachSteff" text in <' + host.tagName.toLowerCase() + (host.className ? '.' + String(host.className).split(' ')[0] : '') + '>. Use the snippet in the status bar and the .signed card in About only.');
    }

    /* V2. One frame per region: no bordered box inside another frame with only a gap between them. */
    var lines = [];
    var sides = ['top', 'right', 'bottom', 'left'];
    $$('*', shell).forEach(function (el) {
      if (el instanceof SVGElement || !visible(el)) return;
      var cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 24) return;
      sides.forEach(function (s) {
        var w = parseFloat(cs['border-' + s + '-width']);
        if (!(w > 0) || cs['border-' + s + '-style'] === 'none' || /rgba\(.*,\s*0\)$|transparent/.test(cs['border-' + s + '-color'])) return;
        var h = s === 'top' || s === 'bottom';
        lines.push({ el: el, side: s, h: h, pos: r[s], from: h ? r.left : r.top, to: h ? r.right : r.bottom });
      });
    });
    var reported = [];
    lines.forEach(function (a) {
      var el = a.el;
      if (el.matches('input, textarea, select, button, .btn, .composer, .chip, .tag, .badge, .menu, .dialog, .toast, .tile, .row, .node, .float')) return;
      var own = lines.filter(function (l) { return l.el === el; });
      if (own.length < 3 || reported.indexOf(el) > -1) return;
      var r = el.getBoundingClientRect();
      if (r.width < 120 || r.height < 80) return;
      var near = own.filter(function (o) {
        var outward = o.side === 'top' || o.side === 'left' ? -1 : 1;
        return lines.some(function (l) {
          if (l.el === el || el.contains(l.el) || l.h !== o.h) return false;
          var d = (l.pos - o.pos) * outward;
          var overlap = Math.min(l.to, o.to) - Math.max(l.from, o.from);
          return d >= 1 && d <= 16 && overlap >= 0.5 * (o.to - o.from);
        });
      });
      if (near.length >= 2) {
        reported.push(el);
        fail('V2', 'Double border: <' + el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ')[0] : '') +
          '> is a bordered box within 16 px of another border on ' + near.map(function (n) { return n.side; }).join(', ') +
          '. Regions are divided by one hairline; content in the view sits on the canvas without a frame around it.');
      }
    });

    return { ok: failures.length === 0, failures: failures };
  }
  window.CoachSteffShellAudit = audit;
})();
