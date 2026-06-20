[README.md](https://github.com/user-attachments/files/29167330/README.md)
# 🪙 Chillar - Premium Student Expense & Budget Tracker

Chillar is a stunning, high-performance, and responsive client-side Single-Page Application (SPA) designed specifically for students to manage budgets, divide shared expenses, track savings milestones, and gain financial clarity. 

Featuring a premium frosted glassmorphism interface, custom SVG charts, and interactive micro-animations, Chillar adapts dynamically across light and dark modes and features active theme customization controls.

---

## 🚀 Live Demo & Hosting
The project is built entirely as a serverless static site (Vanilla HTML, CSS, and JS). 
- **Local Dev Server**: Open `index.html` directly in your browser or run a simple local server:
  ```bash
  # Option 1: Python
  python -m http.server 8000
  
  # Option 2: Node.js
  npx http-server -p 8000
  ```
- **Vercel Deployment**: Link your Git repository directly to Vercel for instant continuous deployment.

---

## ✨ Features Walkthrough

### 1. 🔒 Authentic Scholar Portal (Auth Gate)
- **Account Sign Up Rules**:
  - **Email Authenticity**: Domain verification matches common providers (Gmail, Outlook, Yahoo, Proton, iCloud, Yandex, etc.) or academic student domains (`.edu`, `.ac.in`, `.edu.in`).
  - **Username Rules**: Only alphanumeric characters, dots (`.`), and underscores (`_`) are allowed. Duplicate checks are enforced.
  - **Password Strength**: Minimum 8 characters; requires at least one uppercase letter, one lowercase letter, one number, and one special character.
- **Session Handling**: Supports logging in via both username or registered email. User profiles and data states are cryptographically hashed and isolated key-by-key in `localStorage`.

### 2. 📊 Main Dashboard & Visualization
- **Available Cash**: Dynamically calculated as `Total Income - Total Expenses - Savings Vault Allocations` in real time.
- **Wants vs. Needs Ratio**: Tracks discretionary vs. essential behavioral choices according to student spending profiles.
- **Spending Trend (Line Chart)**: A custom SVG rendering coordinates for the last 7 days of income and expense lines with dynamic path curves.
- **Category Share (Donut Chart)**: Visualizes categorical expenditures. Clicking categories inside the SVG donut or legend redirects the user to pre-filtered transactions.
- **Smart Insights Heuristic Engine**: Highlights warning signs when monthly spending exceeds 85%, outlines excessive want expenditures, and offers motivational updates on savings goals.

### 3. 🧾 Interactive Ledger
- Full **CRUD** actions (create, read, update, delete) for all transactions.
- Search queries by description titles.
- Filtering by type (incomes vs. expenses) and categories.
- Multi-dimensional sorting (Newest, Oldest, Amount high-to-low, Amount low-to-high).

### 4. 💼 Utilization Budgets
- Enforces overall monthly global allowances.
- Supports individual category budget limits.
- **Visual Alert Indicators**: Progress bars turn **orange at 80%** and **pulse red at 100%** limit.

### 5. 👥 Roommate Bill Splitter
- Splits utility fees, rent, grocery bills, or dining costs.
- Supports **Equal Splits** (even divisions) or **Unequal Splits** (custom percentage distributions).
- Displays visual share structures and compiles **Copy-to-Clipboard shareable text** summarizing balances.

### 6. 🎯 Savings Vault Milestones
- Creates targeted savings timelines.
- Supports manual deposits and withdrawals, moving funds directly out of or back into your dashboard's Available Cash balance.

### 7. ⚙️ Merged Profile Settings Panel
- Removed standalone settings screens. Clicking on your profile card footer acts as a direct redirect.
- **Academic Status Tracker**: Editable scholar biography details and dropdown selecting Academic Year (Freshman, Sophomore, etc.) that syncs to your sidebar footer in real time.
- **Avatar Emojis Picker**: Interactive selection of avatar emojis (🎓, 💻, 🍕, 🚀, etc.) updating icons globally.
- **Local Settings**: Updates global currencies (USD, INR, EUR, GBP, CAD) formatting numeric symbols and digit groupings.
- **Accent Themes Picker**: Toggles between 5 active color dot highlights (Indigo, Ocean Blue, Emerald Green, Crimson Rose, Sunset Gold) updating CSS HSL variables dynamically.
- **Data Maintenance**: Offers "Import Demo Dataset" for testing SVG charting coordinates instantly, and "Reset Account Ledger".

---

## 🛠️ Technology Stack
- **Structure**: Vanilla semantic HTML5 layout.
- **Styling**: Vanilla CSS3 custom properties with frosted glass backdrops, responsive grid setups, transitions, and native dark/light variables.
- **Logic**: Vanilla ES6 JavaScript (event loops, DOM caching, local storage mapping, math calculations).
- **Icons**: [Google Material Symbols Outlined](https://fonts.google.com/icons).
- **Typography**: `Outfit` (headings) & `Inter` (UI elements).

---

## 🧪 Automated Testing
Includes a test runner verifying mathematical computations, password validation rules, and user profile storage isolation.
- **Run verification**:
  ```bash
  node scratch/verify.js
  ```
