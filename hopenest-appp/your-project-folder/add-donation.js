document.getElementById('upload-btn').onclick = function() {
    document.getElementById('photo-input').click();
};

document.getElementById('photo-input').onchange = function(event) {
    const preview = document.getElementById('photo-preview');
    const files = event.target.files;
    if (files && files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = "";
            const img = document.createElement("img");
            img.src = e.target.result;
            img.style.maxWidth = "100%";
            img.style.maxHeight = "100%";
            img.style.borderRadius = "15px";
            preview.appendChild(img);
        };
        reader.readAsDataURL(files[0]);
    }
};

document.getElementById('photo-preview').onclick = function() {
    document.getElementById('photo-input').click();
};

document.getElementById('donation-form').onsubmit = function(event) {
    event.preventDefault();
    window.location.href = "location-pickup.html";
};

