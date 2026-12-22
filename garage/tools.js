(() => {
  const key = 'mouseion.garage.tools.v1';
  const kits = [...document.querySelectorAll('.kit')];
  const tools = kits.flatMap(kit => [...kit.querySelectorAll('input')]);
  const filter = document.querySelector('#needed');
  const totals = document.querySelector('#totals');
  const save = document.querySelector('#save');

  function render() {
    let cars = 0, bikes = 0, owned = 0;
    for (const tool of tools) {
      tool.closest('label').hidden = tool.checked && filter.checked;
      if (tool.checked) owned++;
      else if (tool.closest('#bikes')) bikes += Number(tool.dataset.price);
      else cars += Number(tool.dataset.price);
    }
    for (const kit of kits) {
      const remaining = [...kit.querySelectorAll('input:not(:checked)')];
      const cost = remaining.reduce((sum, item) => sum + Number(item.dataset.price), 0);
      kit.querySelector('h2').dataset.remaining = remaining.length ? remaining.length + ' left · $' + cost.toLocaleString('en-US') : 'Complete';
    }
    totals.innerHTML = `<div>Owned<strong>${owned} / ${tools.length}</strong></div>
      <div>Car tools left<strong>$${cars.toLocaleString('en-US')}</strong></div>
      <div>Bike tools left<strong>$${bikes.toLocaleString('en-US')}</strong></div>`;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) tools.forEach(tool => { tool.checked = saved.includes(tool.id); });
  } catch {
    save.textContent = 'Could not load your saved checklist.';
  }
  for (const tool of tools) {
    tool.addEventListener('change', () => {
      if (filter.checked && tool.checked) {
        const next = tools.slice(tools.indexOf(tool) + 1).find(item => !item.checked);
        (next || filter).focus();
      }
      render();
      try {
        localStorage.setItem(key, JSON.stringify(tools.filter(item => item.checked).map(item => item.id)));
      } catch {
        save.textContent = 'Storage unavailable. Changes only last until you leave this page.';
      }
    });
  }
  filter.addEventListener('change', render);
  document.querySelector('.inventory').hidden = false;
  render();
})();
