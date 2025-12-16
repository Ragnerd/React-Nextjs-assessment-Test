"use client";
import React, { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";

/* ------------------------ Shared Item ------------------------ */

const Item = ({ children }: { children: React.ReactNode }) => (
  <div
    role="button"
    tabIndex={0}
    className="flex items-start gap-3 text-[15px] text-[#CCCCCC] font-menu 
               transition duration-150 ease-out 
               hover:text-white hover:scale-105 cursor-pointer outline-none"
  >
    {children}
  </div>
);

/* ----------------------- Column List ------------------------- */

const ColumnList = ({ items }: { items: string[] }) => (
  <ul className="space-y-4">
    {items.map((t) => (
      <li key={t}>
        <Item>
          <FiChevronRight className="mt-1 opacity-70" />
          <span>{t}</span>
        </Item>
      </li>
    ))}
  </ul>
);

/* ------------------------ CONTENT ------------------------ */

const ScannerTypesContent = (
  <div className="flex flex-col gap-6">
    <Item>
      <FiChevronRight className="mt-1 opacity-70" />
      Car Diagnostic Tools for Smart Phones
    </Item>
    <Item>
      <FiChevronRight className="mt-1 opacity-70" />
      Hand-held Scanners (Built-in LCD Screen)
    </Item>
  </div>
);

const OtherToolsContent = (
  <div className="flex flex-col gap-6">
    {[
      "Fuel Leak Detectors",
      "Car Battery Testers",
      "Car Battery Chargers",
      "Phone Holders",
      "Tyre Pressure Sensors",
    ].map((t) => (
      <Item key={t}>
        <FiChevronRight className="mt-1 opacity-70" />
        {t}
      </Item>
    ))}
  </div>
);

const ServiceResetContent = (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
    <ColumnList
      items={[
        "ABS Brake Bleeding Scan Tools",
        "Adaptive Front Lighting System (AFS) Tools",
        "Fuel Adjustment Tools",
        "Air Suspension Diagnostic Tools",
        "Airbag Reset Tools",
      ]}
    />
    <ColumnList
      items={[
        "Diesel Particulate Filter (DPF) Reset Tools",
        "EGR Reset",
        "Electronic Parking Brake Reset (EPB) Tools",
        "EVAP Test and Scan Tools",
        "Gearbox Matching Tools",
      ]}
    />
    <ColumnList
      items={[
        "Immobilizer Reset Tools",
        "Headlights Testers",
        "Injector Coding Tools and Scanners",
        "Odometer Diagnostic Tools",
        "Oil Service Reset Tools",
      ]}
    />
  </div>
);

const CarMakesContent = (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-14 gap-y-6">
    {[
      "Universal Diagnostic Tools & Scanners",
      "Audi Diagnostic Tools & Scanners",
      "Bentley Diagnostic Tools & Scanners",
      "BMW / MINI / Rolls-Royce Diagnostic Tools & Scanners",
      "Bugatti Diagnostic Tools & Scanners",
      "Volkswagen (VW) Diagnostic Tools & Scanners",
      "Citroen Diagnostic Tools & Scanners",
      "Ford Diagnostic Tools & Scanners",
      "Lamborghini Diagnostic Tools & Scanners",
      "Land Rover / Jaguar Diagnostic Tools & Scanners",
      "Mercedes-Benz Diagnostic Tools & Scanners",
      "Renault Diagnostic Tools & Scanners",
      "SAAB Diagnostic Tools & Scanners",
      "SEAT Diagnostic Tools & Scanners",
      "Skoda Diagnostic Tools & Scanners",
      "Vauxhall / Opel Diagnostic Tools & Scanners",
    ].map((t) => (
      <div
        key={t}
        className="flex items-start gap-3 text-[15px] text-[#CCCCCC] font-menu hover:text-white hover:scale-105 transition cursor-pointer"
      >
        <img
          src="/icons/car_makes_itemlogo.png"
          alt="car make logo"
          className="w-8 h-8 object-contain flex-shrink-0"
        />
        <span>{t}</span>
      </div>
    ))}
  </div>
);

/* ------------------------ MENU ------------------------ */

const MENU = [
  { id: "obd", label: "OBDeleven", hasDropdown: false },
  { id: "scanner", label: "Scanner Types", hasDropdown: true },
  { id: "car", label: "Car Makes", hasDropdown: true },
  { id: "service", label: "Service Reset Tools", hasDropdown: true },
  { id: "other", label: "Other Tools & Accessories", hasDropdown: true },
];

/* ====================================================================== */
/*                            NAVBAR COMPONENT                            */
/* ====================================================================== */

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  const scannerBtnRef = useRef<HTMLButtonElement | null>(null);
  const otherBtnRef = useRef<HTMLButtonElement | null>(null);

  const [scannerRect, setScannerRect] = useState<any>(null);
  const [otherRect, setOtherRect] = useState<any>(null);
  const [serviceRect, setServiceRect] = useState<any>(null);
  const [carRect, setCarRect] = useState<any>(null);

  const [serviceMaxH, setServiceMaxH] = useState(526);
  const [carMaxH, setCarMaxH] = useState(526);
  const [otherMaxH, setOtherMaxH] = useState(350);

  const closeTimer = useRef<number | null>(null);
  const CLOSE_DELAY = 220;

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  };

  /* ---------------- POSITION COMPUTE ---------------- */

  const computeWidePanel = (setRect: any, setMaxH: any) => {
    const nav = navRef.current;
    if (!nav) return;

    const r = nav.getBoundingClientRect();
    const top = r.bottom + 8;
    const available = window.innerHeight - top - 12;

    setRect({ left: r.left, top, width: r.width });
    setMaxH(Math.max(150, Math.min(526, available)));
  };

  const computeAutoPanel = (btn: HTMLButtonElement | null, setRect: any) => {
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    setRect({ left: r.left, top: r.bottom + 18 });
    setOtherMaxH(Math.min(400, window.innerHeight - r.bottom - 24));
  };

  /* ---------------- EFFECTS ---------------- */

  useEffect(() => {
    if (open === "scanner")
      computeAutoPanel(scannerBtnRef.current, setScannerRect);
    else setScannerRect(null);
  }, [open]);

  useEffect(() => {
    if (open === "other") computeAutoPanel(otherBtnRef.current, setOtherRect);
    else setOtherRect(null);
  }, [open]);

  useEffect(() => {
    if (open === "service") computeWidePanel(setServiceRect, setServiceMaxH);
    else setServiceRect(null);
  }, [open]);

  useEffect(() => {
    if (open === "car") computeWidePanel(setCarRect, setCarMaxH);
    else setCarRect(null);
  }, [open]);

  /* ---------------- RENDER ---------------- */

  return (
    <nav className="w-full bg-[#1F242D] border-t border-[#333]">
      <div ref={navRef} className="mx-auto max-w-[1440px] px-6">
        <ul className="flex justify-center items-center h-[50px] gap-10">
          {MENU.map((m) => (
            <li
              key={m.id}
              onMouseEnter={() =>
                m.hasDropdown && (cancelClose(), setOpen(m.id))
              }
              onMouseLeave={() => m.hasDropdown && scheduleClose()}
            >
              <button
                ref={
                  m.id === "scanner"
                    ? scannerBtnRef
                    : m.id === "other"
                    ? otherBtnRef
                    : undefined
                }
                className="flex items-center gap-2 text-[#CCCCCC] font-menu font-semibold text-[17px] hover:text-white"
              >
                {m.label}
                {m.hasDropdown && <FiChevronDown />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* SCANNER TYPES */}
      {scannerRect && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            position: "fixed",
            left: scannerRect.left,
            top: scannerRect.top,
            zIndex: 60,
          }}
        >
          <div className="bg-[#1F242D] p-6 rounded-lg border border-[#333] min-w-[320px]">
            {ScannerTypesContent}
          </div>
        </div>
      )}

      {/* OTHER */}
      {otherRect && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            position: "fixed",
            left: otherRect.left,
            top: otherRect.top,
            zIndex: 60,
          }}
        >
          <div
            className="bg-[#1F242D] p-6 rounded-lg border border-[#333]"
            style={{ maxHeight: otherMaxH, overflowY: "auto", minWidth: 320 }}
          >
            {OtherToolsContent}
          </div>
        </div>
      )}

      {/* SERVICE */}
      {serviceRect && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            position: "fixed",
            left: serviceRect.left,
            top: serviceRect.top,
            width: serviceRect.width,
            zIndex: 60,
          }}
        >
          <div
            className="bg-[#1F242D] p-8 rounded-lg border border-[#333]"
            style={{ maxHeight: serviceMaxH, overflowY: "auto" }}
          >
            {ServiceResetContent}
          </div>
        </div>
      )}

      {/* CAR MAKES */}
      {carRect && (
        <div
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            position: "fixed",
            left: carRect.left,
            top: carRect.top,
            width: carRect.width,
            zIndex: 60,
          }}
        >
          <div
            className="bg-[#1F242D] p-8 rounded-lg border border-[#333]"
            style={{ maxHeight: carMaxH, overflowY: "auto" }}
          >
            {CarMakesContent}
          </div>
        </div>
      )}
    </nav>
  );
}
