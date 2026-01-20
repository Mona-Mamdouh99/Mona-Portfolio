document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevents page from refreshing
    
    const name = this.querySelector('input[type="text"]').value;
    
    // Simple alert feedback
    alert(`Thank you, ${name}! Your message has been sent successfully.`);
    
    // Reset the form
    this.reset();
});

// Smooth scroll effect for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});