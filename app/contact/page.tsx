import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Vatsal Acharya Architects. Start your architectural project with a conversation.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
