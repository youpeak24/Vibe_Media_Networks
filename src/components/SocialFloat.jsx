import React from "react";

const SOCIALS = [
  {
    name: "Instagram",
    href: import.meta.env.VITE_INSTAGRAM_URL,
    background: "bg-[linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: import.meta.env.VITE_FACEBOOK_URL,
    background: "bg-[#1877f2]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6">
        <path d="M13.5 21.9v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.6v3.2h2.7v8h3.2Z" />
      </svg>
    ),
  },
];

/** Floating social links, bottom-left so they never collide with the chat widget on the right. */
export default function SocialFloat() {
  return (
    <div className="fixed left-5 bottom-5 z-[60] flex flex-col gap-3 print:hidden">
      {SOCIALS.filter((s) => s.href).map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Vibe Media Networks on ${s.name}`}
          title={s.name}
          className={`grid place-items-center w-12 h-12 rounded-full text-white shadow-lg transition-transform hover:scale-110 ${s.background}`}
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
