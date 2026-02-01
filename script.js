// --------- SEVERITY SLIDER DISPLAY ---------
const severitySlider = document.getElementById("severity");
const severityValue = document.getElementById("severityValue");

if (severitySlider && severityValue) {
    severitySlider.addEventListener("input", function () {
        severityValue.textContent = severitySlider.value;
    });
}

// --------- FORM SUBMISSION (index.html only) ---------
const form = document.getElementById("frictionform");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // stop page refresh

        const text = document.getElementById("frictiontext").value;
        const category = document.getElementById("Category").value;
        const time = document.getElementById("time").value;
        const severity = document.getElementById("severity").value;

        const friction = {
            text: text,
            category: category,
            time: time,
            severity: Number(severity),
            date: new Date().toLocaleDateString()
        };

        let frictions = JSON.parse(localStorage.getItem("frictions")) || [];
        frictions.push(friction);
        localStorage.setItem("frictions", JSON.stringify(frictions));

        form.reset();
        if (severityValue) severityValue.textContent = "3";

        alert("Friction saved successfully!");
    });
}

// --------- INSIGHTS PAGE LOGIC (insights.html only) ---------
const insightsContainer = document.getElementById("insightsContainer");

if (insightsContainer) {
    const frictions = JSON.parse(localStorage.getItem("frictions")) || [];

    if (frictions.length === 0) {
        insightsContainer.innerHTML = "<p>No frictions logged yet.</p>";
    } else {
        const categoryCount = {};
        const timeCount = {};
        const frictionCount = {};

        frictions.forEach(item => {
            categoryCount[item.category] =
                (categoryCount[item.category] || 0) + 1;

            timeCount[item.time] =
                (timeCount[item.time] || 0) + 1;

            frictionCount[item.text] =
                (frictionCount[item.text] || 0) + 1;
        });

        const worstCategory = Object.keys(categoryCount)
            .reduce((a, b) => categoryCount[a] > categoryCount[b] ? a : b);

        const worstTime = Object.keys(timeCount)
            .reduce((a, b) => timeCount[a] > timeCount[b] ? a : b);

        const topFriction = Object.keys(frictionCount)
            .reduce((a, b) => frictionCount[a] > frictionCount[b] ? a : b);

        insightsContainer.innerHTML = `
            <h3>🔍 Your Insights</h3>
            <p><b>Most common problem:</b> ${topFriction}</p>
            <p><b>Worst category:</b> ${worstCategory}</p>
            <p><b>Worst time of day:</b> ${worstTime}</p>
            <p><b>Total frictions logged:</b> ${frictions.length}</p>
        `;
    }
}

