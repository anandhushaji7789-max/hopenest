document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.querySelector('.back-btn');
    const contactDonorBtn = document.getElementById('contact-donor-btn');

    // Handle Back button click (redirects to userdb.html)
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            window.location.href = 'userdb.html'; 
        });
    }

    // Handle Contact Donor button click
    if (contactDonorBtn) {
        contactDonorBtn.addEventListener('click', () => {
            alert('Initiating contact with Donor (simulated)...');
        });
    }
});