import Link from "next/link";
import { Header, Footer } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap page">
        <h1>That page isn't here</h1>
        <p>It may have moved when a guide was updated. Try the <Link href="/">home page</Link> or pick a topic above.</p>
      </main>
      <Footer />
    </>
  );
}
