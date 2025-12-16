import React from "react";
import Topbar from "./Topbar";
import Header from "./Header";
import HeroSlider from "@/components/hero/HeroSlider";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main className="app-scale-wrapper">{children}</main>
    </>
  );
}
