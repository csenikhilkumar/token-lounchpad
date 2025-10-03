# 🚀 Token Launchpad

A decentralized application (dApp) built with **React + Solana Web3.js** that allows users to easily **create, launch, and manage tokens** on the Solana blockchain.

---

## ✨ Features
- 🔹 Create and initialize new SPL tokens  
- 🔹 Mint tokens to wallets  
- 🔹 Manage token metadata  
- 🔹 Wallet integration using `@solana/wallet-adapter`  
- 🔹 Simple and intuitive UI  

---

## 🛠 Tech Stack
- **Frontend:** React + Vite  
- **Blockchain:** Solana (`@solana/web3.js`, `@solana/spl-token`)  
- **Wallets:** Phantom, Solflare, etc.  
- **Styling:** TailwindCSS / Inline CSS  

---

## 📂 Project Structure
```
TokenLaunchpad/
│── src/
│   ├── components/
│   │   └── TokenLaunchpad.jsx   # Main token creation logic
│   ├── App.jsx                  # Root component
│   ├── main.jsx                 # Entry point
│   └── styles.css               # Styling
│── package.json
│── vite.config.js
│── README.md
```

---

## ⚡ Installation & Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/token-launchpad.git
   cd token-launchpad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the app**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

---

## 🔑 Usage

1. Connect your **Solana wallet** (Phantom/Solflare).  
2. Enter token details (name, symbol, decimals, supply).  
3. Click **Create Token** to deploy your SPL token.  
4. Mint tokens to any wallet address.  

---

## 🧩 Environment Variables

Create a `.env` file in the root with:  
```
VITE_SOLANA_NETWORK=devnet   # or mainnet-beta
```

---

## 🚧 Future Improvements
- Add token sale/IDO support  
- Analytics dashboard  
- Multi-chain support  
- Smart contract audits  

---

## 🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you’d like to change.

---

## 📜 License
MIT License © 2025