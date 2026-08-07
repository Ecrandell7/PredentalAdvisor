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
    detail: "Understand the profession, prerequisites, shadowing, and the first decisions in front of you.",
    icon: BookOpenCheck,
    code: "01",
  },
  {
    href: "/roadmap",
    label: "Application roadmap",
    detail: "Give each stage from first-year college through acceptance a clear purpose.",
    icon: MapPinned,
    code: "02",
  },
  {
    href: "/dat-strategy",
    label: "DAT preparation",
    detail: "Build a study and testing plan that respects your coursework and application timing.",
    icon: Microscope,
    code: "03",
  },
  {
    href: "/aadsas-guide",
    label: "AADSAS application",
    detail: "Prepare coursework, evaluations, writing, fees, and deadlines before submission pressure begins.",
    icon: ClipboardList,
    code: "04",
  },
  {
    href: "/school-directory",
    label: "Dental schools",
    detail: "Compare 87 dental programs by location, cost, requirements, and reported context.",
    icon: GraduationCap,
    code: "05",
  },
  {
    href: "/personal-statement-guide",
    label: "Written application",
    detail: "Use experience and reflection to explain why dentistry fits you.",
    icon: FilePenLine,
    code: "06",
  },
  {
    href: "/interviews",
    label: "Interview preparation",
    detail: "Prepare specific examples, thoughtful reasoning, and professional presence.",
    icon: MessageSquareText,
    code: "07",
  },
  {
    href: "/application-costs",
    label: "Application costs",
    detail: "See required fees, often-missed expenses, and the cost through matriculation.",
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
          <h2 id="category-heading">Every major step.</h2>
        </div>
        <p>
          Choose the part of the process in front of you. Each guide begins with the practical point,
          explains why it matters, and connects you with the next actions and source context.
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
