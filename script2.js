// ELEVATE VOLLEYBALL ACADEMY
// HOMEWORK 9: FORM VALIDATION


// Find the contact form
const contactForm = document.getElementById("contact-form");


if (contactForm) {

    // Get the form inputs
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    // Get the error and success messages
    const errorMessage = document.getElementById("error-message");
    const successMessage = document.getElementById("success-message");

    // Get the character counter
    const characterCount = document.getElementById("character-count");


    // Update the message character count
    messageInput.addEventListener("input", function () {

        characterCount.textContent =
            messageInput.value.length + " / 300";

        errorMessage.textContent = "";
        successMessage.textContent = "";

    });


    // Clear old messages when the user edits the other fields
    nameInput.addEventListener("input", clearMessages);
    emailInput.addEventListener("input", clearMessages);


    function clearMessages() {

        errorMessage.textContent = "";
        successMessage.textContent = "";

    }


    // Check the form when the user submits it
    contactForm.addEventListener("submit", function (event) {

        // Prevent the form from submitting
        event.preventDefault();


        // Get the values entered by the user
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();


        // Clear previous messages
        errorMessage.textContent = "";
        successMessage.textContent = "";


        // CHECK NAME

        if (name === "") {

            errorMessage.textContent =
                "Name cannot be blank.";

            nameInput.focus();

        }


        // Require first and last name

        else if (!name.includes(" ")) {

            errorMessage.textContent =
                "Please include your first and last name.";

            nameInput.focus();

        }


        // CHECK EMAIL

        else if (email === "") {

            errorMessage.textContent =
                "Email cannot be blank.";

            emailInput.focus();

        }


        // Check if email is valid

        else if (!emailInput.checkValidity()) {

            errorMessage.textContent =
                "Please enter a valid email address.";

            emailInput.focus();

        }
		
		// CHECK AGE
		else if (document.getElementById("age").value === "") {

			errorMessage.textContent = "Please select the player's age.";

		}

		// CHECK SKILL LEVEL
		else if (document.getElementById("level").value === "") {

			errorMessage.textContent = "Please select a skill level.";

		}

		// CHECK PROGRAM
		else if (document.getElementById("program").value === "") {

			errorMessage.textContent = "Please select a training program.";

		}


        // CHECK MESSAGE

        else if (message === "") {

            errorMessage.textContent =
                "Message cannot be blank.";

            messageInput.focus();

        }


        // Check message length

        else if (message.length > 300) {

            errorMessage.textContent =
                "Message cannot be longer than 300 characters.";

            messageInput.focus();

        }


        // EVERYTHING IS VALID

        else {

            successMessage.textContent =
                "Thanks! Your inquiry is ready. This demo form does not send messages.";

            contactForm.reset();

            characterCount.textContent = "0 / 300";

        }

    });

}


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");


if (menuToggle && navLinks) {

    // Open and close the navigation menu

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close the menu after clicking a link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}