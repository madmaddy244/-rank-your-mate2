# Friend Ranking System

A desktop application to rank your friends based on their marks and attendance percentage with auto-generated charts and visualizations.

## Features

- Add friends with their marks and attendance percentage
- Automatic ranking based on combined performance
- Beautiful color-coded charts showing performance (green for high, red for low)
- Multiple visualization types: Bar charts, scatter plots, and comparison charts
- Session-based storage (data clears when app closes)
- Fully offline desktop application

## Running the Application

To run the application in development mode:
```bash
npm start
```

## Building the Installable Application

To create an installable executable for your operating system:

```bash
npm run build
```

This will create:
- **Windows**: `.exe` installer in the `dist` folder
- **Mac**: `.dmg` file in the `dist` folder
- **Linux**: `.AppImage` file in the `dist` folder

## Usage

1. Enter your friend's name, marks (0-100), and attendance percentage (0-100)
2. Click "Add Friend" to add them to the ranking
3. View the automatically updated rankings and charts
4. Friends are ranked from highest to lowest combined score
5. Color coding: Green (80%+), Yellow (60-79%), Orange (40-59%), Red (below 40%)

## Technology Stack

- Electron - Desktop application framework
- Chart.js - Data visualization
- HTML/CSS/JavaScript - User interface
