const form = document.getElementById('form')
const firstname_input = document.getElementById('firstname-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('password-input')
const repeat_password_input = document.getElementById('repeat-password-input')
const error_message = document.getElementById('error-message')

/* ================= FORM SUBMIT ================= */
form.addEventListener('submit', (e) => {

    let errors = []

    if (firstname_input) {
        // SIGNUP
        errors = getSignupFormErrors(
            firstname_input.value,
            email_input.value,
            password_input.value,
            repeat_password_input.value
        )
    } else {
        // LOGIN
        errors = getLoginFormErrors(
            email_input.value,
            password_input.value
        )
    }

    if(errors.length > 0){
        e.preventDefault()
        error_message.innerText = errors.join(". ")
    }
})

/* ================= SIGNUP VALIDATION ================= */
function getSignupFormErrors(firstname, email, password, repeat_password){
    let errors = []

    if(!firstname){
        errors.push('Firstname is required')
        firstname_input.parentElement.classList.add('incorrect')
    }

    if(!email){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }

    if(!password){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }

    if(password && password.length < 8){
        errors.push('Password must be at least 8 characters')
        password_input.parentElement.classList.add('incorrect')
    }

    if(password !== repeat_password){
        errors.push('Passwords do not match')
        repeat_password_input.parentElement.classList.add('incorrect')
    }

    return errors;
}

/* ================= LOGIN VALIDATION ================= */
function getLoginFormErrors(email, password){
    let errors = []

    if(!email){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }

    if(!password){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }

    return errors; 
}

/* ================= INPUT CLEANUP ================= */
const allInputs = [
    firstname_input,
    email_input,
    password_input,
    repeat_password_input
].filter(input => input !== null)

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('incorrect')) {
            input.parentElement.classList.remove('incorrect')
            error_message.innerText = ''
        }
    })
})

/* ================= PASSWORD TOGGLE ================= */
const togglePassword = document.getElementById("togglePassword")

if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const type = password_input.type === "password" ? "text" : "password"
        password_input.type = type

        this.classList.toggle("fa-eye")
        this.classList.toggle("fa-eye-slash")
    })
}

/* ================= REPEAT PASSWORD TOGGLE ================= */
const toggleRepeat = document.getElementById("toggleRepeatPassword")

if (toggleRepeat && repeat_password_input) {
    toggleRepeat.addEventListener("click", function () {
        const type = repeat_password_input.type === "password" ? "text" : "password"
        repeat_password_input.type = type

        this.classList.toggle("fa-eye")
        this.classList.toggle("fa-eye-slash")
    })
}