document.addEventListener('DOMContentLoaded', () => {
    const amountButtons = document.querySelectorAll('.amount-btn');
    const otherAmountInput = document.getElementById('other-amount-input');
    const completeDonationBtn = document.getElementById('complete-donation-btn');
    const backBtn = document.querySelector('.back-btn');
    const expiryDateInput = document.getElementById('expiry-date');

    let selectedAmount = 5; // Default selected amount

    // --- Back Button Redirection ---
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            window.location.href = 'userdb.html';
        });
    }

    // --- Amount Selection Logic ---
    amountButtons.forEach(button => {
        button.addEventListener('click', () => {
            amountButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            selectedAmount = parseFloat(button.getAttribute('data-amount'));
            otherAmountInput.value = ''; // Clear other amount when a button is clicked
        });
    });

    otherAmountInput.addEventListener('input', () => {
        // Deactivate amount buttons when typing into other amount field
        amountButtons.forEach(btn => btn.classList.remove('active'));
        selectedAmount = parseFloat(otherAmountInput.value) || 0;
    });

    // --- Expiry Date (MM/YY) Formatting and Validation ---
    expiryDateInput.addEventListener('input', (e) => {
        let input = e.target.value.replace(/\D/g, ''); // Remove non-digits
        
        // Add slash automatically
        if (input.length > 2) {
            input = input.substring(0, 2) + '/' + input.substring(2, 4);
        } else if (input.length === 2 && e.inputType !== 'deleteContentBackward') {
            input = input + '/';
        }

        e.target.value = input.substring(0, 5); // Limit to MM/YY format (5 characters)
    });

    // --- Complete Donation Logic ---
    completeDonationBtn.addEventListener('click', () => {
        const cardNumber = document.getElementById('card-number').value.trim();
        const expiryDate = expiryDateInput.value.trim();
        const cvv = document.getElementById('cvv').value.trim();
        const nameOnCard = document.getElementById('name-on-card').value.trim();
        const frequency = document.querySelector('input[name="frequency"]:checked').value;
        const finalAmount = selectedAmount > 0 ? selectedAmount : (parseFloat(otherAmountInput.value) || 0);

        if (finalAmount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }

        if (cardNumber.length < 15 || expiryDate.length !== 5 || cvv.length < 3 || nameOnCard === '') {
            alert('Please fill out all payment information correctly.');
            return;
        }

        // Simple Expiry Date Validation (MM/YY format check)
        const dateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
        if (!dateRegex.test(expiryDate)) {
             alert('Please enter a valid expiry date in MM/YY format.');
             return;
        }
        
        // Successful Simulated Donation
        alert(`Donation of $${finalAmount.toFixed(2)} (${frequency}) processed successfully! (Simulated)`);
        
        // In a real app, you would redirect to a success page here.
        // window.location.href = 'donation-success.html';
    });

    // --- Card Number Placeholder Update (Simulated Masking) ---
    const cardNumberInput = document.getElementById('card-number');
    cardNumberInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, ''); // Remove spaces
        if (value.length > 0) {
            value = value.match(new RegExp('.{1,4}', 'g')).join(' '); // Add space every 4 digits
        }
        e.target.value = value.substring(0, 19); // Max length for standard card number (16 digits + 3 spaces)
    });
});