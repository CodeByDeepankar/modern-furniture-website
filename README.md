# ModernFurnish - Premium Furniture E-Commerce Website

A modern, responsive furniture e-commerce website built with HTML, CSS, and JavaScript.

![ModernFurnish Preview](https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800)

## Features

- 🎨 **Modern Design** - Clean, contemporary aesthetic with smooth visuals
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🛒 **Shopping Cart** - Fully functional cart with add/remove/quantity controls
- 🏷️ **Product Categories** - Living Room, Bedroom, Dining, Office
- ✨ **Smooth Animations** - Polished transitions and micro-interactions
- 🔍 **Product Filtering** - Filter by category with one click
- ⭐ **Product Ratings** - Star ratings and review counts

## Project Structure

```
furniture-website/
├── index.html      # Main HTML file
├── styles.css       # Complete styling with CSS variables
├── script.js        # JavaScript functionality
├── vercel.json      # Vercel deployment configuration
├── package.json     # NPM package configuration
├── .gitignore       # Git ignore rules
└── README.md        # This file
```

## Getting Started

### Local Development

Simply open `index.html` in your browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

### Deployment to Vercel

#### Option 1: Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   cd furniture-website
   vercel --prod
   ```

#### Option 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Deploy!

#### Option 3: GitHub + Vercel Integration

1. Push to GitHub:
   ```bash
   # Create GitHub repository first at https://github.com/new
   git remote add origin https://github.com/YOUR_USERNAME/modern-furniture-website.git
   git push -u origin master
   ```

2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import from GitHub
5. Done!

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2d3436;
    --secondary-color: #636e72;
    --accent-color: #e17055;
    /* ... */
}
```

### Products

Edit the `products` array in `script.js`:

```javascript
const products = [
    {
        id: 1,
        name: "Your Product Name",
        category: "living-room", // living-room, bedroom, dining, office
        price: 999,
        originalPrice: 1299, // optional
        image: "https://your-image-url.jpg",
        badge: "Sale", // optional
        rating: 4.5,
        reviews: 123
    },
    // ... more products
];
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern CSS with variables, flexbox, grid
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Unsplash** - Stock images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE 11 (partial)

## License

MIT License - feel free to use for personal or commercial projects.

---

Built with ❤️ by ModernFurnish
