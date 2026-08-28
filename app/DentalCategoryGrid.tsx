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
    detail: "Learn about dental work, prerequisites, shadowing, and how to decide whether the profession fits you.",
    icon: BookOpenCheck,
    code: "01",
  },
  {
    href: "/roadmap",
    label: "Application roadmap",
    detail: "See what to focus on from your first year of college through acceptance.",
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
    detail: "Prepare coursework, recommendation letters, writing, fees, and deadlines before the cycle opens.",
    icon: ClipboardList,
    code: "04",
  },
  {
    href: "/school-directory",
    label: "Dental schools",
    detail: "Compare 87 dental programs by location, cost, requirements, and reported admissions data.",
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
    detail: "Prepare specific examples, practice explaining your reasoning, and plan for interview day.",
    icon: MessageSquareText,
    code: "07",
  },
  {
    href: "/application-costs",
    label: "Application costs",
    detail: "Review required fees and often-missed expenses from the DAT through enrollment.",
    icon: BadgeDollarSign,
    code: "08",
  },
];

export default function DentalCategoryGrid() {
  return (
    <section className="section dental-categories" aria-labelledby="category-heading">
      <div className="section-heading split-heading reveal">
        <div>
          <span className="eyebrow">Guides for each stage</span>
          <h2 id="category-heading">Choose what you need help with.</h2>
        </div>
        <p>
          Choose a topic to see the main point, why it matters, and what you can do next.
          Important facts include links to their sources.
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
