import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LeeLee Studio - AI Image Generator',
  description: 'Generate AI images for LeeLee Studio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
