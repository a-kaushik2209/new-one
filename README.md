# Aryan Kaushik - Portfolio Website

A stunning, award-winning portfolio website built with Next.js, featuring an emerald theme and mesmerizing WebGL background effects.

## 🌟 Features

- **Stunning Visual Effects**: Custom PrismaticBurst WebGL background with emerald theme
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion animations throughout
- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Performance Optimized**: Fast loading and smooth interactions
- **Accessibility**: Built with accessibility best practices
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🚀 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **WebGL**: OGL (WebGL library)
- **Icons**: Lucide React
- **Fonts**: Inter & JetBrains Mono

## 🎨 Design Features

- **Emerald Color Scheme**: Beautiful emerald gradient theme
- **Glass Morphism**: Modern glass effect components
- **Interactive Elements**: Hover effects and micro-interactions
- **Custom Animations**: Smooth page transitions and element animations
- **WebGL Background**: Stunning prismatic burst effect

## 📱 Pages

1. **Home** (`/`): Eye-catching hero section with animated background
2. **About** (`/about`): Personal information and education details
3. **Skills** (`/skills`): Comprehensive skill showcase with categories
4. **Projects** (`/projects`): Featured and additional project portfolio
5. **Contact** (`/contact`): Interactive contact form and information

## 🧭 Navigation

- **Multi-page Architecture**: Each section is now a separate page
- **Active State Indicators**: Navigation shows current page
- **Smooth Transitions**: Page transitions with loading states
- **Mobile Responsive**: Collapsible mobile navigation

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aryan-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Customization

### Colors
The emerald theme can be customized in `tailwind.config.js`:
```javascript
colors: {
  emerald: {
    // Custom emerald shades
  }
}
```

### Background Effect
Modify the PrismaticBurst component props in `Hero.tsx`:
```typescript
<PrismaticBurst
  colors={['#10b981', '#34d399', '#6ee7b7', '#ffffff']}
  intensity={1.5}
  speed={0.3}
  // ... other props
/>
```

### Content
Update personal information in each component:
- `Hero.tsx`: Name and introduction
- `About.tsx`: Education and personal details
- `Skills.tsx`: Technical skills and expertise
- `Projects.tsx`: Portfolio projects
- `Contact.tsx`: Contact information

## 📦 Build & Deploy

1. Build the project:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

### Deploy to Vercel
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

## 🎨 Performance Features

- **Optimized Images**: Next.js Image optimization
- **Code Splitting**: Automatic code splitting
- **Lazy Loading**: Components load when needed
- **WebGL Optimization**: Efficient rendering with OGL
- **CSS Optimization**: Tailwind CSS purging

## 🔧 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

*Note: WebGL effects require modern browser support*

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Contact

- **Email**: [email]@example.com
- **LinkedIn**: [LinkedIn Profile]
- **GitHub**: [GitHub Profile]

---

Built with ❤️ by Aryan Kaushik