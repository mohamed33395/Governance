import type { Metadata } from "next";
import { PrivacyPolicyContent } from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description:
    "سياسة الخصوصية لمكتب المتخصصون في الحوكمة والامتثال للاستشارات الإدارية — كيف نجمع بياناتك ونستخدمها ونحميها.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
