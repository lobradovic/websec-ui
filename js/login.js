const email = document.getElementById("email");
const password = document.getElementById("password");
const loginButton = document.getElementById("loginBtn");
const error = document.getElementById("error");

async function login() {

    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    });

    const data = await response.json();

    if (!response.ok) {
    error.innerText = data.message || "Login failed";

    if (data.locked) {
        loginButton.disabled = true;
        loginButton.style.backgroundColor = "hotpink";
        loginButton.style.cursor = "not-allowed";
        loginButton.style.opacity = "0.7";

        let seconds = data.remainingSeconds || 0;

        const timer = setInterval(() => {
            seconds--;
            error.innerText = `Locked. Try again in ${seconds}s`;

            if (seconds <= 0) {
                clearInterval(timer);
                loginButton.disabled = false;
                loginButton.style.backgroundColor = "#4f46e5";
                loginButton.style.cursor = "pointer";
                loginButton.style.opacity = "1";
                error.innerText = "";
            }
        }, 1000);
    }

    return;
    }

    setToken(data.accessToken);
    window.location.href = "app.html";
}