
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        document.getElementById("response").textContent =
            "Please fill all fields.";
        return;
    }

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});
