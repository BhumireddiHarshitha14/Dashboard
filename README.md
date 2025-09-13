# Dashboard Widget Management System

A comprehensive dashboard application that allows users to dynamically add, remove, and manage widgets across different categories. Built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

### Core Functionality
- **Dynamic Dashboard**: JSON-driven dashboard with configurable categories and widgets
- **Widget Management**: Add and remove widgets dynamically from any category
- **Widget Creation**: Create custom widgets with different types (charts, stats, alerts, lists)
- **Search Functionality**: Global search across all widgets and in-modal widget search
- **Persistent State**: Dashboard configuration persisted using Zustand with localStorage
- **Responsive Design**: Fully responsive layout that works on desktop and mobile

### Widget Types Supported
- **Donut Charts**: Visual circular progress indicators
- **Bar Charts**: Horizontal progress bars with multiple data points
- **Statistics**: Numerical displays with descriptions
- **Alerts**: Status cards for notifications and alerts
- **Lists**: Bulleted lists of items
- **Custom Types**: Extensible widget system for future types



## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS with CSS variables
- **UI Components**: shadcn/ui + Radix UI primitives
- **State Management**: Zustand with persistence middleware
- **Forms**: React Hook Form with validation
- **Icons**: Lucide React
- **Utilities**: class-variance-authority, clsx, tailwind-merge

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (recommended: latest LTS)
- npm or yarn package manager

### Installation & Running

1. **Navigate to project directory**:
```bash
cd dashboard-widget-system
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```



## 🎯 Usage Guide

### Adding Widgets

1. **Click "Add Widget"** button in the header or category
2. **Choose from existing widgets** in the "Available Widgets" tab
3. **Search widgets** using the search bar
4. **Check/uncheck widgets** to add/remove them
5. **Click "Confirm"** to apply changes

### Creating Custom Widgets

1. **Click "Add Widget"** and switch to "Create New" tab
2. **Enter widget details**:
   - Widget Name (required)
   - Widget Type (dropdown selection)
   - Widget Text/Description (required)
3. **Click "Create Widget"** to add to the category

### Removing Widgets

- **Hover over any widget** and click the X button
- **Or use the modal** to uncheck widgets from categories

### Searching

- **Global search**: Use the search bar in the header
- **Modal search**: Search within the widget selection modal

## 🔧 Configuration

### Initial Data

Edit `src/data/initial-dashboard.json` to modify:
- Categories and their names
- Default widgets per category
- Available widgets pool

### Widget Types

Extend widget types in `src/types/dashboard.ts`:
```typescript
export type WidgetType = 'chart' | 'stats' | 'alert' | 'list' | 'donut' | 'bar' | 'your-type';
```

### Styling

- **Colors**: Modify CSS variables in `src/app/globals.css`
- **Components**: Customize shadcn/ui components in `src/components/ui/`
- **Layout**: Adjust responsive breakpoints in component files


## 🔍 Key Features Demonstration

### Dashboard Categories
- **CSPM Dashboard**: Cloud Security Posture Management widgets
- **CWPP Dashboard**: Cloud Workload Protection Platform widgets  
- **Registry Scan**: Container registry security widgets

### Widget Examples
- **Cloud Accounts**: Donut chart showing connection status
- **Risk Assessment**: Multi-status donut chart with counts
- **Security Alerts**: Empty state with "no data" message
- **Image Security**: Horizontal bar charts for vulnerabilities


### Code Style
- **No comments**: Self-documenting code with descriptive names
- **TypeScript**: Strict mode with full type coverage
- **Components**: Functional components only
- **Imports**: Absolute imports using `@/` prefix

### State Management
- **Server State**: Not applicable (local JSON data)
- **Client State**: Zustand with localStorage persistence
- **Form State**: React Hook Form with validation

### Performance
- **Client Components**: Only where interactivity is needed
- **Memoization**: Applied where beneficial
- **Bundle**: Optimized with Next.js automatic code splitting

## 📝 Assignment Completion Checklist

- [x] Create JSON-driven dashboard with categories and widgets
- [x] Implement dynamic widget addition to categories
- [x] Implement dynamic widget removal from categories
- [x] Create widget creation form with name and text fields
- [x] Add cross icon for widget removal
- [x] Implement widget search functionality
- [x] Use modern technology stack (React/Next.js)
- [x] Implement state management (Zustand)
- [x] Create comprehensive documentation
- [x] Provide setup and running instructions

## 🚀 Deployment

### Build for Production
```bash
# Build the application
npm run build

# Start the production server
npm run start

# Optional: Run type checking before deployment
npm run type-check
```



## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Developer

Built following modern React and Next.js best practices with a focus on clean code, type safety, and user experience.
