# Postlab Exercise 1 — React + Tailwind Form Handling

This is an Express + React + Tailwind CSS app demonstrating modern form submission and middleware handling using `express.urlencoded()`.

## ✅ Tech Stack
- **Backend:** Express (Node.js)  
- **Frontend:** React 18  
- **Styling:** Tailwind CSS + custom CSS-in-JS  
- **Build Tool:** Vite

## 🚀 Quick Start

### 1. Install dependencies
```powershell
npm install
```

### 2. Run development server
In one terminal:
```powershell
npm run dev
```
This starts Vite on http://localhost:5173

### 3. Run Express API server
In another terminal:
```powershell
node server.js
```
This starts the API on http://localhost:3001

### 4. Open the app
Visit: **http://localhost:5173**

---

## 📝 Features
- **React Form Component** with validation
- **Real-time error messages**
- **Success page** showing submitted data
- **Modern UI** with Tailwind CSS + animations
- **Express API** handling form submissions via JSON

## 🏗️ Project Structure
```
src/
  ├── main.jsx          # React entry point
  ├── App.jsx           # Main app component
  ├── index.css         # Tailwind + custom styles
  └── components/
      ├── Form.jsx      # Form with validation
      └── Success.jsx   # Success/confirmation page
```

## 📦 Build for Production
```powershell
npm run build
npm start
```

