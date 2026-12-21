(() => {
  const form = document.querySelector('#parts');
  const choices = Array.from(form.querySelectorAll('input[type=checkbox]'));
  const key = 'mouseion.e46.exterior.v1';
  const dollars = amount => '$' + amount.toLocaleString('en-US');
  const status = document.querySelector('#save-status');

  function update() {
    const picked = choices.filter(input => input.checked);
    const sum = field => picked.reduce((total, input) => total + Number(input.dataset[field]), 0);
    const low = sum('low');
    const high = sum('high');
    document.querySelector('#subtotal').textContent = dollars(low) + ' – ' + dollars(high);
    document.querySelector('#reserve').textContent = picked.length + ' of ' + choices.length +
      ' items selected · With 20% reserve ' + dollars(Math.ceil(low * 1.2)) + ' – ' + dollars(Math.ceil(high * 1.2));
    try {
      localStorage.setItem(key, JSON.stringify(picked.map(input => input.id)));
    } catch {
      status.textContent = 'Storage unavailable. Selections last only on this page.';
    }
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) {
      choices.forEach(input => { input.checked = saved.includes(input.id); });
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
    choices.forEach(input => { input.checked = false; });
    update();
  };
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
