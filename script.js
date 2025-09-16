const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength-text");

passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    checkStrength(password);
});

function checkStrength(password) {
    let strength = "Weak";
    let color = "orange";
    let emoji = "😟";

    if (password.length >= 6 && /[0-9]/.test(password) && /[a-z]/.test(password)) {
        strength = "Average";
        color = "gold";
        emoji = "🙂";
    }
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
        strength = "Strong";
        color = "green";
        emoji = "💪";
    }

    strengthText.textContent = `${emoji} ${strength}`;
    strengthText.style.color = color;
}
