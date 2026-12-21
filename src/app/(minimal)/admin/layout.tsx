import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/styles/admin.css";
import React from "react";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
