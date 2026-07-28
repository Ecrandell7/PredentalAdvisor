"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeDollarSign,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  FileCheck2,
  Flag,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPinned,
  PiggyBank,
  ReceiptText,
  RotateCcw,
  School,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  UserRoundCheck,
  WalletCards,
} from "lucide-react";
import Link from "next/link";
import verifiedApplicationValues from "./data/verifiedApplicationValues";

const values = verifiedApplicationValues as typeof verifiedApplicationValues & Record<string, any>;
const dat = values.dat;
const aadsas = values.aadsas;
const fap = values.feeAssistanceProgram;
const planning = values.costPlanning;

function SourceLinks({ links }: { links: Array<{ label: string; url: string }> }) {
  return (
    <div className="enhancement-sources" aria-label="Official sources">
      {links.map((link) => (
        <a href={link.url} key={link.url} target="_blank" rel="noreferrer">
          {link.label} <ExternalLink size={13} />
        </a>
      ))}
    </div>
  );
}

export function DatCostReference({ compact = false }: { compact?: boolean }) {
  const fees = [
    {
      label: "DAT examination",
      value: dat.examFee.display,
      note: "Includes score reporting to programs selected when you apply.",
      icon: BadgeDollarSign,
    },
    {
      label: "Additional score report",
      value: dat.additionalScoreReportFee.display,
      note: "Applies to reports requested after the initial application.",
      icon: ReceiptText,
    },
    {
      label: "Score audit",
      value: dat.scoreAuditFee.display,
      note: "Must be requested within 30 days of the report date.",
      icon: FileCheck2,
    },
    {
      label: "Eligibility extension",
      value: dat.eligibilityExtensionFee.display,
      note: "Adds 45 days and is available once per submitted application.",
      icon: CalendarDays,
    },
  ];

  return (
    <div className={`dat-cost-reference ${compact ? "compact" : ""}`} id="dat-cost-reference">
      <div className="enhancement-heading">
        <span className="eyebrow">2026 official DAT costs</span>
        <h3>Know the full testing cost before you schedule.</h3>
        <p>Fees are non-refundable and non-transferable. Sales tax may apply to rescheduling.</p>
      </div>

      <div className="cost-reference-grid">
        {fees.map(({ label, value, note, icon: Icon }) => (
          <article className="cost-reference-card" key={label}>
            <span className="enhancement-icon"><Icon size={20} /></span>
            <small>{label}</small>
            <strong>{value}</strong>
            <p>{note}</p>
          </article>
        ))}
      </div>

      <div className="reschedule-reference">
        <div>
          <span className="enhancement-icon"><RotateCcw size={19} /></span>
          <span>
            <small>Rescheduling</small>
            <strong>More notice costs less</strong>
          </span>
        </div>
        <dl>
          <div><dt>30+ business days</dt><dd>{dat.rescheduleFees.thirtyPlusBusinessDays.display}</dd></div>
          <div><dt>5–29 business days</dt><dd>{dat.rescheduleFees.fiveToTwentyNineBusinessDays.display}</dd></div>
          <div><dt>1–4 business days</dt><dd>{dat.rescheduleFees.oneToFourBusinessDays.display}</dd></div>
        </dl>
      </div>

      <div className="dat-cost-notes">
        <article>
          <BookOpenCheck size={20} />
          <div>
            <strong>Official practice materials</strong>
            <p>{dat.practiceModuleFee.display} per module or {dat.fullPracticeTestFee.display} for the full six-module practice test.</p>
          </div>
        </article>
        <article>
          <HeartHandshake size={20} />
          <div>
            <strong>Partial fee waiver</strong>
            <p>{dat.feeWaiverPercent.display} of the exam fee for eligible first-time candidates, plus one full practice test.</p>
          </div>
        </article>
        <article className="warning-note">
          <ShieldAlert size={20} />
          <div>
            <strong>Late arrival or no-show</strong>
            <p>The full examination fee can be forfeited when a candidate misses the appointment or is refused admission for arriving too late.</p>
          </div>
        </article>
      </div>

      {!compact && (
        <SourceLinks
          links={[
            { label: "2026 ADA Candidate Guide", url: dat.examFee.sourceUrl },
            { label: "Official ADA practice tests", url: dat.practiceModuleFee.sourceUrl },
          ]}
        />
      )}
    </div>
  );
}

const timeline = [
  {
    year: "First year",
    focus: "Protect your academic foundation",
    actions: ["Sequence introductory sciences carefully.", "Explore dentistry through shadowing and conversation.", "Build study habits before coursework intensifies."],
    watch: "Do not wait until classes get difficult to improve how you study. Strong habits now will help with tougher college courses and the faster pace of dental school.",
  },
  {
    year: "Second year",
    focus: "Build depth and relationships",
    actions: ["Continue prerequisites and monitor science GPA trends.", "Develop sustained service and dental exposure.", "Build genuine faculty relationships for future letters."],
    watch: "Do not join activities just to make your list longer. Choose commitments you care about and stay involved long enough to learn from them.",
  },
  {
    year: "Junior year",
    focus: "Connect coursework, DAT timing, and application readiness",
    actions: ["Complete the subjects covered by the DAT.", "Begin structured DAT preparation when the timing is realistic.", "Audit prerequisites and school-specific requirements."],
    watch: "A rushed DAT can create both a score problem and a timing problem.",
  },
  {
    year: "Pre-application year",
    focus: "Prepare the application before the portal opens",
    actions: ["Draft activity descriptions and personal-statement material.", "Confirm recommenders and transcript plans.", "Build a researched, affordable school list."],
    watch: "Submitting early only helps when the application is complete and accurate.",
  },
  {
    year: "Application cycle",
    focus: "Submit, track, and respond with control",
    actions: ["Use one calendar for AADSAS and school deadlines.", "Return supplementals thoughtfully.", "Preserve copies of every submission and confirmation."],
    watch: "Do not let one missing document or unanswered message stall the entire cycle.",
  },
  {
    year: "Interview and decisions",
    focus: "Show judgment, fit, and professional presence",
    actions: ["Know every part of your submitted application.", "Research each program beyond its homepage.", "Practice flexible stories, ethical reasoning, and follow-up questions."],
    watch: "Preparation should make you familiar, not scripted.",
  },
  {
    year: "Acceptance and transition",
    focus: "Compare offers and finish responsibly",
    actions: ["Review cost, curriculum, clinical training, location, and support.", "Track deposits, health requirements, and housing.", "Maintain academic and professional commitments through matriculation."],
    watch: "Celebrate the acceptance, then compare each offer and choose the school that is the best fit for you.",
  },
];

export function RoadmapTimeline() {
  return (
    <div className="roadmap-enhancement" aria-label="College-to-acceptance timeline">
      <div className="timeline-track">
        {timeline.map((phase, index) => (
          <article className={index === timeline.length - 1 ? "timeline-card acceptance" : "timeline-card"} key={phase.year}>
            <div className="timeline-node"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="timeline-card-body">
              <span className="eyebrow">{phase.year}</span>
              <h3>{phase.focus}</h3>
              <ul>
                {phase.actions.map((action) => <li key={action}><CheckCircle2 size={15} />{action}</li>)}
              </ul>
              <p className="timeline-watch"><AlertTriangle size={15} /><span><strong>Watch for:</strong> {phase.watch}</span></p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const redFlags = [
  ["Limited dental exposure", "You cannot yet explain what daily dental work involves or what you learned from observing it."],
  ["Unresolved academic pattern", "Recent science performance still raises concerns and you do not yet have a credible improvement plan."],
  ["Unclear motivation", "Your explanation centers on prestige, income, or generic helping language rather than dentistry-specific insight."],
  ["Unfamiliar with the process", "School requirements, DAT timing, AADSAS steps, or likely costs are still largely unknown."],
  ["Rushed application materials", "Your writing, letters, school list, or budget is being assembled primarily to meet a date."],
];

const greenFlags = [
  ["Meaningful dental experience", "You can discuss what you observed, what challenged your assumptions, and why the work still fits."],
  ["Academic readiness", "Your recent record shows steady performance or a credible upward trajectory in demanding coursework."],
  ["Clear dentistry motivation", "You can connect specific experiences to the clinical, interpersonal, and service dimensions of dentistry."],
  ["Strong recommenders", "Your evaluators know your work directly and can speak to qualities beyond a course grade."],
  ["A realistic plan", "Your timeline, school list, application costs, and alternatives are researched and financially possible."],
];

export function ReadinessFlags() {
  return (
    <div className="readiness-flags">
      <div className="flag-column red-flags">
        <div className="flag-heading"><ShieldAlert size={21} /><span><small>Reasons to pause</small><strong>Red flags to address first</strong></span></div>
        {redFlags.map(([title, text]) => <article key={title}><AlertTriangle size={17} /><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
      <div className="flag-column green-flags">
        <div className="flag-heading"><Trophy size={21} /><span><small>Readiness signals</small><strong>Green flags to build toward</strong></span></div>
        {greenFlags.map(([title, text]) => <article key={title}><CheckCircle2 size={17} /><div><h3>{title}</h3><p>{text}</p></div></article>)}
      </div>
    </div>
  );
}

const interviewQuestions = [
  {
    title: "Tell Me About Yourself",
    icon: UserRoundCheck,
    approach: "Build a concise narrative: who you are, what shaped your path to dentistry, and what brings you to this conversation.",
    watch: "Do not recite your résumé. Add context and reflection the written application cannot show.",
  },
  {
    title: "Why Dentistry?",
    icon: Sparkles,
    approach: "Connect specific exposure, service, work, or personal experiences to what is distinctive about dentistry.",
    watch: "Generic statements such as “I like helping people” need dentistry-specific evidence.",
  },
  {
    title: "Why This School?",
    icon: School,
    approach: "Reference particular programs, clinical opportunities, values, research, or community work that genuinely fits your goals.",
    watch: "Avoid praise that could be copied into an answer for any school.",
  },
  {
    title: "Describe an Ethical Dilemma",
    icon: ShieldAlert,
    approach: "Identify stakeholders, clarify missing information, weigh competing duties, and explain a defensible next step.",
    watch: "Do not jump to the answer you think the interviewer wants without showing your reasoning.",
  },
  {
    title: "Strengths and Weaknesses",
    icon: Target,
    approach: "Support a relevant strength with evidence. Choose a genuine growth area and explain what you are doing about it.",
    watch: "A disguised strength is not a credible weakness.",
  },
  {
    title: "Describe a Time You Failed",
    icon: Flag,
    approach: "Choose a meaningful example, take responsibility, name what changed, and show how you applied the lesson afterward.",
    watch: "Do not blame others or choose an example with no real consequence or learning.",
  },
];

export function InterviewQuestionGrid() {
  return (
    <div className="interview-question-grid" aria-label="Common interview questions">
      {interviewQuestions.map(({ title, icon: Icon, approach, watch }) => (
        <article key={title}>
          <span className="enhancement-icon"><Icon size={21} /></span>
          <h3>{title}</h3>
          <p>{approach}</p>
          <div><AlertTriangle size={14} /><span><strong>Watch for:</strong> {watch}</span></div>
        </article>
      ))}
    </div>
  );
}

const schoolListChecks = [
  ["Mission fit", "Can you name specific reasons this program matches your experiences and goals?", Target],
  ["Residency preference", "Verify in-state preference, citizenship rules, and whether the program meaningfully considers your applicant type.", MapPinned],
  ["Prerequisites and deadlines", "Confirm every required course, letter, test, and school-specific date before paying to apply.", FileCheck2],
  ["Affordability", "Compare application fees, tuition, living costs, travel, deposits, aid, and realistic borrowing.", WalletCards],
  ["Location and support", "Consider clinical setting, community, housing, transportation, and proximity to the people who support you.", HeartHandshake],
] as const;

export function SchoolListChecklist() {
  return (
    <section className="section school-list-guidance" aria-labelledby="school-list-check-heading">
      <div className="section-heading split-heading">
        <div><span className="eyebrow">Before you add a program</span><h2 id="school-list-check-heading">Build a list you can defend and afford.</h2></div>
        <p>A school belongs on your list because it fits your preparation and priorities—not because its name is familiar.</p>
      </div>
      <div className="school-check-grid">
        {schoolListChecks.map(([title, text, Icon]) => <article key={title}><span className="enhancement-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <div className="school-list-warning">
        <ShieldAlert size={21} />
        <div><strong>Common list red flags</strong><p>Applying mainly by ranking, ignoring residency preference, missing prerequisites, relying on incomplete cost data, or treating any dental school as a guaranteed safety.</p></div>
        <Link href="/application-costs">Review application costs <ArrowRight size={15} /></Link>
      </div>
    </section>
  );
}

export function ApplicationCostsReference() {
  const officialHighlights = [
    ["DAT examination", dat.examFee.display, "2026 official fee", CircleDollarSign],
    ["AADSAS first program", aadsas.fees.firstSchool.display, "2026–27 official fee", Landmark],
    ["Each additional program", aadsas.fees.additionalSchool.display, "Added after the first", GraduationCap],
    ["Typical seat deposit", planning.seatDepositRange.display, "Official ADEA range", PiggyBank],
  ] as const;

  return (
    <>
      <section className="section application-cost-overview" id="official-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Official costs at a glance</span><h2>Know the required fees before building your budget.</h2></div>
          <p>Published fees are shown directly. Variable costs are clearly labeled so estimates are not mistaken for guarantees.</p>
        </div>
        <div className="official-cost-grid">
          {officialHighlights.map(([label, value, note, Icon]) => <article key={label}><Icon size={21} /><small>{label}</small><strong>{value}</strong><p>{note}</p></article>)}
        </div>
      </section>

      <section className="section cost-reference-section" id="dat-costs">
        <DatCostReference />
      </section>

      <section className="section aadsas-cost-section" id="aadsas-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">ADEA AADSAS</span><h2>Application fees scale with your school list.</h2></div>
          <p>The first program costs {aadsas.fees.firstSchool.display}; every additional program adds {aadsas.fees.additionalSchool.display}. Supplemental fees may be separate.</p>
        </div>
        <div className="aadsas-formula">
          <article><small>1 program</small><strong>{aadsas.fees.firstSchool.display}</strong><span>Official first designation</span></article>
          <article><small>2 programs</small><strong>{aadsas.fees.examples.twoSchools.display}</strong><span>{aadsas.fees.examples.twoSchools.formula}</span></article>
          <article><small>5 programs</small><strong>{aadsas.fees.examples.fiveSchools.display}</strong><span>{aadsas.fees.examples.fiveSchools.formula}</span></article>
          <article><small>10 programs</small><strong>{aadsas.fees.examples.tenSchools.display}</strong><span>{aadsas.fees.examples.tenSchools.formula}</span></article>
        </div>
        <div className="canadian-cost-note"><Landmark size={20} /><div><strong>Participating Canadian programs</strong><p>{aadsas.canadianProgramDiscount.display}. {aadsas.canadianProgramDiscount.note}</p></div></div>
        <SourceLinks links={[{ label: "ADEA AADSAS fee guidance", url: aadsas.fees.firstSchool.sourceUrl }]} />
      </section>

      <section className="section fap-section" id="fee-assistance">
        <div className="fap-panel">
          <div><span className="eyebrow">Fee Assistance Program</span><h2>The 2026–27 application is closed.</h2><p>{fap.nextCycleLanguage.display}</p></div>
          <div className="fap-facts">
            <span><small>Waiver value</small><strong>{fap.waiverValue.display}</strong></span>
            <span><small>Coverage</small><strong>{fap.coverage.display}</strong></span>
            <span><small>Use after approval</small><strong>{fap.postApprovalSubmissionWindow.display}</strong></span>
          </div>
          <p className="fap-note">Awards are limited and first-come, first-served. Approved applicants must submit the covered programs together within the stated window.</p>
          <SourceLinks links={[{ label: "ADEA Fee Assistance Program", url: fap.applicationWindow.sourceUrl }]} />
        </div>
      </section>

      <section className="section hidden-costs-section" id="variable-costs">
        <div className="section-heading split-heading">
          <div><span className="eyebrow">Often-missed expenses</span><h2>Required fees are only part of the total.</h2></div>
          <p>Use these as planning categories. Confirm school-specific costs and replace estimates with your own numbers whenever possible.</p>
        </div>
        <div className="hidden-cost-grid">
          <article><ReceiptText size={20} /><h3>Supplemental fees</h3><strong>{planning.supplementalFeeRange.display}</strong><p>Planning range per school; programs set their own fees.</p></article>
          <article><BookOpenCheck size={20} /><h3>DAT preparation</h3><strong>{dat.practiceModuleFee.display}–{dat.fullPracticeTestFee.display}</strong><p>Official ADA options; commercial preparation remains optional and user-entered.</p></article>
          <article><MapPinned size={20} /><h3>Interview travel</h3><strong>Plan each trip</strong><p>{planning.hotelDefault.display} lodging and {planning.mealsIncidentalsDefault.display} meals benchmarks; enter transport yourself.</p></article>
          <article><FileCheck2 size={20} /><h3>Transcripts</h3><strong>{planning.transcriptCredentialsDefault.display}</strong><p>A planning estimate based on common electronic transcript fees.</p></article>
          <article><UserRoundCheck size={20} /><h3>Professional attire</h3><strong>User-entered</strong><p>No responsible national purchase-cost benchmark is available.</p></article>
          <article><PiggyBank size={20} /><h3>Seat deposit</h3><strong>{planning.seatDepositRange.display}</strong><p>Typical official ADEA range after acceptance.</p></article>
        </div>
      </section>

      <section className="section cost-planner-cta">
        <div><span className="eyebrow">Turn the reference into your budget</span><h2>Estimate your full pre-matriculation cost.</h2><p>Adjust school count, travel, preparation, attire, deposits, and a personal buffer.</p></div>
        <Link className="button button-primary" href="/cost-planner">Open the cost planner <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}