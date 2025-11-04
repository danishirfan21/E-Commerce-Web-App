# Setup Instructions

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React & React Router
- TailwindCSS
- Stripe
- Heroicons
- React Helmet Async

### 2. Configure Environment Variables

The `.env` file has been created for you with default values:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
VITE_USE_MOCK_DATA=true
```

**Important**: Replace `pk_test_your_key_here` with your actual Stripe test publishable key if you want to test payments.

Get your Stripe test keys at: https://dashboard.stripe.com/test/apikeys

### 3. Start the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

## Project Structure

```
src/
├── components/        # React components
│   ├── common/       # Reusable UI components
│   ├── layout/       # Layout components (Header, Footer)
│   ├── products/     # Product-related components
│   └── cart/         # Cart and checkout components
├── context/          # React Context for state management
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── services/         # API and external services
├── utils/            # Utility functions and constants
├── App.jsx           # Main app component
├── main.jsx          # App entry point
└── index.css         # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Implemented

✅ Product listing with filters and search
✅ Product details page
✅ Shopping cart with localStorage persistence
✅ Stripe checkout integration (ready for backend)
✅ Responsive design with TailwindCSS
✅ Toast notifications
✅ Loading states and skeletons
✅ SEO optimization
✅ Accessibility features
✅ Error handling
✅ Code splitting and lazy loading

## Using Mock Data

The app is configured to use mock data by default (`VITE_USE_MOCK_DATA=true`).
This allows you to test the app without a backend.

Mock products are defined in `src/services/productService.js`.

## Connecting to a Real Backend

To connect to a real backend API:

1. Set `VITE_USE_MOCK_DATA=false` in `.env`
2. Set `VITE_API_BASE_URL` to your API URL
3. Ensure your backend has these endpoints:
   - `GET /products` - List all products
   - `GET /products/:id` - Get single product
   - `GET /products/category/:category` - Get products by category
   - `POST /payments/create-intent` - Create Stripe payment intent

## Stripe Integration

### Testing Payments

Use these test card numbers:
- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002

Use any future expiry date and any 3-digit CVV.

### Production Setup

For production:
1. Get your live Stripe keys
2. Update environment variables
3. Implement backend payment endpoints
4. Enable webhook handlers for payment events

## Customization

### Colors
Edit `tailwind.config.js` to change the color scheme.

### Logo
Replace the logo in `src/components/layout/Header.jsx`.

### Products
Edit mock products in `src/services/productService.js` or connect to your API.

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Troubleshooting

### Module Not Found Errors

Make sure all dependencies are installed:
```bash
npm install
```

### TailwindCSS Not Working

Ensure `postcss.config.js` and `tailwind.config.js` are in the root directory.

### Stripe Not Loading

Check that your Stripe publishable key is set correctly in `.env`.

## Need Help?

- Check the main README.md for more information
- Review component documentation in source files
- Check console for error messages

## Next Steps

1. **Add More Products**: Edit the mock data or connect to your API
2. **Customize Design**: Modify TailwindCSS classes and colors
3. **Add Features**: Implement user authentication, reviews, wishlists, etc.
4. **Set Up Backend**: Create API endpoints for products and payments
5. **Deploy**: Choose a hosting platform and deploy your app

Happy coding! 🚀
