# 🚀 Credex AI Audit Dashboard

A modern AI-powered SaaS dashboard built with Next.js, TypeScript, Tailwind CSS, and React.  
This platform helps teams analyze AI tool spending, optimize subscription plans, visualize savings, and export professional audit reports.

---

## ✨ Features

- 🔍 AI Tool Spend Analysis
- 📊 Interactive Analytics Dashboard
- 💡 Smart Plan Recommendations
- 📈 Savings Visualization Charts
- 🎨 Modern Glassmorphism UI
- ⚡ Smooth Animations with Framer Motion
- 📄 PDF Audit Report Export
- 💾 Local Storage Persistence
- 📱 Fully Responsive Design
- 🌙 Premium Dark Theme

---

## 🛠️ Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS

### UI & Animations
- Framer Motion
- Recharts
- React CountUp

### Forms & Validation
- React Hook Form
- Zod

### PDF Export
- jsPDF
- html2canvas

---

## 📂 Project Structure

```bash
src/
│
├── app/
│   └── page.tsx
│
├── components/
│   ├── audit/
│   │   ├── results-card.tsx
│   │   └── savings-chart.tsx
│   │
│   ├── forms/
│   │   └── audit-form.tsx
│   │
│   └── ui/
│
├── data/
│   └── tools.ts
│
├── lib/
│   └── audit-engine.ts
│
└── types/
    └── result.ts
