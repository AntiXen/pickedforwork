import { MarkdownPage, pageMetadata } from "@/components/MarkdownPage";

export const metadata = pageMetadata("terms", "/terms/");

export default function Page() {
  return <MarkdownPage name="terms" />;
}
