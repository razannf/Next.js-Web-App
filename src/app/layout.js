"use client";

const Layout = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Posts Web App</title>
        <meta name="description" content="A simple Next.js app" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default Layout;
