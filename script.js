
// LISTO HUB - WEBSITE FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    // SERVICE SEARCH FEATURE
    const searchInput = document.getElementById("serviceSearch");
    const serviceCards = document.querySelectorAll(".service-card");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase();

            serviceCards.forEach(function (card) {

                const serviceName = card.querySelector("h3").textContent.toLowerCase();
                const serviceDescription = card.querySelector("p").textContent.toLowerCase();

                if (
                    serviceName.includes(searchText) ||
                    serviceDescription.includes(searchText)
                ) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            });

        });
    }

    // WELCOME MESSAGE
    console.log("Welcome to LISTO HUB!");

});

// DATA & AIRTIME PACKAGE SELECTION


// DATA & AIRTIME PACKAGE SELECTION

document.addEventListener("DOMContentLoaded", function () {

    const packageButtons = document.querySelectorAll(".package-btn");
    const selectedPackage = document.getElementById("selectedPackage");
    const packagePrice = document.getElementById("packagePrice");
    const orderForm = document.getElementById("dataOrderForm");
    const orderMessage = document.getElementById("orderMessage");
    const airtimeAmount = document.getElementById("airtimeAmount");

    if (airtimeAmount) {
        airtimeAmount.style.display = "none";

        airtimeAmount.addEventListener("input", function () {
            const amount = Number(airtimeAmount.value);

            packagePrice.value = amount > 0
                ? "GH₵ " + amount.toFixed(2)
                : "";
        });
    }

    packageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const packageName = button.dataset.package;
            const price = Number(button.dataset.price);

            selectedPackage.value = packageName;

            if (packageName === "Airtime") {
                airtimeAmount.style.display = "block";
                airtimeAmount.required = true;
                packagePrice.value = "";
            } else {
                airtimeAmount.style.display = "none";
                airtimeAmount.required = false;
                airtimeAmount.value = "";
                packagePrice.value = "GH₵ " + price.toFixed(2);
            }

            document.getElementById("order").scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    if (orderForm) {

        orderForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!selectedPackage.value) {
                orderMessage.textContent = "Please select a package first.";
                return;
            }

            if (
                selectedPackage.value === "Airtime" &&
                Number(airtimeAmount.value) <= 0
            ) {
                orderMessage.textContent =
                    "Please enter a valid airtime amount.";
                return;
            }

            orderMessage.textContent =
    "Your demo order has been received! Payment and data delivery are not yet activated.";

orderMessage.style.color = "#087b43";

            orderMessage.style.color = "#087b43";

            orderForm.reset();
            airtimeAmount.style.display = "none";

        });

    }

});


document.addEventListener("DOMContentLoaded", function () {

    const checkButton = document.getElementById("checkAnswer");
    const quizResult = document.getElementById("quizResult");

    if (checkButton) {

        checkButton.addEventListener("click", function () {

            const selectedAnswer = document.querySelector(
                'input[name="answer"]:checked'
            );

            if (!selectedAnswer) {
                quizResult.textContent = "Please select an answer first.";
                quizResult.style.color = "#d97706";
                return;
            }

            if (selectedAnswer.value === "B") {

                quizResult.textContent =
                    "Correct! A keyboard is an input device. Well done!";

                quizResult.style.color = "#087b43";

            } else {

                quizResult.textContent =
                    "Not quite! The correct answer is B: Keyboard. Try again!";

                quizResult.style.color = "#dc2626";

            }

        });

    }

});
