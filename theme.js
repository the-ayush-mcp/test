// ── ARG ENTERPRISES THEME TOGGLE ──
(function initTheme(){
    const saved = localStorage.getItem('arg-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    const knob = document.getElementById('theme-knob');
    if(knob) knob.innerHTML = saved === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
})();

function toggleTheme(){
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('arg-theme', next);
    const knob = document.getElementById('theme-knob');
    if(knob) knob.innerHTML = next === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}
