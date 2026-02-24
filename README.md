# Hand Particle Engine 🌌

An interactive particle system that responds to hand gestures using MediaPipe hand tracking. Control particles with pinch gestures, open palm movements, and create beautiful visual effects in real-time.

## ✨ Features

- **Hand Gesture Control**: Use your camera to control particles with hand gestures
- **Multiple Interaction Modes**:
  - ✨ **Pinch Mode**: Attract and orbit particles around your finger
  - 🖐 **Open Palm Mode**: Gently expand particles outward
  - 💥 **Burst Effect**: Release pinch to create a firework-like explosion
- **Dynamic Zoom**: Zoom in/out with pinch and open palm gestures
- **Real-time Hand Tracking**: Visual hand skeleton overlay
- **Smooth Particle Physics**: 200+ particles with realistic motion and sparkle effects

## 🚀 Quick Start

### Prerequisites
- Modern web browser with camera access
- Node.js (for development)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd hand-engine
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`
5. Allow camera access when prompted

### Build for Production
```bash
npm run build
```

## 🎮 How to Use

1. **Allow Camera Access**: Grant permission when prompted
2. **Position Your Hand**: Move your hand in view of the camera
3. **Control Particles**:
   - **Pinch** (thumb + index finger): Attract particles and zoom in
   - **Open Palm**: Expand particles and zoom out  
   - **Release Pinch**: Create a burst effect
4. **Watch the Magic**: Particles respond to your gestures in real-time

## 🛠 Technology Stack

- **Vite**: Fast development server and build tool
- **MediaPipe**: Google's hand tracking library
- **p5.js**: Creative coding and graphics
- **Vanilla JavaScript**: Core application logic
- **HTML5 Canvas**: Particle rendering

## 📁 Project Structure

```
hand-engine/
├── src/
│   ├── main.js          # Application entry point
│   ├── sketch.js        # Core particle engine and hand tracking
│   └── style.css        # Application styles
├── public/
│   └── vite.svg         # Vite logo
├── index.html           # Main HTML file
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## 🎨 Customization

### Particle Count
Change `NUM_PARTICLES` in `src/sketch.js` to adjust particle density:
```javascript
const NUM_PARTICLES = 200 // Default: 200
```

### Colors
Modify particle colors in the `draw()` method:
```javascript
ctx.fillStyle = "#cba6f7" // Default purple
```

### Hand Detection Sensitivity
Adjust detection thresholds in the MediaPipe options:
```javascript
minDetectionConfidence: 0.7, // Default: 0.7
minTrackingConfidence: 0.7   // Default: 0.7
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [MediaPipe](https://mediapipe.dev/) for hand tracking technology
- [p5.js](https://p5js.org/) for creative coding framework
- [Vite](https://vitejs.dev/) for development tooling

## 🐛 Troubleshooting

**Camera not working?**
- Ensure you've granted camera permissions
- Check if another application is using the camera
- Try refreshing the page

**Hand tracking not detecting?**
- Ensure good lighting conditions
- Position your hand clearly in the camera frame
- Try moving closer or further from the camera

**Performance issues?**
- Reduce `NUM_PARTICLES` for better performance
- Close other browser tabs
- Ensure your browser supports hardware acceleration
