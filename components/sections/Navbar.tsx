"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <div className="text-2xl font-bold text-foreground">
              Luxe<span className="text-accent">Optics</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#categories"
              className="text-foreground hover:text-accent transition-colors"
            >
              Collections
            </Link>
            <Link
              href="#featured"
              className="text-foreground hover:text-accent transition-colors"
            >
              Featured
            </Link>
            <Link
              href="#why"
              className="text-foreground hover:text-accent transition-colors"
            >
              Why Us
            </Link>
            <Link
              href="#locations"
              className="text-foreground hover:text-accent transition-colors"
            >
              Stores
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:flex">
              <Search size={20} className="text-foreground" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:flex relative">
              <ShoppingCart size={20} className="text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:flex">
              <User size={20} className="text-foreground" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {isOpen ? (
                <X size={20} className="text-foreground" />
              ) : (
                <Menu size={20} className="text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="#categories"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Collections
            </Link>
            <Link
              href="#featured"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Featured
            </Link>
            <Link
              href="#why"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Why Us
            </Link>
            <Link
              href="#locations"
              className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              Stores
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
