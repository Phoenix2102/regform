// Validation regex patterns
const namePattern = /^[A-Za-z ]{2,}$/;
const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const phonePattern = /^\d{10,15}$/;

const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');

const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    age: document.getElementById('age'),
    gender: document.getElementById('gender'),
    eventType: document.getElementById('eventType'),
    comments: document.getElementById('comments'),
    terms: document.getElementById('terms')
};

const errors = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    age: document.getElementById('ageError'),
    eventType: document.getElementById('eventTypeError'),
    comments: document.getElementById('commentsError'),
    terms: document.getElementById('termsError')
};

function validateName() {
    const value = fields.name.value.trim();
    if (!value) {
        errors.name.textContent = 'Full Name is required.';
        fields.name.classList.add('invalid');
        return false;
    } else if (!namePattern.test(value)) {
        errors.name.textContent = 'Enter at least 2 letters (letters and spaces only).';
        fields.name.classList.add('invalid');
        return false;
    }
    errors.name.textContent = '';
    fields.name.classList.remove('invalid');
    return true;
}

function validateEmail() {
    const value = fields.email.value.trim();
    if (!value) {
        errors.email.textContent = 'Email is required.';
        fields.email.classList.add('invalid');
        return false;
    } else if (!emailPattern.test(value)) {
        errors.email.textContent = 'Enter a valid email address.';
        fields.email.classList.add('invalid');
        return false;
    }
    errors.email.textContent = '';
    fields.email.classList.remove('invalid');
    return true;
}

function validatePhone() {
    const value = fields.phone.value.trim();
    if (!value) {
        errors.phone.textContent = 'Phone Number is required.';
        fields.phone.classList.add('invalid');
        return false;
    } else if (!phonePattern.test(value)) {
        errors.phone.textContent = 'Enter 10-15 digits.';
        fields.phone.classList.add('invalid');
        return false;
    }
    errors.phone.textContent = '';
    fields.phone.classList.remove('invalid');
    return true;
}

function validateAge() {
    const value = fields.age.value.trim();
    if (!value) {
        errors.age.textContent = 'Age is required.';
        fields.age.classList.add('invalid');
        return false;
    } else if (!Number.isInteger(Number(value)) || Number(value) < 18) {
        errors.age.textContent = 'You must be 18 or older.';
        fields.age.classList.add('invalid');
        return false;
    }
    errors.age.textContent = '';
    fields.age.classList.remove('invalid');
    return true;
}

function validateEventType() {
    if (!fields.eventType.value) {
        errors.eventType.textContent = 'Please select an event type.';
        fields.eventType.classList.add('invalid');
        return false;
    }
    errors.eventType.textContent = '';
    fields.eventType.classList.remove('invalid');
    return true;
}

function validateComments() {
    const value = fields.comments.value;
    if (value.length > 200) {
        errors.comments.textContent = 'Comments must be 200 characters or less.';
        fields.comments.classList.add('invalid');
        return false;
    }
    errors.comments.textContent = '';
    fields.comments.classList.remove('invalid');
    return true;
}

function validateTerms() {
    if (!fields.terms.checked) {
        errors.terms.textContent = 'You must agree to the Terms & Conditions.';
        return false;
    }
    errors.terms.textContent = '';
    return true;
}

function validateForm() {
    const valid = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateAge(),
        validateEventType(),
        validateComments(),
        validateTerms()
    ].every(Boolean);
    submitBtn.disabled = !valid;
    return valid;
}

// Real-time validation
fields.name.addEventListener('input', validateName);
fields.email.addEventListener('input', validateEmail);
fields.phone.addEventListener('input', validatePhone);
fields.age.addEventListener('input', validateAge);
fields.eventType.addEventListener('change', validateEventType);
fields.comments.addEventListener('input', validateComments);
fields.terms.addEventListener('change', validateTerms);

form.addEventListener('input', validateForm);
form.addEventListener('change', validateForm);

form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (validateForm()) {
        alert('Registration successful!');
        form.reset();
        submitBtn.disabled = true;
    }
});

// Initial state
document.addEventListener('DOMContentLoaded', () => {
    submitBtn.disabled = true;
}); 