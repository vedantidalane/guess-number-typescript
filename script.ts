const guessInput = document.getElementById('guess') as HTMLInputElement;
const tryBtn = document.getElementById('try') as HTMLButtonElement;
const feedback = document.getElementById('feedback') as HTMLDivElement;
const resetBtn = document.getElementById('reset') as HTMLButtonElement;
let secret = Math.floor(Math.random()*100)+1;
tryBtn.addEventListener('click', ()=>{
  const g = Number(guessInput.value);
  if(!g) return alert('Enter a number');
  if(g===secret) feedback.textContent = 'Correct! 🎉';
  else if(g<secret) feedback.textContent = 'Too low!';
  else feedback.textContent = 'Too high!';
});
resetBtn.addEventListener('click', ()=>{ secret = Math.floor(Math.random()*100)+1; feedback.textContent=''; guessInput.value=''; });
