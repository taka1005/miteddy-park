# 🌳 MIT Teddy Virtual Park

**MIT Teddy Virtual Park** is a web-based, interactive active-learning platform designed for children. Our vision is to create a safe, engaging "virtual park" where kids can meet friends, play physically engaging games using their camera, and learn new skills (such as bilingual vocabulary) in a fun, movement-based environment.

Built as a Minimum Viable Product (MVP) for MIT 15.785 (Intro to Product Management), Spring 2026.

---

## 🚀 Live Demo
The application is live and can be accessed by anyone within the MIT network:
👉 **[https://github.mit.edu/pages/taka1005/miteddy-park/](https://github.mit.edu/pages/taka1005/miteddy-park/)**

*Feel free to share this link with classmates and friends to try out the Virtual Park together!*

---

## 🌟 Vision & Features

The Virtual Park is designed with multiple thematic "spots" (play areas), each offering a unique learning and physical activity experience:

- 🪀 **Swings (Jump Game - MVP Feature):** An active racing game where players jump in real life to move their kangaroo avatar across the screen while learning bilingual vocabulary. Reach the goal line (20 jumps) to win!
- 🛝 **Slide Zone (Coming Soon):** Breathing exercises and stretching activities.
- 🏖️ **Sandbox (Coming Soon):** Collaborative drawing and creativity exercises.
- 🪑 **Parent Bench (Coming Soon):** A monitoring dashboard for parents to track activity and progress.

### 🎮 How to Play

1. **Enter the Park Lobby:** Visit the live URL and enter your name to join the park.
2. **Pick a Spot:** Choose "Swings" to start the Jump Game.
3. **Active Play:** Use your device's camera. Our TensorFlow-powered AI detects your real-world jumps and translates them into in-game movement.
4. **Learn & Win:** Words appear on screen with each jump. Reach the goal line before your friends or the CPU to win!

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Deployment | GitHub Pages (MIT Enterprise) |
| Pose Detection | TensorFlow.js + MoveNet SINGLEPOSE_LIGHTNING |
| P2P Video & Data | PeerJS (WebRTC) |
| Room Presence | Supabase Realtime (Presence) |
| Styling | Tailwind CSS |

---

## 💻 Local Development

### Prerequisites
- Node.js 18+
- A Supabase project (for room presence)

### Run Locally
```bash
npm install
npm run dev
```
Open **[https://localhost:3000](https://localhost:3000)** (HTTPS is required for camera access).

### Deployment
To deploy updates to GitHub Pages:
```bash
npm run deploy
```

---

## 👥 Team & Course
MIT 15.785 (Intro to Product Management) · Spring 2026
