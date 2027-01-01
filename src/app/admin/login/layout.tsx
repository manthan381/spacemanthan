import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | Space Manathan",
  description: "Sign in to manage Space Manathan content.",
  alternates: {
    canonical: "/admin/login",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
