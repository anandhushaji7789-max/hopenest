document.getElementById('location-form').onsubmit = function(event) {
    event.preventDefault();
    // Validate 6-digit pincode
    const pincode = document.getElementById('pincode').value.trim();
    if (!/^\d{6}$/.test(pincode)) {
        alert("Pincode must be exactly 6 digits.");
        return;
    }
    // Validate all fields
    const requiredFields = Array.from(document.querySelectorAll('#location-form [required]'));
    for (let field of requiredFields) {
        if (!field.value.trim()) {
            alert("All fields are mandatory. Please fill in every detail.");
            field.focus();
            return;
        }
    }
    alert('Donation Completed Successfully!');
    // Redirect after successful validation and alert
    window.location.href = "donation-success.html"; // update path as needed
};

