(function () {
  var f = document.getElementById('cf');
  if (!f) return;
  var status = document.getElementById('cf-status');
  var btn = f.querySelector('button[type=submit]');

  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var key = f.elements.access_key.value;
    if (!key || key.indexOf('PASTE') === 0) {
      status.textContent = 'The form is not active yet. Please use LinkedIn for now.';
      return;
    }
    if (f.elements.botcheck.checked) return; // hidden trap field: a bot filled it in

    btn.disabled = true;
    status.textContent = 'Sending…';

    var data = {};
    new FormData(f).forEach(function (v, k) { data[k] = v; });

    fetch(f.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.success) throw new Error('rejected');
        f.reset();
        status.textContent = 'Thank you! Your message was sent. I will reply as soon as I can.';
      })
      .catch(function () {
        status.textContent = 'Something went wrong. Please try again, or message me on LinkedIn.';
      })
      .then(function () { btn.disabled = false; });
  });
})();
