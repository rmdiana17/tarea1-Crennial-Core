# CrenialCore - Landing Page

## Overview

CrenialCore is a modern, responsive landing page for pediatric medical care specializing in plagiocephaly treatment. The site is built with vanilla HTML, CSS, and JavaScript using Bootstrap 5 for responsive design.

**Live Site:** [GitHub Pages URL will be here]

## Features

✅ **100% Static Content** - No backend or database required  
✅ **Fully Responsive** - Mobile-friendly design (mobile-first approach)  
✅ **Fast Performance** - Optimized for speed and accessibility  
✅ **Clean Code** - Well-organized, maintainable HTML/CSS/JavaScript  
✅ **Bootstrap 5** - Modern CSS framework for responsive layouts  
✅ **Font Awesome Icons** - Beautiful icon library  
✅ **Google Fonts** - Professional typography (Poppins, Lato)  
✅ **External Images** - CDN-hosted images from Unsplash, Pexels, Pixabay  
✅ **Form Validation** - Client-side validation with Bootstrap  
✅ **Smooth Animations** - Fade-in effects and hover transitions  

## Project Structure

```
crennial-core/
├── index.html              # Main landing page
├── css/
│   └── style.css           # Custom styles & responsive design
├── js/
│   └── script.js           # Interactive features & form handling
├── data/
│   ├── products.json       # Product/service data
│   ├── testimonials.json   # Customer testimonials
│   └── services.json       # Service information & stats
├── .gitignore              # Git ignore file
├── README.md               # This file
└── package.json            # Project metadata
```

## Sections

1. **Header/Navbar** - Sticky navigation with smooth scroll links
2. **Hero Section** - Eye-catching introduction with CTA buttons
3. **Understanding Section** - Educational cards about plagiocephaly & metrics
4. **Care Collection** - Showcase of services/products with images from external URLs
5. **Patient Success** - Statistics showing success rates and customer satisfaction
6. **Testimonials** - Real customer reviews with ratings
7. **Contact Form** - Lead generation form with validation
8. **Footer** - Navigation links, contact info, and social links

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations and responsive design
- **JavaScript (Vanilla)** - No frameworks, pure JavaScript
- **Bootstrap 5** - CSS framework via CDN
- **Font Awesome 6.4** - Icon library via CDN
- **Google Fonts** - Typography via CDN

## Installation & Local Development

### Option 1: Using Python HTTP Server (Recommended)
```bash
# Navigate to the project folder
cd crennial-core

# Start a simple HTTP server
python -m http.server 8000
# OR for Python 2
python -m SimpleHTTPServer 8000

# Open browser
http://localhost:8000
```

### Option 2: Using Node.js HTTP Server
```bash
# Install http-server globally (if not already)
npm install -g http-server

# Navigate to project
cd crennial-core

# Start server
http-server

# Open browser
http://localhost:8080
```

### Option 3: Open Directly in Browser
Simply open `index.html` in your browser. Note: External images will load fine, but form submissions won't work as expected without a local server.

## Customization

### Change Colors
Edit `:root` variables in `css/style.css`:
```css
:root {
    --primary-brown: #8B5A3C;
    --secondary-brown: #A0644E;
    --teal: #2C6E7F;
    /* ... other colors */
}
```

### Update Content
Edit the JSON files in the `data/` folder:
- `products.json` - Add/edit services
- `testimonials.json` - Add customer reviews
- `services.json` - Update stats and info

### Change Images
Replace image URLs in JSON files with your own or from:
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)
- [Pixabay](https://pixabay.com)

## Deployment

### Deploy to GitHub Pages

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/crennial-core.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select "Deploy from a branch"
   - Choose "main" branch and root folder
   - Click Save

3. **Access Your Site**
   Your site will be live at: `https://yourusername.github.io/crennial-core/`

### Deploy to Other Platforms

- **Netlify**: Drag and drop the folder into Netlify
- **Vercel**: Connect GitHub repo to Vercel
- **Firebase**: Use Firebase Hosting CLI
- **AWS S3**: Upload files to S3 bucket

## Features Breakdown

### Navbar
- Fixed/sticky on scroll
- Mobile hamburger menu
- Smooth scroll to sections
- Active link highlighting

### Hero Section
- Gradient background
- Responsive image
- CTA buttons
- Fade-in animations

### Product Cards
- Hover effects (lift & shadow)
- Image zoom on hover
- External images with lazy loading
- Bootstrap grid layout

### Testimonials
- Avatar images (circular)
- Star ratings
- Responsive grid
- Quote styling

### Forms
- Bootstrap validation
- Required field checking
- Email validation
- Success messages
- Responsive on mobile

### Footer
- Multiple columns
- Link sections
- Contact information
- Copyright notice

## Performance Optimization

- ✅ Lazy loading images with `loading="lazy"` attribute
- ✅ Minified CSS and JS (can use tools like UglifyJS, CSSNano)
- ✅ CDN-hosted Bootstrap, Font Awesome, Google Fonts
- ✅ External images don't bloat the repo
- ✅ Optimized animations using CSS transforms
- ✅ Semantic HTML for better SEO

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML5 markup
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators on interactive elements
- Alt text on images
- Color contrast meets WCAG AA standards

## Future Enhancements

- [ ] Add newsletter signup integration
- [ ] Implement blog section
- [ ] Add appointment booking system (backend needed)
- [ ] Integrate email notifications
- [ ] Add SEO meta tags optimization
- [ ] Implement analytics tracking
- [ ] Add multi-language support
- [ ] Implement user testimonials upload

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please create an issue in the GitHub repository or contact the development team.

## Credits

- **Design**: Based on CrenialCore brand guidelines
- **Icons**: Font Awesome
- **Fonts**: Google Fonts
- **Framework**: Bootstrap 5
- **Images**: Unsplash, Pexels, Pixabay

---

**Last Updated**: April 2026  
**Version**: 1.0.0
