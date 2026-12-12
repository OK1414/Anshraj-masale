import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Parampara Spices | Authentic Indian Masala, Spices & Homemade Chutneys',
  description:
    'Experience traditional stone-ground Indian spices, authentic Maharashtrian Goda Masala, fiery Kolhapuri Masala, whole spices, and homemade chutneys. Handcrafted purity in every pinch.',
  keywords: [
    'Indian spices',
    'Goda Masala',
    'Kolhapuri Masala',
    'homemade chutney',
    'whole spices',
    'authentic spices online',
    'traditional masala powders',
  ],
  openGraph: {
    title: 'Parampara Spices | Authentic Indian Spices & Homemade Masala Blends',
    description:
      'Discover traditional spices and flavorful masala blends crafted to bring authentic taste, aroma, and warmth to every meal.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parampara Spices | Authentic Indian Spices & Homemade Masala Blends',
    description:
      'Discover traditional spices and flavorful masala blends crafted to bring authentic taste, aroma, and warmth to every meal.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <body className="font-sans bg-[#FAF7F2] text-[#292524] antialiased selection:bg-[#B91C1C] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

