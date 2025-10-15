let friends = [];
let charts = {
    performance: null,
    scatter: null,
    comparison: null
};

const form = document.getElementById('friendForm');
const rankingList = document.getElementById('rankingList');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const marks = parseFloat(document.getElementById('marks').value);
    const attendance = parseFloat(document.getElementById('attendance').value);
    
    if (name && !isNaN(marks) && !isNaN(attendance)) {
        const combinedScore = (marks + attendance) / 2;
        
        friends.push({
            name: name,
            marks: marks,
            attendance: attendance,
            combinedScore: combinedScore
        });
        
        friends.sort((a, b) => b.combinedScore - a.combinedScore);
        
        updateRankings();
        updateCharts();
        
        form.reset();
    }
});

function updateRankings() {
    if (friends.length === 0) {
        rankingList.innerHTML = '<p class="placeholder">No data yet. Add friends to see rankings!</p>';
        return;
    }
    
    rankingList.innerHTML = '';
    
    friends.forEach((friend, index) => {
        const rankItem = document.createElement('div');
        rankItem.className = 'ranking-item';
        
        const bgColor = getColorForScore(friend.combinedScore);
        rankItem.style.background = bgColor;
        
        rankItem.innerHTML = `
            <div class="rank-number">#${index + 1}</div>
            <div class="friend-info">
                <div class="friend-name">${friend.name}</div>
                <div class="friend-stats">Marks: ${friend.marks}% | Attendance: ${friend.attendance}%</div>
            </div>
            <div class="score-badge" style="background: ${getScoreBadgeColor(friend.combinedScore)}">
                ${friend.combinedScore.toFixed(1)}
            </div>
        `;
        
        rankingList.appendChild(rankItem);
    });
}

function getColorForScore(score) {
    if (score >= 80) return 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)';
    if (score >= 60) return 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
    if (score >= 40) return 'linear-gradient(135deg, #ffd89b 0%, #fa9e88 100%)';
    return 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)';
}

function getScoreBadgeColor(score) {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#ffc107';
    if (score >= 40) return '#fd7e14';
    return '#dc3545';
}

function getChartColorForScore(score) {
    if (score >= 80) return 'rgba(40, 167, 69, 0.8)';
    if (score >= 60) return 'rgba(255, 193, 7, 0.8)';
    if (score >= 40) return 'rgba(253, 126, 20, 0.8)';
    return 'rgba(220, 53, 69, 0.8)';
}

function updateCharts() {
    if (friends.length === 0) {
        if (charts.performance) charts.performance.destroy();
        if (charts.scatter) charts.scatter.destroy();
        if (charts.comparison) charts.comparison.destroy();
        return;
    }
    
    updatePerformanceChart();
    updateScatterChart();
    updateComparisonChart();
}

function updatePerformanceChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    
    if (charts.performance) {
        charts.performance.destroy();
    }
    
    const colors = friends.map(f => getChartColorForScore(f.combinedScore));
    
    charts.performance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: friends.map(f => f.name),
            datasets: [{
                label: 'Combined Performance Score',
                data: friends.map(f => f.combinedScore),
                backgroundColor: colors,
                borderColor: colors.map(c => c.replace('0.8', '1')),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Score: ' + context.parsed.y.toFixed(1) + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Performance Score (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Friends'
                    }
                }
            }
        }
    });
}

function updateScatterChart() {
    const ctx = document.getElementById('scatterChart').getContext('2d');
    
    if (charts.scatter) {
        charts.scatter.destroy();
    }
    
    charts.scatter = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Marks vs Attendance',
                data: friends.map(f => ({
                    x: f.attendance,
                    y: f.marks,
                    name: f.name
                })),
                backgroundColor: friends.map(f => getChartColorForScore(f.combinedScore)),
                borderColor: friends.map(f => getChartColorForScore(f.combinedScore).replace('0.8', '1')),
                borderWidth: 2,
                pointRadius: 8,
                pointHoverRadius: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const point = context.raw;
                            return [
                                point.name,
                                'Marks: ' + point.y + '%',
                                'Attendance: ' + point.x + '%'
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Marks (%)'
                    }
                },
                x: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Attendance (%)'
                    }
                }
            }
        }
    });
}

function updateComparisonChart() {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    if (charts.comparison) {
        charts.comparison.destroy();
    }
    
    charts.comparison = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: friends.map(f => f.name),
            datasets: [
                {
                    label: 'Marks',
                    data: friends.map(f => f.marks),
                    backgroundColor: 'rgba(54, 162, 235, 0.8)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Attendance',
                    data: friends.map(f => f.attendance),
                    backgroundColor: 'rgba(255, 99, 132, 0.8)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Friends'
                    }
                }
            }
        }
    });
}
