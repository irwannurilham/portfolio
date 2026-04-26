# Portfolio AI - React App with Chatbot

A modern portfolio website featuring an AI chatbot powered by Google's Gemini and text-to-speech using ElevenLabs.

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` file in the root directory with your API keys. You can copy the `.env.example` file or create `.env` manually.

Example values:

```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
VITE_ELEVENLABS_VOICE_ID=EXAVITQu4vr4xnSDxMaL
```

### Run locally

- `npm run dev` — jalankan proyek dalam mode pengembangan
- `npm run build` — build produksi
- `npm run preview` — preview build produksi

### Deploy ke Vercel

Jika kamu ingin deploy ke Vercel, gunakan:

- Build command: `npm run build`
- Output directory: `dist`

Vercel akan otomatis membuat deploy setelah repo tersambung.

### Getting API Keys

- **Gemini API Key**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **ElevenLabs API Key**: Get from [ElevenLabs](https://elevenlabs.io/app/profile) (sign up for free tier)

## Features

- AI Chatbot with Indonesian personality "Alya"
- Text-to-speech integration
- Responsive design with Tailwind CSS
- Modern React with Vite

## API Quota & Rate Limiting

If you encounter 429 errors from Gemini API:

1. **Free Tier Limits**: Gemini has strict rate limits on free tier (60 requests/minute)
2. **Upgrade Plan**: Consider upgrading to paid tier for higher limits
3. **Wait & Retry**: The app automatically retries with exponential backoff
4. **Throttle Protection**: Built-in 3-second minimum delay between requests
5. **Offline Mode**: When API is completely unavailable, Alya switches to local responses

### Current Gemini Models Used:
- `gemini-1.5-flash` (primary - fastest & cheapest)
- `gemini-1.5-flash-latest` (fallback)
- `gemini-1.5-pro` (more capable fallback)
- `gemini-1.5-pro-latest` (final fallback)

### Troubleshooting

- **429 Errors**: Wait a few minutes, the app will auto-retry
- **404 Errors**: Model might be deprecated, app will try other models
- **All APIs Fail**: App switches to local fallback mode with basic responses
- **TTS Not Working**: Verify ElevenLabs API key and account status

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Google Gemini AI
- ElevenLabs TTS
