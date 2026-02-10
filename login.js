const form = document.getElementById('loginForm');
const btn = document.getElementById('btnSubmit');
const inputs = form.querySelectorAll('input');

form.addEventListener('input', () => {
    let allFilled = true;
    inputs.forEach(input => { if(!input.value) allFilled = false; });
    
    if(allFilled) {
        btn.classList.add('active');
        btn.disabled = false;
    } else {
        btn.classList.remove('active');
        btn.disabled = true;
    }
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    alert('Mantap! berhasil brok letsgoo wkwkwk');
});