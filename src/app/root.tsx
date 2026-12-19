import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import "./app.css";
import React from "react";
import type {Route} from "../../.react-router/types/src/app/+types/root";
import {Header} from "~/widgets/header";
import {Footer} from "~/widgets/footer";
import favicon from "/src/shared/assets/icons/favicon.png"

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <title>NowaNews</title>
        <meta name="theme-color" content="#f472b6" />
        <meta name="description" content="NowaNews is a responsive news aggregator with category feeds and search." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="NowaNews" />
        <meta property="og:title" content="NowaNews" />
        <meta property="og:description" content="Daily news across AI, business, culture, entertainment, and health." />
        <meta property="og:url" content="https://nowanews.vercel.app" />
        <meta name="twitter:card" content="summary" />
        <link rel="canonical" href="https://nowanews.vercel.app" />
        <link
          rel="icon"
          href={favicon}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Outlet />
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
