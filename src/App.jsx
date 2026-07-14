import React, { useState } from "react";

/* ---------- Reusable bits ---------- */

const Underline = ({ children, color = "#FFD86B" }) => (
  <span className="relative inline-block">
    {children}
    <svg
      className="absolute left-0 -bottom-1 w-full"
      height="8"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
    >
      <path d="M0,5 Q50,0 100,5" stroke={color} strokeWidth="3" fill="none" />
    </svg>
  </span>
);

const Highlight = ({ children, bg = "#F6C9DD" }) => (
  <span className="px-2 py-0.5 rounded-full" style={{ backgroundColor: bg }}>
    {children}
  </span>
);

const Avatar = ({ src, size = 90, className = "" }) => (
  <img
    src={src}
    alt=""
    className={`rounded-full object-cover border-4 border-white shadow-md ${className}`}
    style={{ width: size, height: size }}
  />
);

const ArrowLink = ({ children }) => (
  <a
    href="#"
    className="group inline-flex items-center gap-3 text-sm font-medium text-neutral-900 mt-4"
  >
    <span className="border-b border-neutral-900 pb-0.5">{children}</span>
    <span className="transition-transform duration-300 group-hover:translate-x-1">
      &#8594;
    </span>
  </a>
);

const NavLink = ({ children, active }) => (
  <a
    href="#"
    className={`text-sm transition-colors hover:text-neutral-900 ${
      active ? "text-neutral-900 font-medium" : "text-neutral-500"
    }`}
  >
    {children}
  </a>
);

/* ---------- Sections ---------- */

const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex items-center justify-between relative">
      <div className="flex items-center gap-2">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="13" stroke="#111" strokeWidth="2" />
          <path
            d="M14 4 L14 24 M4 14 L24 14"
            stroke="#111"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="4" fill="#FF7A6E" />
        </svg>
        <span className="font-display text-xl font-semibold tracking-tight text-neutral-900">
          Elementum
        </span>
      </div>
      <nav className="hidden md:flex items-center gap-8">
        <NavLink active>Home</NavLink>
        <NavLink>Studio</NavLink>
        <NavLink>Services</NavLink>
        <NavLink>Contact</NavLink>
        <NavLink>FAQs</NavLink>
      </nav>
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md hover:bg-neutral-100 transition-colors"
        aria-label="Menu"
      >
        <svg width="22" height="16" viewBox="0 0 22 16">
          <rect width="22" height="2" fill="#111" />
          <rect y="7" width="22" height="2" fill="#111" />
          <rect y="14" width="22" height="2" fill="#111" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full right-6 mt-2 bg-white shadow-xl rounded-xl p-4 flex flex-col gap-3 md:hidden z-20">
          <NavLink active>Home</NavLink>
          <NavLink>Studio</NavLink>
          <NavLink>Services</NavLink>
          <NavLink>Contact</NavLink>
          <NavLink>FAQs</NavLink>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="relative max-w-7xl mx-auto px-6 md:px-10 pt-6 pb-20 overflow-hidden">
    {/* decorative squiggle */}
    <svg
      className="hidden md:block absolute -left-10 top-40 opacity-70"
      width="90"
      height="260"
      viewBox="0 0 90 260"
      fill="none"
    >
      <path
        d="M10 0 C 70 30, -10 60, 50 90 S 90 150, 30 180 S 70 240, 10 260"
        stroke="#FF7A6E"
        strokeWidth="2"
      />
      <path
        d="M0 10 C 60 40, -20 70, 40 100 S 80 160, 20 190 S 60 250, 0 270"
        stroke="#111"
        strokeWidth="2"
      />
    </svg>

    <div className="relative z-10 text-center">
      <h1 className="font-display text-[2.4rem] leading-[1.15] sm:text-5xl md:text-6xl max-w-4xl mx-auto text-neutral-900">
        The <Underline color="#FFC24B">thinkers</Underline> and doers were
        changing the <Highlight bg="#F6C9DD">changing</Highlight>{" "}
        <Highlight bg="#BFE7C8">status</Highlight> Quo with
      </h1>
      <p className="text-neutral-500 max-w-xl mx-auto mt-6 text-sm sm:text-base">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to
        play things safe.
      </p>
    </div>

    {/* purple accent shape */}
    <div
      className="hidden md:block absolute right-16 top-24 w-16 h-20 rounded-tr-[3rem] rounded-bl-[3rem]"
      style={{ backgroundColor: "#8B5CF6" }}
    />

    {/* Avatars cluster */}
    <div className="relative mt-16 flex flex-wrap items-end justify-center gap-4 md:gap-6">
      <Avatar src="https://i.pravatar.cc/150?img=12" size={72} className="hidden sm:block" />
      <Avatar src="https://i.pravatar.cc/150?img=14" size={72} className="hidden sm:block -mt-4" />
      <Avatar src="https://i.pravatar.cc/150?img=33" size={100} className="-mt-6" />
      <Avatar src="https://i.pravatar.cc/150?img=15" size={80} className="mt-6" />
      <Avatar src="https://i.pravatar.cc/150?img=51" size={90} />
      <Avatar src="https://i.pravatar.cc/150?img=59" size={72} className="mt-8" />
      <Avatar src="https://i.pravatar.cc/150?img=68" size={92} className="-mt-4" />
      <Avatar src="https://i.pravatar.cc/150?img=65" size={90} className="hidden sm:block mt-4" />
    </div>
  </section>
);

const TomorrowSection = () => (
  <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-2 gap-10 items-center">
    <div>
      <h2 className="font-display text-3xl sm:text-4xl leading-snug text-neutral-900">
        <Underline color="#FFC24B">Tomorrow</Underline> should be better than{" "}
        <Highlight bg="#BFE7C8">today</Highlight>
      </h2>
      <p className="text-neutral-500 text-sm sm:text-base mt-5 max-w-md">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to
        play things safe.
      </p>
      <ArrowLink>Read more</ArrowLink>
    </div>

    <div className="relative flex justify-center md:justify-end">
      <div
        className="absolute -top-6 right-6 w-16 h-16 rotate-12"
        style={{ backgroundColor: "#FF6B5E" }}
      />
      <img
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
        alt="Team meeting"
        className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full object-cover shadow-xl"
      />
    </div>
  </section>
);

const ProgressSection = () => (
  <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-2 gap-10 items-center">
    <div className="relative flex justify-center md:justify-start order-2 md:order-1">
      <div
        className="absolute -top-4 -left-4 w-14 h-14"
        style={{
          backgroundColor: "#FF6B5E",
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
        }}
      />
      <div
        className="absolute bottom-0 right-6 w-16 h-16"
        style={{
          backgroundColor: "#FF6B5E",
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
        }}
      />
      <img
        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=600&fit=crop"
        alt="Colleagues working"
        className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 rounded-full object-cover shadow-xl"
      />
    </div>

    <div className="order-1 md:order-2">
      <h2 className="font-display text-3xl sm:text-4xl leading-snug text-neutral-900">
        <Highlight bg="#BFE7C8">See</Highlight> how we can help you{" "}
        <Underline color="#FFC24B">progress</Underline>
      </h2>
      <p className="text-neutral-500 text-sm sm:text-base mt-5 max-w-md">
        We add a layer of fearless insights and action that allows change
        makers to accelerate their progress in areas such as brand, design
        digital, comms and social research.
      </p>
      <ArrowLink>Read more</ArrowLink>
    </div>
  </section>
);

const offerItems = [
  {
    eyebrow: "Office of multiple\ninterest content",
    title: "Colaborative & partnership",
    icon: null,
  },
  {
    eyebrow: "The hanger US Air force\ndigital experimental",
    title: "We talk about our weight",
    icon: null,
  },
  {
    eyebrow: "Delta faucet content,\nsocial, digital",
    title: "Piloting digital confidence",
    icon: "https://i.pravatar.cc/60?img=22",
  },
];

const OfferSection = () => (
  <section className="relative max-w-7xl mx-auto px-6 md:px-10 py-20">
    <svg
      className="hidden md:block absolute right-10 -top-2"
      width="260"
      height="120"
      viewBox="0 0 260 120"
      fill="none"
    >
      <path
        d="M0 110 C 60 110, 60 20, 140 20 S 220 110, 260 30"
        stroke="#FF7A6E"
        strokeWidth="2"
      />
    </svg>

    <h2 className="font-display text-3xl sm:text-4xl leading-snug text-neutral-900 max-w-xl">
      What we <Highlight bg="#BFE7C8">can</Highlight>{" "}
      <br className="hidden sm:block" />
      offer <Underline color="#FFC24B">you</Underline>!
    </h2>

    <div className="mt-12 divide-y divide-neutral-200 border-t border-neutral-200">
      {offerItems.map((item, i) => (
        <div
          key={i}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-7 cursor-pointer"
        >
          <p className="text-neutral-400 text-xs sm:text-sm whitespace-pre-line w-full sm:w-56 shrink-0">
            {item.eyebrow}
          </p>
          <div className="flex items-center gap-3 flex-1">
            <h3 className="font-display text-xl sm:text-2xl text-neutral-900 transition-colors group-hover:text-neutral-500">
              {item.title}
            </h3>
            {item.icon && (
              <img
                src={item.icon}
                alt=""
                className="w-9 h-9 rounded-full object-cover"
              />
            )}
          </div>
          <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
            &#8594;
          </span>
        </div>
      ))}
    </div>
  </section>
);

const leftAvatars = [12, 23, 51, 8];
const rightAvatars = [45, 33, 26, 60];

const TestimonialSection = () => (
  <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
    <h2 className="font-display text-3xl sm:text-4xl text-center leading-snug text-neutral-900">
      <Highlight bg="#BFE7C8">What</Highlight> our customer
      <br />
      says <Underline color="#FFC24B">About Us</Underline>
    </h2>

    <div className="mt-12 flex items-center justify-center gap-4 md:gap-10">
      <div className="hidden md:flex flex-col gap-6">
        {leftAvatars.map((n, i) => (
          <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n}`} size={64 + (i % 2) * 10} />
        ))}
      </div>

      <div
        className="relative max-w-md rounded-3xl p-8 text-center text-sm sm:text-base text-neutral-700"
        style={{ backgroundColor: "#E7F3EA" }}
      >
        <span className="text-4xl text-neutral-900 leading-none">&#8220;</span>
        <p className="mt-2">
          Elementum delivered the site within the timeline as they requested.
          In the end, the client found a 50% increase in traffic within days
          since its launch. They also had an impressive ability to use
          technologies that the company hasn't used, which have also proved
          to be easy to use and reliable.
        </p>
        <span className="text-4xl text-neutral-900 leading-none">&#8221;</span>
      </div>

      <div className="hidden md:flex flex-col gap-6">
        {rightAvatars.map((n, i) => (
          <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n}`} size={64 + (i % 2) * 10} />
        ))}
      </div>
    </div>

    <div className="flex md:hidden justify-center gap-3 mt-6 flex-wrap">
      {[...leftAvatars, ...rightAvatars].map((n) => (
        <Avatar key={n} src={`https://i.pravatar.cc/100?img=${n}`} size={54} />
      ))}
    </div>
  </section>
);

const Newsletter = () => (
  <section
    className="relative overflow-hidden py-20 px-6 md:px-10"
    style={{ backgroundColor: "#D6ECDA" }}
  >
    <svg
      className="absolute left-1/3 top-6 opacity-70"
      width="80"
      height="50"
      viewBox="0 0 80 50"
    >
      <path d="M0 40 L20 5 M20 5 L15 15 M20 5 L28 12" stroke="#FF7A6E" strokeWidth="2" fill="none" />
      <path d="M35 40 L55 5 M55 5 L50 15 M55 5 L63 12" stroke="#FF7A6E" strokeWidth="2" fill="none" />
    </svg>
    <div
      className="hidden md:block absolute right-16 top-10 w-20 h-24 rounded-tr-[3.5rem] rounded-bl-[3.5rem]"
      style={{ backgroundColor: "#8B5CF6" }}
    />

    <div className="relative z-10 max-w-2xl mx-auto text-center">
      <h2 className="font-display text-3xl sm:text-5xl text-neutral-900 leading-tight">
        Subscribe to our newsletter
      </h2>
      <p className="text-neutral-600 text-sm sm:text-base mt-4">
        To make your stay special and even more memorable
      </p>
      <button className="mt-8 bg-neutral-900 text-white text-sm font-medium px-7 py-3 rounded-full transition-transform hover:scale-105 active:scale-95">
        Subscribe Now
      </button>
    </div>

    <div className="max-w-6xl mx-auto border-t border-neutral-900/10 mt-16 pt-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
      <div>
        <h4 className="font-semibold text-neutral-900 mb-3">Company</h4>
        <ul className="space-y-2 text-neutral-600">
          <li>Home</li>
          <li>Studio</li>
          <li>Service</li>
          <li>Blog</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 mb-3">Terms & Policies</h4>
        <ul className="space-y-2 text-neutral-600">
          <li>Privacy Policy</li>
          <li>Terms & Conditions</li>
          <li>Explore</li>
          <li>Accesibility</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 mb-3">Follow Us</h4>
        <ul className="space-y-2 text-neutral-600">
          <li>Instagram</li>
          <li>LinkedIn</li>
          <li>Youtube</li>
          <li>Twitter</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-neutral-900 mb-3">Contact</h4>
        <ul className="space-y-2 text-neutral-600">
          <li>1498w Fluton ste, STE 2D Chicgo, IL 63867.</li>
          <li>(123) 456789000</li>
          <li>info@elementum.com</li>
        </ul>
      </div>
    </div>

    <p className="text-center text-xs text-neutral-500 mt-10">
      &copy;2023 Elementum. All rights reserved
    </p>
  </section>
);

/* ---------- App ---------- */

export default function App() {
  return (
    <div
      className="bg-white text-neutral-900"
      style={{ fontFamily: "'Poppins', ui-sans-serif, system-ui" }}
    >
      <style>{`
        .font-display { font-family: 'Fredoka', 'Poppins', sans-serif; }
      `}</style>
      <Nav />
      <Hero />
      <TomorrowSection />
      <ProgressSection />
      <OfferSection />
      <TestimonialSection />
      <Newsletter />
    </div>
  );
}
