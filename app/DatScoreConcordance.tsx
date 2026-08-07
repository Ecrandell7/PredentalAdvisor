"use client";

import { ArrowRightLeft, ExternalLink, Info } from "lucide-react";
import { useMemo, useState } from "react";

const concordanceData = [
  { old: 1, AA: 200, SNS: 200, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 200 },
  { old: 2, AA: 200, SNS: 200, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 200 },
  { old: 3, AA: 210, SNS: 210, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 200 },
  { old: 4, AA: 220, SNS: 210, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 200 },
  { old: 5, AA: 220, SNS: 210, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 210 },
  { old: 6, AA: 230, SNS: 220, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 210 },
  { old: 7, AA: 240, SNS: 220, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 210 },
  { old: 8, AA: 240, SNS: 230, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 220 },
  { old: 9, AA: 250, SNS: 230, BIO: 200, GCH: 200, OCH: 200, PAT: 200, QRT: 200, RCT: 220 },
  { old: 10, AA: 250, SNS: 240, BIO: 210, GCH: 200, OCH: 220, PAT: 200, QRT: 210, RCT: 220 },
  { old: 11, AA: 260, SNS: 240, BIO: 210, GCH: 240, OCH: 260, PAT: 210, QRT: 240, RCT: 220 },
  { old: 12, AA: 270, SNS: 270, BIO: 260, GCH: 280, OCH: 300, PAT: 210, QRT: 270, RCT: 230 },
  { old: 13, AA: 290, SNS: 300, BIO: 290, GCH: 310, OCH: 320, PAT: 250, QRT: 300, RCT: 260 },
  { old: 14, AA: 310, SNS: 320, BIO: 320, GCH: 330, OCH: 330, PAT: 280, QRT: 320, RCT: 280 },
  { old: 15, AA: 330, SNS: 340, BIO: 340, GCH: 350, OCH: 350, PAT: 310, QRT: 340, RCT: 300 },
  { old: 16, AA: 350, SNS: 360, BIO: 360, GCH: 360, OCH: 370, PAT: 340, QRT: 360, RCT: 320 },
  { old: 17, AA: 370, SNS: 380, BIO: 370, GCH: 380, OCH: 380, PAT: 360, QRT: 380, RCT: 340 },
  { old: 18, AA: 390, SNS: 400, BIO: 390, GCH: 400, OCH: 400, PAT: 390, QRT: 400, RCT: 360 },
  { old: 19, AA: 410, SNS: 410, BIO: 410, GCH: 410, OCH: 410, PAT: 410, QRT: 420, RCT: 370 },
  { old: 20, AA: 420, SNS: 430, BIO: 420, GCH: 430, OCH: 430, PAT: 430, QRT: 430, RCT: 390 },
  { old: 21, AA: 440, SNS: 450, BIO: 440, GCH: 440, OCH: 450, PAT: 450, QRT: 450, RCT: 410 },
  { old: 22, AA: 460, SNS: 460, BIO: 460, GCH: 460, OCH: 470, PAT: 470, QRT: 460, RCT: 430 },
  { old: 23, AA: 470, SNS: 480, BIO: 470, GCH: 470, OCH: 480, PAT: 500, QRT: 480, RCT: 450 },
  { old: 24, AA: 490, SNS: 500, BIO: 490, GCH: 490, OCH: 490, PAT: 520, QRT: 500, RCT: 470 },
  { old: 25, AA: 510, SNS: 520, BIO: 500, GCH: 510, OCH: 510, PAT: 550, QRT: 510, RCT: 490 },
  { old: 26, AA: 520, SNS: 530, BIO: 520, GCH: 530, OCH: 530, PAT: 580, QRT: 520, RCT: 510 },
  { old: 27, AA: 540, SNS: 550, BIO: 550, GCH: 550, OCH: 550, PAT: 580, QRT: 540, RCT: 550 },
  { old: 28, AA: 560, SNS: 560, BIO: 580, GCH: 570, OCH: 560, PAT: 590, QRT: 580, RCT: 550 },
  { old: 29, AA: 580, SNS: 580, BIO: 590, GCH: 580, OCH: 570, PAT: 600, QRT: 590, RCT: 560 },
  { old: 30, AA: 600, SNS: 600, BIO: 600, GCH: 600, OCH: 590, PAT: 600, QRT: 600, RCT: 580 },
] as const;

const scoreColumns = [
  ["AA", "Academic Average"],
  ["SNS", "Survey of Natural Sciences"],
  ["BIO", "Biology"],
  ["GCH", "General Chemistry"],
  ["OCH", "Organic Chemistry"],
  ["PAT", "Perceptual Ability"],
  ["QRT", "Quantitative Reasoning"],
  ["RCT", "Reading Comprehension"],
] as const;

export default function DatScoreConcordance() {
  const [selectedScore, setSelectedScore] = useState(20);
  const selected = useMemo(
    () => concordanceData.find((row) => row.old === selectedScore) ?? concordanceData[19],
    [selectedScore],
  );

  return (
    <section className="dat-concordance" aria-labelledby="dat-concordance-title">
      <div className="dat-concordance-heading">
        <span className="dat-concordance-icon" aria-hidden="true">
          <ArrowRightLeft size={22} />
        </span>
        <div>
          <span className="eyebrow">ADA score concordance</span>
          <h3 id="dat-concordance-title">Understand how the old and current DAT scales relate</h3>
          <p>
            Choose a legacy 1-30 score for a quick reference, then use the complete
            table when you need to interpret a specific score category.
          </p>
        </div>
      </div>

      <div className="dat-score-lookup">
        <label htmlFor="legacy-dat-score">
          <span>Legacy DAT score</span>
          <select
            id="legacy-dat-score"
            value={selectedScore}
            onChange={(event) => setSelectedScore(Number(event.target.value))}
          >
            {concordanceData.map((row) => (
              <option value={row.old} key={row.old}>
                {row.old}
              </option>
            ))}
          </select>
        </label>

        <div className="dat-score-result" aria-live="polite">
          <span>
            <small>Old scale</small>
            <strong>{selected.old}</strong>
          </span>
          <ArrowRightLeft size={19} aria-hidden="true" />
          <span className="dat-score-primary">
            <small>Current AA</small>
            <strong>{selected.AA}</strong>
          </span>
          <span>
            <small>Current SNS</small>
            <strong>{selected.SNS}</strong>
          </span>
          <span>
            <small>Current PAT</small>
            <strong>{selected.PAT}</strong>
          </span>
        </div>
      </div>

      <div className="dat-concordance-scroll" tabIndex={0} aria-label="Scrollable DAT score concordance table">
        <table>
          <thead>
            <tr>
              <th scope="col">Old score</th>
              {scoreColumns.map(([key, label]) => (
                <th scope="col" title={label} key={key}>
                  {key}
                  <small>{label}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {concordanceData.map((row) => (
              <tr
                key={row.old}
                className={row.old === selectedScore ? "selected" : undefined}
                onClick={() => setSelectedScore(row.old)}
              >
                <th scope="row">{row.old}</th>
                {scoreColumns.map(([key]) => (
                  <td key={key}>{row[key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="dat-concordance-note">
        <Info size={17} aria-hidden="true" />
        <p>
          Treat this as an approximate comparison between reported score scales. It does
          not convert the number of correct answers into a DAT score.
        </p>
        <a
          href="https://www.ada.org/-/media/project/ada-organization/ada/ada-org/files/education/dat_scorereportingscale.pdf"
          target="_blank"
          rel="noreferrer"
        >
          ADA source <ExternalLink size={13} />
        </a>
      </div>
    </section>
  );
}
