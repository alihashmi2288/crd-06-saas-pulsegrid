import { setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/pulsegrid/Footer';
import { Navbar } from '@/components/pulsegrid/Navbar';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-bg text-fg">
      <Navbar />
      <main className="flex-1">{props.children}</main>
      <Footer />
    </div>
  );
}
