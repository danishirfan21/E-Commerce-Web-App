# E-Commerce Web App

A modern, production-ready e-commerce application built with React, TailwindCSS, and Stripe.

## Features

- 🛍️ Product listing with filters and search
- 🛒 Shopping cart with persistent localStorage
- 💳 Stripe payment integration
- 📱 Fully responsive design
- ♿ Accessible (WCAG 2.1 compliant)
- 🎨 Beautiful UI with TailwindCSS
- ⚡ Optimized performance with code splitting
- 🔍 SEO optimized

## Tech Stack

- **Frontend**: React 18, React Router
- **State Management**: Context API
- **Styling**: TailwindCSS
- **Payment**: Stripe
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd e-commerce-web-app
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your Stripe publishable key:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
```

4. Start the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/     # Reusable components
├── context/        # React Context providers
├── hooks/          # Custom React hooks
├── pages/          # Page components
├── services/       # API and external services
└── utils/          # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:3000/api` |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | - |
| `VITE_USE_MOCK_DATA` | Use mock data instead of API | `true` |

## Stripe Integration

To test payments, use Stripe test cards:
- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002

Use any future expiry date and any 3-digit CVV.

## License

MIT
