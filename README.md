# Project Command Center 🚀

A modern, high-performance project management dashboard built with React, TypeScript, and Vite. Features include workflow management, kanban pipeline, timeline visualization, data analytics, and comprehensive export capabilities.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19.2-61dafb)

## ✨ Features

### Core Functionality

- 🔐 **Authentication System** - Demo auth with route protection and session management
- 📊 **Multiple Views** - Workflow list, Kanban pipeline, timeline, and permissions matrix
- 🔍 **Advanced Search** - Real-time filtering across projects, tags, and owners
- 🎯 **Project Management** - Create, update, and track projects with milestones
- 📈 **Data Visualization** - Interactive charts powered by Recharts
- 📤 **Multi-Format Export** - CSV, Excel (XLSX), and PDF export capabilities

### Technical Highlights

- ⚡ **Lightning Fast** - Built on Vite for instant HMR and optimized builds
- 🎨 **Beautiful UI** - Tailwind CSS with custom design system
- 🧪 **Well Tested** - Vitest + Testing Library for comprehensive testing
- 🔧 **Professional Tools** - ESLint, Prettier, Husky pre-commit hooks
- 🗄️ **Flexible Backend** - Works with JSON Server (local) or Supabase (production)
- ♿ **Accessible** - WCAG compliant with keyboard navigation and ARIA labels

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd web
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

4. **Start development servers**

```bash
# Run both Vite dev server and JSON Server API
npm run dev:full

# Or run them separately:
npm run dev        # Vite only (http://localhost:5173)
npm run dev:api    # JSON Server only (http://localhost:3001)
```

5. **Open your browser**

- Navigate to `http://localhost:5173`
- Login with any email (demo mode)

## 📖 Usage

### Development Scripts

```bash
# Development
npm run dev              # Start Vite dev server
npm run dev:api          # Start JSON Server backend
npm run dev:full         # Start both servers concurrently

# Building
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm test                 # Run tests
npm run test:ui          # Run tests with UI

# Code Quality
npm run lint             # Lint with ESLint
npm run format           # Format with Prettier
npm run format:check     # Check formatting
```

### Backend Configuration

#### Option 1: JSON Server (Default - Great for Development)

The simplest way to get started. Data is stored in `db.json`:

```bash
# .env
VITE_BACKEND=json
VITE_API_URL=http://localhost:3001
```

Run the API:

```bash
npm run dev:api
```

#### Option 2: Supabase (Production Ready)

For production deployment with real authentication and database:

1. **Create a Supabase project** at [supabase.com](https://supabase.com)

2. **Set up the database**

```bash
# Run the schema in Supabase SQL Editor
cat supabase/schema.sql
```

3. **Configure environment**

```bash
# .env
VITE_BACKEND=supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

4. **(Optional) Seed data**

- Update `supabase/seed.sql` with your user ID
- Run in Supabase SQL Editor

### Export Features

The dashboard supports multiple export formats:

- **CSV (Projects)** - Export all project data
- **CSV (Milestones)** - Export timeline milestones
- **Excel (XLSX)** - Complete workbook with summary, projects, and milestones sheets
- **PDF** - Branded portfolio report with charts and statistics

## 🏗️ Project Structure

```
web/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Modal.tsx
│   │   ├── PipelineBoard.tsx
│   │   ├── ChartsPanel.tsx
│   │   └── ...
│   ├── lib/            # Core utilities
│   │   ├── api.ts      # API layer (JSON/Supabase)
│   │   ├── auth.tsx    # Authentication context
│   │   ├── types.ts    # TypeScript types
│   │   ├── export.ts   # Export utilities
│   │   └── ...
│   ├── pages/          # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx         # Root component with routing
│   └── main.tsx        # Application entry point
├── supabase/           # Database schema and seeds
├── tests/              # Test files
├── db.json             # JSON Server data file
└── package.json
```

## 🧪 Testing

The project uses Vitest and React Testing Library:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm test -- --coverage
```

## 🎨 Customization

### Styling

- Built with **Tailwind CSS** - modify `tailwind.config.js`
- Custom color palette in CSS variables
- Responsive design with mobile-first approach

### Data Model

- Core types in `src/lib/types.ts`
- Sample data in `src/lib/data.ts`
- Easily extendable for custom fields

### Components

- All components in `src/components/`
- Fully typed with TypeScript
- Accessible and keyboard-friendly

## 📦 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**

- Go to [vercel.com](https://vercel.com)
- Import your repository
- Add environment variables in Vercel dashboard
- Deploy!

The project includes `vercel.json` configuration for optimal deployment.

### Other Platforms

**Netlify:**

```bash
npm run build
# Deploy the 'dist' folder
```

**GitHub Pages:**

- Update `vite.config.ts` with base path
- Use [GitHub Actions deployment workflow](https://vitejs.dev/guide/static-deploy.html#github-pages)

## 🔐 Environment Variables

| Variable                 | Description                         | Required                | Default                 |
| ------------------------ | ----------------------------------- | ----------------------- | ----------------------- |
| `VITE_BACKEND`           | Backend type (`json` or `supabase`) | No                      | `json`                  |
| `VITE_API_URL`           | JSON Server API URL                 | No                      | `http://localhost:3001` |
| `VITE_SUPABASE_URL`      | Supabase project URL                | Yes (if using Supabase) | -                       |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key              | Yes (if using Supabase) | -                       |

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

### Development Workflow

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Quality

- Code is automatically formatted with Prettier on commit
- ESLint checks run on every build
- Write tests for new features
- Follow existing code style

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- UI powered by [Tailwind CSS](https://tailwindcss.com/)
- Charts by [Recharts](https://recharts.org/)
- Backend options: [JSON Server](https://github.com/typicode/json-server) & [Supabase](https://supabase.com/)
- Testing with [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/)

## 🐛 Bug Reports & Feature Requests

Please use the [GitHub Issues](https://github.com/your-username/your-repo/issues) page to report bugs or request features.

## 📞 Support

For questions and support, please open an issue or reach out to the maintainers.

---

**Built with ❤️ by developers, for developers**

Supabase auth is now used for session persistence when `VITE_BACKEND=supabase`.
Projects are scoped to the signed-in user via `user_id` and RLS.

Use the template env file in .env.example to configure local env variables.

## Reports

- The Insights panel includes stage, progress, and duration charts.
- Use the export buttons to download project and milestone CSV files.
- PDF export is enabled when the Supabase backend is active.

## Tests

```
npm run test
```

## Professional workflow

- `npm run format` for code formatting.
- `npm run lint` for lint checks.
- Pre-commit hook runs format check + lint.
- Deploys to Vercel with the provided vercel.json.

Open http://localhost:5173 to view the app.

## Build

```
npm run build
npm run preview
```

## Notes

- This is a demo UI, so data is stored in local storage.
- Replace the auth flow with your backend when ready.
