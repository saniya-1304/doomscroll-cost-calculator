function calculate() {

    let hours = Number(document.getElementById("hours").value);
    let salary = Number(document.getElementById("salary").value);

    if (hours <= 0 || salary <= 0) {
        alert("Please enter valid values.");
        return;
    }

    let monthlyHours = hours * 30;

    let yearlyHours = hours * 365;

    let workdaysLost = yearlyHours / 8;

    let hourlyValue = salary / 2080;

    let moneyLost = yearlyHours * hourlyValue;

    let booksMissed = yearlyHours / 10;

    let coursesMissed = yearlyHours / 20;

    let riskLevel = "";

    if (hours <= 1) {
        riskLevel = "✅ Healthy Usage";
    }
    else if (hours <= 3) {
        riskLevel = "⚠ Moderate Doomscroll Risk";
    }
    else {
        riskLevel = "🚨 High Doomscroll Risk";
    }

    document.getElementById("monthly").innerHTML =
        "Monthly Hours Lost: " + monthlyHours.toFixed(0);

    document.getElementById("yearly").innerHTML =
        "Yearly Hours Lost: " + yearlyHours.toFixed(0);

    document.getElementById("workdays").innerHTML =
        "Workdays Lost: " + workdaysLost.toFixed(0);

    document.getElementById("money").innerHTML =
        "Potential Value Lost: ₹" + moneyLost.toFixed(0);

    document.getElementById("books").innerHTML =
        "Books You Could Have Read: " + booksMissed.toFixed(0);

    document.getElementById("courses").innerHTML =
        "Courses You Could Have Completed: " + coursesMissed.toFixed(0);

    document.getElementById("risk").innerHTML =
        "Risk Level: " + riskLevel;
}