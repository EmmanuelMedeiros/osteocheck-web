"use client";

import { useEffect } from "react";
import SideNavBar from "./SideNavBar";
import { useRouter } from "next/navigation";

export default function AuthLayout({
  children,
  mainClassName = "ml-64 pt-24 p-10 min-h-screen",
  containerClassName = "max-w-7xl mx-auto"
}: {
  children: React.ReactNode;
  mainClassName?: string;
  containerClassName?: string;
}) {

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [])

  return (
    <>
      <SideNavBar />
      <main className={mainClassName}>
        <div className={containerClassName}>
          {children}
        </div>
      </main>
    </>
  );
}
