
// Simple mobile nav future (placeholder)
// Accordion builder for Help page
(function(){
  const accRoot = document.getElementById('accordion');
  if(!accRoot) return;

  const tabs = document.querySelectorAll('.tab-btn');
  let current = 'desktop';

  function render(){
    const data = window.BITBACK_FAQ[current] || [];
    accRoot.innerHTML = '';
    data.forEach(({q,a},i)=>{
      const item = document.createElement('div');
      item.className = 'acc-item';

      const btn = document.createElement('button');
      btn.className = 'acc-btn';
      btn.setAttribute('aria-expanded','false');
      btn.innerHTML = `<span>${q}</span><span class="chev">▾</span>`;

      const panel = document.createElement('div');
      panel.className = 'acc-panel';
      panel.innerHTML = `<div style="padding-top:10px">${a}</div>`;

      btn.addEventListener('click',()=>{
        const open = btn.getAttribute('aria-expanded')==='true';
        btn.setAttribute('aria-expanded', String(!open));
        if(!open){
          panel.style.maxHeight = panel.scrollHeight + 'px';
          panel.classList.add('open');
        } else {
          panel.style.maxHeight = '0px';
          panel.classList.remove('open');
        }
      });

      item.appendChild(btn);
      item.appendChild(panel);
      accRoot.appendChild(item);
    });
  }

  tabs.forEach(t=>t.addEventListener('click',()=>{
    current = t.dataset.tab;
    tabs.forEach(b=>b.classList.remove('active'));
    t.classList.add('active');
    render();
  }));

  render();
})();
