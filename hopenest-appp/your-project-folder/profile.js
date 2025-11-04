document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.querySelector('.back-btn');
    const actionFields = document.querySelectorAll('.action-field[data-action]');
    const saveChangesBtn = document.getElementById('save-changes-btn');
    
    // --- Back Button Redirection ---
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            // Redirect back to the user dashboard
            window.location.href = 'donordb.html';
        });
    }

    // --- Clickable Action Fields (Feedback/Support) ---
    actionFields.forEach(field => {
        field.addEventListener('click', () => {
            const action = field.getAttribute('data-action');
            
            if (action === 'feedbackSupport') {
                alert('Redirecting to Feedback & Support screen (simulated)');
            } else {
                console.log(`Action: ${action}`);
            }
        });
    });

    // --- Save Changes Button ---
    if (saveChangesBtn) {
        saveChangesBtn.addEventListener('click', () => {
            // Get current values from the input fields
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const address = document.getElementById('address').value;
            
            // In a real application, you would send this data to a server here.
            
            if (username && password && address) {
                // Check if values have changed (simple check for demonstration)
                alert(`Profile updated successfully! New Username: ${username} (Simulated Save)`);
                // Optionally redirect or update UI after save
            } else {
                alert('Please ensure all required fields are filled.');
            }
        });
    }
});

