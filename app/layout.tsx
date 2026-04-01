import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Always Fit Resume',
  description:
    'A resume builder that auto-scales font size and line spacing to fit all content on exactly one A4 page.',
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
