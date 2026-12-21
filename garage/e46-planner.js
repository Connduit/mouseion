(() => {
  const form = document.querySelector('#parts');
  const choices = Array.from(form.querySelectorAll('input'));
  const key = 'mouseion.e46.exterior.v1';
  const dollars = amount => '$' + amount.toLocaleString('en-US');
  const status = document.querySelector('#save-status');

  const rim = document.querySelector('#rim-model');
  const picker = rim.cloneNode(true);
  picker.id = 'budget-rim';
  form.querySelector('.wheel-picker').append(picker);

  // Repeated spoke groups in the side-view sketch, not scaled fitment drawings.
  const designs = {
    current: [5, 7, 'M0 -7V-33'],
    arc8: [8, 2.6, 'M0 -7V-17L-6 -33M0 -17L6 -33'],
    ec7: [7, 3.6, 'M-2 -7L-6 -33M2 -7L6 -33'],
    sm10: [10, 4, 'M0 -7L2 -33'],
    ch: [7, 3, 'M0 -7V-21L-8 -33M0 -21L8 -33'],
    lm: [10, 1.9, 'M0 -7L-6 -27M0 -7L6 -27'],
    163: [8, 2.8, 'M0 -7L-8 -33M0 -7L8 -33'],
    135: [8, 3.4, 'M-2 -7L-4 -33M2 -7L4 -33'],
    67: [10, 3, 'M-2 -7L-3 -33M2 -7L3 -33'],
    rpf1: [6, 3.2, 'M-3 -7V-33M3 -7V-33'],
    te37: [6, 8, 'M0 -7L2 -33']
  };
  function drawRim() {
    const [count, width, path] = designs[rim.value];
    const face = document.querySelector('#wheel-face');
    face.innerHTML = Array.from({length: count}, (_, i) =>
      `<path transform="rotate(${360 * i / count})" stroke-width="${width}" d="${path}"/>`
    ).join('');
    if (rim.value === 'lm') {
      face.innerHTML += '<circle r="27" stroke-width="2"/><circle r="30" stroke-width="2" stroke-dasharray="2 3"/>';
    }
    picker.value = rim.value;
    document.querySelector('#rim-note').textContent = rim.value === '135'
      ? '$800–$1,400 for four used E46 front-spec 18 × 8 ET47 wheels. Verify each casting.'
      : rim.value === 'current' ? 'No rim cost included. The sketch uses a generic wheel.'
      : 'Quote needed. Verify non-M sedan clearance, especially with wide M3 rear wheels.';
  }
  rim.onchange = update;
  picker.onchange = () => { rim.value = picker.value; };

  function update() {
    drawRim();
    const picked = choices.filter(input => input.checked && !input.hasAttribute("data-keep"));
    const priced = picked.filter(input => input.hasAttribute('data-low'));
    const zhp = rim.value === '135';
    const missing = picked.length - priced.length + (zhp || rim.value === 'current' ? 0 : 1);
    const sum = field => priced.reduce((total, input) => total + Number(input.dataset[field]), 0);
    const low = sum('low') + (zhp ? 800 : 0);
    const high = sum('high') + (zhp ? 1400 : 0);
    document.querySelector('#subtotal').textContent = dollars(low) + ' – ' + dollars(high);
    document.querySelector('#reserve').textContent = (missing ? missing + ' unpriced option' + (missing === 1 ? '' : 's') + ' excluded · ' : '') +
      'With 20% reserve on priced items ' + dollars(Math.ceil(low * 1.2)) + ' – ' + dollars(Math.ceil(high * 1.2));
    try {
      localStorage.setItem(key, JSON.stringify([...picked.map(input => input.id), 'rim:' + rim.value]));
    } catch {
      status.textContent = 'Storage unavailable. Selections last only on this page.';
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) {
      const selected = Array.from(rim.options).find(option => saved.includes('rim:' + option.value));
      rim.value = selected ? selected.value : saved.includes('silver-wheels') ? '135' : 'current';
      choices.forEach(input => { input.checked = saved.includes(input.id) || (input.id === 'front' && saved.includes('splitter')); });
    }
  } catch {
    status.textContent = 'Unable to load previous selections.';
  }
  form.addEventListener('change', update);
  document.querySelector('#suggested').onclick = () => {
    rim.value = '135';
    choices.forEach(input => { input.checked = input.defaultChecked; });
    update();
  };
  document.querySelector('#clear-parts').onclick = () => {
    rim.value = 'current';
    choices.forEach(input => { input.checked = input.hasAttribute("data-keep"); });
    update();
  };
  form.querySelectorAll('[data-keep]').forEach(input => {
    if (!form.elements.namedItem(input.name).value) input.checked = true;
  });
  update();
})();

(() => {
  const preview = document.querySelector('.concept');
  const finishes = preview.querySelectorAll('[data-finish]');
  const key = 'mouseion.e46.finish';
  function show(choice) {
    preview.style.setProperty('--rim', choice.dataset.finish);
    finishes.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
  }
  finishes.forEach(button => {
    button.onclick = () => {
      show(button);
      try { localStorage.setItem(key, button.dataset.finish); } catch { /* Preview still works. */ }
    };
  });
  try {
    const saved = localStorage.getItem(key);
    show(Array.from(finishes).find(button => button.dataset.finish === saved) || finishes[0]);
  } catch { /* Use the default silver finish. */ }
})();
