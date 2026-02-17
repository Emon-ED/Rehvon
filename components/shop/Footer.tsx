"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="py-16 border-b border-white/10 text-center">
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">
            Join the <span className="text-gold-500">Rehvon</span> Circle
          </h3>
          <p className="font-body text-sm text-white/60 mb-6 max-w-md mx-auto">
            Subscribe for exclusive collections, early access, and style inspiration.
          </p>
          <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/40 font-body text-sm focus:outline-none focus:border-gold-500"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gold-500 text-white font-body text-sm font-medium uppercase tracking-wider hover:bg-gold-600 transition-colors"
            >
              {subscribed ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Image
              src="https://i.ibb.co.com/4gFqg8ST/s1-1.png"
              alt="Rehvon"
              width={160}
              height={50}
              className="h-8 md:h-10 w-auto object-contain brightness-0 invert mb-4"
            />
            <p className="font-body text-sm text-white/60 leading-relaxed">
              Luxury in Every Thread. Premium men&apos;s fashion for the modern
              gentleman who values quality and sophistication.
            </p>
          </div>

          <div>
            <h5 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">
              Collections
            </h5>
            <ul className="space-y-2">
              {["Shirts", "Trousers", "Blazers", "Accessories"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/category/${item.toLowerCase()}`}
                    className="font-body text-sm text-white/60 hover:text-gold-500 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">
              Customer Care
            </h5>
            <ul className="space-y-2">
              {["Shipping & Returns", "Size Guide", "Contact Us", "FAQ"].map(
                (item) => (
                  <li key={item}>
                    <span className="font-body text-sm text-white/60 hover:text-gold-500 transition-colors cursor-pointer">
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h5 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">
              Connect
            </h5>
            <div className="flex space-x-4">
              {["Instagram", "Twitter", "Facebook"].map((social) => (
                <span
                  key={social}
                  className="font-body text-sm text-white/60 hover:text-gold-500 transition-colors cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-white/10 text-center">
          <p className="font-body text-xs text-white/40">
            &copy; {new Date().getFullYear()} Rehvon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
