"use client";
import Image from "next/image";
import { FaPoundSign } from "react-icons/fa";

export default function ToolsAndScanners() {
  return (
    <section className="w-full bg-[#1A1F28] text-[var(--text-light)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-[120px] lg:pt-18">
        {/* Title */}
        <div className="text-center mb-12">
          <p className="text-[18px] text-[#9fb0be] mb-2 font-menu">
            Car Diagnostic
          </p>
          <h3 className="text-[48px] lg:text-[48px] font-menu font-extrabold tracking-tight leading-[1.05]">
            Tools and Scanners
          </h3>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center gap-10">
          {/* Left image */}
          <div className="w-full lg:w-[520px] flex-shrink-0">
            <div className="rounded-[18px] overflow-hidden shadow-md">
              <Image
                src="/images/tools-left.png"
                alt="Car diagnostic tablet"
                width={520}
                height={420}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
          <div className="w-full lg:w-[613px]">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="flex items-center justify-center rounded-md"
                style={{
                  width: 36,
                  height: 36,
                  background: "#737F96",
                  color: "white",
                }}
                aria-hidden
              >
                <FaPoundSign className="w-4 h-4" />
              </div>

              <h4 className="text-[27px] text-[#CCCCCC] font-semibold leading-tight tracking-tight">
                Save money and diagnose faults
              </h4>
            </div>
            <p
              className="font-menu text-[18px] font-normal tracking-tight"
              style={{
                color: "#737F96",
                letterSpacing: ".06rem",
                lineHeight: "1.4",
                marginTop: 4,
              }}
            >
              A car diagnostic scan from your local dealership could cost up to
              £100 + VAT. Why not buy a scanner and do it yourself? They are
              easy to use. The scanner will pay for itself. You can then present
              the findings to your local mechanic who won’t have to run a
              diagnostics scan, thus saving time and money.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-[56px] border-t border-[#253146]" />
      </div>
    </section>
  );
}
