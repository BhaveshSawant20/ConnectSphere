import { Public_Sans } from "next/font/google";
import "./globals.css";
import StyledComponentsRegistry from "@/lib/AntRegistry";
import { ClerkProvider } from "@clerk/nextjs";
import "@/styles/typography.css";
import QueryProvider from "@/lib/QueryProvider";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
export const metadata = {
  title: "Connect Sphere",
  description: "Connect to people across the Globe",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  // Also supported by less commonly used
  // interactiveWidget: 'resizes-visual',
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        signIn: {
          variables: { colorPrimary: "#F9AA11" },
        },
        signUp: {
          variables: { colorPrimary: "#F9AA11" },
        },
      }}
    >
    <html lang="en">
      <body className={publicSans.className}>
        <QueryProvider>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        </QueryProvider>
        </body>
    </html>
    </ClerkProvider>
  );
}
