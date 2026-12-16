import { ThemeProvider } from "next-themes";
import "./style.css";
import { copy } from "@/modules/mcp/data/copy";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata = {
  title: "Cakto MCP | Conecte sua IA",
  description: copy.pt.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <ThemeProvider
          attribute="data-theme"
          storageKey="cakto-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
