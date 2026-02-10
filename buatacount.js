const regForm = document.getElementById('regForm');
const btnReg = document.getElementById('btnReg');
const p1 = document.getElementById('pass1');
const p2 = document.getElementById('pass2');

regForm.addEventListener('input', () => {
    const isFilled = p1.value && p2.value && document.getElementById('email').value;
    
    
    if(isFilled) {
        btnReg.classList.add('active');
        btnReg.disabled = false;
    } else {
        btnReg.classList.remove('active');
        btnReg.disabled = true;
    }
});

regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if(p1.value !== p2.value) {
        document.getElementById('matchError').style.display = 'block';
        return;
    }
    
    if(p1.value.length < 8) {
        alert('Password kependekan! Minimal 8 karakter lah.');
        return;
    }

    alert('Gokil! Akun lo udah jadi. Langsung login ya!');
    window.location.href = 'login.html';
});