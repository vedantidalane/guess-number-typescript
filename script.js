const guessInput = document.getElementById('guess');
const tryBtn = document.getElementById('try');
const feedback = document.getElementById('feedback');
const resetBtn = document.getElementById('reset');
let secret = Math.floor(Math.random() * 100) + 1;
tryBtn.addEventListener('click', () => {
    const g = Number(guessInput.value);
    if (!g)
        return alert('Enter a number');
    if (g === secret)
        feedback.textContent = 'Correct! 🎉';
    else if (g < secret)
        feedback.textContent = 'Too low!';
    else
        feedback.textContent = 'Too high!';
});
resetBtn.addEventListener('click', () => { secret = Math.floor(Math.random() * 100) + 1; feedback.textContent = ''; guessInput.value = ''; });
