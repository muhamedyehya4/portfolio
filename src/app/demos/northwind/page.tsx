import type { Metadata } from "next";
import { Dashboard } from "./dashboard";

export const metadata: Metadata = { title: "Northwind: analytics dashboard" };

export default function Page() {
  return <Dashboard />;
}
