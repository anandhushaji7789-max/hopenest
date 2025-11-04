document.addEventListener('DOMContentLoaded', () => {
    const listViewBtn = document.getElementById('list-view-btn');
    const mapViewBtn = document.getElementById('map-view-btn');
    const listingsContainer = document.querySelector('.listings-container');
    const requestBtns = document.querySelectorAll('.request-btn');
    const navItems = document.querySelectorAll('.bottom-nav .nav-item'); // All nav links
    
    // The explicit 'profileNavItem' logic is removed, as it's now covered by the general logic below.

    // --- View Toggle Logic (Unchanged) ---
    if (listViewBtn && mapViewBtn && listingsContainer) {
        listViewBtn.addEventListener('click', () => {
            listViewBtn.classList.add('active');
            mapViewBtn.classList.remove('active');
            listingsContainer.style.display = 'flex';
        });

        mapViewBtn.addEventListener('click', () => {
            mapViewBtn.classList.add('active');
            listViewBtn.classList.remove('active');
            listingsContainer.style.display = 'none';
        });
    }

    // --- Request Button Redirection Logic to userdd.html (Unchanged) ---
    requestBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const redirectPage = btn.getAttribute('data-redirect');
            const listingTitle = btn.getAttribute('data-listing');

            if (redirectPage) {
                sessionStorage.setItem('currentListingTitle', listingTitle); 
                window.location.href = redirectPage; 
            } else {
                console.error(`Redirect path missing on the button for "${listingTitle}".`);
            }
        });
    });

    // --- General Bottom Navigation Logic (Handles Active State and Redirection) ---
    // This single loop now handles:
    // 1. Setting the active class.
    // 2. Redirecting if a data-redirect attribute (like prf.html or mrd.html) is present.
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            const redirectPage = item.getAttribute('data-redirect');
            
            if (redirectPage) {
                // If data-redirect is set (e.g., prf.html, mrd.html), navigate immediately.
                window.location.href = redirectPage;
            } else {
                // Otherwise, treat it as a navigation within the dashboard (like Discover/Requests)
                // and just update the active state.
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active'); 
                console.log(`Mapsd to: ${item.querySelector('span').textContent}`);
            }
        });
    });
});