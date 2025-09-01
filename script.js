// Main application logic
class MoodJournalApp {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupApp());
        } else {
            this.setupApp();
        }
    }

    setupApp() {
        this.setupEventListeners();
        this.initializeComponents();
    }

    setupEventListeners() {
        // Journal form submission
        const journalForm = document.getElementById('journal-form');
        if (journalForm) {
            journalForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleJournalSubmission();
            });
        }

        // Auth state changes
        this.setupAuthStateListener();
    }

    setupAuthStateListener() {
        // Listen for auth state changes
        const checkAuthState = () => {
            const currentUser = window.authManager?.getCurrentUser();
            if (currentUser && window.dataManager) {
                window.dataManager.setCurrentUser(currentUser);
            }
        };

        // Check initially and periodically
        checkAuthState();
        setInterval(checkAuthState, 1000);
    }

    initializeComponents() {
        // Initialize chart when app screen is shown
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    const appScreen = document.getElementById('app-screen');
                    if (appScreen && appScreen.classList.contains('active')) {
                        setTimeout(() => {
                            if (window.chartHandler && !window.chartHandler.chart) {
                                window.chartHandler.initChart();
                            }
                        }, 100);
                    }
                }
            });
        });

        const appScreen = document.getElementById('app-screen');
        if (appScreen) {
            observer.observe(appScreen, { attributes: true });
        }
    }

    async handleJournalSubmission() {
        const title = document.getElementById('journal-title').value.trim();
        const content = document.getElementById('journal-content').value.trim();

        if (!title || !content) {
            this.showNotification('Please fill in both title and content', 'error');
            return;
        }

        // Show loading state
        const submitBtn = document.querySelector('#journal-form .btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Analyzing...';
        submitBtn.disabled = true;

        try {
            // Simulate AI processing delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Analyze emotions
            const emotions = window.moodAnalyzer.analyzeText(content);
            const dominantEmotion = window.moodAnalyzer.getDominantEmotion(emotions);
            const insight = window.moodAnalyzer.generateInsight(emotions, dominantEmotion);

            // Display results
            this.displayEmotionResults(emotions, dominantEmotion, insight);

            // Save entry
            if (window.dataManager) {
                window.dataManager.saveEntry(title, content, emotions, dominantEmotion, insight);
            }

            // Clear form
            document.getElementById('journal-title').value = '';
            document.getElementById('journal-content').value = '';

            // Show success message
            this.showNotification('Entry analyzed and saved successfully!', 'success');

            // Scroll to results
            document.getElementById('emotion-results').scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });

        } catch (error) {
            console.error('Error analyzing journal entry:', error);
            this.showNotification('Error analyzing your entry. Please try again.', 'error');
        } finally {
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    displayEmotionResults(emotions, dominantEmotion, insight) {
        const resultsContainer = document.getElementById('emotion-results');
        
        // Show results container
        resultsContainer.classList.remove('hidden');

        // Update emotion bars with animation
        Object.entries(emotions).forEach(([emotion, score]) => {
            const fillElement = document.getElementById(`${emotion}-fill`);
            const percentElement = document.getElementById(`${emotion}-percent`);
            
            if (fillElement && percentElement) {
                // Animate the bar
                setTimeout(() => {
                    fillElement.style.width = `${score}%`;
                    fillElement.style.background = window.moodAnalyzer.getEmotionColor(emotion);
                }, 100);

                // Animate the percentage
                this.animateNumber(percentElement, 0, score, 1000);
            }
        });

        // Update dominant emotion
        const dominantEmotionElement = document.getElementById('dominant-emotion-name');
        if (dominantEmotionElement) {
            const emoji = window.moodAnalyzer.getEmotionEmoji(dominantEmotion.emotion);
            const emotionName = dominantEmotion.emotion.charAt(0).toUpperCase() + dominantEmotion.emotion.slice(1);
            dominantEmotionElement.textContent = `${emoji} ${emotionName} (${dominantEmotion.score}%)`;
        }

        // Add insight if available
        let insightElement = document.querySelector('.emotion-insight');
        if (!insightElement) {
            insightElement = document.createElement('div');
            insightElement.className = 'emotion-insight';
            insightElement.style.cssText = `
                margin-top: 20px;
                padding: 20px;
                background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
                border-radius: 10px;
                border-left: 4px solid #667eea;
                font-style: italic;
                color: #555;
            `;
            resultsContainer.appendChild(insightElement);
        }
        insightElement.innerHTML = `<strong>💡 AI Insight:</strong> ${insight}`;
    }

    animateNumber(element, start, end, duration) {
        const startTime = performance.now();
        
        const updateNumber = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * progress);
            element.textContent = `${current}%`;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        };
        
        requestAnimationFrame(updateNumber);
    }

    showNotification(message, type = 'info') {
        // Use the auth manager's notification system
        if (window.authManager) {
            window.authManager.showNotification(message, type);
        }
    }

    // Utility methods for future enhancements
    exportJournal() {
        if (window.dataManager) {
            window.dataManager.exportData();
            this.showNotification('Journal data exported successfully!', 'success');
        }
    }

    clearAllData() {
        if (confirm('Are you sure you want to delete all your journal entries? This action cannot be undone.')) {
            if (window.dataManager) {
                window.dataManager.entries = [];
                window.dataManager.saveUserData();
                window.dataManager.updateUI();
                this.showNotification('All journal entries have been deleted.', 'success');
            }
        }
    }
}

// Initialize the app
window.moodJournalApp = new MoodJournalApp();

// Add some utility functions to window for debugging/testing
window.debugMoodJournal = {
    addSampleEntries: () => {
        const sampleEntries = [
            {
                title: "Great Day at Work",
                content: "Had an amazing presentation today! Everyone loved my ideas and I felt so confident and happy. The team was really supportive and we celebrated our success together.",
                emotions: { happiness: 85, sadness: 10, anger: 5, fear: 15, excitement: 75 }
            },
            {
                title: "Feeling Down",
                content: "Been feeling really sad and lonely lately. Miss my family and friends. Everything seems difficult and I can't shake this feeling of emptiness.",
                emotions: { happiness: 15, sadness: 80, anger: 20, fear: 45, excitement: 10 }
            },
            {
                title: "Frustrated with Traffic",
                content: "Stuck in traffic for 2 hours! So angry and frustrated. This city's infrastructure is terrible and I'm tired of wasting my time like this every day.",
                emotions: { happiness: 10, sadness: 25, anger: 85, fear: 20, excitement: 5 }
            }
        ];

        sampleEntries.forEach((sample, index) => {
            setTimeout(() => {
                const dominantEmotion = window.moodAnalyzer.getDominantEmotion(sample.emotions);
                const insight = window.moodAnalyzer.generateInsight(sample.emotions, dominantEmotion);
                
                if (window.dataManager) {
                    window.dataManager.saveEntry(
                        sample.title,
                        sample.content,
                        sample.emotions,
                        dominantEmotion,
                        insight
                    );
                }
            }, index * 100);
        });
    },
    
    getCurrentStats: () => {
        if (window.dataManager) {
            return {
                totalEntries: window.dataManager.entries.length,
                entries: window.dataManager.entries
            };
        }
        return null;
    }
};