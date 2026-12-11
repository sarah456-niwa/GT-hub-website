# Global TechHub React Website

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite, usually http://localhost:5173.

## Build for deployment
```bash
npm run build
npm run preview
```

## Before presenting or publishing
- Replace `public/logo.webp` if you have a higher-resolution transparent logo.
- Update the sample email, phone number and WhatsApp number in `src/components/Layout.jsx` and `src/pages/Contact.jsx`.
- Replace sample portfolio project descriptions and visual placeholders with approved screenshots.
- The request form is frontend-only and does not send or save submissions. Connect an API, email service or backend before using it with real customers.
- Update social media links in the footer.
- The application assistance page is informational; customers should complete official government applications through official portals.

This project uses React, Vite, React Router, Tailwind CSS and Lucide icons. Most visual styling is in `src/index.css` to keep the first version easy to customize.
