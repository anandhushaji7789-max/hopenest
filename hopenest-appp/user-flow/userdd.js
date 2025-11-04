document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.querySelector('.back-btn');
    const requestDonationBtn = document.querySelector('.request-donation-btn');

    // Back button redirects to userdb.html (in the same user-flow folder)
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            // Note: The HTML href="userdb.html" handles this navigation
        });
    }

    // --- CRITICAL: Request Donation button redirects to userdra.html ---
    if (requestDonationBtn) {
        requestDonationBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            // Get the target page from the button's data-attribute
            const redirectPage = requestDonationBtn.getAttribute('data-redirect');
            
            if (redirectPage) {
                // Redirects to the next page: userdra.html
                window.location.href = redirectPage;
            } else {
                // Fallback action if data-redirect is not set
                alert('Redirection failed. Please ensure data-redirect="userdra.html" is set in userdd.html');
            }
        });
    }
});