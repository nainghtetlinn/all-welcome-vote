import { Metadata } from "next";
import React from "react";
import { Header } from "./_components/header";

export const metadata: Metadata = {
  title: "Admin",
};

const AdminLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <main className="container mx-auto max-w-5xl">
      <Header />
      {children}
    </main>
  );
};

export default AdminLayout;
