# Nexus AI Corporate Website

A modern, professional, and fully responsive multi-page website for Nexus AI - an artificial intelligence company.

## Website Structure

### Pages

1. **index.html** - Homepage
   - Hero section with headline and CTA buttons
   - Platform features overview
   - Research and innovation section
   - Safety-first principles
   - Blog preview section
   - Professional footer

2. **platform.html** - Platform Details
   - Comprehensive platform overview
   - Core features and capabilities
   - Architecture information
   - Use cases
   - Getting started guide

3. **research.html** - Research & Innovation
   - Research mission and goals
   - Key research areas
   - Latest findings
   - Publications and open source contributions
   - Partnership opportunities

4. **safety.html** - Safety & Responsibility
   - Safety-first engineering principles
   - Reliability and robustness
   - Secure infrastructure details
   - Responsible deployment guidance
   - Continuous improvement commitment

5. **company.html** - Company Information
   - Company overview
   - Mission and vision statements
   - Company details (industry, founding, etc.)
   - Core values
   - Team and talent information
   - Strategic partnerships

6. **blog.html** - Blog & Updates
   - Multiple blog posts with categories
   - Recent announcements
   - Technology insights
   - Research updates
   - Community news

7. **contact.html** - Contact & Support
   - Contact form
   - Email and communication channels
   - Office hours and response times
   - Quick links to resources
   - Support categories

8. **login.html** - Sign In
   - Email and password login form
   - Remember me option
   - Forgot password link
   - Sign up option
   - Form validation

## Design Features

### Color Scheme
- **Primary Background**: #0B0B0F (Dark)
- **Secondary Background**: #1A1A24
- **Primary Text**: #FFFFFF (White)
- **Secondary Text**: #B0B0B8 (Gray)
- **Accent Color**: #00C2FF (Cyan/Blue)
- **Hover Accent**: #00E5FF
- **Border Color**: #2A2A35

### Typography
- Font Family: System fonts (SF Pro Display, Inter, Segoe UI)
- Large headings with letter-spacing for modern feel
- Readable body text with proper contrast

### Interactive Features
- **Sticky Navigation Bar** with glassmorphism effect
- **Responsive Design** for desktop, tablet, and mobile
- **Smooth Animations** on scroll and hover
- **Feature Cards** with hover effects and transforms
- **Blog Cards** with category tags and metadata
- **Hamburger Menu** for mobile navigation
- **Form Validation** for contact and login forms
- **Smooth Scrolling** for anchor links

### Responsive Breakpoints
- Desktop: 1400px max-width
- Tablet: 768px and below
- Mobile: 480px and below

## Technical Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations and gradients
- **JavaScript** - Interactive features and form handling

### Styling Approach
- CSS Custom Properties (Variables) for easy theme customization
- Flexbox and Grid for responsive layout
- Media queries for mobile optimization
- Glassmorphism effects with backdrop filters
- Gradient text and backgrounds
- Smooth transitions and animations

## Features

### Navigation
- Sticky header with logo and nav links
- Mobile hamburger menu with smooth animations
- Active page indicators
- Smooth scroll behavior

### Hero Section
- Large, impactful headline
- Descriptive subtext
- Dual CTA buttons (primary and secondary)
- Animated background elements

### Feature Grid
- Responsive card layout
- Icon, title, and description
- Hover effects and transforms
- Works on all screen sizes

### Blog Section
- Multi-column card layout
- Category tags
- Metadata (date, author info)
- Read more links with arrow animation

### Contact & Forms
- Beautiful form design with focus states
- Input validation
- Success feedback
- Responsive form layout

### Footer
- Multi-column layout
- Organized links
- Copyright information
- Legal links

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

### Local Development
1. Clone or download the website files
2. Open `index.html` in a modern web browser
3. No build process or dependencies required
4. All files are self-contained and ready to use

### Deployment
The website is production-ready and can be deployed to any static hosting:
- **Netlify**: Drag and drop the folder
- **GitHub Pages**: Push to a repository
- **Traditional Hosting**: Upload files via FTP
- **Cloud Services**: AWS S3, Azure Static Web Apps, Google Cloud Storage

### GitHub Pages Deployment
This repository includes a GitHub Actions workflow that deploys the site from the `main` branch.

1. Push changes to `main`.
2. In GitHub, open the repository settings and set Pages to use GitHub Actions if needed.
3. The workflow publishes the site from the repository root, so `index.html` is served as the home page.

### File Structure
```
nexus-ai-website/
├── index.html          # Homepage
├── platform.html       # Platform page
├── research.html       # Research page
├── safety.html         # Safety page
├── company.html        # Company page
├── blog.html           # Blog page
├── contact.html        # Contact page
├── login.html          # Login page
├── styles.css          # Global styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary-bg: #0B0B0F;
  --accent-color: #00C2FF;
  /* ... other variables ... */
}
```

### Update Content
Simply edit the HTML files with your specific content for:
- Company information
- Features and capabilities
- Blog posts
- Contact details

### Add Analytics
Insert your analytics code in the `<head>` of each HTML file or in `script.js`

### SEO Optimization
Update meta tags in each HTML file:
- `<title>` - Page title
- `<meta name="description">` - Page description
- `<meta name="viewport">` - Already configured

## Performance

### Optimizations
- Minimal CSS and JavaScript
- No external dependencies required
- Efficient CSS animations using transform and opacity
- Lazy loading ready for images
- Fast load times
- Mobile-first responsive design

### Best Practices
- Semantic HTML structure
- ARIA labels for accessibility
- Keyboard navigation support
- Print-friendly styles
- Proper heading hierarchy

## Future Enhancements

Optional additions:
- Dark/light theme toggle
- Language localization
- Search functionality
- Newsletter signup
- Customer testimonials
- Pricing table
- Documentation/API reference
- Live chat support
- Video content

## Support & Maintenance

This is a static website with no backend requirements. For changes or updates:
1. Edit the relevant HTML file
2. Update `styles.css` for styling changes
3. Modify `script.js` for interactive features
4. Test in multiple browsers
5. Deploy to your hosting

## License

This website template is provided as-is for the Nexus AI company.

---

**Website Version**: 1.0  
**Last Updated**: February 18, 2026  
**Status**: Production Ready
