(() => {
  const form = document.querySelector('#parts');
  const choices = Array.from(form.querySelectorAll('input'));
  const key = 'mouseion.e46.exterior.v1';
  const dollars = amount => '$' + amount.toLocaleString('en-US');
  const status = document.querySelector('#save-status');

  function update() {
    const picked = choices.filter(input => input.checked && !input.hasAttribute("data-keep"));
    const priced = picked.filter(input => input.hasAttribute('data-low'));
    const missing = picked.length - priced.length;
    const sum = field => priced.reduce((total, input) => total + Number(input.dataset[field]), 0);
    const low = sum('low');
    const high = sum('high');
    document.querySelector('#subtotal').textContent = dollars(low) + ' – ' + dollars(high);
    document.querySelector('#reserve').textContent = (missing ? missing + ' unpriced bumper option' + (missing === 1 ? '' : 's') + ' excluded · ' : '') +
      'With 20% reserve on priced items ' + dollars(Math.ceil(low * 1.2)) + ' – ' + dollars(Math.ceil(high * 1.2));
    try {
      localStorage.setItem(key, JSON.stringify(picked.map(input => input.id)));
    } catch {
      status.textContent = 'Storage unavailable. Selections last only on this page.';
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) {
      choices.forEach(input => { input.checked = saved.includes(input.id) || (input.id === 'front' && saved.includes('splitter')); });
    }
  } catch {
    status.textContent = 'Unable to load previous selections.';
  }
  form.addEventListener('change', update);
  document.querySelector('#suggested').onclick = () => {
    choices.forEach(input => { input.checked = input.defaultChecked; });
    update();
  };
  document.querySelector('#clear-parts').onclick = () => {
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
