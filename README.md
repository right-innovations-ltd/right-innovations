# Right Innovations - AI Automation Agency Website

A modern, premium website for an AI automation agency built with Next.js, React, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Dark theme with subtle gradients and AI-inspired visual elements
- **Fully Responsive**: Mobile-first responsive layout
- **Smooth Animations**: Powered by Framer Motion
- **SEO Optimized**: Proper metadata and structure
- **TypeScript**: Full type safety
- **Component-Based**: Reusable React components
- **8 Pages**: Home, About, Services, AI Solutions, Case Studies, Pricing, Blog, Contact

## 📋 Pages

1. **Home** - Hero, services overview, why choose us, case studies preview, process, tech stack, testimonials, FAQ
2. **About Us** - Company story, mission & vision, values, team
3. **Services** - Detailed service descriptions and categories
4. **AI Solutions** - Industry-specific AI solutions
5. **Case Studies** - Success stories and results
6. **Pricing** - Engagement models and pricing plans
7. **Blog** - Articles and insights
8. **Contact** - Contact form and information

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd right-innovations
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
right-innovations/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── about/             # About page
│   │   ├── ai-solutions/      # AI Solutions page
│   │   ├── blog/              # Blog page
│   │   ├── case-studies/      # Case Studies page
│   │   ├── contact/           # Contact page
│   │   ├── pricing/           # Pricing page
│   │   ├── services/          # Services page
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   ├── layout/            # Layout components (Navbar, Footer)
│   │   ├── sections/         # Page sections (Hero, Services, etc.)
│   │   └── ui/                # Reusable UI components
│   ├── data/                  # Static data (services, case studies, etc.)
│   ├── lib/                   # Utility functions
│   └── types/                 # TypeScript type definitions
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    // Your primary colors
  },
  navy: {
    // Your navy colors
  },
  electric: {
    // Your electric colors
  }
}
```

### Content

Edit `src/data/index.ts` to update:
- Services
- Solutions
- Case studies
- Testimonials
- Pricing plans
- Blog posts
- FAQs
- Process steps
- Tech stack

### Components

All components are located in `src/components/`:
- `layout/` - Navbar, Footer
- `sections/` - Hero, ServiceCard, CaseStudyCard, etc.
- `ui/` - Button, Card, Input, etc.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

Build the project:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email hello@rightinnovations.com or visit our website.

---

Built with ❤️ by Right Innovations
