# MoneyPath AI - AI-Powered Financial Companion

![MoneyPath AI](https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&h=300&fit=crop&auto=format)

MoneyPath AI is a comprehensive multilingual financial companion platform that assists rural, semi-urban, and elderly users in India with financial literacy, goal planning, and scheme recommendations through an intelligent chatbot and interactive dashboard.

## Features

- ✅ **Bilingual Support (Hindi + English)** - Complete multilingual experience with text-to-speech and speech-to-text
- ✅ **OTP-Based Authentication** - Secure phone number login without passwords
- ✅ **Voice-Enabled Onboarding** - Interactive financial profiling with voice input/output
- ✅ **AI Financial Advisor** - Intelligent chatbot for personalized guidance
- ✅ **Smart Goal Planning** - AI-powered forecasting with ARIMA/LSTM models
- ✅ **Financial Health Dashboard** - Visual analytics with expense breakdown and savings insights
- ✅ **Government Scheme Recommendations** - Personalized suggestions based on eligibility
- ✅ **Financial Literacy Hub** - Public educational resources with audio explanations
- ✅ **Proactive Alerts** - Real-time notifications for financial events
- ✅ **Scenario Planning** - Interactive tools to simulate financial decisions
- ✅ **Responsive Design** - Optimized for mobile and desktop
- ✅ **Accessibility First** - Large fonts, clear icons, screen reader support

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=690c0706fb7423bbdde4b7a9&clone_repository=690c146efb7423bbdde4b835)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Build MoneyPath AI — AI-Powered Financial Companion Website
> 
> Project Name: MoneyPath AI
> Goal: Build a multilingual (Hindi + English) AI-powered financial companion website that assists rural, semi-urban, and elderly users in India with financial literacy, goal planning, and scheme recommendations through an intelligent chatbot and interactive dashboard.
> 
> 🔐 1. Authentication & Access Control
> 
> Implement Login and Signup using phone number and OTP only (no password, to support elderly users).
> 
> Support Hindi and English throughout the authentication flow. (users can choose)
> 
> Users must complete onboarding before accessing the dashboard.
> 
> Non-registered visitors can still access the Literacy Hub and basic chatbot with limited features.
> 
> 🧭 2. Multilingual Onboarding (Text + Voice)
> 
> Guided onboarding process (Hindi & English) with simple MCQ-style questions and voice/speech input/output (use STT for input and TTS for output).
> 
> Collect and validate the following details:
> 
> Name, age, occupation, household size
> 
> Monthly income and expenses
> 
> Financial goals (e.g., education, farming, marriage, health)
> 
> Time frame for each goal
> 
> Existing loans or debts
> 
> Onboarding questions should have audio playback for all text, and users can reply by speaking or selecting options.
> 
> Data should be securely stored in the PostgreSQL database.
> 
> 🧩 3. Data Profiling & Analytics
> 
> After onboarding, generate a financial profile using the collected data.
> 
> Compute and display:
> 
> Savings rate
> 
> Expense ratio
> 
> Risk tolerance
> 
> Income stability
> 
> Financial persona (e.g., saver, spender, planner)
> 
> Display results visually in the Dashboard (in both Hindi and English).
> 
> All analytics should be explainable in simple language (use icons, simple text, or voice playback).
> 
> 📈 4. Analytics Engine & Goal Forecasting
> 
> Use AI/ML models (ARIMA or LSTM) to forecast how long it will take users to achieve each goal.
> 
> Generate a Financial Health Score based on income, expenses, and savings trends.
> 
> Display forecast results in the Dashboard as:
> 
> Goal progress bars (time vs amount saved)
> 
> Health scorecard (numeric + descriptive)
> 
> Timeline forecasts (e.g., "At this rate, you can achieve your goal in 18 months")
> 
> Support bilingual display and voice narration.
> 
> 💰 5. Recommendation System
> 
> Recommend suitable government schemes, savings, or investment options based on:
> 
> User profile (income, occupation, location, goals)
> 
> Financial persona and eligibility criteria
> 
> Each recommendation should include:
> 
> Name of scheme or product
> 
> Eligibility details
> 
> Projected benefits and timelines
> 
> Simple explanation and link to external sources (if applicable)
> 
> Recommendations displayed on the Dashboard, both in Hindi and English, with audio explanations.
> 
> 💬 6. AI Chatbot & Voice Agent
> 
> Implement a chatbot accessible site-wide.
> 
> Chatbot should:
> 
> Understand and respond in Hindi and English (auto-detect or toggle option).
> 
> Accept text and voice input, reply with text and speech output (using gTTS, pyttsx3, or equivalent).
> 
> Provide financial guidance, explain dashboard metrics, and answer user questions.
> 
> Issue proactive alerts:
> 
> Overspending detected
> 
> Delayed goal progress
> 
> New scheme eligibility
> 
> Alerts should also appear as notifications in the dashboard.
> 
> Basic chatbot access (only FAQs, literacy help) should be available to non-logged-in users.
> 
> 📊 7. Dashboard & Visualization
> 
> Accessible only after onboarding.
> 
> Display:
> 
> Expense breakdown (pie charts)
> 
> Goal progress bars
> 
> Financial health scorecard
> 
> Scenario simulation sliders (e.g., adjust savings, reduce expenses to see updated forecasts)
> 
> All visuals must be bilingual and simple, with clear colors, large fonts, and voice narration on hover or click.
> 
> Design: Minimal yet modern, elegant, and "grand" with soft gradients, rounded edges, and ample spacing.
> 
> 📚 8. Financial Literacy Hub
> 
> Publicly accessible Financial Literacy Hub that includes:
> 
> Glossary of financial terms (Hindi + English)
> 
> Educational guides and tutorials on:
> 
> Saving and budgeting
> 
> Government schemes
> 
> Investment basics
> 
> Simple, visual learning modules with audio explanations.
> 
> Option for users to "Listen" instead of reading (TTS-enabled).
> 
> 🗃️ 9. Database & Backend (PostgreSQL)
> 
> Use PostgreSQL as the primary database.
> 
> Core tables:
> 
> users: demographics, preferences, income, expenses
> 
> transactions: categorized financial data
> 
> goals: user-defined financial targets
> 
> financial_profile: computed metrics
> 
> schemes: government/investment details
> 
> recommendations: personalized suggestions
> 
> alerts: proactive notifications
> 
> literacy_content: educational resources
> 
> chat_logs: store chatbot conversations for future improvement
> 
> Ensure data encryption, ACID compliance, and secure access.
> 
> ⚙️ 10. Non-Functional Requirements
> 
> Performance: Responses (dashboard, chatbot) under 3 seconds.
> 
> Availability: 99% uptime target.
> 
> Security: Encrypt all sensitive data; OTP-based authentication.
> 
> Usability: Intuitive interface, large buttons, bilingual text, icons for easy understanding.
> 
> Accessibility: Screen reader support, large fonts, clear visuals.
> 
> Maintainability: Modular code (chatbot, analytics, dashboard, literacy hub).
> 
> Scalability: Support future regional languages and more users easily.
> 
> 🎨 11. UI/UX Design Guidelines
> 
> Minimal yet grand aesthetic: white background, soft pastel accents, and modern typography.
> 
> Navigation: clean top bar with sections – Dashboard, Chatbot, Literacy Hub, Profile.
> 
> Dashboard: card-based layout with visual summaries.
> 
> Accessibility-first: all actions clearly labeled and voice-enabled.
> 
> Animations: light and purposeful (e.g., smooth fade-in for charts).
> 
> 🧾 12. Final Deliverables
> 
> Fully functional multilingual web app (Hindi/English).
> 
> OTP login/signup system.
> 
> Voice + text-based onboarding questionnaire.
> 
> Dashboard with financial profiling, analytics, and goal forecasting.
> 
> Scheme and investment recommendation engine.
> 
> Full bilingual AI chatbot with proactive alerts.
> 
> Public financial literacy hub.
> 
> PostgreSQL database with all core tables.
> 
> Clean, responsive UI/UX suitable for mobile and web.
> 
> Deployment-ready application with documentation.
> 
> Optional Future Enhancements
> 
> Add regional languages (Tamil, Telugu, Marathi, Bengali).
> 
> Integrate live government APIs for schemes.
> 
> Add visual avatars for the chatbot.
> 
> Include offline mode for limited functionality."

### Code Generation Prompt

> "Based on the content model I created for "Build MoneyPath AI — AI-Powered Financial Companion Website", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic
- **Authentication**: OTP-based phone authentication
- **Voice**: Web Speech API (Speech Recognition & Synthesis)
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- Cosmic account with bucket created
- Environment variables configured

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching User Profile

```typescript
import { cosmic } from '@/lib/cosmic'

async function getUserProfile(userId: string) {
  const { object } = await cosmic.objects
    .findOne({
      type: 'users',
      id: userId
    })
    .props(['id', 'title', 'metadata'])
    .depth(1)
  
  return object
}
```

### Creating Financial Goal

```typescript
async function createGoal(userId: string, goalData: any) {
  const { object } = await cosmic.objects.insertOne({
    type: 'goals',
    title: goalData.title,
    metadata: {
      user: userId,
      target_amount: goalData.targetAmount,
      time_frame: goalData.timeFrame,
      category: goalData.category,
      status: 'active'
    }
  })
  
  return object
}
```

### Fetching Government Schemes

```typescript
async function getRecommendedSchemes(userProfile: any) {
  const { objects } = await cosmic.objects
    .find({
      type: 'schemes',
      'metadata.income_bracket': userProfile.metadata.income_bracket
    })
    .props(['id', 'title', 'slug', 'metadata'])
    .depth(1)
  
  return objects
}
```

## Cosmic CMS Integration

This application uses Cosmic as its content management system to store and manage:

- **User Profiles**: Demographics, preferences, income, and expenses
- **Financial Goals**: User-defined targets with progress tracking
- **Government Schemes**: Scheme details with eligibility criteria
- **Literacy Content**: Educational articles and glossary terms
- **Chat Logs**: Conversation history for personalized assistance
- **Alerts**: Notification templates and triggers
- **Recommendations**: Personalized scheme and investment suggestions

All content is dynamically fetched from Cosmic and supports bilingual display (Hindi/English) with voice narration capabilities.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the "Deploy with Vercel" button above
2. Connect your GitHub repository
3. Configure environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Environment Variables

Make sure to set these in your deployment platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Features & Functionality

### Public Access (No Login Required)
- Financial Literacy Hub with educational content
- Basic chatbot for FAQs and guidance
- Scheme browser
- Hindi/English language toggle

### Authenticated Features
- Personalized dashboard with financial health score
- Goal tracking and AI-powered forecasting
- Expense breakdown and analytics
- Personalized scheme recommendations
- Full chatbot with proactive alerts
- Scenario planning tools
- Voice-enabled interactions

### Voice Features
- Text-to-speech for all content
- Speech-to-text for user input
- Voice-guided onboarding
- Audio explanations for schemes and analytics

## License

MIT License - feel free to use this project for your own purposes.

## Support

For questions or issues, please visit the [Cosmic documentation](https://www.cosmicjs.com/docs) or open an issue in this repository.

<!-- README_END -->