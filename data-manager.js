// Data persistence and management
class DataManager {
    constructor() {
        this.currentUser = null;
        this.entries = [];
    }

    setCurrentUser(user) {
        this.currentUser = user;
        this.loadUserData();
    }

    loadUserData() {
        if (!this.currentUser) return;

        const userDataKey = `mood_journal_entries_${this.currentUser.id}`;
        const savedEntries = localStorage.getItem(userDataKey);
        
        if (savedEntries) {
            this.entries = JSON.parse(savedEntries);
        } else {
            this.entries = [];
        }

        this.updateUI();
    }

    saveEntry(title, content, emotions, dominantEmotion, insight) {
        if (!this.currentUser) return;

        const entry = {
            id: Date.now().toString(),
            title,
            content,
            emotions,
            dominantEmotion,
            insight,
            date: new Date().toISOString(),
            userId: this.currentUser.id
        };

        this.entries.unshift(entry); // Add to beginning
        this.saveUserData();
        this.updateUI();

        return entry;
    }

    saveUserData() {
        if (!this.currentUser) return;

        const userDataKey = `mood_journal_entries_${this.currentUser.id}`;
        localStorage.setItem(userDataKey, JSON.stringify(this.entries));
    }

    updateUI() {
        this.updateRecentEntries();
        this.updateChart();
        this.updateStats();
    }

    updateRecentEntries() {
        const entriesContainer = document.getElementById('recent-entries');
        
        if (this.entries.length === 0) {
            entriesContainer.innerHTML = `
                <div class="no-entries">
                    <p>No entries yet. Start writing to track your mood!</p>
                </div>
            `;
            return;
        }

        const recentEntries = this.entries.slice(0, 5); // Show last 5 entries
        
        entriesContainer.innerHTML = recentEntries.map(entry => {
            const date = new Date(entry.date);
            const formattedDate = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            const topEmotions = Object.entries(entry.emotions)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 3)
                .map(([emotion, score]) => {
                    const emoji = window.moodAnalyzer.getEmotionEmoji(emotion);
                    return `${emoji} ${emotion.charAt(0).toUpperCase() + emotion.slice(1)} ${score}%`;
                });

            return `
                <div class="entry-item">
                    <div class="entry-header">
                        <h3 class="entry-title">${entry.title}</h3>
                        <span class="entry-date">${formattedDate}</span>
                    </div>
                    <div class="entry-content">${entry.content.substring(0, 150)}${entry.content.length > 150 ? '...' : ''}</div>
                    <div class="entry-emotions">
                        ${topEmotions.map(emotion => `<span class="entry-emotion">${emotion}</span>`).join('')}
                    </div>
                    <div class="entry-insight" style="margin-top: 10px; padding: 10px; background: rgba(102, 126, 234, 0.1); border-radius: 8px; font-style: italic; color: #555;">
                        💡 ${entry.insight}
                    </div>
                </div>
            `;
        }).join('');
    }

    updateChart() {
        if (window.chartHandler) {
            window.chartHandler.updateChart(this.entries);
        }
    }

    updateStats() {
        if (window.chartHandler) {
            window.chartHandler.updateStats(this.entries);
        }
    }

    getEntries() {
        return this.entries;
    }

    deleteEntry(entryId) {
        this.entries = this.entries.filter(entry => entry.id !== entryId);
        this.saveUserData();
        this.updateUI();
    }

    exportData() {
        const data = {
            user: this.currentUser,
            entries: this.entries,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `mood-journal-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (data.entries && Array.isArray(data.entries)) {
                this.entries = data.entries;
                this.saveUserData();
                this.updateUI();
                return true;
            }
        } catch (error) {
            console.error('Error importing data:', error);
        }
        return false;
    }
}

// Initialize data manager
window.dataManager = new DataManager();