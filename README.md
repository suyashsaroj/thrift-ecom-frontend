# Thrift E-commerce Frontend

A modern, production-ready frontend for an e-commerce platform built with Next.js (App Router) and Ant Design.

## 🚀 Tech Stack

- **Framework:** [Next.js 14+](https://nextjs.org/) (App Router)
- **UI Library:** [Ant Design (antd)](https://ant.design/)
- **Styling:** Ant Design Theme + [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [@ant-design/icons](https://ant-design.github.io/icons/)
- **State Management:** [Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction) (with persistence)
- **Data Fetching:** [TanStack Query (React Query)](https://tanstack.com/query/latest) & [Axios](https://axios-http.com/)
- **Validation:** [Zod](https://zod.dev/) (Form integration with Antd)
- **Routing:** Next.js File-based routing

## 📂 Project Structure

- `app/` - Next.js App Router (Layouts, Pages, Routes)
- `components/` - Shared and feature-specific React components
- `lib/` - API client and specialized hooks
- `store/` - Global state management with Zustand
- `styles/` - Global CSS and configuration
- `public/` - Static assets and generated images

## ✨ Core Features

1.  **Authentication** - Secure Login/Register with JWT handling.
2.  **Product Discovery** - Dynamic listing, filters (category, price), and search.
3.  **Modern Product Details** - Rich descriptions, ratings, and gallery.
4.  **Persistent Cart** - Zustand-powered cart that stays across sessions.
5.  **Secured Checkout** - Professional multi-step checkout form.
6.  **Order Tracking** - Color-coded status for order history.
7.  **Admin Dashboard** - CRUD operations for products with interactive modals.

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## 🎨 Design Aesthetics

- **Rich Palette:** Using primary blue (`#1890ff`) and secondary green (`#52c41a`) with a sophisticated gray-scale background.
- **Glassmorphism:** Subtle shadows and blurred effects for cards and headers.
- **Micro-animations:** Hover effects on cards, buttons, and transition animations for forms.
- **Premium UI:** Ant Design's `ConfigProvider` customized for 8px rounded corners and smooth typography.

## 🔒 Security

- **JWT Interceptor:** Axios handles token insertion automatically from localStorage.
- **Protected Routes:** Navigation logic for Admin and User roles (integrated in stores).

## 🚀 Deployment

Build the production bundle:
```bash
npm run build
npm start
```
