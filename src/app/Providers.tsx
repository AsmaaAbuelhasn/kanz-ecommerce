
"use client";

import { AuthProvider } from "@/Context/AuthContext";
import { ToastProvider } from "@/Context/ToastContext";
import {SessionProvider} from "next-auth/react"

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <ToastProvider>{children}</ToastProvider>
    </SessionProvider>
  );
}
