# 🛍️ Zaptro - Full-Stack E-Commerce Platform

A modern, responsive, and feature-rich e-commerce application built with React + Vite. Zaptro provides a seamless shopping experience with advanced filtering, cart management, real-time location detection, and secure checkout.

## 🌟 Key Features

### 📱 **Responsive Design**
- Fully mobile-optimized interface
- Tablet and desktop support
- Touch-friendly navigation
- Progressive enhancement

### 🛒 **Smart Shopping**
- Real-time product search
- Multi-criteria filtering (Category, Brand, Price)
- Dynamic pagination (8 products per page)
- Add/Remove items from cart
- Quantity adjustments with + and - buttons

### 📍 **Location Services**
- GPS-based location detection
- Automatic address population
- Reverse geocoding using OpenStreetMap API
- Manual address entry option

### 💳 **Checkout & Payment**
- Delivery information form
- Bill breakdown with itemized charges
- Promo code support (save10 = 10%, save20 = 20%)
- Free delivery on all orders
- Order summary before checkout

### 🔐 **Authentication**
- Secure Clerk authentication
- Social login support
- Protected cart routes
- User profile management

### 🎨 **Modern UI/UX**
- Toast notifications for user actions
- Smooth animations and transitions
- Professional color scheme (Red & White)
- Loading states and error handling
- Empty cart messaging with CTA

## 🛠️ Technology Stack

### Frontend
- **React 19** - UI library
- **Vite 7** - Build tool & dev server
- **Tailwind CSS** - Utility-first styling
- **React Router v7** - Client-side routing
- **Axios** - HTTP client

### Libraries & Tools
- **Clerk** - Authentication & user management
- **Lucide React** - Modern icon library
- **React Icons** - Icon collection
- **React Toastify** - Toast notifications
- **React Slick** - Carousel component
- **Lottie React** - Animation library
- **ESLint** - Code quality

### APIs & Services
- **Fake Store API** - Product data
- **OpenStreetMap Nominatim** - Location services

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Step 1: Clone & Install
```bash
cd ecommerce
npm install
```

### Step 2: Environment Setup
Create `.env.local` file:
```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
```

Get your Clerk key from [clerk.com](https://clerk.com)

### Step 3: Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

## 📂 Project Structure

```
ecommerce/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx       # Navigation with cart
│   │   ├── ProductCard.jsx  # Product display card
│   │   ├── FilterSection.jsx # Filtering options
│   │   ├── Pagination.jsx   # Page navigation
│   │   └── ...
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   ├── SingleProduct.jsx
│   │   └── ...
│   ├── context/             # State management
│   │   ├── DataContext.jsx  # Product data
│   │   └── CartContext.jsx  # Cart state
│   ├── assets/              # Images, icons, animations
│   ├── App.jsx              # Main app component
│   └── main.jsx             # React entry point
├── public/                  # Static files
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎯 Core Functionality

### Product Management
- Fetch from Fake Store API
- Real-time search filtering
- Category-based filtering
- Brand and price range filters
- Product details view
- Related products suggestion

### Cart System
- Add/remove items
- Quantity management
- LocalStorage persistence
- Auto-save on changes
- Total price calculation
- Bulk operations

### Checkout Flow
1. Add products to cart
2. Review cart items
3. Enter/auto-fill delivery info
4. Apply promo code (optional)
5. Review bill summary
6. Proceed to checkout

### Location Detection
```
Browser Geolocation → Get Latitude/Longitude
                    ↓
OpenStreetMap API → Reverse Geocoding
                    ↓
Extract Address Details → Auto-fill Form
```

## 🚀 Performance Features

- **Lazy Loading** - Components load on demand
- **Code Splitting** - Optimized bundle size
- **Image Optimization** - Responsive images
- **Caching** - Browser and server caching
- **Debouncing** - Search optimization

## 📊 State Management Flow

```
App.jsx (Location & Cart)
  ├── DataContext (Product Data)
  ├── CartContext (Cart Items)
  └── Components (Display & Interaction)
```

## 🎨 UI Components

| Component | Purpose |
|-----------|---------|
| **Navbar** | Header with logo, location, cart, auth |
| **ProductCard** | Individual product display |
| **FilterSection** | Search & filtering options |
| **Pagination** | Page navigation |
| **Cart** | Cart review & checkout |
| **Footer** | Site footer |

## 💡 Key Innovations

1. **Smart Location Detection** - One-click address auto-fill
2. **Toast Notifications** - User feedback on actions
3. **Promo System** - Discount code support
4. **Responsive Navbar** - Cart counter with badge
5. **Error Handling** - Graceful error messages
6. **Performance** - Optimized re-renders

## 📋 Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Order tracking system
- [ ] User reviews & ratings
- [ ] Wishlist functionality
- [ ] Product recommendations
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Email notifications

## 🔍 Testing

```bash
# Check for errors
npm run lint

# Build for production
npm run build
```

## 📄 License

This project is open source and available for portfolio use.

## 👨‍💻 Author

**Akshat Rajput**
- GitHub: [your-github]
- Portfolio: [your-portfolio]
- Email: your-email@example.com

## 🤝 Contributing

Feel free to fork, improve, and submit pull requests!

---

### ⭐ Key Achievements

✅ Full e-commerce functionality
✅ Real-time search & filtering
✅ GPS location detection
✅ Secure authentication
✅ Modern responsive design
✅ Professional code structure
✅ Production-ready application

**Ready for portfolio & resume! 🎉**
