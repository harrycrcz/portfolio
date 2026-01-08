import './globals.css'

export const metadata = {
  title: 'Renato "Harry" Cristaldo - Full-Stack Web Developer',
  description: 'Portfolio of Renato Cristaldo. Full-stack JavaScript developer specializing in React, Next.js, and modern web applications.',
  keywords: 'Developer, React, Next.js, JavaScript, Web Development, Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">
        {children}
      </body>
    </html>
  )
}