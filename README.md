# GWA Studio - Creative Digital Agency Website

A modern, responsive, and SEO-optimized website for GWA Studio, a creative digital agency specializing in digital marketing, content marketing, logo design, graphic design, and web development.

## Features

- **Fully Responsive Design** - Works on all devices from mobile to desktop
- **SEO Optimized** - Proper meta tags, schema markup, and semantic HTML
- **Modern UI/UX** - Clean, professional design with smooth animations
- **WhatsApp Integration** - Floating contact button for lead generation
- **Portfolio Showcase** - Filterable portfolio section to display work
- **Testimonials** - Client feedback section to build trust
- **Contact Form** - Functional contact form with validation
- **Dark/Light Mode** - Toggle between color schemes

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (jQuery)
- Swiper.js (for sliders)
- Isotope.js (for portfolio filtering)
- FontAwesome (for icons)

## File Structure

```
gwa-studio-website/
│
├── index.html               # Main HTML file
├── README.md               # This file
│
├── css/
│   ├── gwa-studio.css      # Custom styles for GWA Studio
│   ├── css-style.css       # Original template styles
│   ├── css-dark.css        # Dark mode styles
│   └── ...                 # Other CSS files
│
├── js/
│   ├── gwa-studio.js       # Custom JavaScript for GWA Studio
│   └── ...                 # Other JS files
│
├── images/                 # Image assets
│   ├── images-logo.png
│   ├── images-profile2.png
│   └── ...                 # Other images
│
└── favicons/               # Favicon files
```

## Deployment

### GitHub Pages

1. Create a new repository on GitHub
2. Push all files to the repository
3. Go to repository Settings > Pages
4. Select the branch to deploy from (usually main)
5. Your site will be available at `https://[username].github.io/[repository-name]/`

### Netlify

1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop the entire project folder to the deployment area
3. Netlify will automatically deploy your site
4. You'll get a unique URL for your site

### Vercel

1. Sign up at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. Run `vercel` in your project directory
4. Follow the prompts to deploy

## Customization

### Changing Colors

Edit `css/gwa-studio.css` and modify the CSS variables in the `:root` selector:

```css
:root {
  --primary-color: #2563eb;    /* Change primary color */
  --secondary-color: #758BFD;  /* Change secondary color */
  --accent-color: #41B3A3;     /* Change accent color */
  /* ... other variables */
}
```

### Updating WhatsApp Number

Edit `index.html` and find the WhatsApp button:

```html
<a href="https://wa.me/YOURNUMBER" target="_blank" class="whatsapp-float">
  <i class="fab fa-whatsapp"></i>
</a>
```

Replace `YOURNUMBER` with your actual WhatsApp number in international format (e.g., 11234567890).

### Adding/Removing Services

Edit `index.html` and locate the services section. Each service is in a `swiper-slide` div:

```html
<div class="swiper-slide">
  <div class="services-item">
    <!-- Service content -->
  </div>
</div>
```

Add or remove these blocks as needed.

### Updating Portfolio Items

In `index.html`, find the portfolio section. Each item is in a `works-col` div:

```html
<div class="works-col col-xs-12 col-sm-12 col-md-12 col-lg-12 sorting-design">
  <div class="works-item">
    <!-- Portfolio item content -->
  </div>
</div>
```

### Modifying Contact Information

Edit `index.html` and find the contact section:

```html
<div class="numbers-item">
  <div class="icon">
    <i aria-hidden="true" class="far fa-envelope"></i>
  </div>
  <div class="title">
    <span>Email</span>
  </div>
  <div class="lui-text">
    <span><a href="mailto:info@gwa-studio.com">info@gwa-studio.com</a></span>
  </div>
  <!-- ... -->
</div>
```

Update the email addresses, phone numbers, and other contact information as needed.

## SEO Optimization

The website includes:

- Proper meta tags (title, description, keywords)
- Open Graph tags for social media sharing
- Twitter Card tags
- Schema.org structured data
- Semantic HTML structure
- Alt text for all images
- Proper heading hierarchy (H1, H2, H3, etc.)

To further optimize for SEO:

1. Add your actual content and keywords
2. Compress images for faster loading
3. Minify CSS and JavaScript files
4. Add Google Analytics tracking code
5. Submit your sitemap to search engines

## Browser Support

The website is compatible with:

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Android Chrome)

## Support

For any issues or questions, please create an issue on the GitHub repository or contact the development team.

## License

This project is licensed under the MIT License - see the LICENSE file for details.