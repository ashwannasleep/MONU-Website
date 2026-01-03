# MONU Planner Website

The official marketing and compliance website for **MONU Planner**, a personal planning app focused on clarity, structure, and long-term consistency.

This repository contains the public-facing landing page as well as required legal pages for OAuth and App Store submission.

---

## Overview

This website serves three core purposes:

- Present MONU Planner in a clean, professional manner
- Satisfy Google OAuth and App Store compliance requirements
- Provide a lightweight, fast-loading web presence that complements the app

The implementation is intentionally simple, static, and dependency-free.

---

## What’s Included

- **Landing Page** (`index.html`)  
  Introduces MONU Planner, its value proposition, and download options.

- **Privacy Policy** (`privacy.html`)  
  Required for Google OAuth verification and App Store approval.

- **Terms of Service** (`terms.html`)  
  Covers usage terms and legal protections.

- **Responsive Design**  
  Optimized for desktop, tablet, and mobile devices.

---

## File Structure

monu-website/
- index.html          # Main landing page
- privacy.html        # Privacy policy
- terms.html          # Terms of service
- style.css           # Stylesheet
- script.js           # Lightweight interactivity
- README.md           # Project documentation

---

## Design Notes

- Clean, minimal visual language aligned with the MONU app
- Responsive layout using modern CSS
- Subtle transitions focused on clarity, not decoration
- Semantic HTML for accessibility and SEO
- Optimized for fast load times

---

## Customization

### Branding and Colors

The primary brand color is defined as `#6366f1` (indigo).  
You can update this in `style.css` via the CSS variables at the top of the file.

### Content

- Update feature descriptions directly in `index.html`
- Modify copy to reflect product updates or positioning changes
- Adjust footer contact information as needed

### App Store Link

Once published, replace the placeholder App Store URL in `index.html` with the live listing.

---

## Deployment

### GitHub Pages

1. Create a public GitHub repository
2. Upload the contents of this project
3. Go to **Settings → Pages**
4. Select the `main` branch as the source
5. The site will be available at  
   https://username.github.io/repository-name

### Custom Domain

1. Upload the files to your hosting provider
2. Point the domain (e.g. monu-planner.com) to the hosting service
3. Enable HTTPS

### Netlify or Vercel

1. Deploy the project directory as a static site
2. Use default build settings
3. Optionally attach a custom domain

---

## Google OAuth Compliance

This site provides the required URLs for Google OAuth verification:

- **Application Home Page**  
  https://www.monu-planner.com/

- **Privacy Policy**  
  https://www.monu-planner.com/privacy.html

- **Terms of Service**  
  https://www.monu-planner.com/terms.html

---

## App Store Compliance

This website satisfies common App Store submission requirements:

- Public landing page
- Privacy Policy
- Terms of Service
- Clear product description
- Contact information

---

## Next Steps

- Deploy the website to your preferred hosting provider
- Register URLs in Google OAuth configuration
- Update copy as the product evolves
- Add the App Store link when available

---

## Support

For questions or updates related to this website:

- Email: support@monu-planner.com
- Website: https://www.monu-planner.com

---

Built as a stable, compliant, and intentionally minimal web presence for MONU Planner.
