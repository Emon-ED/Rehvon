"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Don't show sidebar on login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      {/* Mobile sidebar toggle overlay can be added here */}
      <div className="ml-0 md:ml-64 transition-all">
        <header className="bg-white border-b border-gray-100 px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="md:hidden">
              <h1 className="text-lg font-display font-bold tracking-wider">
                REHVON <span className="text-gold-500 text-xs font-body">Admin</span>
              </h1>
            </div>
            <div className="hidden md:block" />
            <div className="flex items-center gap-4">
              <span className="text-sm font-body text-luxury-silver">
                Admin Panel
              </span>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
