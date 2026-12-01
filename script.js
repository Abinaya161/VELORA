// ======================================
// BILLING TOGGLE
// ======================================

const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");
const billingNotes = document.querySelectorAll(".billing-note");

const planModal = document.getElementById("planModal");
const successModal = document.getElementById("successModal");

let selectedPlan = "";


// UPDATE PRICES

function updatePrices() {

    const isYearly = billingToggle.checked;

    prices.forEach((price, index) => {

        const monthlyPrice = price.dataset.monthly;
        const yearlyPrice = price.dataset.yearly;

        // Hide price temporarily
        price.style.opacity = "0";
        price.style.transform = "translateY(8px)";

        setTimeout(() => {

            if (isYearly) {

                price.innerHTML =
                    `<span class="currency">₹</span>${yearlyPrice} <small>/ year</small>`;

                if (billingNotes[index]) {
                    billingNotes[index].textContent = "Billed yearly";
                }

            } else {

                price.innerHTML =
                    `<span class="currency">₹</span>${monthlyPrice} <small>/ month</small>`;

                if (billingNotes[index]) {
                    billingNotes[index].textContent = "Billed monthly";
                }

            }

            // Show updated price
            price.style.transition = "opacity 0.3s ease, transform 0.3s ease";
            price.style.opacity = "1";
            price.style.transform = "translateY(0)";

        }, 150);

    });

}


// BILLING EVENT

if (billingToggle) {

    billingToggle.addEventListener("change", updatePrices);

    // Set correct prices when page loads
    updatePrices();

}


// ======================================
// GET STARTED BUTTON
// ======================================

const getStartedButton = document.getElementById("getStartedButton");

if (getStartedButton) {

    getStartedButton.addEventListener("click", function() {

        document.getElementById("pricing").scrollIntoView({
            behavior: "smooth"
        });

    });

}


// ======================================
// CHOOSE PLAN BUTTONS
// ======================================

const planButtons = document.querySelectorAll(".choose-btn");

planButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedPlan = this.dataset.plan;

        const card = this.closest(".pricing-card");

        const priceElement = card.querySelector(".price");

        const selectedPrice = priceElement.textContent.trim();

        const billingType = billingToggle.checked
            ? "Yearly"
            : "Monthly";

        document.getElementById("modalPlanName").textContent = selectedPlan;

        document.getElementById("modalPrice").textContent =
            selectedPrice.replace(/\s+/g, " ");

        document.getElementById("modalBilling").textContent = billingType;

        planModal.classList.add("show");

    });

});


// ======================================
// CLOSE PLAN POPUP
// ======================================

function closePlanModal() {

    planModal.classList.remove("show");

}

document.getElementById("closeModal")
.addEventListener("click", closePlanModal);

document.getElementById("cancelPlan")
.addEventListener("click", closePlanModal);


// ======================================
// CONFIRM SELECTION
// ======================================

document.getElementById("confirmPlan")
.addEventListener("click", function() {

    closePlanModal();

    successModal.classList.add("show");

});


// ======================================
// CLOSE SUCCESS POPUP
// ======================================

document.getElementById("successClose")
.addEventListener("click", function() {

    successModal.classList.remove("show");

});


// ======================================
// CLOSE POPUPS WHEN CLICKING OUTSIDE
// ======================================

planModal.addEventListener("click", function(event) {

    if (event.target === planModal) {

        closePlanModal();

    }

});

successModal.addEventListener("click", function(event) {

    if (event.target === successModal) {

        successModal.classList.remove("show");

    }

});


// ======================================
// ESCAPE KEY
// ======================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closePlanModal();

        successModal.classList.remove("show");

    }

});


// ======================================
// INTERACTIVE FAQ
// ======================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function() {

        const isAlreadyOpen = item.classList.contains("active");

        // Close all FAQ items

        faqItems.forEach(faq => {

            faq.classList.remove("active");

            faq.querySelector(".faq-answer").style.maxHeight = null;

            faq.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        // Open selected FAQ

        if (!isAlreadyOpen) {

            item.classList.add("active");

            answer.style.maxHeight = answer.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ======================================
// MOBILE NAVIGATION MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close menu

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

const contactSuccess = document.getElementById("contactSuccess");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    const email = document.getElementById("contactEmail").value.trim();

    const subject = document.getElementById("contactSubject").value.trim();

    const message = document.getElementById("contactMessage").value.trim();

    // Check empty fields

    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields.");

        return;

    }

    // Validate email

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    // Show success message

    contactSuccess.classList.add("show");

    contactForm.reset();

    // Hide success message after 4 seconds

    setTimeout(function() {

        contactSuccess.classList.remove("show");

    }, 4000);

});