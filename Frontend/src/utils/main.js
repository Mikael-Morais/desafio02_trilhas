const form = document.querySelector('#form-inscricao');
const nomeInput = document.querySelector('#nome');
const nascimentoInput = document.querySelector('#nascimento');
const cpfInput = document.querySelector('#CPF');
const sexoInput = document.querySelector('#sexo');
const emailInput = document.querySelector('#email');
const telefoneInput = document.querySelector('#telefone');
const termosInput = document.querySelector('#termos');

const fields = [nomeInput, nascimentoInput, cpfInput, sexoInput, emailInput, telefoneInput];
const today = new Date();
nascimentoInput.max = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
].join('-');

function setFieldError(input, message) {
    const error = document.querySelector(`#${input.id}-error`);
    const hasError = Boolean(message);

    input.classList.toggle('invalid-field', hasError);
    input.setAttribute('aria-invalid', String(hasError));

    if (error) {
        error.textContent = message;
    }
}

function validateName() {
    const name = nomeInput.value.trim();
    const isValid = name.length >= 3 && /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '\-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/.test(name);
    setFieldError(nomeInput, isValid ? '' : 'Informe seu nome completo.');
    return isValid;
}

function validateBirthDate() {
    const value = nascimentoInput.value;
    let isValid = false;

    if (value) {
        const birthDate = new Date(`${value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        isValid = !Number.isNaN(birthDate.getTime()) && birthDate <= today;
    }

    setFieldError(nascimentoInput, isValid ? '' : 'Informe uma data de nascimento válida');
    return isValid;
}

function validateCPF() {
    const cpf = cpfInput.value.replace(/\D/g, '');
    let isValid = cpf.length === 11 && !/^(\d)\1+$/.test(cpf);

    if (isValid) {
        let sum = 0;
        for (let i = 0; i < 9; i += 1) sum += Number(cpf[i]) * (10 - i);
        let digit = 11 - (sum % 11);
        if (digit >= 10) digit = 0;
        if (digit !== Number(cpf[9])) isValid = false;

        if (isValid) {
            sum = 0;
            for (let i = 0; i < 10; i += 1) sum += Number(cpf[i]) * (11 - i);
            digit = 11 - (sum % 11);
            if (digit >= 10) digit = 0;
            if (digit !== Number(cpf[10])) isValid = false;
        }
    }

    setFieldError(cpfInput, isValid ? '' : 'Informe um CPF válido com 11 números.');
    return isValid;
}

function validateSexo() {
    const isValid = Boolean(sexoInput.value);
    setFieldError(sexoInput, isValid ? '' : 'Selecione uma opção de sexo.');
    return isValid;
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    const isValid = emailRegex.test(email);
    setFieldError(emailInput, isValid ? '' : 'Informe um e-mail válido, como nome@email.com.');
    return isValid;
}

function validatePhone() {
    const digits = telefoneInput.value.replace(/\D/g, '');
    const isValid = /^[1-9]{2}9?[0-9]{8}$/.test(digits);
    setFieldError(telefoneInput, isValid ? '' : 'Informe um telefone válido com DDD e 10 ou 11 números.');
    return isValid;
}

function validateTerms() {
    const error = document.querySelector('#termos-error');
    const isValid = termosInput.checked;
    termosInput.classList.toggle('invalid-field', !isValid);
    termosInput.setAttribute('aria-invalid', String(!isValid));
    error.textContent = isValid ? '' : 'É necessário aceitar os termos para continuar.';
    return isValid;
}

const validators = {
    nome: validateName,
    nascimento: validateBirthDate,
    CPF: validateCPF,
    sexo: validateSexo,
    email: validateEmail,
    telefone: validatePhone
};

fields.forEach((field) => {
    field.addEventListener(field.tagName === 'SELECT' ? 'change' : 'input', () => {
        validators[field.id]();
    });
});

termosInput.addEventListener('change', validateTerms);

form.addEventListener('reset', () => {
    window.setTimeout(() => {
        fields.forEach((field) => setFieldError(field, ''));
        termosInput.classList.remove('invalid-field');
        termosInput.setAttribute('aria-invalid', 'false');
        document.querySelector('#termos-error').textContent = '';
    });
});

cpfInput.addEventListener('input', () => {
    const digits = cpfInput.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 9) {
        cpfInput.value = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
    } else if (digits.length > 6) {
        cpfInput.value = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    } else if (digits.length > 3) {
        cpfInput.value = `${digits.slice(0, 3)}.${digits.slice(3)}`;
    } else {
        cpfInput.value = digits;
    }
});

telefoneInput.addEventListener('input', () => {
    const digits = telefoneInput.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length > 10) {
        telefoneInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    } else if (digits.length > 6) {
        telefoneInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    } else if (digits.length > 2) {
        telefoneInput.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    } else if (digits.length > 0) {
        telefoneInput.value = `(${digits}`;
    }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const validations = [
        validateName(),
        validateBirthDate(),
        validateCPF(),
        validateSexo(),
        validateEmail(),
        validatePhone(),
        validateTerms()
    ];

    if (validations.every(Boolean)) {
        alert('Inscrição enviada com sucesso!');
        form.reset();
        fields.forEach((field) => setFieldError(field, ''));
        termosInput.classList.remove('invalid-field');
        termosInput.setAttribute('aria-invalid', 'false');
        document.querySelector('#termos-error').textContent = '';
    } else {
        const firstInvalid = form.querySelector('.invalid-field');
        if (firstInvalid) firstInvalid.focus();
    }
});