// donordb.js

// Key used to store and retrieve the user's name (must match the key used in nxtpage.html)
const userNameKey = 'userName'; 

// document.addEventListener('DOMContentLoaded', ...) ensures the script runs only after the HTML structure is fully loaded.
document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Dynamic Welcome Message (Updated to use localStorage) ---
    const userName = localStorage.getItem(userNameKey);
    const welcomeMsgElement = document.getElementById('welcomeMessage'); // Assumes ID 'welcomeMessage' on the element

    if (welcomeMsgElement && userName) {
        // Capitalize the first letter of the name for better presentation
        const formattedName = userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();
        
        // Update the header text
        welcomeMsgElement.textContent = `Welcome, ${formattedName}!`;
    } else if (welcomeMsgElement) {
        // Fallback if the name is not found
        welcomeMsgElement.textContent = 'Welcome, Donor!';
        console.warn("User name not found in local storage. Displaying default message.");
    }
    
    // --- 2. Navigation Handlers (Logging Clicks) ---

    // Handler for the Floating Action Button (FAB)
    const fabButton = document.querySelector('.fab-btn');
    if (fabButton) {
        fabButton.addEventListener('click', function(event) {
            console.log('Navigating to Add New Donation page (add-donation.html).');
        });
    }

    // Handler for the Profile Icon
    const profileLink = document.querySelector('.profile-link');
    if (profileLink) {
        profileLink.addEventListener('click', function(event) {
            console.log('Navigating to Profile page (profile.html).');
        });
    }
    
    // --- 3. Donation Item Click Handler ---
    // Make each active donation item clickable to view details
    const donationItems = document.querySelectorAll('.donation-item');
    donationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Get the donation name for context
            const donationLabel = item.querySelector('.donation-label').textContent;
            console.log(`Clicked to view details for: ${donationLabel}`);
            
            // In a real app, this is where you would perform the navigation:
            // window.location.href = `donation-detail.html?item=${encodeURIComponent(donationLabel)}`;
        });
    });

    console.log("Donor Dashboard script initialized and name loaded.");
});