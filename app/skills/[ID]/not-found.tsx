import Link from "next/link";

export default function NotFound() {
  return <section className="p-4 flex flex-col gap-4 max-w-md mx-auto text-center border rounded m-4">
      <h1>404 Page Not Found</h1>
      <Link href="/skills" className="btn btn-outline mt-4">Back to Skills List</Link>
  </section>
}