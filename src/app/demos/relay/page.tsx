import type { Metadata } from "next";
import { LaunchPage } from "./launch-page";

export const metadata: Metadata = {
  title: "Relay: AI support agent (SaaS landing page)",
};

export default function Page() {
  return <LaunchPage />;
}
