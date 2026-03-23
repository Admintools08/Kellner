document.addEventListener('DOMContentLoaded', function() {
  // Intersection Observer for animations
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('animate'); obs.unobserve(e.target); }});
  }, { threshold: 0.15 });
  document.querySelectorAll('.card, .analysis-box, .chart-wrap, .kpi, .pricing-card, .campaign-card, .force-card, .timeline-item').forEach(el => obs.observe(el));

  // Stat bar animation
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector('.stat-bar-fill');
        if (fill) fill.style.width = fill.dataset.width;
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-bar-group').forEach(el => barObs.observe(el));

  // Chart.js defaults
  Chart.defaults.color = '#8b8b96';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.05)';
  Chart.defaults.font.family = 'Outfit';
  Chart.defaults.font.size = 12;

  // 1. Market Opportunity - Doughnut
  new Chart(document.getElementById('marketChart'), {
    type: 'doughnut',
    data: {
      labels: ['Walk-in (No Data)', 'Delivery (Tracked)', 'Takeaway'],
      datasets: [{
        data: [60, 30, 10],
        backgroundColor: ['#FF007F', '#39FF14', '#00FFFF'],
        borderWidth: 0, hoverOffset: 8
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10 } } }
    }
  });

  // 2. Revenue Leakage - Horizontal Bar
  new Chart(document.getElementById('revenueLeakChart'), {
    type: 'bar',
    data: {
      labels: ['Lapsed Regulars', 'Discount Waste', 'Menu Bloat Cost', 'Peak Hour Friction'],
      datasets: [{
        label: 'Monthly Loss (₹)',
        data: [210000, 24000, 45000, 35000],
        backgroundColor: ['#FF007F', '#FF4500', '#9D00FF', '#00FFFF'],
        borderRadius: 8, barThickness: 28
      }]
    },
    options: {
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { callback: v => '₹' + (v/1000) + 'K' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        y: { grid: { display: false } }
      }
    }
  });

  // 3. Customer Visit Conversion Funnel - Bar
  new Chart(document.getElementById('funnelChart'), {
    type: 'bar',
    data: {
      labels: ['Walk-in', 'Visit 2', 'Visit 3', 'Visit 5+', 'Loyal Regular'],
      datasets: [
        { label: 'Without Kellner', data: [100, 35, 18, 8, 4], backgroundColor: 'rgba(255,0,127,0.5)', borderRadius: 6, barThickness: 22 },
        { label: 'With Kellner', data: [100, 64, 45, 28, 18], backgroundColor: 'rgba(57,255,20,0.6)', borderRadius: 6, barThickness: 22 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } } },
      scales: {
        y: { ticks: { callback: v => v + '%' }, grid: { color: 'rgba(255,255,255,0.04)' } },
        x: { grid: { display: false } }
      }
    }
  });

  // 4. Competitor Feature Radar
  new Chart(document.getElementById('competitorRadar'), {
    type: 'radar',
    data: {
      labels: ['Customer Memory', 'AI Personalization', 'DPDP Compliance', 'Offline Mode', 'POS Integration', 'Behavioral Data'],
      datasets: [
        { label: 'Kellner', data: [95, 90, 92, 88, 85, 93], borderColor: '#39FF14', backgroundColor: 'rgba(57,255,20,0.15)', borderWidth: 2, pointRadius: 4 },
        { label: 'Manual / Status Quo', data: [12, 8, 5, 95, 10, 6], borderColor: '#FF4500', backgroundColor: 'rgba(255,69,0,0.1)', borderWidth: 2, pointRadius: 4 },
        { label: 'Zomato Dine-in', data: [45, 50, 40, 20, 30, 55], borderColor: '#FF007F', backgroundColor: 'rgba(255,0,127,0.1)', borderWidth: 2, pointRadius: 4 },
        { label: 'Loyalty Programs', data: [30, 15, 25, 40, 50, 20], borderColor: '#9D00FF', backgroundColor: 'rgba(157,0,255,0.1)', borderWidth: 2, pointRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 25, color: '#475569', backdropColor: 'transparent' }, grid: { color: 'rgba(255,255,255,0.06)' }, pointLabels: { font: { size: 11 } } } },
      plugins: { legend: { position: 'bottom', labels: { padding: 14, usePointStyle: true } } }
    }
  });

  // 5. Growth Projection - Line
  new Chart(document.getElementById('growthChart'), {
    type: 'line',
    data: {
      labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12', 'M13', 'M14', 'M15', 'M16', 'M17', 'M18'],
      datasets: [
        { label: 'Restaurants', data: [3,7,15,30,50,75,100,135,175,215,265,320,370,410,440,465,485,500], borderColor: '#FF4500', backgroundColor: 'rgba(255,69,0,0.08)', fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 3 },
        { label: 'MRR (₹ Lakhs)', data: [0,0.2,0.9,2.1,4.5,7.5,11,15,21,28,35,44,52,58,63,67,71,75], borderColor: '#39FF14', backgroundColor: 'rgba(57,255,20,0.08)', fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } } },
      scales: {
        y: { grid: { color: 'rgba(255,255,255,0.04)' } },
        x: { grid: { display: false } }
      }
    }
  });

  // 6. Persona Distribution - Polar Area
  new Chart(document.getElementById('personaChart'), {
    type: 'polarArea',
    data: {
      labels: ['2nd-Gen Chain Operator', 'Fine-Dining Owner', 'QSR Franchise Operator'],
      datasets: [{
        data: [40, 30, 30],
        backgroundColor: ['rgba(255,69,0,0.5)', 'rgba(157,0,255,0.5)', 'rgba(0,255,255,0.5)'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } } },
      scales: { r: { ticks: { display: false }, grid: { color: 'rgba(255,255,255,0.06)' } } }
    }
  });

  // 7. GTM Timeline - Bar (renamed from 8)
  new Chart(document.getElementById('gtmChart'), {
    type: 'bar',
    data: {
      labels: ['Wk 1-4', 'Wk 5-8', 'Wk 9-12', 'M4-6', 'M7-9', 'M10-12', 'M13-18'],
      datasets: [{
        label: 'Restaurants Added',
        data: [3, 4, 3, 40, 60, 90, 300],
        backgroundColor: ['#FF4500','#FF4500','#FF4500','#00FFFF','#00FFFF','#39FF14','#39FF14'],
        borderRadius: 8, barThickness: 32
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => v } },
        x: { grid: { display: false } }
      }
    }
  });
});
