import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-display font-bold text-luxury-black mb-4">
          404
        </h1>
        <p className="text-xl md:text-2xl font-display text-luxury-gray mb-2">
          Page Not Found
        </p>
        <p className="font-body text-luxury-silver mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-luxury-black text-white font-body text-sm font-medium tracking-wider uppercase hover:bg-luxury-charcoal transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
