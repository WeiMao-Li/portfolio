const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent = footerText.textContent.replace(
        "2026",
        new Date().getFullYear()
    );
}