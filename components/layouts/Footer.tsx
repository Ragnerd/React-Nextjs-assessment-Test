import Image from "next/image";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0F1722] ">
      {/* Background banner */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/images/footer-bg.png')" }}
      />

      {/* Content */}
      <div className="relative mx-auto max-w-[1280px] px-4 lg:px-[120px] pt-20 pb-5">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Logo + description */}
          <div className="max-w-[249px]">
            <img
              src="/images/albionshire.png"
              alt="Autovio Logo"
              className="mb-7"
            />

            <p className="mb-6 text-[15px] leading-[27px] text-[#CCCCCC]">
              When you need the best auto parts for your ride, turn to Autovio.
              Limited time offer for only new customer also get free shipping on
              orders.
            </p>

            {/* Social icons */}
            <div className="flex gap-8 items-center mt-10">
              <a href="#" className="text-gray-400">
                <FaFacebookF size={20} />
              </a>
              <a href="#" className="text-gray-400">
                <FaXTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Our Company */}
          <div>
            <h3 className="mb-6 text-lg font-semibold uppercase">
              Our Company
            </h3>
            <ul className="space-y-4 text-[#CCCCCC]">
              <li>Delivery</li>
              <li>Legal Notice</li>
              <li>Secure payment</li>
              <li>Contact us</li>
              <li>About us</li>
              <li>Stores</li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-6 text-lg font-semibold uppercase">
              Our Services
            </h3>
            <ul className="space-y-4 text-[#CCCCCC]">
              <li>Car Diagnostic Tools</li>
              <li>Hand-held Scanners</li>
              <li>Universal Car Diagnostic</li>
              <li>Audi Diagnostic</li>
              <li>ABS Brake Bleeding</li>
              <li>Adaptive Front Lighting System</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold uppercase">Contact Us</h3>

            <ul className="space-y-4 text-[#CCCCCC]">
              <li>
                <span className="text-[#FF4D4F]">Address :</span> 126 Horton
                Grange Road, Bradford, West Yorkshire, BD7 2DW
              </li>
              <li>
                <span className="text-[#FF4D4F]">Phone :</span> +1 86.36.166
              </li>
              <li>
                <span className="text-[#FF4D4F]">Fax :</span> 12345
              </li>
              <li>
                <span className="text-[#FF4D4F]">Mail :</span> contact@abc.co.uk
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-white/15 pt-4 md:flex-row">
          <p className="text-sm text-[#CCCCCC]">
            Copyright © 2024 <span className="text-[#FF4D4F]">abc</span> – All
            Rights Reserved.
          </p>

          {/* Payment cards */}
          <div className="mt-4 flex items-center gap-4 md:mt-0">
            <Image src="/cards/visa.jpg" alt="Visa" width={36} height={30} />
            <Image
              src="/cards/mastercard.jpg"
              alt="Mastercard"
              width={48}
              height={30}
            />
            <Image
              src="/cards/paypal.jpg"
              alt="Paypal"
              width={36}
              height={30}
            />
            <Image src="/cards/amex.jpg" alt="Amex" width={32} height={28} />
            <Image
              src="/cards/Diners_Club.jpg"
              alt="Diners Club"
              width={34}
              height={20}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
