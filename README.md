<div align="center">
  <img src="public/readme/ProtiPay%20Two-Tone%20Logo.png" alt="ProtiPay" width="260" />

  **Everyday business activity, made easier to understand.**

  A financial management concept for small businesses and merchants in Bangladesh.
</div>

---

## 📖 Contents

- [Project overview](#-project-overview)
- [Product preview](#product-preview)
- [Features](#-features)
- [Technology](#-technology)
- [System architecture](#-system-architecture)
- [Try the prototype](#-try-the-prototype)
- [AI, APIs, and libraries](#-ai-apis-and-libraries)
- [AI tools and contributors](#ai-tools-and-contributors)
- [Project structure](#-project-structure)
- [Prototype limits](#-prototype-limits)

## 💡 Project overview

ProtiPay is a prototype for helping small shops keep track of their business activity. It brings QR payment records, cash sales, expenses, and simple reports into one place.

The idea is to help merchants build a clear business history, then choose whether to share a financial profile with a partner institution. The website also explains how the service could work for merchants, banks, and other financial partners.

The interface supports **English and বাংলা (Bangla)** and is designed to work on desktop and mobile screens.

> **Try it online:** [proti-pay.vercel.app](https://proti-pay.vercel.app/)

<a id="product-preview"></a>

## 🖼️ Product preview

### Landing Page

![ProtiPay landing page](public/readme/Screenshot%202026-12-04%20at%208.22.32%E2%80%AFPM.png)

[//]: # (<table>)

[//]: # (  <tr>)

[//]: # (    <td align="center" width="50%">)

[//]: # (      <img src="public/readme/Screenshot%202026-12-04%20at%208.22.42%E2%80%AFPM.png" alt="How ProtiPay works: record sales, build a financial passport, and get financial access" width="100%" />)

[//]: # (      <br /><strong>How it works</strong>)

[//]: # (    </td>)

[//]: # (    <td align="center" width="50%">)

[//]: # (      <img src="public/readme/Screenshot%202026-12-04%20at%208.22.55%E2%80%AFPM.png" alt="ProtiPay pricing for small merchants, larger merchants, and financial partners" width="100%" />)

[//]: # (      <br /><strong>Pricing </strong>)

[//]: # (    </td>)

[//]: # (  </tr>)

[//]: # (</table>)

### Merchant app

<table>
  <tr>
    <td align="center" width="50%">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.27.23%E2%80%AFPM.png" alt="ProtiPay merchant home screen in English" width="100%" />
      <br /><strong>Merchant home</strong>
    </td>
    <td align="center" width="50%">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.32.00%E2%80%AFPM.png" alt="ProtiPay merchant home screen in Bangla" width="100%" />
      <br /><strong>Bangla interface</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.27.41%E2%80%AFPM.png" alt="Form for recording a cash sale or expense" width="100%" />
      <br /><strong>Record a sale or expense</strong>
    </td>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.28.11%E2%80%AFPM.png" alt="Demo QR payment screen with a simulated payment action" width="100%" />
      <br /><strong>QR payment </strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.29.21%E2%80%AFPM.png" alt="Sales chart and recent merchant transactions" width="100%" />
      <br /><strong>Sales and transactions</strong>
    </td>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.29.03%E2%80%AFPM.png" alt="More merchant tools, including statements, store details, and demo reset" width="100%" />
      <br /><strong>More tools</strong>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.29.57%E2%80%AFPM.png" alt="Demo AI assistant prompt for a business question" width="100%" />
      <br /><strong>Ask a business question</strong>
    </td>
    <td align="center">
      <img src="public/readme/Screenshot%202026-12-04%20at%208.30.28%E2%80%AFPM.png" alt="Sample generated sales analysis with a chart and recommendation" width="100%" />
      <br /><strong>AI analysis</strong>
    </td>
  </tr>
</table>

[//]: # (<div align="center">)

[//]: # (  <img src="public/readme/Screenshot%202026-12-04%20at%208.31.02%E2%80%AFPM.png" alt="Financial Passport with a business profile and monthly activity summary" width="720" />)

[//]: # (  <br /><strong>Financial Passport</strong>)

[//]: # (</div>)

## ✨ Features

- **Payment and sales overview:** View sample QR payments, cash sales, and supplier expenses.
- **Transaction history:** Browse activity and review totals by date range.
- **QR payment concept:** Preview a merchant QR screen and simulate a customer payment.
- **Business insights:** View sample charts and generated recommendations.
- **Financial Passport:** Review a sample business profile and decide whether to share it.
- **English and Bangla:** Switch the interface language.
- **Responsive interface:** Use the prototype on a phone, tablet, or desktop.
- **Merchant and partner information:** Explore the public product, features, and pricing pages.

## 🧰 Technology

### Used in this prototype

| Area | Technology |
| :--- | :--- |
| Web application | Next.js 16, React 19, and TypeScript 6 |
| Styling | Tailwind CSS 4 |
| UI components | Radix UI primitives and Lucide icons |
| Development | pnpm |
| Hosting | Vercel |

### Planned production architecture

The following tools describe a possible production direction. They are **not currently connected** to this frontend prototype.

| Area | Planned technology |
| :--- | :--- |
| Mobile app, if needed | React Native and Expo |
| API and AI orchestration | Node.js, Fastify, and TypeScript |
| Financial data | PostgreSQL and Prisma |
| Background processing | Redis and BullMQ |
| Private documents | Cloudflare R2 |
| AI provider | One LLM provider through a replaceable Node.js adapter |
| Deployment | Docker with Coolify or a managed hosting service |

## 🏗️ System architecture

The diagram below shows a **proposed production architecture**, not the current prototype. The deployed app is currently a frontend demo that uses sample data in the browser.

```mermaid
flowchart TD
    M["Merchant"] --> W["Web app<br/>Next.js + TypeScript"]
    M -. "optional mobile app" .-> X["Mobile app<br/>React Native + Expo"]
    W --> API["API and orchestration<br/>Node.js + Fastify + TypeScript"]
    X -. "when available" .-> API

    API --> DB["Financial data<br/>PostgreSQL + Prisma"]
    API --> Q["Background jobs<br/>Redis + BullMQ"]
    API --> DOCS["Private documents<br/>Cloudflare R2"]
    Q --> AI["Replaceable AI adapter"]
    AI --> LLM["One LLM provider<br/>OpenAI Responses API"]

    DB --> APP["Merchant features<br/>Payments · Ledger · Reports"]
    LLM --> INSIGHTS["Business insights"]
    DB --> PASS["Financial Passport"]
    PASS -->|"merchant-approved sharing"| PARTNER["Partner institutions"]

    APP --> W
    INSIGHTS --> W
    PASS --> W
```

The API would handle business data and AI requests. PostgreSQL would store financial records, while Redis and BullMQ would run background work. Private documents would be stored separately. Merchants would control whether they share their Financial Passport with a partner institution.

## 🚀 Try the prototype

### Use the live demo

Open [proti-pay.vercel.app](https://proti-pay.vercel.app/). Choose **Dashboard** or open the [demo login page](https://proti-pay.vercel.app/login). The demo credentials are filled in for you:

```text
Email:    merchant@protipay.com
Password: protipay123
```

These are public prototype credentials, not a real account. The login form does not provide production authentication.

### Run it locally

**You need:** Node.js and pnpm.

```bash
# Clone the repository
git clone https://github.com/Siratul804/ProtiPay.git
cd ProtiPay

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No API keys or environment variables are needed for the current prototype.

To check the project locally:

```bash
pnpm lint
pnpm build
```

### Main pages

| Path | Page |
| :--- | :--- |
| `/` | Product landing page |
| `/login` | Demo sign-in page |
| `/dashboard` | Merchant home and sales overview |
| `/payments` | Payment and transaction history |
| `/insights` | Business charts and sample analysis |
| `/profile` | Merchant details and Financial Passport |

## 🤖 AI, APIs, and libraries

The current dashboard uses local sample data. Its business analysis is generated by demo logic in the frontend; it does **not** make a live AI request.

For a future AI integration, the planned approach is:

- **Provider:** OpenAI API.
- **Node.js library:** The official [OpenAI Node.js SDK](https://github.com/openai/openai-node).
- **API:** OpenAI [Responses API](https://developers.openai.com/api/docs/quickstart).
- **Integration boundary:** Call the provider from the Node.js API through a replaceable adapter. Keep API keys on the server and never expose them in browser code.

No OpenAI SDK or API key is required to run this prototype. The QR screen is also a visual demo: its QR-style graphic is not a scannable payment code, and simulated payments do not move money.

<a id="ai-tools-and-contributors"></a>

## 🤝 AI tools and contributors

The team used AI tools to support coding and image creation.

| Activity | Team member | AI tool |
| :--- | :--- | :--- |
| Coding | [@siratul804](https://github.com/siratul804) | GitHub Copilot |
| Coding | [@yunuszoro46-sketch](https://github.com/yunuszoro46-sketch) | Claude |
| Coding | [@AsTeriaa09](https://github.com/AsTeriaa09) | Antigravity |
| Image creation | — | ChatGPT |

## 🗂️ Project structure

```text
ProtiPay/
├── app/
│   ├── (dashboard)/       # Dashboard, payments, insights, and profile pages
│   ├── login/             # Demo sign-in page
│   └── page.tsx           # Public landing page
├── components/
│   ├── dashboard/         # Merchant dashboard, views, and dialogs
│   ├── i18n/              # Language selection and translations
│   ├── layout/            # Navigation and footer
│   ├── sections/          # Landing page sections
│   └── ui/                # Shared interface components
├── lib/
│   ├── constants/         # Sample data and content
│   ├── dashboard/         # Demo analytics, exports, and local data helpers
│   └── i18n/              # English and Bangla messages
├── public/readme/         # Product preview images
└── README.md
```

## ⚠️ Prototype limits

ProtiPay is a product prototype. It is not a payment service or a source of financial advice.

- Dashboard activity is sample data. Changes are saved in the browser for the demo.
- Simulated QR payments do not connect to a payment provider or transfer funds.
- The AI assistant uses sample analysis and is not connected to OpenAI.
- Financial institution sharing, loan offers, settlement, and account security are interface concepts. They are not live integrations.
- Pricing and loan figures shown in the interface are examples, not financial offers.

---

<div align="center">
  <sub>ProtiPay · A financial tools prototype for small businesses</sub>
</div>
