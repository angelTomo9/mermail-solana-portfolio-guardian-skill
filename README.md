# 📬 Mermail Solana Portfolio Guardian Skill

![License](https://img.shields.io/badge/License-MIT-emerald.svg)
![Mermail](https://img.shields.io/badge/Skill-Mermail%20Framework-indigo.svg)
![Solana](https://img.shields.io/badge/Solana-Mainnet-9945FF.svg)
![Tests](https://img.shields.io/badge/Tests-Passing%20100%25-brightgreen.svg)

An enterprise-ready, modular agent skill built for the **Mermail Agent Framework** to autonomously monitor Solana on-chain wallet health, balances, and trigger encrypted transaction alerts to Mermail mailboxes.

Developed for the **Superteam Earn Mermail Bounty Challenge**.

---

## 🏛️ Architecture

```mermaid
flowchart LR
    A[Mermail Agent Engine] -->|Invokes Skill| B[MermailSolanaGuardianSkill]
    B -->|RPC JSON-RPC| C[Solana Mainnet Validator]
    C -->|Lamports Balance| B
    B -->|Threshold Logic| D{Alert Evaluation}
    D -->|Breach| E[Dispatch Encrypted Mermail Alert]
    D -->|Nominal| F[Healthy Log Registry]
```

---

## 🛠️ How to Test & Integrate

```bash
npm test
```

---

## 👤 Developer Profile
* **Contributor:** `@angelTomo9`
* **Solana Payout Wallet:** `24MgfKcZnbbw2rSPq5ccEQAq1XBHYzAs5HjQqFCHhS41`
