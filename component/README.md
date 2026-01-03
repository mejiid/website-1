# Navbar Component

A modern, production-ready navbar component with Apple-inspired glassmorphism design for Next.js applications.

## Features

✨ **Glassmorphism Design**
- Transparent background with backdrop-blur effect
- Subtle borders and soft shadows
- Dynamic opacity based on scroll position

🌐 **Language Toggle**
- Globe icon on the left side
- Toggle between EN (English) and AM (Amharic)
- Smooth transition animations

📱 **Responsive Design**
- Desktop: Horizontal navigation links
- Mobile: Animated hamburger menu
- Smooth animations and transitions

♿ **Accessibility**
- ARIA labels for screen readers
- Keyboard navigation support
- Focus indicators for interactive elements

🎨 **Modern UX**
- Smooth hover effects
- Gradient overlays on link hover
- Active state animations
- Backdrop overlay for mobile menu

## Installation

The component uses `lucide-react` for icons, which has already been installed:

```bash
npm install lucide-react
```

## Usage

Import and use the Navbar component in your layout or page:

```tsx
import Navbar from '@/component/Navbar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
```

**Important:** Add `pt-16` (padding-top) to your main content to prevent it from being hidden behind the fixed navbar.

## Customization

### Navigation Links

Modify the `navLinks` array in the component:

```tsx
const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'News', href: '/news' },
  { name: 'Contact Us', href: '/contact' },
];
```

### Language Options

Update the language toggle logic in the `toggleLanguage` function:

```tsx
const toggleLanguage = () => {
  setLanguage(prev => prev === 'EN' ? 'AM' : 'EN');
  // Add your language switching logic here
};
```

### Styling

The component uses Tailwind CSS classes. You can customize:
- Colors: Modify `text-gray-*`, `bg-*`, etc.
- Blur effects: Change `backdrop-blur-md` to `backdrop-blur-lg` or `backdrop-blur-sm`
- Shadows: Adjust `shadow-lg` values
- Animations: Modify `duration-*` classes

## Dark Mode Support

The component includes dark mode support using Tailwind's `dark:` variant. Make sure your Next.js app is configured for dark mode.

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (optimized for macOS glassmorphism)
- Mobile browsers: ✅ Full support

## Technical Details

**Component Type:** Client Component (`'use client'`)

**State Management:**
- `isMenuOpen`: Controls mobile menu visibility
- `language`: Stores current language selection
- `scrolled`: Tracks scroll position for navbar styling

**Effects:**
- Scroll listener for dynamic navbar background
- Click outside listener for mobile menu
- Body scroll lock when mobile menu is open

## Performance

- Uses CSS transitions for smooth animations
- Optimized re-renders with proper state management
- Keyboard navigation support for accessibility
- Proper cleanup of event listeners

## License

Free to use in your project.
