# Cipher Games - Gaming Marketplace

A modern, high-performance game store/marketplace built with **Svelte**, featuring a dark gaming aesthetic with comprehensive e-commerce and community features.

## 🎮 Features

### Core Features
- 🛒 **Shopping Cart & Checkout** - Full e-commerce flow with payment processing
- 🎯 **Game Store** - Browse and filter thousands of games by genre, price, and rating
- 🔍 **Search & Filtering** - Advanced search with genre and price range filters
- ⭐ **Reviews & Ratings** - Community reviews and star ratings
- 💝 **Wishlist** - Save games for later purchase
- 👤 **User Profiles** - Personal gaming profiles and library management
- 👥 **Social Features** - Friends list and game recommendations
- 📊 **Admin Dashboard** - Manage games, pricing, and analytics

### Technical Features
- ⚡ **Svelte 4** - Highly performant with minimal boilerplate
- 🎨 **Tailwind CSS** - Beautiful dark gaming theme
- 🔥 **Vite** - Lightning-fast build tool
- 🗺️ **SPA Router** - Smooth client-side routing
- 💾 **Svelte Stores** - Reactive state management

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/pandyblaq-source/cipher-games.git
cd cipher-games
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 🏗️ Project Structure

```
cipherGames/
├── src/
│   ├── pages/           # Route pages
│   │   ├── Home.svelte
│   │   ├── Store.svelte
│   │   ├── GameDetails.svelte
│   │   ├── Cart.svelte
│   │   ├── Checkout.svelte
│   │   ├── Profile.svelte
│   │   ├── Wishlist.svelte
│   │   └── AdminDashboard.svelte
│   ├── components/      # Reusable components
│   │   ├── Navigation.svelte
│   │   ├── Footer.svelte
│   │   ├── GameCard.svelte
│   │   ├── FilterPanel.svelte
│   │   └── ReviewSection.svelte
│   ├── stores/         # State management
│   │   ├── store.js    # Game data
│   │   └── auth.js     # User authentication
│   ├── App.svelte      # Root component
│   └── main.js         # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Color Scheme

- **Primary**: #7C3AED (Purple)
- **Secondary**: #1F2937 (Dark Gray)
- **Accent**: #10B981 (Green)
- **Background**: #111827 (Very Dark)

## 🚀 Building for Production

```bash
npm run build
npm run preview
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🔄 State Management

### Game Store (`stores/store.js`)
- Games catalog
- Shopping cart
- Wishlist

### Auth Store (`stores/auth.js`)
- User authentication
- Cart operations
- Wishlist management
- User profile data

## 🎯 Pages Overview

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Landing page with featured games |
| Store | `/store` | Main game store with search & filters |
| Game Details | `/game/:id` | Individual game page with reviews |
| Cart | `/cart` | Shopping cart management |
| Checkout | `/checkout` | Purchase completion |
| Profile | `/profile` | User profile & library |
| Wishlist | `/wishlist` | Saved games |
| Admin Dashboard | `/admin` | Game & analytics management |

## 🔐 Authentication

The project includes mock authentication. For production:
1. Implement JWT tokens
2. Set up backend API
3. Add password hashing
4. Configure OAuth providers

## 🚀 Future Enhancements

- [ ] Real payment processing (Stripe/PayPal)
- [ ] Game streaming integration
- [ ] Multiplayer matchmaking
- [ ] Leaderboards
- [ ] Achievement system
- [ ] User-generated content
- [ ] Advanced analytics
- [ ] AI recommendations

## 📄 License

MIT License © 2026 Cipher Games

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@cipher-games.com or open an issue on GitHub.
