import type { Metadata } from 'next';
import '@fontsource-variable/vazirmatn';
import './globals.css';
export const metadata: Metadata = { title: 'TEMPO CROWN | نمایشگاه ساعت‌های لوکس', description: 'نمایشگاه مفهومی ساعت‌های لوکس؛ تلاقی هنر، دقت و طراحی.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body>{children}</body></html>; }