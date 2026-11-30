import type { Metadata } from "next";
import { PartnerLoginForm } from "@/components/partner/login-form";

export const metadata: Metadata = { title: "Partner login" };

export default function PartnerLoginPage() {
  return <PartnerLoginForm />;
}
