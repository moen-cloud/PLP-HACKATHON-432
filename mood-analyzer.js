// AI-powered mood analysis simulation
class MoodAnalyzer {
    constructor() {
        this.emotionKeywords = {
            happiness: [
                'happy', 'joy', 'excited', 'thrilled', 'delighted', 'cheerful', 'glad', 'pleased',
                'content', 'satisfied', 'elated', 'euphoric', 'blissful', 'ecstatic', 'overjoyed',
                'wonderful', 'amazing', 'fantastic', 'great', 'awesome', 'brilliant', 'excellent',
                'love', 'adore', 'enjoy', 'fun', 'laugh', 'smile', 'celebrate', 'achievement',
                'success', 'win', 'victory', 'accomplish', 'proud', 'grateful', 'blessed',
                'beautiful', 'perfect', 'incredible', 'outstanding', 'marvelous', 'superb'
            ],
            sadness: [
                'sad', 'depressed', 'down', 'blue', 'melancholy', 'gloomy', 'dejected', 'despondent',
                'heartbroken', 'grief', 'sorrow', 'mourn', 'weep', 'cry', 'tears', 'lonely',
                'isolated', 'abandoned', 'rejected', 'disappointed', 'discouraged', 'hopeless',
                'despair', 'miserable', 'unhappy', 'upset', 'hurt', 'pain', 'ache', 'loss',
                'miss', 'regret', 'sorry', 'guilty', 'shame', 'embarrassed', 'failure',
                'defeat', 'broken', 'shattered', 'devastated', 'crushed', 'empty', 'void'
            ],
            anger: [
                'angry', 'mad', 'furious', 'rage', 'irritated', 'annoyed', 'frustrated', 'livid',
                'outraged', 'enraged', 'irate', 'incensed', 'infuriated', 'seething', 'boiling',
                'hate', 'despise', 'loathe', 'detest', 'disgusted', 'revolted', 'appalled',
                'offended', 'insulted', 'betrayed', 'cheated', 'wronged', 'unfair', 'injustice',
                'revenge', 'retaliate', 'fight', 'argue', 'conflict', 'confrontation', 'hostile',
                'aggressive', 'violent', 'destructive', 'explosive', 'volatile', 'bitter'
            ],
            fear: [
                'afraid', 'scared', 'frightened', 'terrified', 'horrified', 'petrified', 'panic',
                'anxiety', 'anxious', 'worried', 'nervous', 'tense', 'stressed', 'overwhelmed',
                'paranoid', 'phobia', 'dread', 'apprehensive', 'uneasy', 'concerned', 'alarmed',
                'startled', 'shocked', 'surprised', 'confused', 'uncertain', 'doubtful',
                'insecure', 'vulnerable', 'helpless', 'powerless', 'weak', 'fragile',
                'danger', 'threat', 'risk', 'unsafe', 'unstable', 'precarious', 'crisis'
            ],
            excitement: [
                'excited', 'thrilled', 'enthusiastic', 'eager', 'anticipation', 'looking forward',
                'can\'t wait', 'pumped', 'hyped', 'energetic', 'vibrant', 'dynamic', 'passionate',
                'motivated', 'inspired', 'ambitious', 'determined', 'confident', 'optimistic',
                'hopeful', 'positive', 'upbeat', 'lively', 'spirited', 'animated', 'exhilarated',
                'adventure', 'explore', 'discover', 'new', 'fresh', 'innovative', 'creative',
                'opportunity', 'possibility', 'potential', 'breakthrough', 'progress', 'growth'
            ]
        };
    }

    analyzeText(text) {
        const words = text.toLowerCase().split(/\W+/);
        const emotions = {
            happiness: 0,
            sadness: 0,
            anger: 0,
            fear: 0,
            excitement: 0
        };

        // Count keyword matches for each emotion
        for (const emotion in this.emotionKeywords) {
            const keywords = this.emotionKeywords[emotion];
            let matches = 0;
            
            keywords.forEach(keyword => {
                const keywordWords = keyword.split(' ');
                if (keywordWords.length === 1) {
                    // Single word keyword
                    matches += words.filter(word => word === keyword).length;
                } else {
                    // Multi-word keyword
                    const keywordRegex = new RegExp(keyword.replace(/\s+/g, '\\s+'), 'gi');
                    matches += (text.match(keywordRegex) || []).length;
                }
            });
            
            emotions[emotion] = matches;
        }

        // Calculate percentages
        const totalMatches = Object.values(emotions).reduce((sum, count) => sum + count, 0);
        
        if (totalMatches === 0) {
            // If no keywords found, return neutral emotions with slight randomness
            return {
                happiness: Math.floor(Math.random() * 30) + 20,
                sadness: Math.floor(Math.random() * 20) + 10,
                anger: Math.floor(Math.random() * 15) + 5,
                fear: Math.floor(Math.random() * 15) + 5,
                excitement: Math.floor(Math.random() * 25) + 15
            };
        }

        // Convert to percentages and add some baseline
        const percentages = {};
        for (const emotion in emotions) {
            const baseScore = Math.floor(Math.random() * 10) + 5; // 5-15% baseline
            const keywordScore = Math.floor((emotions[emotion] / totalMatches) * 70); // Up to 70% from keywords
            percentages[emotion] = Math.min(baseScore + keywordScore, 95);
        }

        // Ensure at least one emotion is reasonably high
        const maxEmotion = Object.keys(percentages).reduce((a, b) => 
            percentages[a] > percentages[b] ? a : b
        );
        if (percentages[maxEmotion] < 30) {
            percentages[maxEmotion] = Math.floor(Math.random() * 30) + 40;
        }

        return percentages;
    }

    getDominantEmotion(emotions) {
        let dominantEmotion = 'happiness';
        let maxScore = 0;

        for (const emotion in emotions) {
            if (emotions[emotion] > maxScore) {
                maxScore = emotions[emotion];
                dominantEmotion = emotion;
            }
        }

        return {
            emotion: dominantEmotion,
            score: maxScore
        };
    }

    getEmotionEmoji(emotion) {
        const emojis = {
            happiness: '😊',
            sadness: '😢',
            anger: '😠',
            fear: '😰',
            excitement: '🎉'
        };
        return emojis[emotion] || '😐';
    }

    getEmotionColor(emotion) {
        const colors = {
            happiness: '#28a745',
            sadness: '#007bff',
            anger: '#dc3545',
            fear: '#6f42c1',
            excitement: '#fd7e14'
        };
        return colors[emotion] || '#6c757d';
    }

    generateInsight(emotions, dominantEmotion) {
        const insights = {
            happiness: [
                "You're radiating positivity today! Keep spreading those good vibes.",
                "Your happiness is contagious! What's bringing you so much joy?",
                "It's wonderful to see you in such high spirits. Cherish these moments!"
            ],
            sadness: [
                "It's okay to feel sad sometimes. Remember, this feeling will pass.",
                "Your emotions are valid. Take time to process what you're feeling.",
                "Consider reaching out to someone you trust. You don't have to go through this alone."
            ],
            anger: [
                "Strong emotions like anger can be powerful motivators for positive change.",
                "Take some deep breaths. What's the root cause of these feelings?",
                "Channel this energy into something constructive when you're ready."
            ],
            fear: [
                "Acknowledging your fears is the first step to overcoming them.",
                "You're braver than you believe. Take things one step at a time.",
                "Consider what support or resources might help you feel more secure."
            ],
            excitement: [
                "Your enthusiasm is inspiring! What's got you so energized?",
                "Harness this positive energy to tackle your goals and dreams.",
                "Your excitement is a beautiful reminder of life's possibilities!"
            ]
        };

        const emotionInsights = insights[dominantEmotion.emotion] || insights.happiness;
        return emotionInsights[Math.floor(Math.random() * emotionInsights.length)];
    }
}

// Initialize mood analyzer
window.moodAnalyzer = new MoodAnalyzer();