document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    
    // Smooth scroll to the services section when the CTA button is clicked
    ctaButton.addEventListener('click', () => {
        const servicesSection = document.getElementById('services');
        window.scrollTo({
            top: servicesSection.offsetTop - 50, // Adds a little offset
            behavior: 'smooth'
        });
    });
});