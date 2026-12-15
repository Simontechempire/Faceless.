
<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=30&pause=1000&color=00FF99&center=true&vCenter=true&width=700&lines=FACELESS+XD;WHATSAPP+%26+TELEGRAM+AUTOMATION;BUG+%26+CYBER+MD+IN+ONE;POWERED+BY+FACELESS" alt="Typing SVG" />
</p>

<p align="center">
  <b>⚡ FACELESS XD ⚡</b><br>
  <i>LEARN MORE ABOUT THE CYBER.MD AND BUG COMMANDS IN ONE</i><br><br>
  <code>CONTROLLED VIA TELEGRAM AND A WEB PAIR</code><br>
  <code>PAIR ANY TIME AND BE CONNECTED TO IT</code>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-FACELESS%20XD-00cc88?style=for-the-badge" />
  <img src="https://img.shields.io/badge/VERSION-2.0.0-00FF99?style=for-the-badge" />
  <img src="https://img.shields.io/badge/NODE.JS-18+-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/WHATSAPP-BOT-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" />
  <img src="https://img.shields.io/badge/TELEGRAM-BOT-0088CC?style=for-the-badge&logo=telegram&logoColor=white" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-yellow?style=for-the-badge" />
</p>

<p align="center">
  <a href="https://github.com/massyharriet979-blip/Faceless-XD-"><img src="https://img.shields.io/github/stars/massyharriet979-blip/Faceless-XD-?style=social" /></a>
  <a href="https://github.com/massyharriet979-blip/Faceless-XD-"><img src="https://img.shields.io/github/forks/massyharriet979-blip/Faceless-XD-?style=social" /></a>
</p>

---

# ⚡ ABOUT THE PROJECT

**Faceless XD** is a powerful messaging automation project built with **JavaScript + Node.js + Baileys**.

It combines **WhatsApp automation, Telegram integration, Bug Commands, Cyber MD tools, group management** and useful bot utilities - all in one bot.

> **Developer:** `Faceless`  
> **Location:** 🇳🇬 Nigeria { NG }  
> **Info Site:** https://faceless-xd-info.onrender.com

---

## ✨ WHY FACELESS XD?

| Feature | Faceless XD |
| --- | --- |
| Multi-Device Pairing | ✅ Web Pair Code |
| WhatsApp + Telegram | ✅ Both Controlled |
| Bug Commands | ✅ Cyber MD + Bug |
| Multi-Session | ✅ Many Numbers, One Bot |
| Group Protection | ✅ Anti-Link, Anti-Bug, Anti-Bot |
| Owner System | ✅ Main Owner + Session Owner + Sudo |

---

## 📂 PROJECT STRUCTURE

```bash
Faceless-XD/
├── index.js
├── package.json
├── config.js
├── README.md
├── .gitignore
├── .env.example
│
├── commands/          # WhatsApp commands
│   ├── ping.js
│   ├── menu.js
│   ├── calculate.js
│   ├── sticker.js
│   └── ...
│
├── lib/               # Core logic
│   ├── sessionManager.js
│   ├── handler.js
│   ├── context.js
│   └── loader.js
│
├── whatsapp/          # WhatsApp features
│   ├── antibug.js
│   ├── antilink.js
│   ├── antibot.js
│   ├── welcome.js
│   └── ...
│
├── telegram/          # Telegram bot
│   ├── bot.js
│   └── commands/
│
├── database/          # Bot data & settings
├── sessions/          # Auth sessions (NEVER PUSH)
└── faceless_sessions/ # Faceless sessions (separate from Minkira)
---

## 🚀 FEATURES

### 📱 WhatsApp
- Multi-device pairing via web
- Multi-session support
- Auto reconnect + keep-alive

### ✈️ Telegram
- Control bot from Telegram
- Telegram commands

### 🛡️ Group Protection
- Anti-Link
- Anti-Bug / Anti-Crash
- Anti-Bot
- Welcome & Goodbye
- Auto group actions

### ⚡ Commands
- Command + alias system
- Menu, Ping, Sticker, Calculate
- Owner-only commands
- Sudo system

### 🎨 Utilities
- Media & utility commands
- AI commands (GROQ)
- Sticker maker, downloader & more

---

## 🛠️ BUILT WITH

<p align="left">
  <img src="https://skillicons.dev/icons?i=nodejs,js,git,github,express" />
</p>

- JavaScript
- http://Node.js
- Baileys (WhatsApp)
- Telegram Bot API
- Express (Web Pair)

---

## 📥 INSTALLATION

### 1. Clone
git clone https://github.com/massyharriet979-blip/Faceless-XD-.git
cd Faceless-XD-
### 2. Install
npm install
### 3. Configure
cp .env.example .env
Edit `.env`:
BOT_NAME=FACELESS X MD
MAIN_OWNER=234807156915
OWNER_NUMBER=234807156915
PREFIX=.
SESSION_DIR=./faceless_sessions
PORT=3001
MODE=public
GROQ_API_KEY=gsk_your_key_here
> ⚠️ *Never put `GROQ_API_KEY` twice in `.env` - it will throw `Duplicate key` error.*

### 4. Start
node index.js
Open: `http://localhost:3001` → Enter number → Get pairing code → Pair

---

## 📁 MAIN FILES EXPLAINED
File	Purpose
`index.js`	Main bot entry point
`package.json`	Project info & dependencies
`config.js`	Bot configuration
`lib/sessionManager.js`	Sessions, pairing, owner check (LID fix)
`lib/handler.js`	Processes messages & commands
`lib/context.js`	Builds message context
`lib/loader.js`	Loads command plugins
`commands/`	WhatsApp command files
`telegram/`	Telegram bot system
`whatsapp/`	WhatsApp automation features
`database/`	Bot data & settings
`sessions/`	Auth session data
---

## 👑 OWNER SYSTEM
Role	Power
**Main Owner**	Controls ALL sessions, can ban anyone
**Session Owner**	Controls ONLY his own paired session
**Sudo**	Added by Session Owner, helper access
**User**	Can use public commands
> Bot will *NEVER* say "you are not my owner" to session owner - LID + JID both checked.

---

## 🔐 SECURITY NOTICE

- Never publish WhatsApp session credentials
- Never upload `.env` files containing secrets
- Keep Telegram bot tokens private
- Check `.gitignore` before pushing
- `sessions/` and `faceless_sessions/` must stay private

---

## 👨‍💻 DEVELOPER

<p align="center">
  <img src="https://img.shields.io/badge/DEVELOPER-FACELESS-00FF99?style=for-the-badge" />
</p>

<p align="center">
  🇳🇬 <b>NIGERIA</b> 🇳🇬<br>
  <b>BRINGING THE WORLD TO A NEW TECHNOLOGY</b>
</p>

---

<p align="center">
  ⚡ <b>Faceless XD — POWERED BY Faceless</b> ⚡<br>
  <i>Built for speed. Built for power. Built by Faceless.</i>
</p>

