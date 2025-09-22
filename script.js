const display = document.getElementById('display');
document.querySelectorAll('button').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    const val = btn.textContent;
    if (val === 'C') display.value = '';
    else if (val === '=') {
      try { display.value = eval(display.value); }
      catch { display.value = 'Error'; }
    } else {
      display.value += val;
    }
  });
});