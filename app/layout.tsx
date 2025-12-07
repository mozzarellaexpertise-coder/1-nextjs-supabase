import "./globals.css";

export const metadata = {
  title: "Fruits CRUD",
  description: "Supabase + Next.js + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
