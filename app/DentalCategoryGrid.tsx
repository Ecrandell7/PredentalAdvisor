import {
  BadgeDollarSign,
  BookOpenCheck,
  ClipboardList,
  FilePenLine,
  GraduationCap,
  MapPinned,
  MessageSquareText,
  Microscope,
} from "lucide-react";
import Link from "next/link";

const categories = [
  {
    href: "/start-here",
    label: "Start here",
    detail: "Prerequisites, shadowing, and your first practical steps.",
    icon: BookOpenCheck,
    code: "01",
  },
  {
    href: "/roadmap",
    label: "Application roadmap",
    detail: "See the full sequence from exploration to enrollment.",
    icon: MapPinned,
    code: "02",
  },
  {
    href: "/dat-strategy",
    label: "DAT preparation",
    detail: "Plan study blocks, timing, and realistic checkpoints.",
    icon: Microscope,
    code: "03",
  },
  {
    href: "/aadsas-guide",
    label: "AADSAS application",
    detail: "Organize coursework, evaluations, and submission details.",
    icon: ClipboardList,
    code: "04",
  },
  {
    href: "/school-directory",
    label: "Dental schools",
    detail: "Research 87 seeded programs in the U.S. and Canada.",
    icon: GraduationCap,
    code: "05",
  },
  {
    href: "/personal-statement-guide",
    label: "Written application",
    detail: "Shape a clear, specific, and authentic personal statement.",
    icon: FilePenLine,
    code: "06",
  },
  {
    href: "/interviews",
    label: "Interview preparation",
    detail: "Practice structured responses and professional presence.",
    icon: MessageSquareText,
    code: "07",
  },
  {
    href: "/application-costs",
    label: "Application costs",
    detail: "Estimate fees, travel, and the total financial plan.",
    icon: BadgeDollarSign,
    code: "08",
  },
];

export default function DentalCategoryGrid() {
  return (
    <section className="section dental-categories" aria-labelledby="category-heading">
      <div className="section-heading split-heading reveal">
        <div>
          <span className="eyebrow">Predental reference library</span>
          <h2 id="category-heading">Every major step, organized like a clinical chart.</h2>
        </div>
        <p>
          Open the category you need now. Each guide keeps the important answer,
          next actions, and official-source context close together.
        </p>
      </div>

      <div className="dental-category-grid">
        {categories.map(({ href, label, detail, icon: Icon, code }) => (
          <Link href={href} key={href} className="dental-category-card reveal">
            <span className="category-code">{code}</span>
            <span className="category-icon" aria-hidden="true">
              <Icon size={25} strokeWidth={1.65} />
            </span>
            <strong>{label}</strong>
            <small>{detail}</small>
            <span className="category-link">Open guide</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
