import React from "react";
import Link from "next/link";
import { NavigationItem } from "@/lib/contentful";

interface FooterProps {
  items: NavigationItem[];
}

export function Footer({ items }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">
              © 2024 Multi-Site MVP. All rights reserved.
            </p>
          </div>

          {items && items.length > 0 && (
            <div className="flex space-x-6">
              {items.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
