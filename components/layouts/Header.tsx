"use client";
import Image from "next/image";
import { useState } from "react";
import { FiSearch, FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import { IoMdCall } from "react-icons/io";
import Topbar from "./Topbar";
import Navbar from "./Navbar";
export default function Header() {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  return (
    <header className="w-full bg-bg1">
      {" "}
      <Topbar />{" "}
      <div
        className="mx-auto flex items-center justify-between w-full px-4 lg:px-[120px] py-5"
        style={{ maxWidth: "1440px" }}
      >
        {" "}
        {/* LEFT: Logo */}{" "}
        <div className="flex items-center gap-6">
          {" "}
          <div className="relative w-[210px] h-[59px]">
            {" "}
            {/* replace /images/logo.png with your exported logo */}{" "}
            <Image
              src="/images/albionshire.png"
              alt="Your Logo"
              fill
              style={{ objectFit: "contain" }}
              priority
            />{" "}
          </div>{" "}
        </div>{" "}
        {/* CENTER: nav / search (hide nav on small screens) */}{" "}
        <div className="flex-1 px-6 lg:px-8">
          {" "}
          <div className="flex items-center justify-center">
            {" "}
            <div className="w-full max-w-[560px]">
              {" "}
              <label htmlFor="site-search" className="sr-only">
                {" "}
                Search{" "}
              </label>{" "}
              <div className="relative text-textMuted" aria-hidden={false}>
                {" "}
                <input
                  id="site-search"
                  placeholder="Search Here..."
                  className="w-full rounded-md bg-transparent border border-[#26313A] px-5 py-3 text-textMuted placeholder:text-textMuted focus:outline-none focus:ring-0"
                />{" "}
                <button
                  aria-label="Search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full"
                >
                  {" "}
                  <FiSearch
                    size={18}
                    className="text-textMuted text-gray-400"
                  />{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        {/* RIGHT: call block + actions */}{" "}
        <div className="flex items-center gap-6">
          {" "}
          {/* Call block */}{" "}
          <div className="hidden md:flex items-center gap-1">
            {" "}
            <div className="flex items-center justify-center rounded-md p-2">
              {" "}
              <Image
                src="/icons/Vector.svg"
                alt="Phone icon"
                width={22.5}
                height={35}
                aria-hidden
              />{" "}
            </div>{" "}
            <div className="text-left">
              {" "}
              <div className="text-[12px] text-textMuted">
                Call us free
              </div>{" "}
              <div className="text-sm font-medium text-textLight">
                {" "}
                +1 86.36.166{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Actions */}{" "}
          <div className="flex items-center gap-4">
            {" "}
            <button
              aria-label="Account"
              className="flex items-center gap-2 text-textLight"
            >
              {" "}
              {/* <FiUser size={20} /> */}{" "}
              <img
                src="/icons/topbar-acc-logo.png"
                alt="icon"
                className="w-4 h-4"
              />{" "}
              <span className="hidden lg:inline text-textLight">Account</span>{" "}
            </button>{" "}
            <button aria-label="Wishlist" className="text-textLight">
              {" "}
              <FiHeart size={20} />{" "}
            </button>{" "}
            <button aria-label="Cart" className="text-textLight">
              {" "}
              <FiShoppingCart size={22} />{" "}
            </button>{" "}
            {/* Mobile menu toggle */}{" "}
            <button
              className="inline-flex items-center justify-center md:hidden p-2 rounded-md text-textLight"
              onClick={() => setOpenMobileMenu((s) => !s)}
              aria-label="Toggle menu"
            >
              {" "}
              ☰{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Mobile dropdown (simple) */}{" "}
      {openMobileMenu && (
        <div
          className="md:hidden bg-bg1 border-t"
          style={{ borderTop: "1px solid var(--bg-border)" }}
        >
          {" "}
          <div className="px-4 py-4">
            {" "}
            <nav className="flex flex-col gap-3 text-textLight">
              {" "}
              <a href="#" className="block">
                {" "}
                OBDeleven{" "}
              </a>{" "}
              <a href="#" className="block">
                {" "}
                Scanner Types{" "}
              </a>{" "}
              <a href="#" className="block">
                {" "}
                Car Makes{" "}
              </a>{" "}
              <a href="#" className="block">
                {" "}
                Service Reset Tools{" "}
              </a>{" "}
              <a href="#" className="block">
                {" "}
                Other Tools & Accessories{" "}
              </a>{" "}
            </nav>{" "}
          </div>{" "}
        </div>
      )}{" "}
      <Navbar />{" "}
    </header>
  );
}
