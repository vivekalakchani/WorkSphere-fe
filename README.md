# 🌐 WorkSphere Frontend

This repository contains the **frontend** for the WorkSphere job board platform. It’s built with **React**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**, powered by **Vite** for fast development.

> ✨ The frontend connects with the WorkSphere backend and allows users to browse, search, and apply for tech jobs.

---

## 📚 Table of Contents

- [🌐 WorkSphere Frontend](#-worksphere-frontend)
  - [📚 Table of Contents](#-table-of-contents)
  - [🚀 Getting Started](#-getting-started)
    - [📋 Prerequisites](#-prerequisites)
    - [⚙️ Installation](#️-installation)
  - [🛠️ Usage](#️-usage)
    - [Development Mode](#development-mode)
    - [Production Build](#production-build)
  - [🖼️ UI Previews](#️-ui-previews)
    - [🏠Homepage](#homepage)
  - [📁 Project Structure](#-project-structure)
  - [🔧 Environment Variables](#-environment-variables)
  - [🎨 UI \& Assets](#-ui--assets)
    - [Icons:](#icons)
  - [🤝 Contributing](#-contributing)
  - [📜 License](#-license)

---

## 🚀 Getting Started

Clone the repository and install the necessary dependencies to get up and running locally.

### 📋 Prerequisites

Make sure you have the following installed:

- 🎇 React (v18.x or later)
- 🟩 Node.js (v20.x or later)
- 📦 npm (v6.x or later) or Yarn
- 🌍 Git

### ⚙️ Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/WorkSphere-fe.git
cd WorkSphere-fe

# 2. Install dependencies
npm install
# or
yarn install
```

---

## 🛠️ Usage

### Development Mode

To run the app in development mode with hot reloading:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:8080](http://localhost:8080) to view it in your browser.

---

### Production Build

To create an optimized build for production:

```bash
npm run build
# or
yarn build
```

To preview the production build locally:

```bash
npm run preview
# or
yarn preview
```

---

## 🖼️ UI Previews

Home Page Light ![Homepage Screenshot](./public/images/homepage-light.jpeg)
Home Page Dark ![Homepage Screenshot](./public/images/homepage-dark.jpeg)
SignUp ![Homepage Screenshot](./public/images/signUp.jpeg)
SignIn ![Homepage Screenshot](./public/images/signIn.jpeg)
post a Job ![Homepage Screenshot](./public/images/postAJob.jpeg)
Search Jobs ![Homepage Screenshot](./public/images/searchJob.jpeg)
Job Details ![Homepage Screenshot](./public/images/job.jpeg)
Job Apply ![Homepage Screenshot](./public/images/applyJob.jpeg)
publisher ![Homepage Screenshot](./public/images/publisher.jpeg)
Admin ![Homepage Screenshot](./public/images/admin.jpeg)

## 📁 Project Structure

```plaintext
WorkSphere-fe/
├── public/                  # Static assets (e.g. favicon)
│   └── favicon.png
├── src/
│   ├── components/          # Shared UI components
│   ├── pages/               # Route-level components
│   ├── styles/              # Global and Tailwind styles
│   ├── main.tsx            # App entry point
│   └── App.tsx             # Root component
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🔧 Environment Variables

If needed, create a `.env` file for development settings. Example:

```env
VITE_API_BASE_URL=https://api.worksphere.dev
VITE_FEATURE_FLAG=true
```

Note: Vite environment variables must start with `VITE_`.

---

## 🎨 UI & Assets

This project uses:

- **[shadcn/ui](https://ui.shadcn.com/)** – Headless UI components with Tailwind
- **[Tailwind CSS](https://tailwindcss.com/)** – Utility-first CSS framework
- **[Inter font](https://fonts.google.com/specimen/Inter)** – Clean and modern font

### Icons:

Work icons created by [Freepik - Flaticon](https://www.flaticon.com/free-icons/work)

---

## 🤝 Contributing

Want to improve the frontend? Awesome!

1. Fork the repo
2. Create a new branch (`git checkout -b feature/yourFeature`)
3. Make your changes
4. Commit (`git commit -m "Add your feature"`)
5. Push (`git push origin feature/yourFeature`)
6. Open a Pull Request

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

> Built with 💻 by the WorkSphere Team.

---
