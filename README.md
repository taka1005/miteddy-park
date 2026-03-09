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

- 🪀 **Swings (Jump Game - MVP Feature):** An active racing game where players jump in real life to move their kangaroo avatar across the screen while learning bilingual vocabulary. First to 20 jumps wins!
- 🛝 **Slide Zone (Coming Soon):** Breathing exercises and stretching activities.
- 🏖️ **Sandbox (Coming Soon):** Collaborative drawing and creativity exercises.
- 🪑 **Parent Bench (Coming Soon):** A monitoring dashboard for parents to track activity, calories burned, and words learned.

### 🎮 Current MVP Experience (The Jump Game)

1. **Enter the Park Lobby:** Choose a spot in the park (currently "Swings" is unlocked).
2. **Create/Join a Room:** Enter your name. The platform automatically assigns you to a room with up to 4 players.
3. **Active Play:** Use your device's camera. Our TensorFlow-powered AI detects your real-world jumps and translates them into in-game movement.
4. **Learn & Win:** Words appear on screen with each jump. Reach the goal line (20 jumps) before your friends or the CPU to win!

### 🌍 Multiplayer Architecture
- **P2P Video & Data:** Real-time video and game state sharing powered by PeerJS (WebRTC), ensuring low latency and high privacy.
- **Dynamic Layouts:** Automatically adjusts the UI for Solo play (vs CPU), 1-on-1, or 4-player grid views.
- **Room Presence:** Managed seamlessly in the background (using Supabase Realtime) to match players across different park spots.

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
| HTTPS (local) | Next.js self-signed cert (`--experimental-https`) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Supabase project (for room presence)

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Run Locally

```bash
npm install
npm run dev
```

Open **[https://localhost:3000](https://localhost:3000)** (HTTPS is required for camera access).

> The dev server uses a self-signed certificate. Accept the browser warning to proceed.

### Deployment
To deploy updates to GitHub Pages:
```bash
npm run deploy
```

---

## 📁 Project Structure

```
app/
  page.js          # Landing page
  lobby/page.js    # Park lobby — pick a spot
  play/[roomId]/
    page.js        # Server component wrapper
    PlayClient.js  # Main game component (camera, pose, PeerJS, race logic)
lib/
  supabase.js      # Supabase client
  parkColors.js    # Deterministic color per player name
public/            # Static assets
```

---

## 🔗 Repository

- **GitHub (MIT):** [https://github.mit.edu/taka1005/miteddy-park](https://github.mit.edu/taka1005/miteddy-park)

---

## 👥 Team

MIT 15.785 (Intro to Product Management) · Spring 2026
