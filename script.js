
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    const fullname = document.getElementById("fullname").value.trim();

    const message = document.getElementById("message").value.trim();

    if (fullname.length < 2) {

        event.preventDefault();

        alert("Please enter your full name correctly.");

    }

    else if (message.length < 10) {

        event.preventDefault();

        alert("Your message must contain at least 10 characters.");

    }

    else {

        event.preventDefault();

        alert("Thank you for contacting Anime Heaven!");

    }

});
