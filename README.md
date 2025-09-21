# MindSpark - Mental Health Support App

A comprehensive mental health application built with Next.js, featuring AI-powered empathy tools and personalized resource suggestions.

## Features

- 🧠 **Mood Tracking**: Track your daily emotional well-being
- 🫁 **Breathing Exercises**: Guided breathing sessions for relaxation
- 🤖 **AI Empathy Tool**: AI-powered emotional support and guidance
- 📚 **Resource Finder**: Personalized mental health resources
- 🏆 **Achievements System**: Gamified wellness tracking
- 💬 **Chat Interface**: Interactive support conversations

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **AI Integration**: Google Genkit
- **Charts**: Recharts
- **State Management**: Zustand

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/cybershivaa/mindspark-app.git
   cd mindspark-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── achievements/       # Achievement tracking page
│   ├── breathing/          # Breathing exercises page
│   ├── mood/              # Mood tracking page
│   └── resources/         # Resource finder page
├── components/            # Reusable UI components
│   ├── mood/              # Mood-related components
│   ├── ui/                # Base UI components
│   └── layout/            # Layout components
├── ai/                    # AI integration and flows
├── lib/                   # Utilities and shared logic
└── hooks/                 # Custom React hooks
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
