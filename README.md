# HXB Design System

🎨 **A modern Angular component library built with Tailwind CSS v4.x**

This design system provides reusable, accessible, and beautifully designed components for Angular applications, styled with the latest Tailwind CSS framework.

## 📦 What's Inside

This workspace contains:
- **`hxb-design-library`** - The core Angular library with reusable components
- **`consumer-app`** - A demo application showcasing the library components

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hxb-design-system

# Install dependencies
npm install
```

### Development

```bash
# Start the consumer app to see the components in action
npm start
# or
ng serve consumer-app
```

Open your browser to `http://localhost:4200/` to see the demo application.

## 🏗️ Library Development

### Building the Library

```bash
# Build the complete library (Angular + Tailwind CSS)
npm run build:lib

# Or build components separately:
npm run build:lib:ng        # Build Angular components
npm run build:lib:tailwind  # Compile Tailwind CSS
```

### Watch Mode for Development

```bash
# Watch Angular library changes
npm run watch:lib:ng

# Watch Tailwind CSS changes
npm run watch:lib:tailwind

# Watch both simultaneously
npm run watch:lib
```

## 🎯 Using the Library

### Installation in Your Project

```bash
# Install the compiled library
npm install path/to/dist/hxb-design-library
```

### Import Styles

Add the library styles to your `angular.json` or import in your main styles file:

```css
/* In your styles.css or angular.json */
@import 'hxb-design-library/style.css';
```

### Import Components

```typescript
// In your Angular module or standalone component
import { TwCard } from 'hxb-design-library';

@Component({
  selector: 'app-example',
  imports: [TwCard], // For standalone components
  template: `
    <hdl-tw-card></hdl-tw-card>
  `
})
export class ExampleComponent {}
```

## 🧩 Available Components

### TwCard (`hdl-tw-card`)

A beautifully styled card component with rounded corners, shadow, and hover effects.

**Features:**
- Clean, modern design
- Responsive layout
- Tailwind CSS styling
- Profile card layout with image, text, and action button

**Usage:**
```html
<hdl-tw-card></hdl-tw-card>
```

## 🎨 Tailwind CSS Integration

This library uses **Tailwind CSS v4.x** for styling:

- **Modern CSS**: Uses the latest Tailwind CSS features and syntax
- **Optimized Build**: Tailwind styles are compiled and minified separately
- **Design Tokens**: Consistent spacing, colors, and typography
- **Responsive**: Mobile-first responsive design patterns

### Tailwind Configuration

The library includes Tailwind CSS through:
```css
/* projects/hxb-design-library/src/style.css */
@import "tailwindcss";
```

## 📁 Project Structure

```
hxb-design-system/
├── projects/
│   ├── hxb-design-library/          # Main library
│   │   ├── src/
│   │   │   ├── lib/                 # Component library
│   │   │   │   └── tw-card/         # Card component
│   │   │   ├── public-api.ts        # Library exports
│   │   │   └── style.css            # Tailwind CSS imports
│   │   └── ng-package.json
│   └── consumer-app/                # Demo application
│       └── src/
├── dist/                            # Build output
├── package.json
└── angular.json
```

## 🧪 Testing

```bash
# Run library tests
ng test hxb-design-library

# Run consumer app tests
ng test consumer-app

# Run all tests
npm test
```

## 🔧 Development Workflow

1. **Develop Components**: Create new components in `projects/hxb-design-library/src/lib/`
2. **Export Components**: Add exports to `public-api.ts`
3. **Style with Tailwind**: Use Tailwind CSS classes in component templates
4. **Test in Consumer App**: Import and test components in the demo app
5. **Build Library**: Run `npm run build:lib` to compile the library
6. **Distribute**: The compiled library is available in `dist/hxb-design-library/`

## 📝 Adding New Components

```bash
# Generate a new component in the library
ng generate component my-component --project=hxb-design-library

# Don't forget to export it in public-api.ts
echo "export * from './lib/my-component/my-component';" >> projects/hxb-design-library/src/public-api.ts
```

## 🚀 Deployment & Distribution

### Building for Production

```bash
# Build the library for distribution
npm run build:lib

# The compiled library will be in dist/hxb-design-library/
```

### Publishing to NPM

```bash
# Navigate to the dist directory
cd dist/hxb-design-library

# Publish to NPM
npm publish
```

## 🛠️ Technical Details

- **Angular**: v20.3.x with standalone components
- **Tailwind CSS**: v4.1.x with PostCSS integration
- **Component Prefix**: `hdl-` (HXB Design Library)
- **Build Tool**: ng-packagr for library compilation
- **Testing**: Karma + Jasmine

## 📚 Additional Resources

- [Angular Library Guide](https://angular.dev/tools/libraries)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Angular CLI Reference](https://angular.dev/tools/cli)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your component with proper Tailwind styling
4. Test your component in the consumer app
5. Submit a pull request

---

**Built with ❤️ using Angular and Tailwind CSS**
