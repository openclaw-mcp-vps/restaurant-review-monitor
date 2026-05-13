import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Restaurant Review Monitor — Monitor Reviews Across All Platforms',
  description: 'Aggregate reviews from Google, Yelp, and TripAdvisor. Get real-time alerts for negative reviews and AI-generated response templates.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bb00473c-ba4f-4fc5-95aa-aeb9b17d1b23"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
