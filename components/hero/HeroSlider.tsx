"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import {
  FaTruck,
  FaShieldAlt,
  FaStar,
  FaWallet,
  FaSearch,
} from "react-icons/fa";

const slides = [
  {
    id: 1,
    title: "TOPDON PHOENIX ELITE",
    subtitle:
      "TOPDON Phoenix Elite, dealer-level diagnostics at a fraction of the cost. If you don't need the online programming capabilities, you may want to consider the PHOENIX LITE 2 which offers excellent value for money.",
    cta: "LEARN MORE",

    img: "/images/slider-device.png",
    bg: "/images/slider-bg.jpg",
  },
  {
    id: 2,
    title: "TOPDON PHOENIX ELITE",
    subtitle:
      "TOPDON Phoenix Elite, dealer-level diagnostics at a fraction of the cost. If you don't need the online programming capabilities, you may want to consider the PHOENIX LITE 2 which offers excellent value for money.",
    cta: "LEARN MORE",

    img: "/images/slider-device.png",
    bg: "/images/slider-bg.jpg",
  },
  {
    id: 3,
    title: "TOPDON PHOENIX ELITE",
    subtitle:
      "TOPDON Phoenix Elite, dealer-level diagnostics at a fraction of the cost. If you don't need the online programming capabilities, you may want to consider the PHOENIX LITE 2 which offers excellent value for money.",
    cta: "LEARN MORE",

    img: "/images/slider-device.png",
    bg: "/images/slider-bg.jpg",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const timer = useRef<any>(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goTo = (i: number) => setIndex(i);

  useEffect(() => {
    timer.current && clearInterval(timer.current);
    timer.current = setInterval(next, 6000);
    return () => clearInterval(timer.current);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0">
        <div className="relative h-[623px] w-full">
          <Image
            src={slide.bg}
            alt="background"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
        </div>

        {/* Over Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,20,0.65) 0%, rgba(10,14,20,0.9) 100%)",
          }}
        />
      </div>

      {/* Main Slider Container */}
      <div className="mx-auto relative z-10  max-w-[1280px] px-4 lg:px-[120px] h-[623px] flex flex-col">
        {/* Top Info Row */}
        <div className="flex items-center gap-10 pt-4 text-[#E8EEF5] text-sm opacity-90">
          <div className="flex items-center gap-3">
            <FaTruck className="text-white opacity-80 text-2xl" /> Free Delivery
          </div>

          <div className="flex items-center gap-3">
            {/* <FaShieldAlt className="text-white opacity-80" /> */}
            iCarsoft UK Authorised Dealer
          </div>

          <div className="flex items-center gap-3">
            <span className="text-yellow-400">★★★★★</span> Rated Excellent
          </div>

          <div className="flex items-center gap-3">
            {/* <FaWallet className="text-white opacity-80" /> */}
            <img src="/icons/buy-now.png" alt="icon" className="w-6 h-6" />
            Buy Now, Pay Later
          </div>

          <div className="flex items-center gap-3">
            <img
              src="/icons/found-it-cheaper.svg"
              alt="icon"
              className="w-6 h-6"
            />
            Found it Cheaper?
          </div>
        </div>

        {/* Content Row */}
        <div className="flex flex-1 items-center mt-10">
          {/* LEFT SIDE TEXT */}
          <div className="w-1/2">
            <h1 className="text-white font-menu font-semibold text-[46px] leading-tight tracking-wide">
              {slide.title}
            </h1>

            <p className="mt-6 text-[#c7d1db] text-lg leading-relaxed max-w-[540px]">
              {slide.subtitle}
            </p>

            <button className="mt-8 px-7 py-3 bg-[#ff605f] hover:bg-[#ff4d4d] transition text-white font-semibold text-sm rounded-lg shadow-lg">
              {slide.cta}
            </button>

            {/* DOTS FOR MOBILE */}
            <div className="mt-10 flex gap-4 lg:hidden">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-3 w-3 rounded-full transition ${
                    i === index ? "bg-[#ff605f]" : "bg-gray-400 opacity-50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-1/2 flex justify-end relative">
            <div className="w-[520px] h-auto">
              <Image
                src={slide.img}
                alt="device"
                width={520}
                height={400}
                className="object-contain drop-shadow-xl"
                priority
              />
            </div>
          </div>

          {/* LEFT ARROW */}
          <button
            onClick={prev}
            aria-label="previous"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] border border-white/10 shadow-xl"
          >
            <FiChevronLeft className="text-white w-7 h-7 opacity-80" />
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={next}
            aria-label="next"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] border border-white/10 shadow-xl"
          >
            <FiChevronRight className="text-white w-7 h-7 opacity-80" />
          </button>
        </div>

        {/* BIG BOTTOM DOTS */}
        <div className="absolute bottom-8 left-0 right-0 hidden lg:flex justify-center gap-5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-3 w-3 rounded-full transition ${
                i === index ? "bg-[#ff605f]" : "bg-gray-600 opacity-70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
