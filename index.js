function showService(service) {

    const content = document.getElementById("service-content");

    if (service === "chatbot") {
        content.innerHTML = `
            <h3>AI Chatbots</h3>
            <p>Automate customer support with intelligent AI chatbots.</p>
        `;
    }

    else if (service === "workflow") {
        content.innerHTML = `
            <h3>Workflow Automation</h3>
            <p>Save time by automating repetitive business tasks.</p>
        `;
    }

    else if (service === "analytics") {
        content.innerHTML = `
            <h3>AI Analytics</h3>
            <p>Use AI-powered insights to make better decisions.</p>
        `;
    }
}
function changePricing(plan) {

    const starter = document.getElementById("starter-price");
    const pro = document.getElementById("pro-price");
    const enterprise = document.getElementById("enterprise-price");

    if (plan === "monthly") {
        starter.innerText = "₹999";
        pro.innerText = "₹1999";
        enterprise.innerText = "₹3999";
    }

    else {
        starter.innerText = "₹9999";
        pro.innerText = "₹19999";
        enterprise.innerText = "₹39999";
    }
}
function calculateSavings() {

    const hours = Number(document.getElementById("hours").value);
    const rate = Number(document.getElementById("rate").value);

    if (!Number.isFinite(hours) || !Number.isFinite(rate) ||
        hours <= 0 || hours > 168 || rate <= 0) {

        alert("Please enter valid hours and hourly value.");
        return;
    }

    // Assume AI saves 60% of repetitive work

    const weeklySaved = hours * 0.60;
    const monthlySaved = weeklySaved * 4;
    const monthlyMoney = monthlySaved * rate;

    document.getElementById("saved-hours").innerText =
        "Time saved per month: " + monthlySaved.toFixed(1) + " hours";

    document.getElementById("saved-money").innerText =
        "Estimated monthly value: ₹" + monthlyMoney.toFixed(2);

    document.getElementById("result").style.display = "block";
}
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    if (!name || !email || !service || message.length < 10) {
        status.style.color = "#ff7777";
        status.innerText = "Please fill all fields correctly.";
        return;
    }

    status.style.color = "#6dffa5";

    status.innerText =
        "Thank you, " + name +
        "! Your request has been submitted successfully.";

    contactForm.reset();
});

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(button) {

    button.addEventListener("click", function() {

        const faqItem = button.parentElement;

        faqItem.classList.toggle("active");

    });

});