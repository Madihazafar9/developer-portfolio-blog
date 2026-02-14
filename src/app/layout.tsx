import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'


export const metadata = {
title: 'Developer Portfolio',
description: 'Professional Developer Portfolio & Tech Blog',
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body>
<Navbar />
<main className="max-w-7xl mx-auto px-6 py-10">{children}</main>
<Footer />
</body>
</html>
)
}