"use client";

import { useState } from "react";

const QUESTIONS = [
  "Which ski school in [your resort] teaches children aged 6 in English?",
  "Where is the meeting point for [your school]'s kids' group lessons, and what time do they start?",
  "Can I book a private ski lesson with [your school] online for this Saturday?",
];

type Answer = "" | "right" | "wrong" | "none";

export function answerScore(values: readonly Answer[]): string {
  const right = values.filter((x) => x === "right").length;
  const wrong = values.filter((x) => x === "wrong").length;
  const none = values.filter((x) => x === "none").length;
  return `${right} of 9 answers right${wrong ? ` · ${wrong} wrong` : ""}${none ? ` · ${none} didn't know` : ""}`;
}

/** (a) Assistant answer check: a user-filled worksheet that stays in the browser. */
export function AnswerCheck() {
  const [values, setValues] = useState<Answer[]>(() => Array(9).fill(""));

  function setCell(i: number, v: Answer) {
    setValues((prev) => prev.map((x, j) => (j === i ? v : x)));
  }

  return (
    <form id="answers" className="card mt-10 overflow-hidden" aria-labelledby="answers-title" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <h3 id="answers-title" className="font-semibold">
          Assistant answer check
        </h3>
        <p id="answers-score" className="text-[13px] text-ink-2" aria-live="polite">
          {answerScore(values)}
        </p>
      </div>
      <div className="relative overflow-x-auto" role="region" aria-label="Answer check grid" tabIndex={0}>
        <table className="w-full min-w-[640px] text-[14px]">
          <thead className="bg-soft text-left text-[12px] text-ink-3">
            <tr>
              <th scope="col" className="px-5 py-2.5 font-medium">
                Question to ask, with your school&apos;s name
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Assistant 1
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Assistant 2
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Assistant 3
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line" id="answers-body">
            {QUESTIONS.map((q, qi) => (
              <tr key={qi}>
                <th scope="row" className="px-5 py-3 text-left font-medium">
                  {q}
                </th>
                {[1, 2, 3].map((a) => {
                  const i = qi * 3 + (a - 1);
                  return (
                    <td key={a} className="px-3 py-3">
                      <select
                        data-cell=""
                        aria-label={`Assistant ${a}, question ${qi + 1}`}
                        className="min-h-11 w-full rounded-md border border-line bg-bg px-2 text-[13px]"
                        value={values[i]}
                        onChange={(e) => setCell(i, e.target.value as Answer)}
                      >
                        <option value="">Not checked</option>
                        <option value="right">Right</option>
                        <option value="wrong">Wrong</option>
                        <option value="none">Didn&apos;t know</option>
                      </select>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-5 py-3 text-[12px] text-ink-3">
        RidgeHQ doesn&apos;t control what AI assistants say about any business. What you can control is that your own website states the facts clearly and that guests can book there.
      </p>
    </form>
  );
}
