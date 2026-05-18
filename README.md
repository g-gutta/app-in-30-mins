# 🎉 The Ultimate Festive Birthday Card Generator 🎊

A fun, interactive React web application that generates painfully honest and humorous birthday cards based on a person's name, age, and hobby. 

## ✨ Features

- **Dynamic Message Generation:** Uses predefined templates to create custom, funny birthday messages.
- **Physical Card UI:** The generated messages are styled to look like an open physical birthday card with a festive cover and inner text.
- **Card Stacking:** Generates multiple cards without losing previous ones; new cards are stacked at the top of your collection.
- **Responsive Two-Column Layout:** The form stays pinned on the left while your generated cards stack up on the right.
- **Festive Animations:** Includes a bouncing title and pop-in animations for the cards to keep the party vibe alive.

## 🚀 Technologies Used

- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- Vanilla CSS (for styling and animations)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm

### Installation & Setup

1. **Clone or Download the project**
2. **Navigate to the project directory:**
   ```bash
   cd e:\AI\Sources\app-in-30-mins
   ```
3. **Install the dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```
5. **Open your browser:** Navigate to `http://localhost:5173` (or the URL provided in your terminal).

## 💡 How to Use

1. Enter the recipient's **Name**.
2. Enter their **Age**.
3. Enter their **Hobby** (e.g., "underwater basket weaving").
4. Click the **Generate Card** button.
5. Enjoy the funny birthday card that pops up on the right side of the screen!

## 📂 Project Structure

- `src/main.tsx` - Application entry point.
- `src/App.tsx` - Main layout and shell of the app.
- `src/App.css` - Global styles, animations, and the physical card layout.
- `src/components/CardGenerator.tsx` - The form and state management for generating and rendering the stacked cards.
- `src/utils/messageGenerator.ts` - Contains the logic and templates for randomly generating the birthday messages.
