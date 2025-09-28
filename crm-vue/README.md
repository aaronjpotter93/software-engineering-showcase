# CRM Vue Application

A modern Customer Relationship Management (CRM) application built with Vue 3, TypeScript, and Bootstrap 5.

## Features

- **Dashboard**: Overview of key metrics, sales pipeline, and recent activities
- **Contacts Management**: Customer contact information and relationships
- **Business Accounts**: Company and business partner management
- **Sales Tracking**: Monitor sales performance and pipeline
- **Opportunities**: Track and manage sales opportunities
- **Ticketing System**: Customer support ticket management
- **Orders**: Order tracking and fulfillment
- **Quotes**: Customer quote and proposal management
- **Contracts**: Contract and agreement management
- **Reports**: Business analytics and insights

## Tech Stack

- **Frontend Framework**: Vue 3 with Composition API
- **Language**: TypeScript
- **Routing**: Vue Router 4
- **State Management**: Pinia
- **Styling**: Bootstrap 5 + Custom CSS
- **Icons**: Lucide Vue Next
- **Build Tool**: Vite
- **Linting**: ESLint + Prettier

## Project Structure

```
src/
├── components/          # Vue components
│   ├── Dashboard.vue    # Main dashboard view
│   ├── Sidebar.vue      # Navigation sidebar
│   ├── Contacts.vue     # Contacts management
│   ├── Businesses.vue   # Business accounts
│   ├── Sales.vue        # Sales tracking
│   ├── Opportunities.vue # Sales opportunities
│   ├── Tickets.vue      # Support tickets
│   ├── Orders.vue       # Order management
│   ├── Quotes.vue       # Quote management
│   ├── Contracts.vue    # Contract management
│   └── Reports.vue      # Business reports
├── router/              # Vue Router configuration
├── assets/              # Styles and assets
│   └── main.css        # Custom CSS + Bootstrap overrides
└── App.vue             # Root component
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Styling with Bootstrap 5

This application uses **Bootstrap 5** as the primary CSS framework, which provides:

- **Professional Defaults**: Clean, modern styling out of the box
- **Responsive Grid System**: Mobile-first responsive design
- **Component Library**: Pre-built components like cards, buttons, badges
- **Utility Classes**: Spacing, typography, and layout utilities
- **No Bullet Lists**: Proper navigation styling without unwanted list markers
- **Clean Links**: No underlines or purple visited states
- **Consistent Spacing**: Professional margins and padding
- **Modern Typography**: Clean, readable text hierarchy

### Custom CSS Enhancements

The custom CSS complements Bootstrap with:

- Custom color variables for consistent theming
- Specialized sidebar styling with gradient backgrounds
- Custom icon backgrounds and priority indicators
- Enhanced hover effects and transitions
- Component-specific styling for the CRM interface

## Migration from React

This application was migrated from a React/TypeScript application that used Tailwind CSS. Key changes include:

- Converted React components to Vue Single File Components (SFC)
- Replaced Tailwind with Bootstrap 5 + custom CSS
- Updated routing from React Router to Vue Router
- Converted React hooks to Vue Composition API
- Maintained the same visual design and functionality
- **Fixed styling issues**: No more bullet lists, underlines, or purple visited links

## Why Bootstrap 5?

Bootstrap 5 was chosen over Tailwind because it provides:

1. **Better Default Styling**: Professional appearance without custom CSS
2. **Faster Development**: Pre-built components and utilities
3. **Consistent Design**: Standardized spacing, typography, and colors
4. **Accessibility**: Built-in accessibility features
5. **Documentation**: Extensive, well-maintained documentation
6. **Community**: Large, active community and ecosystem
7. **No Custom CSS**: Eliminates the need for extensive utility classes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
