'use client';

import React, { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import Link from 'next/link';
import { FaUser } from 'react-icons/fa';

const navLinks = [
 { name: 'Home', href: '#home' }, 
  { name: 'Services', href: '#services' },
  { name: 'Blog', href: '#blog' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Preventing body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900 via-gray-900 to-black backdrop-blur-md shadow-lg border-b border-gray-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-0">
              <div className="w-11 h-9 bg-gradient-to-r from-orange-600 to-purple-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">W</span>
              </div>
              <span className="text-xl font-bold text-white">EB-TECH</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex  items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-white hover:text-blue-500 font-medium transition-colors duration-200 relative group"
                >
                  {link.name}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              ))}
              <button className="cursor-pointer hover:bg-gradient-to-r from-orange-600 to-purple-400 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-xl transition-all duration-300 hover:scale-105">
                <FaUser className="text-white text-xl " />
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors z-50 relative"
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
            </button>
          </div>
        </div>
      </nav>

      {/* mobile sidebar */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-80 bg-white/95 backdrop-blur-xl shadow-2xl transform transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden`}
      >
        <div className="flex justify-end p-6">
          <button
            onClick={closeMenu}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close menu"
          >
            <HiX size={36} className="text-gray-700" />
          </button>
        </div>

        <div className="flex flex-col items-center space-y-8 mt-12">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="text-2xl font-semibold text-gray-800 hover:text-blue-500 transition-all duration-300 transform hover:scale-110"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={closeMenu}
            className="mt-10 bg-gradient-to-r from-orange-600 to-purple-400 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-110"
          >
            Get Started
          </button>
        </div>

        {/* Decorative gradient blob */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Dark overlay when mobile menu is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Spacer for fixed navbar */}
      <div className="h-16" />
    </>
  );
}
