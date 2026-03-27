# SpendSignal.ai

> You don't get a dashboard. You get the answer.

SpendSignal.ai is a Results-as-a-Service marketing analytics tool that tells you exactly what to **STOP**, **FIX**, **INVEST** in, or **OBSERVE** — with confidence scores — in 15 seconds.

![SpendSignal.ai](https://img.shields.io/badge/SpendSignal.ai-Marketing%20Analytics-3b82f6?style=for-the-badge)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/rupam1998/spendsignal-ai.git
   cd spendsignal-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your n8n webhook URL:
   ```
   N8N_WEBHOOK_URL=https://your-n8n-instance.railway.app/webhook/your-endpoint
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## 🌐 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rupam1998/spendsignal-ai)

### Manual Deploy

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add Environment Variables**
   In Vercel dashboard → Settings → Environment Variables:
   
   | Key | Value |
   |-----|-------|
   | `N8N_WEBHOOK_URL` | `https://n8n-production-3ad3.up.railway.app/webhook/clarity-analyze` |

4. **Deploy!**

## 🎨 Brand System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Signal Blue | `#3b82f6` | Primary, CTAs |
| Deep Space | `#0b1120` | Background |
| Pure Light | `#f1f5f9` | Headlines |
| Soft Gray | `#cbd5e1` | Body text |
| Stop Red | `#ef4444` | STOP actions |
| Fix Amber | `#f59e0b` | FIX actions |
| Invest Green | `#10b981` | INVEST actions |
| Observe Gray | `#64748b` | OBSERVE actions |

### Typography

- **Headings:** Inter Bold
- **Body:** Inter Regular
- **Data/Metrics:** JetBrains Mono

## 📁 Project Structure

```
spendsignal-frontend/
├── app/
│   ├── api/analyze/route.ts    # API proxy to n8n
│   ├── globals.css             # Brand styles
│   ├── layout.tsx              # Root layout + metadata
│   └── page.tsx                # Landing page
├── components/
│   ├── Navigation.tsx          # Sticky header
│   ├── Hero.tsx                # Hero section
│   ├── Problem.tsx             # Pain points
│   ├── Solution.tsx            # STOP/FIX/INVEST/OBSERVE
│   ├── HowItWorks.tsx          # 3-step process
│   ├── Demo.tsx                # Interactive analysis tool
│   ├── About.tsx               # Origin story
│   ├── Testimonial.tsx         # Social proof
│   ├── Contact.tsx             # Form + FAQ
│   ├── CTA.tsx                 # Final CTA
│   └── Footer.tsx              # Footer
├── public/                     # Static assets
├── tailwind.config.js          # Tailwind + brand colors
└── package.json
```

## 🔌 Backend Integration

The frontend connects to an n8n workflow for marketing analysis:

```
Frontend (Vercel) → /api/analyze → n8n Webhook (Railway)
```

### Expected n8n Response Format

```json
{
  "stop": [
    { "keyword": "...", "spend": 1250, "confidence": 94, "reason": "...", "metric": "..." }
  ],
  "fix": [...],
  "invest": [...],
  "observe": [...],
  "summary": {
    "totalKeywords": 214,
    "potentialSavings": 16908,
    "avgConfidence": 89
  }
}
```

## ✅ Features

- [x] Responsive design (mobile-first)
- [x] Dark theme with brand colors
- [x] Interactive file upload with drag & drop
- [x] Real-time analysis with loading states
- [x] STOP/FIX/INVEST/OBSERVE categorization
- [x] Confidence scores on recommendations
- [x] Contact form with FAQ accordion
- [x] Accessibility (WCAG 2.1 AA)
- [x] SEO optimized

## 📄 License

MIT License - feel free to use for your own projects.

## 👤 Author

**Rupam Patra**
- LinkedIn: [@rupam-patra](https://linkedin.com/in/rupam-patra/)
- GitHub: [@rupam1998](https://github.com/rupam1998)

---

Built with ❤️ using Next.js, Tailwind CSS, and n8n
