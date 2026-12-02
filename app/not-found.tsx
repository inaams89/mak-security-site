import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container narrow center" style={{ padding: "80px 20px" }}>
      <h1 className="red-title">Page not found</h1>
      <p>The page you&apos;re looking for has moved. Try our <Link href="/services/">services</Link> or <Link href="/contact-us/">contact us</Link> on 0161 223 7281.</p>
    </section>
  );
}
