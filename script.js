// document.querySelectorAll('nav a').forEach(anchor => {
//     anchor.addEventListener('click', function(e) {
//         e.preventDefault();
//         document.querySelector(this.getAttribute('href')).scrollIntoView({
//             behavior: 'smooth'
//         });
//     });
// });

// Add squares before each valve name
document.querySelectorAll('.valve-list li').forEach(li => {
    const square = document.createElement('span');
    square.className = 'square';
    li.prepend(square);
});

// Tooltip logic
const tooltip = document.getElementById('tooltip');
document.querySelectorAll('.valve-list li').forEach(li => {
    li.addEventListener('mouseenter', (e) => {
        const type = li.getAttribute('data-type');
        tooltip.innerText = 'Type: ' + type;
        tooltip.style.display = 'block';
        const rect = li.getBoundingClientRect();
        tooltip.style.left = (rect.left + window.scrollX + 40) + 'px';
        tooltip.style.top = (rect.top + window.scrollY - 6) + 'px';
    });
    li.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none';
    });
});
