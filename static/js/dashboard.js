// Global Chart defaults for Dark Mode readability
Chart.defaults.color = '#cbd5e1';
Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

// Function to Generate Random Data for Demo
function getRandomData(max) {
    return Array.from({ length: 6 }, () => Math.floor(Math.random() * max) + 10);
}

// Waste Chart
const wasteCtx = document.getElementById("wasteChart");
if (wasteCtx) {
    new Chart(wasteCtx, {
        type: "bar",
        data: {
            labels: ["Plastic", "Paper", "E-Waste", "Glass", "Metal", "Organic"],
            datasets: [{
                label: "Waste Recycled (kg)",
                data: getRandomData(50),
                backgroundColor: [
                    "#00c853", "#2196F3", "#FFC107", 
                    "#FF5722", "#9C27B0", "#00bcd4"
                ],
                borderRadius: 4
            }]
        },
        options: {
            plugins: {
                legend: { labels: { font: { family: 'Inter' } } }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// Issue Reports Chart — Fetches real data from /api/reports
const issueCtx = document.getElementById("issueChart");
if (issueCtx) {
    // Create chart with placeholder data first
    const issueChart = new Chart(issueCtx, {
        type: "doughnut",
        data: {
            labels: ["Pending", "Resolved", "Rejected"],
            datasets: [{
                label: "Issue Reports",
                data: [0, 0, 0],
                backgroundColor: ["#FFC107", "#00c853", "#F44336"],
                borderWidth: 0
            }]
        },
        options: {
            cutout: '70%',
            plugins: {
                legend: { position: 'bottom', labels: { font: { family: 'Inter' } } }
            }
        }
    });

    // Store globally so user.html can update it
    window.issueChartInstance = issueChart;

    // Fetch real data from API
    fetch('/api/reports')
        .then(res => res.json())
        .then(reports => {
            const pending = reports.filter(r => r.status === 'Pending').length;
            const resolved = reports.filter(r => r.status === 'Resolved').length;
            const rejected = reports.filter(r => r.status === 'Rejected').length;
            issueChart.data.datasets[0].data = [pending, resolved, rejected];
            issueChart.update();
        })
        .catch(() => {
            // Keep zeros on error — chart stays empty
        });
}