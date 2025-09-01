# Project Summary
The Mood Journal is an AI-powered emotion tracker designed to help users reflect on their feelings through journal entries. The application allows users to log their daily emotions, analyze them using AI, and visualize mood trends over time through interactive charts. Built using HTML, CSS, and JavaScript for the frontend, and Python with Flask and MySQL for the backend, it aims to provide an intuitive and engaging user experience for emotional well-being.

# Project Module Description
- **User Authentication**: Allows users to create accounts and log in securely.
- **Journal Entry Form**: Users can submit their thoughts and feelings, which are analyzed for emotional content.
- **AI Emotion Analysis**: Analyzes journal entries to provide emotion scores (e.g., happiness, sadness).
- **Mood Trend Visualization**: Displays mood trends using Chart.js for an engaging visual representation of emotional data.
- **Data Management**: Manages user data and journal entries using local storage.

# Directory Tree
```
html_template/
├── auth.js                  # Handles user authentication
├── chart-handler.js         # Manages Chart.js integration for mood trends
├── data-manager.js          # Manages data persistence and retrieval
├── index.html               # Main HTML page for the application
├── mood-analyzer.js         # Performs AI-powered mood analysis
├── package.json             # Project dependencies and scripts
├── script.js                # Main application logic
├── style.css                # Styles for the application
└── template_config.json      # Configuration for templates
```

# File Description Inventory
- **auth.js**: Contains logic for user authentication, including login and registration processes.
- **chart-handler.js**: Integrates Chart.js for visualizing mood trends.
- **data-manager.js**: Manages journal entries and user data storage.
- **index.html**: The main user interface for the application.
- **mood-analyzer.js**: Analyzes text for emotional content using predefined keywords.
- **package.json**: Lists project dependencies and scripts for building and running the application.
- **script.js**: Contains the primary logic for handling user interactions and application state.
- **style.css**: Styles the application for a modern and interactive user experience.
- **template_config.json**: Configuration file for template settings.

# Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (with Chart.js)
- **Backend**: Python (Flask), MySQL (for data storage)

# Usage
1. **Install Dependencies**: Use a package manager like `pnpm` to install project dependencies.
2. **Build the Project**: Run the appropriate build commands specified in `package.json`.
3. **Run the Application**: Start the application using the provided scripts in `package.json`.
