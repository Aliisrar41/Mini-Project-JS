function checkEntry() {

    // Get values
    const age = Number(document.getElementById("age").value);
    const hasAdmitCard = document.getElementById("admitCard").value;
    const feePaid = document.getElementById("feePaid").value;
    const lateMinutes = Number(document.getElementById("lateMinutes").value);
    const warningsCountInput = Number(document.getElementById("warningsCount").value);

    const resultBox = document.getElementById("result");

    // Reset result box
    resultBox.className = "result";
    resultBox.textContent = "";

    let warningsCount = warningsCountInput || 0;

    // ---------- Validation ----------
    if (isNaN(age) || age <= 0) {
        showResult("❌ Please enter a valid age", "denied");
        return;
    }

    if (isNaN(lateMinutes) || lateMinutes < 0 || isNaN(warningsCount)) {
        showResult("❌ Invalid late minutes or warnings count", "denied");
        return;
    }

    // ---------- Basic Eligibility Rules ----------
    if (age < 18 || hasAdmitCard !== "yes" || feePaid !== "yes") {
        ++warningsCount; // pre-increment (concept demonstration)
        showResult("❌ Entry Denied: Basic requirements not fulfilled", "denied");
        return;
    }

    // ---------- Late Arrival Rule ----------
    if (lateMinutes > 0) {
        warningsCount++; // post-increment
    }

    // ---------- Final Decision ----------
    if (lateMinutes > 10) {
        if (warningsCount >= 2) {
            showResult("❌ Entry Denied: Late arrival with multiple warnings", "denied");
        } else {
            showResult("⚠️ Entry Allowed with Warning (Late Arrival)", "warning");
        }
    } else {
        showResult("✅ Entry Allowed. Best of luck for your exam!", "allowed");
    }
}

/* Utility function for clean UI updates */
function showResult(message, status) {
    const resultBox = document.getElementById("result");
    resultBox.textContent = message;
    resultBox.classList.add(status);
}
