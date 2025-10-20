"use client";

import React, { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import img1 from "@/app/images/image 9.svg";
import img2 from "@/app/images/menu.svg";
import img4 from "@/app/images/logos_telegram.svg";
import img6 from "@/app/images/Frame 1261154809.svg";
import img5 from "@/app/images/logos_whatsapp-icon.svg";
import Link from "next/link";

import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/router";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const locale = e.target.value
    router.push(`/${locale}`)
  }

  const navLinks = [
    { href: "/about", label: "О нас" },
    { href: "/coverage", label: "Карта покрытия" },
    { href: "/infrastructure", label: "Инфраструктура" },
    { href: "/partners", label: "Партнеры" },
    { href: "/news", label: "Новости" },
    { href: "/vacanice", label: "Вакансии" },
  ];

  return (
    <html lang="en">
      <head>
        {/* 👇 Скрипт для немедленного применения темы */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const savedTheme = localStorage.getItem('theme') || 'light';
                if (savedTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased 
          bg-white text-gray-900 
          dark:bg-gray-900 dark:text-gray-100`}
      >
        <div className="w-[90%] mx-auto mt-4 flex flex-col min-h-screen">
          <header className="w-full">
            <nav className="flex justify-between items-center">
              <div>
                <Link href="/">
                  <Image src={img1} width={60} height={50} alt="Logo" />
                </Link>
              </div>

              <div className="hidden md:flex gap-6 font-medium text-base text-gray-800 dark:text-gray-200">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {label}
                  </Link>
                ))}
                <AnimatedThemeToggler />
                <select onChange={handleChange}>
                  <option value="en">EN</option>
                  <option value="ru">RU</option>
                </select>
              </div>

              <div>
                <button
                  aria-label="Open menu"
                  onClick={() => setDrawerOpen(true)}
                  className="md:hidden"
                >
                  <Image src={img2} width={40} height={50} alt="Menu" />
                </button>
              </div>
            </nav>
          </header>

          <main className="flex-grow mt-8">{children}</main>

          <footer className="flex flex-col md:flex-row justify-between items-center py-6 border-t border-gray-200 dark:border-gray-700 mt-12 gap-6">
            <div>
              <Image src={img6} width={240} height={50} alt="Footer Logo" />
            </div>

            <nav className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-700 dark:text-gray-300 font-medium text-sm">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="flex gap-6">
              <Image src={img4} width={40} height={40} alt="Telegram" />
              <Image src={img5} width={40} height={40} alt="WhatsApp" />
            </div>
          </footer>
        </div>

        <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <div className="w-64 p-6 flex flex-col h-full">
            <div className="flex justify-end">
              <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <CloseIcon />
              </IconButton>
            </div>

            <nav className="flex flex-col gap-4 mt-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400"
                  onClick={() => setDrawerOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </Drawer>
      </body>
    </html>
  );
}