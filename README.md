# Nelly Kigen - Personal Website

A modern, responsive personal website for Nelly Kigen, showcasing her journey as a nurse pursuing postgraduate studies at the University of Central Lancashire and her growing passion for Python programming.

## Features

- **Modern Design**: Clean, professional design with a healthcare and technology theme
- **Responsive Layout**: Optimized for all devices (desktop, tablet, mobile)
- **Interactive Navigation**: Smooth scrolling navigation with mobile menu
- **Professional Sections**:
  - Hero section with introduction
  - About section highlighting nursing background and academic pursuits
  - Programming journey section with skills and future projects
  - Contact section with form and social links

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Responsive Design** - Mobile-first approach

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nelly-kigen-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Personal Information
Update the following files to customize personal information:
- `app/layout.tsx` - Update metadata and title
- `components/Hero.tsx` - Update name and introduction
- `components/About.tsx` - Update background and journey details
- `components/Contact.tsx` - Update contact information

### Styling
- Modify `tailwind.config.js` for color schemes and design tokens
- Update `app/globals.css` for custom styles and components

### Content
- Update component files in the `components/` directory to modify content
- Add or remove sections as needed

## Project Structure

```
nelly-kigen-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Hero.tsx
│   ├── Navigation.tsx
│   └── Programming.tsx
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For questions or suggestions, please contact Nelly Kigen through the contact form on the website.
