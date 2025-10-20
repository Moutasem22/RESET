# RESET - It's All About People

A modern, responsive bilingual website for RESET, a training company specializing in intensive 48-hour bootcamp programs designed to transform employee behavior, mindset, and organizational culture.

![RESET Logo](https://page.gensparksite.com/v1/base64_upload/44d51a134c1efcb44ca33d2cdd3d832a)

## 🎯 Project Overview

RESET provides innovative training solutions that go beyond traditional skill development. The company focuses on behavioral transformation through experiential learning, helping organizations tackle common employee challenges such as:

- Lack of commitment and discipline
- Weak teamwork and collaboration
- Resistance to change
- Low motivation and disengagement
- Poor communication skills
- Defensive mindsets
- Limited creativity and innovation

## ✨ Features

### 🌍 Bilingual Support (English & Arabic)
- Seamless language switching with persistent preferences
- Full RTL (Right-to-Left) support for Arabic
- All content dynamically translated
- Language preference saved in localStorage

### 📱 Responsive Design
- Mobile-first approach
- Optimized for all screen sizes (desktop, tablet, mobile)
- Touch-friendly navigation
- Collapsible mobile menu

### 🎨 Modern UI/UX
- Clean, professional design with brand colors
- Smooth scroll navigation
- Animated section reveals on scroll
- Interactive hover effects
- Floating scroll-to-top button

### 🚀 Performance Optimized
- Fast page load times
- Efficient animations using CSS3
- Optimized images
- Minimal JavaScript footprint
- Debounced scroll events

## 📂 Project Structure

```
reset-website/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # All styles with responsive design
├── js/
│   └── main.js            # JavaScript functionality
└── README.md              # Project documentation
```

## 🎨 Design Elements

### Color Palette
- **Primary Orange**: `#ff6b2c` - Brand color, used for CTAs and accents
- **Dark Background**: `#0a0a0a` - Hero and footer sections
- **Light Background**: `#ffffff` - Content sections
- **Text Dark**: `#2c2c2c` - Primary text color
- **Text Light**: `#f5f5f5` - Light text for dark backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold (700-900 weight)
- **Body Text**: Regular (400 weight)
- **Links**: Medium (500-600 weight)

## 📄 Page Sections

### 1. **Hero Section** (`#home`)
- Full-screen landing area
- RESET logo and tagline
- Call-to-action buttons
- Animated background gradient

### 2. **Mission Section** (`#mission`)
- Company mission statement
- Core values and commitment
- Icon-driven design

### 3. **Impact Section** (`#impact`)
- Description of innovative programs
- Expert team credentials
- Visual content layout

### 4. **Introduction Section** (`#introduction`)
- Problem statement
- Solution overview
- Card-based layout

### 5. **Solutions Section** (`#solutions`)
- BootCamp program benefits
- Three key pillars:
  - Behavioral Transformation
  - Team Culture Alignment
  - Measurable Impact on KPIs

### 6. **Challenges Section** (`#challenges`)
- 9 common employee behavioral challenges
- Impact descriptions
- Visual card grid layout

### 7. **Bootcamp Section** (`#bootcamp`)
- BootCamp Edge explanation
- Outdoor training philosophy
- "Empty Your Cup" 48-hour program details
- Target audience characteristics
- Program objectives

### 8. **Contact Section** (`#contact`)
- Contact information (email, phone, location)
- Interactive contact form
- Form validation
- Success/error messaging

### 9. **Footer**
- Quick navigation links
- Social media icons
- Copyright information

## 🔧 Technical Implementation

### Language Management
```javascript
// Automatic language detection and switching
class LanguageManager {
    - Stores preference in localStorage
    - Updates all data-en/data-ar attributes
    - Handles RTL layout switching
    - Smooth transition effects
}
```

### Navigation System
```javascript
class NavigationManager {
    - Smooth scroll to sections
    - Active section highlighting
    - Mobile menu toggle
    - Scroll-based header effects
}
```

### Animation Observer
```javascript
class AnimationObserver {
    - Intersection Observer API
    - Fade-in animations on scroll
    - Performance-optimized
    - Staggered reveals
}
```

### Contact Form
```javascript
class ContactFormManager {
    - Client-side validation
    - Email format verification
    - Success/error notifications
    - Form reset after submission
}
```

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- No build tools required
- No dependencies to install

### Installation
1. Clone or download the project files
2. Open `index.html` in a web browser
3. No server required for basic functionality

### Deployment
To deploy the website:
1. Upload all files to your web hosting service
2. Ensure directory structure is maintained
3. Files can be served from any standard web server

## 🎯 Key Functionalities

### ✅ Currently Implemented Features

1. **Bilingual Interface**
   - Toggle between English and Arabic
   - Persistent language selection
   - Complete content translation

2. **Smooth Navigation**
   - Header menu with smooth scroll
   - Mobile-responsive menu
   - Active section indicators

3. **Contact Form**
   - Input validation
   - Responsive layout
   - Visual feedback

4. **Animations**
   - Scroll-triggered reveals
   - Hover effects
   - Page load animations

5. **Responsive Design**
   - Mobile-first approach
   - Tablet optimization
   - Desktop enhancements

## 🔮 Future Enhancement Recommendations

### Priority 1 (High)
- [ ] Backend integration for contact form
- [ ] Email notification system
- [ ] Database for form submissions
- [ ] Admin panel for content management

### Priority 2 (Medium)
- [ ] Blog/News section
- [ ] Case studies and testimonials
- [ ] Photo gallery from past bootcamps
- [ ] Video testimonials
- [ ] Calendar/booking system

### Priority 3 (Low)
- [ ] Multi-language support (add more languages)
- [ ] Dark mode toggle
- [ ] Advanced analytics integration
- [ ] Live chat support
- [ ] Newsletter subscription

## 📊 Program Details

### "Empty Your Cup" Bootcamp

**Duration**: 48 Hours Continuous

**Location**: Private outdoor settings away from daily distractions

**Objectives**:
1. Transform mindset from individual to collective
2. Enhance teamwork and communication
3. Build leadership confidence
4. Overcome self-imposed limitations
5. Develop self-awareness

**Target Participants**:
- Pioneers seeking to help others
- Individuals open to new experiences
- Those ready to tap into true potential
- People willing to push their limits
- Individuals ready to challenge beliefs
- Those prioritizing raised awareness

## 📞 Contact Information

- **Email**: info@reset-training.com
- **Phone**: +966 XX XXX XXXX
- **Location**: Saudi Arabia
- **Social Media**: Facebook, Twitter, LinkedIn, Instagram

## 🛠️ Maintenance Notes

### Code Structure
- **HTML**: Semantic markup with ARIA labels
- **CSS**: Modular structure with clear sections
- **JavaScript**: Object-oriented with class-based modules

### Performance Optimization
- Lazy loading for animations
- Debounced scroll events
- CSS-based animations (GPU accelerated)
- Minimal DOM manipulation

### Accessibility
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast text
- Alt text for images
- Focus indicators

## 📝 Content Management

To update content:
1. Open `index.html`
2. Locate the section you want to edit
3. Update both `data-en` and `data-ar` attributes for bilingual content
4. Maintain existing HTML structure

Example:
```html
<h2 data-en="Our Mission" data-ar="مهمتنا">Our Mission</h2>
```

## 🎨 Customization Guide

### Changing Brand Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #ff6b2c;    /* Brand orange */
    --secondary-color: #1a1a1a;  /* Dark gray */
    /* ... other colors */
}
```

### Adding New Sections
1. Add HTML section with unique ID
2. Add navigation link to header
3. Include data-en and data-ar attributes
4. Add corresponding CSS in style.css

### Modifying Animations
Adjust animation properties in `css/style.css`:
```css
@keyframes fadeInUp {
    /* Customize animation */
}
```

## 🐛 Known Issues

Currently, there are no known issues. The website has been tested across major browsers and devices.

## 📄 License

© 2024 RESET. All rights reserved.

## 👥 Credits

- **Design & Development**: Created with modern web technologies
- **Fonts**: Inter from Google Fonts
- **Icons**: Font Awesome 6.4.0
- **Images**: Provided by RESET

## 🤝 Support

For questions or support regarding the website, please contact:
- Technical Support: info@reset-training.com
- Program Inquiries: Contact form on website

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready ✅

---

## Quick Reference

### File Paths
- Main page: `/index.html`
- Styles: `/css/style.css`
- Scripts: `/js/main.js`

### Key Technologies
- HTML5
- CSS3 (Flexbox, Grid, Custom Properties)
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Inter)

### Development Tools Recommended
- VS Code with Live Server extension
- Chrome DevTools for debugging
- Responsive design testing tools

---

Built with ❤️ for transforming people and organizations