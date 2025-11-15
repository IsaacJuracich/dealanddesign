import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CMS Admin Dashboard",
  description: "Content Management System Administration Panel",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-gray-50">{children}</div>;
}
