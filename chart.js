// Chart.js integration for mood trends
class ChartHandler {
    constructor() {
        this.chart = null;
        this.chartColors = {
            happiness: '#28a745',
            sadness: '#007bff',
            anger: '#dc3545',
            fear: '#6f42c1',
            excitement: '#fd7e14'
        };
    }

    initChart() {
        const ctx = document.getElementById('mood-chart').getContext('2d');
        
        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Happiness',
                        data: [],
                        borderColor: this.chartColors.happiness,
                        backgroundColor: this.chartColors.happiness + '20',
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: 'Sadness',
                        data: [],
                        borderColor: this.chartColors.sadness,
                        backgroundColor: this.chartColors.sadness + '20',
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: 'Anger',
                        data: [],
                        borderColor: this.chartColors.anger,
                        backgroundColor: this.chartColors.anger + '20',
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: 'Fear',
                        data: [],
                        borderColor: this.chartColors.fear,
                        backgroundColor: this.chartColors.fear + '20',
                        tension: 0.4,
                        fill: false
                    },
                    {
                        label: 'Excitement',
                        data: [],
                        borderColor: this.chartColors.excitement,
                        backgroundColor: this.chartColors.excitement + '20',
                        tension: 0.4,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Your Emotional Journey Over Time',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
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
                            text: 'Emotion Intensity (%)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                elements: {
                    point: {
                        radius: 4,
                        hoverRadius: 6
                    }
                }
            }
        });
    }

    updateChart(entries) {
        if (!this.chart) {
            this.initChart();
        }

        // Sort entries by date
        const sortedEntries = entries.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // Get last 10 entries for better visualization
        const recentEntries = sortedEntries.slice(-10);
        
        const labels = recentEntries.map(entry => {
            const date = new Date(entry.date);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });

        const datasets = this.chart.data.datasets;
        
        // Update data for each emotion
        datasets[0].data = recentEntries.map(entry => entry.emotions.happiness);
        datasets[1].data = recentEntries.map(entry => entry.emotions.sadness);
        datasets[2].data = recentEntries.map(entry => entry.emotions.anger);
        datasets[3].data = recentEntries.map(entry => entry.emotions.fear);
        datasets[4].data = recentEntries.map(entry => entry.emotions.excitement);

        this.chart.data.labels = labels;
        this.chart.update('active');
    }

    updateStats(entries) {
        if (entries.length === 0) {
            document.getElementById('total-entries').textContent = '0';
            document.getElementById('avg-happiness').textContent = '0%';
            document.getElementById('common-emotion').textContent = '-';
            return;
        }

        // Total entries
        document.getElementById('total-entries').textContent = entries.length;

        // Average happiness
        const avgHappiness = entries.reduce((sum, entry) => sum + entry.emotions.happiness, 0) / entries.length;
        document.getElementById('avg-happiness').textContent = Math.round(avgHappiness) + '%';

        // Most common dominant emotion
        const emotionCounts = {};
        entries.forEach(entry => {
            const dominant = entry.dominantEmotion.emotion;
            emotionCounts[dominant] = (emotionCounts[dominant] || 0) + 1;
        });

        const mostCommon = Object.keys(emotionCounts).reduce((a, b) => 
            emotionCounts[a] > emotionCounts[b] ? a : b
        );

        const emotionNames = {
            happiness: 'Happiness',
            sadness: 'Sadness',
            anger: 'Anger',
            fear: 'Fear',
            excitement: 'Excitement'
        };

        document.getElementById('common-emotion').textContent = emotionNames[mostCommon] || '-';
    }

    createMiniChart(canvasId, emotion, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.map((_, index) => index + 1),
                datasets: [{
                    data: data,
                    borderColor: this.chartColors[emotion],
                    backgroundColor: this.chartColors[emotion] + '20',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        display: false
                    },
                    y: {
                        display: false,
                        beginAtZero: true,
                        max: 100
                    }
                },
                elements: {
                    point: {
                        radius: 0
                    }
                }
            }
        });
    }
}

// Initialize chart handler
window.chartHandler = new ChartHandler();