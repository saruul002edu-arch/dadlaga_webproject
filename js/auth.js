import { supabase } from "./supabase.js";

const authForm = document.getElementById('auth-form')
const emialInput = document.getElementById('email')
const passwordInput = document.getElementById('password')
const btnRegister = document.getElementById('brn-register')
const messageDiv = document.getElementById('message')


btnRegister.addEventListener('click', async () => {
    console.log("Register button clicked!")
    const email = emialInput.value
    const password = passwordInput.value

    if (!email || !password){
        showMessage("invalid Email or password", "text-danger")
        return
    }

    if (password.length < 6){
        showMessage("Password must be at least 6 character!", "text-danger")
        return
    }

    const {data, error} = await supabase.auth.signUp({
        email: email,
        password: password,
    })

    if (error){
        showMessage('Sign up not successful: $(error.message)', "text-danger")
    } else {
        showMessage("Sign up successful! Please log in", "text-success")
        passwordInput.value = ""
    }
})

function showMessage(text, bootstrapClolorClass){
    messageDiv.innerText = text
    messageDiv.className = "text-center small mt-3 fw-medium ${bootstrapColoClass}"
}