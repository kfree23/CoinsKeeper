# 💰 CoinsKeeper

A personal expense tracker built with React to help you manage your money, track spending habits, and reach your financial goals.

## 🚧 Project Status: In Development

This is a learning project built from scratch to deepen my understanding of React. I'm building in public and documenting my progress as I go.

**Currently working on:** Wiring up form functionality and connecting components with props.

## ✨ Features (Planned)

- **Dashboard** — Overview of balances, recent transactions, and spending trends
- **Add Entry** — Log income and expenses with category, date, and payment method
- **Monthly Bills** — Track recurring payments and due dates
- **Budget** — Set spending limits by category and monitor progress
- **Goals** — Save toward financial goals and track contributions
- **Charts** — Visualize spending patterns with Recharts

## 🛠️ Built With

- **React** (Hooks: useState, useEffect)
- **React Router** — Client-side routing
- **Recharts** — Data visualization
- **Vite** — Build tool and dev server
- **CSS** — Grid, Flexbox, custom styling

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   ├── AddEntry/
│   ├── MonthlyBills/
│   ├── Budget/
│   ├── Goals/
│   └── Sidebar/
├── data/
│   └── (sample data files)
├── App.jsx
└── index.css
```

## 🎯 What I'm Learning

- **React state management** — useState for local and lifted state
- **Controlled components** — Forms with value + onChange pattern
- **Props and data flow** — Passing state down, setters for updates
- **Derived data** — Calculating values instead of storing redundant state
- **Component architecture** — Where state lives and why
  

## 📝 Development Log

### Phase 1: UI First ✅
- Built static UI for all pages
- Implemented responsive layouts with CSS Grid/Flexbox
- Created reusable styling patterns

### Phase 2: Functionality (In Progress)
- [x] Set up global state in App.jsx
- [x] Wired up AddEntry form with controlled inputs
- [x] Connected form submission to transactions state
- [x] Passed transactions to Dashboard via props
- [ ] Display real transaction data on Dashboard
- [ ] Wire up Bills, Budget, Goals pages
- [ ] Connect charts to real data

### Phase 3: Polish (Upcoming)
- [ ] Form validation
- [ ] Local storage persistence
- [ ] Component extraction and cleanup
- [ ] Responsive refinements

## 🤝 Acknowledgments

Building this with guidance from Claude as my senior React mentor. Learning by doing, one component at a time.

---

*This project is part of my journey to become a frontend developer. Follow along as I build and learn!*
