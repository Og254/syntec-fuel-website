# Syntec Fuel Website

A modern, responsive website for Syntec Fuel showcasing their revolutionary silicon-based hydrogen technology and clean energy solutions. Originally based on the Metafuels website structure but completely transformed for hydrogen economy focus.

## 🚀 Features

### Pages
- **Homepage** - Hero section, company overview, silicon-based hydrogen technology, market statistics
- **About Us** - Company mission, story, journey, and values
- **Meet the Team** - Team member profiles with interactive modal bios
- **Technology** - Silicon-based hydrogen technology page explaining the clean energy process
- **Contact** - Contact form with validation and reCAPTCHA integration
- **Knowledge Base** - Articles with filtering and newsletter signup

### Technical Features
- ✅ Fully responsive design (mobile-first approach)
- ✅ Interactive team member modals with biographical data
- ✅ Contact form with real-time validation
- ✅ Article filtering system
- ✅ Smooth animations and hover effects
- ✅ Cookie consent banner
- ✅ Newsletter signup functionality
- ✅ Google Analytics integration
- ✅ Accessibility features (ARIA labels, skip links)
- ✅ SEO optimization
- ✅ Cross-browser compatibility

### Design & UX
- Modern, clean design matching the original
- Consistent color scheme (#0693e3 primary, #9b51e0 secondary)
- Inter font family for optimal readability
- Smooth scrolling and parallax effects
- Loading states and user feedback
- Mobile navigation with hamburger menu

## 📁 Project Structure

```
syntec-fuel-website/
├── index.html              # Homepage
├── about-us.html           # About Us page
├── meet-the-team.html      # Team page with modals
├── technology.html         # Silicon-based hydrogen technology page
├── contact.html            # Contact form page
├── knowledge-base.html     # Articles and news page
├── test.html              # Test page for verification
├── README.md              # This file
└── assets/
    ├── css/
    │   ├── main.css           # Main stylesheet (2000+ lines)
    │   └── responsive.css     # Responsive design rules
    ├── js/
    │   ├── main.js           # Core JavaScript functionality
    │   ├── team.js           # Team modal functionality
    │   ├── contact.js        # Contact form handling
    │   └── knowledge-base.js # Article filtering
    └── images/
        └── placeholder.txt    # Image requirements list
```

## 🎨 Design System

### Colors
- **Primary Blue**: #0693e3
- **Secondary Purple**: #9b51e0
- **Text Dark**: #333333
- **Text Light**: #666666
- **Background**: #f8f9fa
- **White**: #ffffff

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Breakpoints
- **Large**: max-width: 1200px
- **Medium**: max-width: 992px
- **Small**: max-width: 768px
- **Extra Small**: max-width: 576px

## 🛠️ Setup Instructions

1. **Clone or download** the project files
2. **Add images** to the `assets/images/` directory (see placeholder.txt for requirements)
3. **Configure reCAPTCHA** in contact.html (replace site key)
4. **Update Google Analytics** ID in all HTML files
5. **Test locally** by opening index.html in a web browser

### Required Images
See `assets/images/placeholder.txt` for a complete list of required images including:
- Logo and favicon
- Team member photos
- Process diagrams
- Article images
- Background images

## 🔧 Configuration

### Google Analytics
Update the Google Analytics tracking ID in all HTML files:
```javascript
gtag('config', 'YOUR-GA-TRACKING-ID');
```

### reCAPTCHA
Update the site key in contact.html:
```html
<div class="g-recaptcha" data-sitekey="YOUR-RECAPTCHA-SITE-KEY"></div>
```

### Contact Form
The contact form currently simulates submission. To make it functional:
1. Set up a backend endpoint
2. Update the form action in `assets/js/contact.js`
3. Configure email delivery service

## 📱 Responsive Design

The website is fully responsive with:
- Mobile-first CSS approach
- Flexible grid layouts
- Scalable typography
- Touch-friendly navigation
- Optimized images for different screen sizes

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Skip navigation links
- Keyboard navigation support
- High contrast mode support
- Reduced motion preferences
- Screen reader compatibility

## 🚀 Performance

### Implemented Optimizations
- Lazy loading for images
- Efficient CSS with minimal redundancy
- Debounced scroll and resize handlers
- Optimized JavaScript with event delegation
- Semantic HTML for better parsing
- Preconnect to Google Fonts

### Recommended Optimizations
- Compress and optimize all images
- Minify CSS and JavaScript files
- Enable gzip compression on server
- Use WebP format for images
- Implement service worker for caching
- Use HTTP/2 for better resource loading

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Fallbacks are provided for older browsers where possible.

## 📋 Testing

Open `test.html` in your browser to verify:
- All pages are accessible
- JavaScript functionality works
- Responsive design is working
- All features are implemented

## 🔄 Deployment

1. **Upload files** to your web server
2. **Configure SSL** certificate
3. **Set up CDN** for static assets (optional)
4. **Configure server** for proper MIME types
5. **Test thoroughly** across different devices and browsers

## 📞 Support

For questions or issues with this implementation, please refer to:
- The original Syntec Fuel inspiration: https://syntec-fuel.com/
- HTML5 documentation
- CSS Grid and Flexbox guides
- JavaScript ES6+ documentation

## 📄 License

This website was originally based on the Metafuels website structure but has been completely transformed to showcase Syntec Fuel's silicon-based hydrogen technology and clean energy solutions. All Syntec Fuel content and branding are fictional and created for demonstration purposes.

---

**Note**: This is a static HTML/CSS/JavaScript implementation. For a production website, consider using a modern framework like React, Vue, or Next.js, and implement proper backend services for form handling and content management.
