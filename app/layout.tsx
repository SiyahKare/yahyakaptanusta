import "./admin.css";
export const metadata = { title: "CRM", robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
