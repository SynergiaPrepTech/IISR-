import "./globals.css";
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="motion-safe:has-[#top]:scroll-smooth">
      <body className="has-[#top_dialog[open]]:overflow-hidden">{children}</body>
    </html>
  );
}
