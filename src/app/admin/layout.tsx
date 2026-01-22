import React from "react";
import { Header } from "./_components/header";

const AdminLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <title>Admin</title>
      <main className="container mx-auto max-w-5xl">
        <Header />
        {children}
      </main>
    </>
  );
};

export default AdminLayout;
