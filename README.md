🖐️ HandPose Tank Game (v8)

A real-time, physics-based browser game that uses hand tracking (thumb–index pinch gesture) to catch and guide falling balls into an open-top tank. Built using computer vision and 2D physics simulation entirely on the client side.

🚀 Tech Stack

Rendering & Interaction: p5.js

Physics Engine: Matter.js

Hand Tracking / ML: ml5.js (TensorFlow.js HandPose model)

Language: Vanilla JavaScript (ES6)

Architecture: Modular JS (globals, world, input, sketch separation)

🧠 Core Concept

The player’s thumb and index finger create a dynamic, concave “cradle” generated from real-time hand landmark data. This cradle acts as a physical barrier in the Matter.js world, allowing players to:

Catch falling balls

Stabilize them using finger curvature

Guide them into an open-top tank

Avoid misses to prevent losing the game

All interactions are controlled via webcam input — no keyboard or mouse.

⚙️ Technical Implementation
1️⃣ Hand Tracking Pipeline

Webcam stream captured using browser MediaDevices API

Hand landmarks detected using ml5.handpose

Thumb + index fingertip coordinates extracted

Bead-chain geometry generated between those points

2️⃣ Physics Integration

Custom concave chain converted into multiple small static bodies

Bodies updated every frame to follow hand motion

Falling balls simulated with:

Gravity

Collision detection

Restitution

Tank boundary constraints

3️⃣ Game Architecture
index.html
src/
globals.js → Configs, constants, shared state
world.js → Matter.js world setup & physics bodies
hand-input.js → Handpose model & landmark processing
sketch.js → p5 lifecycle (setup/draw) & game loop

Separation of concerns ensures maintainability and modularity.

🎮 Game Rules

🎯 Win: Drop target number of balls into the tank

💔 Lose: Exceed maximum allowed misses

🔍 Optional debug overlay for development & physics inspection

🌐 Deployment

This is a pure static application:

No backend required

Runs entirely in the browser

Hosted via static hosting (Netlify / GitHub Pages)

HTTPS required for webcam access.

🔥 Highlights

Real-time ML inference in browser

Physics-driven gesture interaction

Zero server dependency

Modular architecture

Smooth 60fps gameplay loop

If you want, I can also give:

A shorter “GitHub repo summary” (2–3 lines)

A more recruiter-focused description

A README.md formatted version ready to paste

A version optimized for resume/projects section 🚀

Give proper readme file content for this project. In future i will mentioned the sc also.

Here’s a clean, professional README.md you can directly paste into your GitHub repo 👇

🖐️ HandPose Tank Game (v8)

A real-time, physics-based browser game controlled entirely using hand gestures.
The player uses a thumb–index pinch gesture to create a dynamic concave cradle that catches and guides falling balls into an open-top tank.

Built using computer vision + physics simulation, running fully in the browser — no backend required.

🎮 Demo

Live Demo: (Add link after deployment)
Screenshots: (Add screenshots later here)

🚀 Features

🎥 Real-time hand tracking using webcam

✋ Thumb + index gesture-based control

⚙️ Physics simulation with gravity & collision detection

🧱 Open-top tank with boundary constraints

🎯 Win/Lose conditions with score tracking

🐞 Optional debug overlay

🌐 Fully client-side (static deployable)

🛠 Tech Stack

Rendering & Game Loop: p5.js

Physics Engine: Matter.js

Hand Tracking / ML: ml5.js

ML Backend: TensorFlow.js

Language: Vanilla JavaScript (ES6)

🧠 How It Works
1️⃣ Hand Tracking Pipeline

Webcam stream captured via browser MediaDevices API

Hand landmarks detected using ml5.handpose

Thumb + index fingertip coordinates extracted

A dense bead-chain geometry is generated between the fingers

2️⃣ Physics Integration

The generated bead chain is converted into multiple static physics bodies

Bodies update every frame to follow hand movement

Falling balls use:

Gravity

Restitution

Collision detection

Tank boundary constraints

3️⃣ Game Logic

Balls spawn at intervals

Player must guide them into the tank

Win condition: Reach target count

Lose condition: Exceed allowed misses

📂 Project Structure
index.html
src/
globals.js → Configs, constants, shared state
world.js → Matter.js world & physics bodies
hand-input.js → Handpose model & landmark processing
sketch.js → p5 lifecycle & game loop

The architecture follows modular separation of concerns for maintainability.

▶️ Getting Started (Local Setup)

Clone the repository:

git clone https://github.com/your-username/your-repo.git

Open the project folder.

Run using a local server (recommended):

Using VS Code Live Server
OR

npx serve .

Allow webcam permissions in the browser.

🌍 Deployment

This is a pure static web application.

You can deploy using:

Netlify

GitHub Pages

Any static hosting provider

⚠️ HTTPS is required for webcam access.

🏆 Key Technical Highlights

Real-time ML inference inside the browser

Physics-driven gesture interaction

No server or backend dependency

Modular JS architecture

60 FPS interactive loop

📌 Future Improvements

Difficulty scaling system

Multiple gesture types

Mobile optimization

Sound effects & visual polish

Performance optimization for low-end devices

📄 License

MIT License (or specify your preferred license)
