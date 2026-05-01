# 📰 News App (React + Vite)

A modern and responsive **News Application** built using **React (Vite)** that fetches real-time news from the NewsAPI. Users can browse news by categories like Business, Technology, Sports, Health, and more.

---

## 🚀 Features

* 🔥 Live news fetching using NewsAPI
* 📂 Category-based filtering (Business, Tech, Sports, etc.)
* 🧠 Clean UI with Bootstrap
* ⚡ Fast performance using Vite
* 🖼️ Responsive card layout
* 🔗 Open full article in new tab

---

## 🛠️ Tech Stack

* React (Vite)
* JavaScript (ES6+)
* Bootstrap 5
* NewsAPI

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── Navbar.jsx
 │    ├── NewsBoard.jsx
 │    └── NewsItem.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/news-app.git
cd news-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add API Key

Create a `.env` file in the root directory:

```
VITE_API_KEY=your_newsapi_key_here
```

⚠️ Make sure:

* File name is exactly `.env`
* It is placed in the root (not inside `src`)
* Restart server after adding

---

### 4. Run the app

```bash
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🧩 Components Overview

### 📌 Navbar.jsx

* Displays categories
* Allows switching between news categories

### 📌 NewsBoard.jsx

* Fetches news from API
* Manages state using `useState` and `useEffect`
* Displays list of articles

### 📌 NewsItem.jsx

* Displays individual news card
* Handles image fallback and text slicing

---

## ⚠️ Common Issues

### ❌ API Key undefined

* Ensure `.env` is in root
* Variable name: `VITE_API_KEY`
* Restart server

### ❌ 401 Unauthorized

* Invalid or missing API key

---

## 📸 UI Preview

* Navbar with categories
* News cards with images, titles, and descriptions
* "Read More" button

---

## 🚀 Future Improvements

* 🔍 Search functionality
* 🌍 Country selector
* ❤️ Bookmark/save articles
* ⏳ Loading spinner
* 🤖 AI-based news summarization

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Venkata Sai**
Passionate about Web Development, AI & Building Real-world Projects 🚀

---
