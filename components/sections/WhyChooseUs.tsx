import React from "react";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#1A1F28] text-[var(--text-light)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-[120px] pt-[56px]">
        {/* Title */}
        <h3 className="text-[34px] font-menu font-extrabold italic tracking-tight mb-[48px]">
          WHY CHOOSE US?
        </h3>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[48px]">
          {/* Item 1 */}
          <div className="flex gap-[24px]">
            {/* Left rail: icon + number */}
            <div className="flex flex-col items-center w-[48px] flex-shrink-0">
              {/* SVG Icon */}
              <img
                src="/icons/Group.svg"
                alt=""
                className="w-[28px] h-[28px] mb-[16px]"
                aria-hidden
              />

              {/* Shady number */}
              <div className="flex items-start justify-right w-[48px] h-[192px]">
                <span
                  className="font-menu text-[56px] font-bold italic leading-[71px] text-transparent"
                  style={{
                    WebkitTextStroke: "1px #253146",
                  }}
                >
                  1
                </span>
              </div>
            </div>

            {/* Right content */}
            <div>
              <h4 className="text-[20px]  font-semibold mb-[12px] leading-tight">
                Excellent customer service{" "}
              </h4>

              <p className="max-w-[290px] font-menu text-[14px] font-normal leading-[24px] tracking-normal text-[#CCCCCC]">
                We genuinely believe the key to success is serving our
                customers. Being there for you before and after the sale. See
                our feedback to get a feel for how much we genuinely care about
                our customers.
              </p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex gap-[24px]">
            {/* Left rail: icon + number */}
            <div className="flex flex-col items-center w-[48px] flex-shrink-0">
              {/* SVG Icon */}
              <img
                src="/icons/tools2.svg"
                alt=""
                className="w-[28px] h-[28px] mb-[16px]"
                aria-hidden
              />

              {/* Shady number */}
              <div className="flex items-start justify-right w-[48px] h-[192px]">
                <span
                  className="font-menu text-[56px] font-bold italic leading-[71px] text-transparent"
                  style={{
                    WebkitTextStroke: "1px #253146",
                  }}
                >
                  2
                </span>
              </div>
            </div>

            {/* Right content */}
            <div>
              <h4 className="text-[20px] font-menu font-semibold mb-[12px] leading-tight">
                Tools you can trust
              </h4>

              <p
                className="max-w-[290px] font-menu text-[14px] font-normal leading-[24px] tracking-normal text-[#CCCCCC]"
                style={{ fontFamily: "Poppins" }}
              >
                We know the diagnostics industry can be a minefield, terms such
                as EOBD2, OBDII, CANBUS, UDS and with so many scanners to choose
                from it can be difficult to decide what to buy. We’ll talk you
                through the options and we’ll never up sell. We’ll advise what’s
                appropriate for you.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex gap-[24px]">
            {/* Left rail: icon + number */}
            <div className="flex flex-col items-center w-[48px] flex-shrink-0">
              {/* SVG Icon */}
              <img
                src="/icons/carbon_delivery.svg"
                alt=""
                className="w-[28px] h-[28px] mb-[16px]"
                aria-hidden
              />

              {/* Shady number */}
              <div className="flex items-start justify-right w-[48px] h-[192px]">
                <span
                  className="font-menu text-[56px] font-bold italic leading-[71px] text-transparent"
                  style={{
                    WebkitTextStroke: "1px #253146",
                  }}
                >
                  3
                </span>
              </div>
            </div>

            {/* Right content */}
            <div>
              <h4 className="text-[20px]  font-semibold mb-[12px] leading-tight">
                FREE next day delivery
              </h4>

              <p className="max-w-[290px] font-menu text-[14px] font-normal leading-[24px] tracking-normal text-[#CCCCCC]">
                We know when you order a scanner for your car, you may need it
                fast. All of our scanners are dispatched via Royal Mail first
                class the next working day when ordered before 12pm.
              </p>
            </div>
          </div>
        </div>
        {/* section divider */}
        <div className="mt-[56px] border-t border-[#253146]" />
      </div>
    </section>
  );
}

type WhyCardProps = {
  number: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

function WhyCard({ number, title, description, children }: WhyCardProps) {
  return (
    <>
      <div className="relative w-[290px]">
        {/* Decorative number */}
        <span className="pointer-events-none absolute -left-[10px] -top-[10px] z-0 font-poppins text-[72px] font-bold text-white/5">
          {number}
        </span>

        {/* Icon */}
        {children && (
          <div className="relative z-10 h-[40px] w-[40px]">{children}</div>
        )}

        {/* Title */}
        <h3 className="relative z-10 mt-[20px] mb-[10px] font-poppins text-[18px] font-semibold text-white">
          {title}
        </h3>

        {/* Description */}
        <p className="relative z-10 h-[120px] w-[290px] font-poppins text-[14px] leading-[24px] text-[#cccccc]">
          {description}
        </p>
      </div>
    </>
  );
}
