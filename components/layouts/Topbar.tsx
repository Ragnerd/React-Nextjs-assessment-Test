"use client";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Topbar() {
  return (
    <div
      className="w-full bg-bg1 border-b"
      style={{ borderBottom: "1px solid var(--bg-border)" }}
    >
      <div
        className="mx-auto flex items-center justify-between h-[45px] px-4 lg:px-[120px] text-[14px]"
        style={{ maxWidth: "1440px" }}
      >
        {/* LEFT LINKS */}
        <div className="flex items-center gap-3 text text-textMuted">
          <a href="#" className="hover:text-textLight text-primary">
            Home
          </a>
          <span className="opacity-50">|</span>

          <a href="#" className="hover:text-textLight text-gray-300">
            About
          </a>
          <span className="opacity-50">|</span>

          <a href="#" className="hover:text-textLight text-gray-300">
            Blog
          </a>
          <span className="opacity-50">|</span>

          <a href="#" className="hover:text-textLight text-gray-300">
            Contact
          </a>
        </div>

        {/* RIGHT CONTACT + SOCIAL */}
        <div className="flex items-center gap-4 text-textMuted">
          {/* EMAIL */}
          <a
            href="mailto:contact@abc.com"
            className="flex items-center gap-2 text-gray-300 hover:text-textLight"
          >
            <HiOutlineEnvelope size={18} />
            <span>contact@abc.com</span>
          </a>

          {/* Divider */}
          <span className="opacity-40">|</span>

          {/* Social Icons */}
          <div className="flex items-center gap-[17px]">
            <a href="#" className="text-gray-400">
              <FaFacebookF size={14} />
            </a>
            <a href="#" className="text-gray-400">
              <FaXTwitter size={14} />
            </a>
            <a href="#" className="text-gray-400">
              <FaInstagram size={14} />
            </a>
            <a href="#" className="text-gray-400">
              <FaYoutube size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
