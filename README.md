# MarsForce Landing Page

A responsive React.js landing page developed from the provided Figma design. The project includes a video hero section, animated feature cards, responsive navigation, and footer components.

## Tech Stack

- React.js
- Vite that provides faster development and better performance
- SCSS was used to make styling more organized, reusable, and maintainable compared to regular CSS.
- Framer Motion is used for animations

## Features

- Responsive Navbar
- Video Background Hero Section
- Scroll Reveal Animation
- Feature Cards Section
- Responsive Footer
- Mobile, Tablet, and Desktop Support

---

## Project Setup

### Clone the Repository

```bash
git clone https://github.com/Niranjana03/marsforce-landing-page.git
```

### Navigate to the Project Folder

```bash
cd marsforce-landing-page
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

## GitHub Repository Setup

### Initialize Git

```bash
git init
```

### Add Project Files

```bash
git add .
```

### Commit Changes

```bash
git commit -m "Initial Commit"
```

### Connect GitHub Repository

```bash
git remote add origin https://github.com/Niranjana03/marsforce-landing-page.git
```

### Rename Branch

```bash
git branch -M main
```

### Push Code to GitHub

```bash
git push -u origin main
```

---

## Vercel Deployment

### 1. Login to Vercel

Visit:

https://vercel.com

Sign in using your GitHub account.

### 2. Import Repository

- Click **Add New Project**
- Select **marsforce-landing-page**
- Click **Import**

### 3. Configure Project

Vercel automatically detects:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

### 4. Deploy

Click **Deploy**.

After deployment, Vercel generates a live URL.

Example:

```text
https://marsforce-landing-page.vercel.app
```

---

## Project Structure

```text
src
│
├── assets
│
├── components
│   ├── Navbar
│   ├── Hero
│   ├── FeatureCards
│   └── Footer
│
├── App.jsx
├── App.css
└── main.jsx
```

---

## Animation

Feature cards are animated using Framer Motion with a swipe-down reveal effect when they enter the viewport during scrolling.

---

## Responsive Design

The application is optimized for:

- Desktop
- Tablet
- Mobile
