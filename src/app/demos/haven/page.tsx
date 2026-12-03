import type { Metadata } from "next";
import { Booking } from "./booking";

export const metadata: Metadata = { title: "Haven Studio: online booking app" };

export default function Page() {
  return <Booking />;
}
