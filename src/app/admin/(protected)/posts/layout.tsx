import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Posts | Space Manathan",
  description: "Manage blog posts for Space Manathan.",
  alternates: {
    canonical: "/admin/posts",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPostsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
