// Copied from the static site's inline <script>. Runs once in the browser after React has rendered.
(() => {
  if (window.__awaInit) return; window.__awaInit = true;
    // Mobile menu
    const nav = document.getElementById('nav');
    document.getElementById('burger').addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('ul a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

    // Scroll reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // Contact: start the calendar level with step 2 ("Nebo si vyberte termín…") when there are two columns
    (() => {
      const grid = document.querySelector('.contact-grid'), col = grid.querySelector('.booking-col'), step2 = grid.querySelector('.ways li + li');
      const top = el => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y };  // offsetTop ignores the reveal transform
      const align = () => {
        col.style.marginTop = '';
        if (getComputedStyle(grid).gridTemplateColumns.split(' ').length < 2) return;
        col.style.marginTop = Math.max(0, top(step2) - top(col)) + 'px';
      };
      new ResizeObserver(align).observe(grid.querySelector('.contact-intro'));
      document.fonts.ready.then(align);
    })();

    // Booking calendar: weekdays from tomorrow, up to 3 months ahead.
    // Taken slots and new requests go through the Google Apps Script in apps-script/ (see its README).
    (() => {
      const BOOKING_URL = ''; // Apps Script web app URL (…/exec)
      const SLOTS = ['9:00', '10:30', '13:00', '14:30', '16:00'];  // keep in sync with apps-script/Code.gs
      let busy = new Set();
      const MONTHS_AHEAD = 3;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const first = new Date(today.getFullYear(), today.getMonth(), 1);
      const last = new Date(today.getFullYear(), today.getMonth() + MONTHS_AHEAD, 0);
      let view = new Date(first), selDate = null, selTime = null;

      const $ = id => document.getElementById(id);
      const grid = $('calGrid'), title = $('calTitle'), slots = $('slots'), list = $('slotList'), picked = $('picked');
      const fmtMonth = new Intl.DateTimeFormat('cs', { month: 'long', year: 'numeric' });
      const fmtDay = new Intl.DateTimeFormat('cs', { weekday: 'long', day: 'numeric', month: 'long' });
      const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const isTaken = (d, t) => busy.has(`${iso(d)} ${t}`);
      const isFree = d => d > today && d <= last && d.getDay() > 0 && d.getDay() < 6 && SLOTS.some(t => !isTaken(d, t));

      function render() {
        title.textContent = fmtMonth.format(view);
        $('calPrev').disabled = view <= first;
        $('calNext').disabled = new Date(view.getFullYear(), view.getMonth() + 1, 1) > last;
        grid.innerHTML = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map(d => `<span class="dow">${d}</span>`).join('');
        const offset = (view.getDay() + 6) % 7;
        for (let i = 0; i < offset; i++) grid.append(document.createElement('span'));
        const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
        for (let n = 1; n <= days; n++) {
          const d = new Date(view.getFullYear(), view.getMonth(), n), b = document.createElement('button');
          b.type = 'button'; b.textContent = n;
          if (isFree(d)) {
            b.className = 'free' + (selDate && iso(d) === iso(selDate) ? ' sel' : '');
            b.addEventListener('click', () => { selDate = d; selTime = null; render(); renderSlots(); update(); });
          } else b.disabled = true;
          grid.append(b);
        }
      }

      function renderSlots() {
        slots.classList.add('show');
        $('slotsTitle').textContent = fmtDay.format(selDate);
        list.innerHTML = '';
        SLOTS.forEach(t => {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = t; if (t === selTime) b.className = 'sel';
          if (isTaken(selDate, t)) { b.disabled = true; b.title = 'Obsazeno'; }
          b.addEventListener('click', () => { selTime = t; renderSlots(); update(); });
          list.append(b);
        });
      }

      // Two ways: a slot = online meeting (Google Meet), no slot = message only
      function update() {
        $('fDate').value = selDate ? iso(selDate) : '';
        $('fTime').value = selTime || '';
        const meeting = !!(selDate && selTime);
        picked.classList.remove('err');
        picked.textContent = meeting ? `Online schůzka (Google Meet): ${fmtDay.format(selDate)}, ${selTime}`
          : selDate ? `${fmtDay.format(selDate)}: ještě vyberte čas.`
          : 'Bez termínu: odešlete jen zprávu. Pro online schůzku si vyberte termín v kalendáři.';
        if (selDate) {
          const x = document.createElement('button');
          x.type = 'button'; x.textContent = 'Zrušit termín';
          x.addEventListener('click', () => { selDate = selTime = null; slots.classList.remove('show'); render(); update(); });
          picked.append(' ', x);
        }
        $('fService').hidden = !meeting;
        $('send').innerHTML = meeting ? 'Rezervovat online schůzku &rarr;' : 'Odeslat zprávu &rarr;';
      }

      $('calPrev').addEventListener('click', () => { view.setMonth(view.getMonth() - 1); render(); });
      $('calNext').addEventListener('click', () => { view.setMonth(view.getMonth() + 1); render(); });
      render();

      function loadBusy() {
        if (!BOOKING_URL) return;
        return fetch(BOOKING_URL).then(r => r.json()).then(d => {
          busy = new Set(d.busy || []);
          if (selDate && selTime && isTaken(selDate, selTime)) selTime = null;
          render(); if (selDate) renderSlots(); update();
        }).catch(() => {});
      }
      loadBusy();

      // Offer cards: meeting types preselect the service, the rest prefill the message.
      // data-service (set in Tina per card) names the meeting, so card titles can change freely.
      document.querySelectorAll('.card a[href="#contact"]').forEach(a => a.addEventListener('click', () => {
        const name = a.closest('.card').querySelector('h3').textContent.trim();
        const service = a.dataset.service;
        const opt = service && [...$('fService').options].find(o => o.text.startsWith(service));
        if (opt) $('fService').value = opt.value;
        else if (!$('form').message.value.trim()) $('form').message.value = `Mám zájem o ${name}. `;
      }));

      // Booking request -> Google Calendar event + email (apps-script/Code.gs)
      $('form').addEventListener('submit', async e => {
        e.preventDefault();
        const f = e.target;
        const meeting = !!(selDate && selTime);
        if (selDate && !selTime) { picked.classList.add('err'); $('cal').scrollIntoView({ behavior: 'smooth', block: 'center' }); return }
        if (!f.elements.name.value.trim()) { f.elements.name.focus(); return }
        if (!meeting && !f.message.value.trim()) { f.message.focus(); return }
        if (!f.email.value.includes('@')) { f.email.focus(); return }
        if (!f.consent.checked) { f.consent.focus(); return }
        const btn = f.querySelector('.send'), label = btn.innerHTML;
        btn.disabled = true; btn.textContent = 'Odesílám…';
        try {
          if (!BOOKING_URL) throw new Error('BOOKING_URL is not set');
          const r = await fetch(BOOKING_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // simple request, no CORS preflight
            body: JSON.stringify(Object.fromEntries(new FormData(f))),
          }).then(r => r.json());
          if (r.error === 'taken') {
            await loadBusy();
            picked.classList.add('err');
            picked.textContent = 'Tento termín si mezitím někdo zarezervoval – vyberte prosím jiný.';
            return;
          }
          if (!r.ok) throw new Error(r.error);
          f.querySelectorAll('input,textarea,select,button,label,.picked').forEach(x => x.style.display = 'none');
          $('thanks').textContent = meeting
            ? 'Děkuji, termín vám brzy potvrdím e-mailem i s odkazem na Google Meet.'
            : 'Děkuji za zprávu, ozvu se vám e-mailem.';
          $('thanks').style.display = 'block';
        } catch (err) {
          picked.classList.add('err');
          picked.textContent = 'Odeslání se nepodařilo. Zkuste to prosím znovu za chvíli.';
        } finally {
          btn.disabled = false; btn.innerHTML = label;
        }
      });
    })();
})();
