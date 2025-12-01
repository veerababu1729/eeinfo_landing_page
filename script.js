document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('resourceForm');
    const placementBtn = document.getElementById('placementBtn');

    // CONFIGURATION
    // Replace this URL with your Google Apps Script Web App URL
    // See README.md for instructions on how to set this up.
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxo-545Q4_8NV0zQCQaukJ_xVkmiKnIssVMDLuqxUdSwt1spCkrSGBqMXup9W1w4fEPEw/exec';

    // Replace this with your actual WhatsApp Channel URL
    const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vathe9C7NoZz0cMZlw3C';

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = 'Processing...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        const formData = new FormData(form);

        // Actual submission to Google Sheets
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData
        })
            .then(response => {
                console.log('Success!', response);
                // Redirect to WhatsApp
                window.location.href = WHATSAPP_CHANNEL_URL;
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert('Something went wrong. Please try again.');

                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            });
    });

    // Placement Button Logic
    placementBtn.addEventListener('click', () => {
        // Redirect to memecode.in
        window.open('https://memecode.in', '_blank');
    });
});
