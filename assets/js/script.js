/*
 * CareHome Nursing — Website #14 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, services, caregivers,
 * booking, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: bookings show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Services filter by care need (services page) -------------------- */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var needs = (card.getAttribute('data-needs') || '').split(' ');
          var show = f === 'all' || needs.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 6 services — prices are shown before care begins.'
            : 'Showing ' + shown + ' service' + (shown === 1 ? '' : 's') +
              ' for this care need — prices are shown before care begins.';
        }
      });
    });
  }

  /* --- Caregiver filter by specialty (caregivers page) ----------------- */
  var teamGrid = $('teamGrid'), teamNote = $('teamNote');
  var teamBtns = document.querySelectorAll('.team-filter-btn');
  if (teamGrid && teamBtns.length) {
    teamBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        teamBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        teamGrid.querySelectorAll('.doc').forEach(function (card) {
          var specs = (card.getAttribute('data-specs') || '').split(' ');
          var show = f === 'all' || specs.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (teamNote) {
          teamNote.textContent = f === 'all'
            ? 'Showing all 3 senior caregivers — the wider team has 25+ trained nurses and caregivers.'
            : 'Showing ' + shown + ' caregiver' + (shown === 1 ? '' : 's') +
              ' for this specialty — ask us about the wider team of 25+. ';
        }
      });
    });
  }

  /* --- Booking form + live summary + reference + WhatsApp (booking) ---- */
  var careType = 'Elderly Care';
  var carePick = $('carePick');
  var service = $('service'), caregiver = $('caregiver'), duration = $('duration');
  var dateEl = $('date'), timeEl = $('time');
  var patientName = $('patientName'), yourName = $('yourName'), phone = $('phone');
  var sumCare = $('sumCare'), sumService = $('sumService'), sumCaregiver = $('sumCaregiver');
  var sumDuration = $('sumDuration'), sumDate = $('sumDate'), sumTime = $('sumTime'), sumTotal = $('sumTotal');
  if (service && carePick) {
    var today = new Date();
    if (dateEl) dateEl.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function unitPrice() { return Number(service.options[service.selectedIndex].value); }
    function unitLabel() { return service.options[service.selectedIndex].getAttribute('data-unit') || 'day'; }
    function update() {
      if (sumCare) sumCare.textContent = careType + (patientName && patientName.value.trim() ? ' — ' + patientName.value.trim() : '');
      var opt = service.options[service.selectedIndex];
      if (sumService) sumService.textContent = opt.getAttribute('data-label');
      if (sumCaregiver && caregiver) sumCaregiver.textContent = caregiver.value;
      var days = duration ? Number(duration.value) : 1;
      if (sumDuration && duration) sumDuration.textContent = duration.options[duration.selectedIndex].text;
      if (sumDate && dateEl) sumDate.textContent = fmtDate(dateEl.value);
      if (sumTime && timeEl) sumTime.textContent = timeEl.value;
      if (sumTotal) sumTotal.textContent = 'Rs. ' + (unitPrice() * days).toLocaleString('en-PK') +
        (unitLabel() === 'month' ? ' / month' : days > 1 ? ' (' + days + ' ' + (unitLabel() === 'visit' ? 'visits' : unitLabel() === 'session' ? 'sessions' : 'days') + ')' : '');
    }
    carePick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      carePick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      careType = e.target.getAttribute('data-care');
      var svc = e.target.getAttribute('data-service');
      if (svc) {
        for (var i = 0; i < service.options.length; i++) {
          if (service.options[i].getAttribute('data-label') === svc) { service.selectedIndex = i; break; }
        }
      }
      update();
    });
    [service, caregiver, duration, dateEl, timeEl].forEach(function (el) {
      if (el) { el.addEventListener('change', update); el.addEventListener('input', update); }
    });
    if (patientName) patientName.addEventListener('input', update);
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!patientName.value.trim() || !yourName.value.trim() || !phone.value.trim() || !dateEl.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in the patient\u2019s name, your name, mobile number and a preferred date, then confirm again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Booking reference, e.g. CH-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'CH-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Care booking request received!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + yourName.value.trim() + '! '));
      box.appendChild(msgEl('b', patientName.value.trim()));
      box.appendChild(msgText(' (' + careType + ') is booked for '));
      box.appendChild(msgEl('b', sumService.textContent));
      box.appendChild(msgText(' with '));
      box.appendChild(msgEl('b', caregiver.value));
      box.appendChild(msgText(' starting '));
      box.appendChild(msgEl('b', fmtDate(dateEl.value)));
      box.appendChild(msgText(' at '));
      box.appendChild(msgEl('b', timeEl.value));
      box.appendChild(msgText(' — '));
      box.appendChild(msgEl('b', sumDuration.textContent));
      box.appendChild(msgText('. Estimated cost: '));
      box.appendChild(msgEl('b', sumTotal.textContent));
      box.appendChild(msgText('. Your booking reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Our care coordinator will call '));
      box.appendChild(msgEl('b', phone.value.trim()));
      box.appendChild(msgText(' shortly to confirm. For urgent care tonight, call '));
      var emgLink = msgEl('a'); emgLink.href = 'tel:+923007654321';
      emgLink.appendChild(msgEl('b', '0300 765 4321'));
      box.appendChild(emgLink);
      box.appendChild(msgText(' now.'));
      // WhatsApp confirmation: opens a pre-filled message to CareHome.
      if (waWrap && waLink) {
        var msg = 'Hello CareHome Nursing! I would like to confirm my booking ' + ref + ': ' +
          patientName.value.trim() + ' (' + careType + ') — ' + sumService.textContent +
          ' with ' + caregiver.value + ' starting ' + fmtDate(dateEl.value) + ' at ' + timeEl.value +
          ' (' + sumDuration.textContent + '). Estimated cost: ' + sumTotal.textContent + '. My name is ' + yourName.value.trim() + '.';
        waLink.href = 'https://wa.me/923007654321?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Message received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('We will reply to ' + ph + ' during office hours. For urgent care tonight, call 0300 765 4321.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Office Open Now" only during the office's own ----- */
  /* opening hours (see the hours table); otherwise closed, with the    */
  /* 24/7 helpline still available. Times are minutes after midnight:  */
  /* 8:00=480, 22:00=1320, Fri break 13:00=780 to 15:00=900,           */
  /* Sun 10:00=600 to 18:00=1080.                                      */
  function officeOpenAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return within(600, 1080);                    // Sunday 10:00 AM – 6:00 PM
    if (dow === 5) return within(480, 780) || within(900, 1320); // Friday 8–1 and 3–10
    return within(480, 1320);                                   // Mon–Thu & Sat 8:00 AM – 10:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = officeOpenAt(new Date());
      statusTitle.textContent = open ? 'Office Open Now' : 'Office Closed — Helpline 24/7';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
