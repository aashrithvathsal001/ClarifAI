# AI Study Topic Explainer

A Next.js web application that helps students understand complex study topics using AI-powered explanations. Enter any topic and receive a clear, concise, student-friendly explanation in seconds.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Deployment**: Vercel

## How It Works

1. The student enters a study topic (e.g., "Photosynthesis", "Binary Search")
2. The app sends a `POST` request to `/api/explain` with the topic
3. The API route uses the Gemini AI model to generate a student-friendly explanation
4. The explanation is displayed in a clean card on the page

### AI Prompt Structure

The system sends the following prompt to the AI model:

```
Explain the topic "<topic>" in simple terms suitable for a student.
Include key concepts and keep the explanation concise and easy to understand.
```

### API Endpoint

**`POST /api/explain`**

Request body:
```json
{
  "topic": "photosynthesis"
}
```

Response:
```json
{
  "explanation": "Photosynthesis is the process by which plants make their own food using sunlight..."
}
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (free from [Google AI Studio](https://aistudio.google.com/))

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-study-explainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory (or edit the existing one):
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── page.tsx                  # Main page (client component)
├── layout.tsx                # Root layout with metadata
├── globals.css               # Global styles & animations
├── api/
│   └── explain/
│       └── route.ts          # POST /api/explain endpoint
components/
├── TopicInput.tsx            # Topic input form component
├── ExplanationCard.tsx       # Explanation display card
lib/
└── aiClient.ts               # Gemini AI client
.env.local                     # Environment variables (not committed)
```

## Deployment on Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add the `GEMINI_API_KEY` environment variable in Vercel's project settings:
   - Go to **Settings → Environment Variables**
   - Add `GEMINI_API_KEY` with your API key value
4. Deploy — Vercel will automatically build and deploy the app

The application is ready for zero-config deployment on Vercel with no additional setup required.
