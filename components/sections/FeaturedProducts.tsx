"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function FeaturedProducts() {
  return (
    <section className="w-full bg-[#1A1F28] text-[var(--text-light)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-[120px] py-[60px]">
        {/* Header */}
        <div className="mb-[32px]">
          <h2 className="font-menu text-[34px] font-bold italic uppercase mb-[16px]">
            Featured Products
          </h2>
          <div className="flex items-center justify-between">
            {/* Filters */}
            <div className="flex items-center gap-[12px]">
              <span className="px-[14px] py-[6px] rounded-md bg-[#FF4D4D] text-[14px] font-semibold">
                All
              </span>
              {["Special", "Popular", "New/Used", "Certified"].map((item) => (
                <span
                  key={item}
                  className="text-[14px] text-white cursor-pointer"
                >
                  {item}
                </span>
              ))}
              <span className="ml-[16px] text-[14px] text-[#738199] cursor-pointer">
                See All Products →
              </span>
            </div>

            {/* Arrows */}
            <div className="flex gap-[8px]">
              {/* Left arrow */}
              <button
                type="button"
                className="rounded-md flex items-center justify-center"
                aria-label="Previous"
              >
                <Image
                  src="/icons/arrow-left.png"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>

              {/* Right arrow */}
              <button
                type="button"
                className="rounded-md flex items-center justify-center"
                aria-label="Previous"
              >
                <Image
                  src="/icons/arrow-right.png"
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[24px]">
          {/* CARD */}
          <ProductCard
            image="/images/product-1.svg"
            badge="SALE"
            title="VDubDiag for VW Audi Skoda Seat"
            price="£79.99"
            oldPrice="£89.99"
          />

          <ProductCard
            image="/images/product-2.svg"
            badge="NEW"
            title="ANCEL VD700 FOR AUDI, SEAT, SKODA, VOLKSWAGEN..."
            price="£89.99"
            oldPrice="£129.99"
          />

          <ProductCard
            image="/images/product-3.svg"
            badge="SOLD OUT"
            title={{
              primary: "OBDeleven Pro Pack (NextGen)",
              secondary: "Bluetooth Scanner",
            }}
            price="£114.99"
            oldPrice="£139.99"
            disabled
          />

          <ProductCard
            image="/images/product-4.svg"
            title="iCarsoft CR MAX – 2024 Full System All Makes..."
            price="£349.99"
            oldPrice="£429.99"
          />
        </div>

        {/* Divider */}
        <div className="mt-[56px] border-t border-[#253146]" />
      </div>
    </section>
  );
}

type StructuredTitle = {
  primary: string;
  secondary: string;
};

type CardProps = {
  image: string;
  title: string | StructuredTitle;
  price: string;
  oldPrice?: string;
  badge?: "SALE" | "NEW" | "SOLD OUT";
  disabled?: boolean;
};

function ProductCard({
  image,
  title,
  price,
  oldPrice,
  badge,
  disabled,
}: CardProps) {
  return (
    <div className="relative border border-[#253146] rounded-[15px] overflow-hidden flex flex-col gap-[20px] pb-[20px]">
      {/* Wishlist */}
      <div className="absolute top-[12px] left-[12px] z-10">
        <button className="w-[28px] h-[28px] rounded-md bg-[#253146] flex items-center justify-center">
          ♡
        </button>
      </div>

      {/* Badge */}
      {badge && (
        <div
          className={`absolute top-[12px] right-[12px] z-10 px-[10px] py-[4px] text-[12px] font-bold rounded-md
            ${
              badge === "SALE"
                ? "bg-[#FF4D4D]"
                : badge === "NEW"
                ? "bg-[#22C55E]"
                : "bg-black"
            }
          `}
        >
          {badge}
        </div>
      )}

      {/* Image */}
      <div className="w-full h-[220px] relative">
        <Image
          src={image}
          alt=""
          fill
          className={`object-cover ${disabled ? "opacity-50" : ""}`}
        />
      </div>

      {/* Content */}
      <div className="px-[18px] flex flex-col gap-[20px]">
        {/* Rating */}
        <div className="flex items-center gap-[6px] text-[13px] text-[#B0B7C3]">
          Rating:
          <span className="text-yellow-400">★★★★★</span>
        </div>

        {/* Divider */}
        <div className="border-t border-[#253146]"></div>

        {/* Title */}
        <h3 className="font-menu text-[14px] font-bold text-[#838896] leading-[14px] h-[42px]">
          {typeof title === "string" ? (
            <span className="line-clamp-2">{title}</span>
          ) : (
            <>
              <span className="block whitespace-nowrap">{title.primary}</span>
              <span className="block truncate">{title.secondary}</span>
            </>
          )}
        </h3>

        {/* Divider */}
        <div className="border-t border-[#253146]"></div>

        {/* Price */}
        <div className="flex items-center gap-[8px]">
          <span className="text-[#FF4D4D] font-bold text-[16px]">{price}</span>
          {oldPrice && (
            <span className="text-[#738199] line-through text-[14px]">
              {oldPrice}
            </span>
          )}
          <span className="text-[#738199] text-[13px]">Inc. VAT</span>
        </div>
        {/* Button */}
        <Button
          disabled={disabled}
          variant="secondary"
          className="mt-[8px] rounded-full bg-[#2A3343] text-[#9FB0BE] hover:bg-[#323E54]"
        >
          <Image src="/icons/cart-icon.svg" alt="" width={24} height={24} />
          <span>Add to Cart</span>
        </Button>
      </div>
    </div>
  );
}
