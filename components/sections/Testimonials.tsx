import Image from "next/image";

const brands = [
  { src: "/brands/vw-logo.png", alt: "Volkswagen", height: "h-10" },
  { src: "/brands/audi-logo.png", alt: "Audi", height: "h-12" },
  { src: "/brands/bmw-logo.png", alt: "BMW", height: "h-11" },
  { src: "/brands/jaguar-logo.png", alt: "Jaguar", height: "h-12" },
  { src: "/brands/seat-logo.png", alt: "SEAT", height: "h-10" },
  { src: "/brands/skoda-logo.png", alt: "Skoda", height: "h-12" },
  { src: "/brands/range-rover-logo.png", alt: "Land Rover", height: "h-12" },
];

export default function Testimonials() {
  return (
    <>
      <section className="w-full bg-[#1D232D]">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-[120px] py-20">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <h2 className="w-[345px] font-menu text-[32px] font-semibold italic uppercase leading-[1.25] text-white">
              The love from our <br /> customers
            </h2>

            <a
              href="#"
              className="text-[16px] text-[#9AA4B2] transition hover:text-white"
            >
              See All Reviews →
            </a>
          </div>
          <div>
            {/* Testimonial Card */}
            <div className="relative bg-[#1F2632] rounded-lg p-8 mb-7 overflow-visible">
              {/* Top row */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-16">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#9AA4B2]">
                      Very Good
                    </span>

                    <span className="tracking-widest text-[#F5C518]">
                      ★★★★★
                    </span>
                  </div>
                  <div className="text-sm text-[#9AA4B2]">
                    <img src="/icons/trustpilot.svg" alt="Trustpilot" />
                  </div>
                </div>

                <span className="text-[16px] text-[#9AA4B2]">4 days ago</span>
              </div>

              {/* Review */}
              <p className="mb-10 max-w-[1100px] text-[23px] font-medium italic leading-snug text-white">
                “Awesome service, next day delivery, friendly staff that know
                their stuff. Reassured support is always available should it be
                needed. It was like dealing with someone you’ve known 20 years.”
              </p>
              <img
                src="/icons/testimonial-tail.svg"
                alt=""
                className="absolute -bottom-[49px] left-[32px] z-10 pointer-events-none"
              />
            </div>
            {/* Authors */}
            <div className="flex gap-40 pt-6 lg:px-2">
              {/* Active */}
              <div className="flex items-center gap-3">
                <Image
                  src="/images/avatar-1.jpg"
                  alt="Paul L"
                  width={52}
                  height={52}
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-white">PAUL L</p>
                  <p className="text-xs text-[#9AA4B2]">
                    Creative Director at <br />
                    <span className="text-[#0099CC] font-semibold">
                      CompanyName
                    </span>
                  </p>
                </div>
              </div>

              {/* Inactive */}
              <div className="flex items-center gap-3 opacity-30">
                <Image
                  src="/images/avatar-2.jpg"
                  alt="Elena G"
                  width={52}
                  height={52}
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-white">Elena G</p>
                  <p className="text-xs text-[#9AA4B2]">
                    Creative Director at <br />
                    <span className="text-[#0099CC] font-semibold">
                      CompanyName
                    </span>
                  </p>
                </div>
              </div>

              {/* Inactive */}
              <div className="flex items-center gap-3 opacity-30">
                <Image
                  src="/images/avatar-3.jpg"
                  alt="Rebecca W"
                  width={52}
                  height={52}
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-white">Rebecca W</p>
                  <p className="text-xs text-[#9AA4B2]">
                    Creative Director at <br />
                    <span className="text-[#0099CC] font-semibold">
                      CompanyName
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#1D232D] mt-1 py-14">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-[120px]">
          <div className="flex items-center justify-between gap-8">
            {brands.map((brand) => (
              <img
                key={brand.alt}
                src={brand.src}
                alt={brand.alt}
                className={`${brand.height} w-auto opacity-80`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
