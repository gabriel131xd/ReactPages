# ReactPages – Technical Interview Project

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)](https://vitejs.dev/)
[![Jest](https://img.shields.io/badge/Tests-Jest-green?logo=jest)](https://jestjs.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub repo size](https://img.shields.io/github/repo-size/gabriel131xd/ReactPages?color=success)](https://github.com/gabriel131xd/ReactPages)

A simple **React application** built with **Vite** for a technical interview task.  
It demonstrates user authentication, protected routes, data fetching, search filtering, responsive UI, and automated tests.

---

## ✨ Features

- **Login Page**
  - Validates phone numbers in the format `+254XXXXXXXXX` (9 digits required).
  - Only valid numbers can log in.
- **Protected Routes**
  - `MainPage` and `DetailPage` are accessible only when logged in.
- **Main Page**
  - Fetches user data from [JSONPlaceholder](https://jsonplaceholder.typicode.com).
  - Displays users as **responsive cards** with hover effects.
  - Includes a search bar to filter by name, username, email, company, or city.
- **Detail Page**
  - Shows full information about the selected user.
- **Reusable Context**
  - Authentication managed globally with React Context API.
- **Responsive Design**
  - Styled with custom CSS, mobile-friendly layout.
- **Social Footer**
  - Links to [LinkedIn](https://www.linkedin.com/in/gabriel-martins-cruz) and [GitHub](https://github.com/gabriel131xd).
  - Footer brand: **Created by Gabriel**.
- **Automated Tests**
  - Jest + React Testing Library for the login page validation.

---

## 🛠️ Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)  
- [React Router](https://reactrouter.com/)  
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/)  
- CSS (custom responsive design)

---

## 🚀 Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/gabriel131xd/ReactPages.git
cd ReactPages
npm install
