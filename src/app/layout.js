import "./globals.css";
import ClientLayout from "@/client-layout";
import { ViewTransitions } from "next-view-transitions";

export const metadata = {
  title: "Godna",
  description: "Godna Studio",
  icons: {
    icon: "/godna/logos/godna-monogram.PNG",
    shortcut: "/godna/logos/godna-monogram.PNG",
    apple: "/godna/logos/godna-monogram.PNG",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ViewTransitions>
          <ClientLayout>{children}</ClientLayout>
        </ViewTransitions>
      </body>
    </html>
  );
}
