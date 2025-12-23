// script.js
// Basic hamburger menu toggle (for future sidebar if needed)
document.getElementById('menu-btn').addEventListener('click', function() {
    // Placeholder for sidebar toggle
    alert('Menu clicked – sidebar can be implemented here');
});

// Optional: Add subtle hover effect on product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});