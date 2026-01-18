document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    const container = document.querySelector('.container');
    const title = document.querySelector('h1');
    const glow = document.querySelector('.background-glow');

    // Simple 3D Tilt Effect
    container.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset on mouse leave
    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateY(0deg) rotateX(0deg)';
        card.style.transition = 'transform 0.5s ease';
    });

    // Remove transition when moving inside for smoothness
    container.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });

    // Interactive button reaction
    const btn = document.getElementById('exploreBtn');
    btn.addEventListener('click', () => {
        // Just a fun interaction
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    });
});
