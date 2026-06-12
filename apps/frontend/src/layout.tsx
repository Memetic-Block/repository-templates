import { h, type Children } from './jsx/jsx-runtime';

export const Layout = ({ title, children }: { title: string; children?: Children }) => (
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <link rel="stylesheet" href="/styles.css" />
      <script src="/htmx.min.js" defer></script>
    </head>
    <body>
      <main>{children}</main>
    </body>
  </html>
);
