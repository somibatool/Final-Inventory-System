import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { InventoryProvider } from "@/contexts/InventoryContext";
import { MainLayout } from "@/components/layout/MainLayout";
import { useState } from "react";
import styles from "./root.css?url";
import appStyles from "./app.css?url";

export const links = () => [
  { rel: "icon", href: "data:," },
  { rel: "stylesheet", href: styles },
  { rel: "stylesheet", href: appStyles },

  //  GOOGLE FONTS
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
  },
];

export default function App() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <InventoryProvider>
              <MainLayout>
                <Outlet />
              </MainLayout>
              <Toaster />
              <Sonner />
            </InventoryProvider>
          </TooltipProvider>
        </QueryClientProvider>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
