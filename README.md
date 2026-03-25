# Sales Momentum Engine 🚀

A high-fidelity, premium CRM dashboard designed to combat the inertia of standard B2B sales cycles. Built around the psychology of "Loss Aversion," this dashboard visualizes both realized and *at risk* revenue to keep sales teams highly motivated.

## ⚠️ The Problem
In long, complex B2B sales cycles, agents frequently suffer from:
1. **The Inertia of the Middle**: Deals get stuck in the 'Cold' or 'Warm' Pipeline with no clear urgency to close or advance.
2. **Google Form Fatigue**: Gathering lead intelligence is manual, repetitive, and time-consuming, pulling agents away from actually selling.

## 💡 The Solution
1. **The 'Unrealized Earnings Vault' (Loss Aversion)**: Leads have an assigned equity value that grows as they advance (from ₹500 representing a New Lead, up to ₹10,000 for a Won deal). If a lead stays stagnant for over 3 days, it begins to "leak value," alerting the agent via a pulsing amber indicator. Agents fight to protect their pool of unrealized money.
2. **"Magic AI Profiling" (Efficiency)**: By clicking into a lead, agents open an AI Side-Drawer. A "Magic Fill" button simulates an AI parsing raw chats and automatically completing the lead's profile facts, paired with a context-ready WhatsApp nudge to restart the conversation.

## 🛠 The Tech Stack
- **React (Vite)**: Lighting fast frontend scaffolding.
- **Tailwind CSS v3**: Utility-first framework configured with a deep charcoal (`#121212`), electric indigo (`#6366f1`), and emerald (`#10b981`) "Vault" theme.
- **Framer Motion**: Delivering 60fps animations, from the odometer rolling numbers to the Magic Fill staggered input reveals and sorting layout transitions.
- **Vercel**: Plug-and-play global deployment layout.

## 🚀 Running Locally
First, ensure you have Node.js installed, then:
```bash
npm install
npm run dev
```

## 🌐 Deployment (Vercel)
This repository is configured out-of-the-box for [Vercel](https://vercel.com/).
1. Connect this GitHub repository to your Vercel Dashboard.
2. The framework preset is automatically detected as **Vite**.
3. Vercel will install dependencies and execute `npm run build`. 
4. The `vercel.json` ensures smooth SPA routing!
