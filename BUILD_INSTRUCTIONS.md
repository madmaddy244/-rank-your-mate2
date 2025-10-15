# Build Instructions

## Important Note
This Electron desktop application is designed to run on your local PC, not in the cloud. The Replit environment is used for development and building the installer.

## How to Build the Installable Application

### Step 1: Build the Installer

Run the following command in the Replit shell:

```bash
npm run build
```

This will create an installable application in the `dist` folder. The build process may take a few minutes.

### Step 2: Download the Installer

After the build completes, you'll find the installer in the `dist` folder:

- **Windows users**: Look for `Friend Ranking System Setup X.X.X.exe`
- **Mac users**: Look for `Friend Ranking System-X.X.X.dmg`
- **Linux users**: Look for `Friend Ranking System-X.X.X.AppImage`

Download this file to your computer.

### Step 3: Install and Run on Your PC

1. Download the installer file from the `dist` folder
2. Run the installer on your local computer
3. The application will install like any other desktop program
4. Launch "Friend Ranking System" from your applications menu
5. The app runs completely offline - no internet connection needed!

## Testing During Development

To test the application locally on your computer (not in Replit):

1. Clone/download this entire project to your local machine
2. Open a terminal in the project folder
3. Run `npm install` to install dependencies
4. Run `npm start` to launch the application
5. Make changes and test as needed

## Troubleshooting

**Q: Can I run the app in Replit?**
A: No, Electron desktop apps require a graphical desktop environment. Replit is for building the installer only.

**Q: The build failed**
A: Make sure all dependencies are installed with `npm install` first, then try `npm run build` again.

**Q: Which file should I download?**
A: Download the file from the `dist` folder that matches your operating system (Windows, Mac, or Linux).
