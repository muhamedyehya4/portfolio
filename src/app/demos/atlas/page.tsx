import type { Metadata } from "next";
import { Assistant } from "./assistant";

export const metadata: Metadata = { title: "Atlas: AI assistant chat app" };

export default function Page() {
  return <Assistant />;
}
