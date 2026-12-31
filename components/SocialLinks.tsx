import Icon from "./Icon";
import { profile } from "@/data/portfolio";

// Social profile links shown in the hero, contact section and footer.
const socials = [
  { icon: "github", label: "GitHub", href: profile.github },
  { icon: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { icon: "facebook", label: "Facebook", href: profile.facebook },
  { icon: "mail", label: "Email", href: `mailto:${profile.email}` },
  { icon: "phone", label: "WhatsApp", href: `https://wa.me/${profile.whatsapp[0]}` },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target={social.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={`Azam Ali on ${social.label}`}
          title={social.label}
          className="glass lift grid h-11 w-11 place-items-center rounded-full text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          <Icon name={social.icon} size={20} />
        </a>
      ))}
    </div>
  );
}
