"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem } from "@/lib/contentful";

interface NavigationProps {
  items: NavigationItem[];
}

export function Navigation({ items }: NavigationProps) {
  const pathname = usePathname();

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Logo
            </Link>

            <div className="hidden md:flex space-x-6">
              {items.map((item, index) => {
                const isActive = pathname === item.link;
                return (
                  <Link
                    key={index}
                    href={item.link}
                    className={`transition-colors font-medium ${
                      isActive
                        ? "text-primary font-bold"
                        : "text-gray-700 hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Mobile menu button - simplified for MVP */}
          <div className="md:hidden">
            <button className="text-gray-700">Menu</button>
          </div>
        </div>
      </div>
    </nav>
  );
}
