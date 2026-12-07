export const metadata = {
  title: 'CarFriendly — Car Buying, The Friendly Way | No Commission',
  description: 'Buy and sell cars in Preston & North West. No commission. £1/day max £60 for a year. Call FREE, Viewing £30 refundable if you don’t like the car — or FREE if seller made viewing free. Safe escrow, 24hr cooling-off.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}