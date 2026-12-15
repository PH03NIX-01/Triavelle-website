// =================================
// TRIAVELLE ENTERPRISES
// Main JavaScript
// =================================


// 1. SELECT HTML ELEMENTS

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


// 2. CHECK THAT ELEMENTS EXIST

if (menuToggle && navLinks) {

    // 3. OPEN AND CLOSE THE MENU

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // 4. CLOSE MENU AFTER CLICKING A LINK

    navLinks.addEventListener("click", function (event) {

        if (event.target.closest("a")) {

            navLinks.classList.remove("open");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });


    // 5. CLOSE MENU WHEN RETURNING TO DESKTOP WIDTH

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            navLinks.classList.remove("open");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}
// =================================
// TRIAVELLE PORTFOLIO FILTER SYSTEM
// =================================


// 1. SELECT THE FILTER BUTTONS

const filterButtons = document.querySelectorAll(
    ".filter-button"
);


// 2. SELECT THE PROJECT CARDS

const projectCards = document.querySelectorAll(
    ".portfolio-card"
);


// 3. ADD CLICK EVENTS TO THE BUTTONS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the selected category

        const selectedCategory = button.dataset.filter;


        // Update the active button

        filterButtons.forEach(function(item) {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // Filter the project cards

        projectCards.forEach(function(card) {

            const projectCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {

                card.hidden = false;

            } else {

                card.hidden = true;

            }

        });

    });

});
// =================================
// TRIAVELLE ENQUIRY GENERATOR
// =================================


// 1. SELECT FORM ELEMENTS

const requestForm = document.querySelector(
    "#service-request-form"
);

const enquiryOutput = document.querySelector(
    "#enquiry-output"
);

const enquiryMessage = document.querySelector(
    "#enquiry-message"
);

const copyButton = document.querySelector(
    "#copy-enquiry"
);

const copyStatus = document.querySelector(
    "#copy-status"
);


// 2. CHECK THAT THE ELEMENTS EXIST

if (
    requestForm &&
    enquiryOutput &&
    enquiryMessage &&
    copyButton &&
    copyStatus
) {

    // 3. HANDLE FORM SUBMISSION

    requestForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Read the form information

        const formData = new FormData(requestForm);

        const clientName = String(
            formData.get("clientName") || ""
        ).trim();

        const serviceType = String(
            formData.get("serviceType") || ""
        );

        const contactMethod = String(
            formData.get("contactMethod") || ""
        );

        const projectDescription = String(
            formData.get("projectDescription") || ""
        ).trim();


        // 4. VALIDATE THE INFORMATION

        if (
            !clientName ||
            !serviceType ||
            !contactMethod ||
            !projectDescription
        ) {

            alert("Please complete all required fields.");

            return;

        }


        // 5. GENERATE THE ENQUIRY MESSAGE

        const message = [

            "TRIAVELLE ENTERPRISES",

            "SERVICE ENQUIRY",

            "----------------------------",

            `Customer Name: ${clientName}`,

            `Service Required: ${serviceType}`,

            `Preferred Contact: ${contactMethod}`,

            "",

            "PROJECT DESCRIPTION:",

            projectDescription,

            "----------------------------",

            "INNOVATION. CREATIVITY. EXCELLENCE."

        ].join("\n");


        // 6. DISPLAY THE GENERATED MESSAGE

        enquiryMessage.value = message;

        enquiryOutput.hidden = false;

        copyStatus.textContent = "";

        enquiryOutput.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });


    // 7. COPY THE GENERATED MESSAGE

    copyButton.addEventListener("click", async function() {

        if (!enquiryMessage.value) {

            return;

        }

        try {

            if (
                !navigator.clipboard ||
                !navigator.clipboard.writeText
            ) {

                throw new Error("Clipboard unavailable");

            }

            await navigator.clipboard.writeText(
                enquiryMessage.value
            );

            copyStatus.textContent =
                "Enquiry copied successfully!";

        }

        catch (error) {

            enquiryMessage.focus();

            enquiryMessage.select();

            copyStatus.textContent =
                "Press CTRL + C to copy your enquiry.";

        }

    });

}
// =================================
// TRIAVELLE CONTACT LINK SYSTEM
// =================================


// 1. CONTACT CONFIGURATION

const triavelleContacts = {

    // Use international format without + or spaces.

    phone: "",

    whatsapp: "",

    // Enter the complete email address.

    email: "",

    // Enter the complete profile URLs.

    tiktok: "",

    instagram: ""

};


// 2. SELECT CONTACT ELEMENTS

const contactElements = document.querySelectorAll(
    "[data-contact-link]"
);


// 3. DEFINE THE LINK ADDRESSES

function generateContactLink(channel, value) {

    const details = value.trim();

    if (!details) {
        return null;
    }

    switch (channel) {

        case "phone":

            if (!/^\d{8,15}$/.test(details)) {
                return null;
            }

            return {
                href: `tel:+${details}`,
                label: "Call TRIAVELLE",
                external: false
            };


        case "whatsapp":

            if (!/^\d{8,15}$/.test(details)) {
                return null;
            }

            return {
                href: `https://wa.me/${details}`,
                label: "Chat on WhatsApp",
                external: true
            };


        case "email":

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details)) {
                return null;
            }

            return {
                href: `mailto:${details}`,
                label: "Email TRIAVELLE",
                external: false
            };


        case "instagram":
        case "tiktok":

            try {

                const url = new URL(details);

                const allowedHosts = {
                    instagram: [
                        "instagram.com",
                        "www.instagram.com"
                    ],

                    tiktok: [
                        "tiktok.com",
                        "www.tiktok.com"
                    ]
                };

                if (
                    url.protocol !== "https:" ||
                    !allowedHosts[channel].includes(url.hostname)
                ) {
                    return null;
                }

                return {
                    href: url.href,
                    label: `Visit our ${channel} page`,
                    external: true
                };

            }

            catch {
                return null;
            }


        default:

            return null;

    }

}


// 4. ACTIVATE AVAILABLE CONTACT CHANNELS

contactElements.forEach(function(element) {

    const channel = element.dataset.contactLink;

    const details = triavelleContacts[channel];

    const contact = generateContactLink(channel, details);

    // Leave unavailable channels as placeholders.

    if (!contact) {
        return;
    }


    // Create the actual link.

    const link = document.createElement("a");

    link.href = contact.href;

    link.className = "contact-status contact-status-link";

    link.textContent = contact.label;


    // Open external platforms safely.

    if (contact.external) {

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    }


    // Replace the placeholder.

    element.replaceWith(link);

});