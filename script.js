const form = document.getElementById('contactForm');
const telInput = document.getElementById('telefone');
const modal = document.getElementById('modal');

telInput.addEventListener('input', (e) => {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
    e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
});

const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        const errorSpan = input.nextElementSibling;
        if (input.checkValidity()) {
            input.style.borderColor = '#27ae60';
            if (errorSpan && errorSpan.classList.contains('error-msg')) errorSpan.style.display = 'none';
        } else {
            input.style.borderColor = '#e74c3c';
            if (errorSpan && errorSpan.classList.contains('error-msg')) errorSpan.style.display = 'block';
        }
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.checkValidity()) {
        modal.style.display = 'flex';
        form.reset();
        inputs.forEach(i => i.style.borderColor = '#bdc3c7');
    }
});

function closeModal() {
    modal.style.display = 'none';
}