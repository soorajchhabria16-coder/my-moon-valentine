function saveDate() {
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput && dateInput.value) {
        localStorage.setItem('hinu_date', dateInput.value);
        window.location.href = 'food.html';
    } else {
        alert("Please select a date, My Moon 🌙");
    }
}

function saveFood() {
    const selectedFoods = Array.from(document.querySelectorAll('input[name="food"]:checked')).map(cb => cb.value);
    if (selectedFoods.length > 0) {
        localStorage.setItem('hinu_food', selectedFoods.join(', '));
        window.location.href = 'dessert.html';
    } else {
        alert("You must eat something, my Love! 🍽️");
    }
}

function saveDessert() {
    const selectedDesserts = Array.from(document.querySelectorAll('input[name="dessert"]:checked')).map(cb => cb.value);
    if (selectedDesserts.length > 0) {
        localStorage.setItem('hinu_dessert', selectedDesserts.join(', '));
        window.location.href = 'activities.html';
    } else {
        alert("Life needs a little sweetness! 🍰");
    }
}

function saveActivity() {
    const selectedActivities = Array.from(document.querySelectorAll('input[name="activities"]:checked')).map(cb => cb.value);
    if (selectedActivities.length > 0) {
        localStorage.setItem('hinu_activity', selectedActivities.join(', '));
        window.location.href = 'lastpage.html';
    } else {
        alert("Where shall we wander? 🌌");
    }
}

// Function to display the summary on the last page
function displaySummary() {
    const summaryContainer = document.getElementById('summary-content');
    if (summaryContainer) {
        const date = localStorage.getItem('hinu_date') || "A surprise date";
        const food = localStorage.getItem('hinu_food') || "Mystery food";
        const dessert = localStorage.getItem('hinu_dessert') || "Correction: You are the dessert";
        const activity = localStorage.getItem('hinu_activity') || "Stargazing";

        summaryContainer.innerHTML = `
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Feast:</strong> ${food}</p>
      <p><strong>Sweetness:</strong> ${dessert}</p>
      <p><strong>Adventure:</strong> ${activity}</p>
    `;

        // WhatsApp Link Integration
        const phoneNumber = ""; // User can fill this in, or use a generic link
        // Formatting the message
        const message = `Hey My Sun ☀️,\n\nI said YES! 🌙❤️\n\nHere is our plan:\n🗓 Date: ${date}\n🍔 Food: ${food}\n🍰 Dessert: ${dessert}\n🎡 Activity: ${activity}\n\nCan't wait! ✨`;

        const whatsappBtn = document.getElementById('whatsapp-btn');
        if (whatsappBtn) {
            whatsappBtn.onclick = function () {
                window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
            };
        }
    }
}

// Check if we are on the last page
if (window.location.href.includes('lastpage.html')) {
    window.onload = displaySummary;
}
