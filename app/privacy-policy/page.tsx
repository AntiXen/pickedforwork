import { MarkdownPage, pageMetadata } from "@/components/MarkdownPage";

export const metadata = pageMetadata("privacy-policy", "/privacy-policy/");

export default function Page() {
  return <MarkdownPage name="privacy-policy" />;
}
