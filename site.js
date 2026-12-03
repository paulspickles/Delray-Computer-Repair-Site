{
  const $ = id => document.getElementById(id);
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const OPEN = 8, CLOSE = 20;
  const parts = new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'numeric',hour12:false}).formatToParts(new Date());
  const today = parts.find(p => p.type === 'weekday').value;
  const hour = parseInt(parts.find(p => p.type === 'hour').value, 10) % 24;
  const open = hour >= OPEN && hour < CLOSE;

  if ($('hours')) $('hours').innerHTML = days.map(d => `<li class="${d === today ? 'today' : ''}"><span>${d}${d === today ? ' (today)' : ''}</span><span>8:00 am – 8:00 pm</span></li>`).join('');
  if ($('openNow')) {
    $('openNow').textContent = open ? 'Open now' : 'Closed now';
    $('openNext').textContent = open ? 'until 8pm today' : 'opens at 8am';
    if (!open) $('dot').classList.add('shut');
  }
  if ($('yr')) $('yr').textContent = new Date().getFullYear();

  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.links a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  document.querySelectorAll('form.web3').forEach(form => {
    const msg = form.querySelector('.formmsg');
    const say = (t, c) => { msg.textContent = t; msg.className = 'formmsg ' + c; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        const bad = form.querySelector(':invalid');
        say(bad.type === 'checkbox' ? 'Please agree to the policies before sending.' : 'Please fill in your name, email, phone and message.', 'bad');
        bad.focus();
        return;
      }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      say('Sending…', '');
      try {
        const r = await fetch(form.action, {method: 'POST', headers: {Accept: 'application/json'}, body: new FormData(form)});
        const j = await r.json();
        if (!j.success) throw new Error(j.message);
        say('Thanks! We got your message and will get back to you soon.', 'good');
        form.reset();
      } catch (err) {
        say('Your message could not be sent. Please call (561) 866-3035.', 'bad');
      } finally {
        btn.disabled = false;
      }
    });
  });
}
