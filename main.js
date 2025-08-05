// mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

// simple placeholder chart in Statistics section
const ctx = document.getElementById('leagueChart');
if (ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Září', 'Říjen', 'Listopad', 'Prosinec'],
      datasets: [{
        label: 'ELO Rating',
        data: [1200, 1320, 1280, 1400],
        borderWidth: 2,
        fill: false
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: false }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}
