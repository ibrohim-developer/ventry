import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-3xl font-semibold">404</h1>
      <p className="mt-2 text-neutral-500">Sahifa topilmadi.</p>
      <Link href="/" className="mt-4 inline-block text-brand-600 hover:underline">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
