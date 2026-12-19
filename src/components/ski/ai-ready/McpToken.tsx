"use client";

import { useState } from "react";
import { announce } from "@/components/kit/rh";

/** MCP transcript with a token that can be revoked once. */
export function McpToken() {
  const [active, setActive] = useState(true);

  function revoke() {
    if (!active) return;
    setActive(false);
    announce("Token revoked. The assistant can no longer read your account.");
  }

  return (
    <article className="card-dark p-5 lg:col-span-7" aria-labelledby="mcp-title">
      <div className="flex items-center justify-between gap-3">
        <h3 id="mcp-title" className="text-sm font-semibold">
          Your assistant, over MCP
        </h3>
        <span className="demo-badge-dark">Demo data</span>
      </div>
      <div className="mt-4 rounded-lg border border-white/10 bg-black/30">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-2 text-[11px] text-white/60">Claude · ChatGPT · Claude Code</span>
        </div>
        <div id="mcp-transcript" className="space-y-2 p-3 text-[13px]">
          <p className="text-white/85">
            <span className="text-white/60">You:</span> How many on tomorrow&apos;s Kids Group · Level 2, and who still has to sign a waiver?
          </p>
          <p className="num rounded bg-white/5 px-2 py-1 text-[11px] text-[#93c5fd] [overflow-wrap:anywhere]">→ list_today_sessions(date=&quot;2026-12-20&quot;)</p>
          <p className="num rounded bg-white/5 px-2 py-1 text-[11px] text-[#93c5fd] [overflow-wrap:anywhere]">→ check_availability(session=&quot;Kids Group · Level 2&quot;)</p>
          <p className="text-white/85">
            <span className="text-white/60">Assistant:</span> All 8 places booked for day 2 of the course. 2 waivers not signed yet: Luca B. and Chloé R.
          </p>
          {!active && (
            <>
              <p className="text-white/85">
                <span className="text-white/60">You:</span> And the afternoon groups?
              </p>
              <p className="rounded bg-white/5 px-2 py-1 text-[12px] text-[#fca5a5]">RidgeHQ: token revoked. This assistant can no longer read your account.</p>
            </>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
        <p className="text-[12px] text-white/70">
          Token <span className="font-mono text-white/85">Ops-Claude</span> · Staff role ·{" "}
          <span id="token-state" className={active ? "font-semibold text-[#86efac]" : "font-semibold text-[#fca5a5]"}>
            {active ? "Active" : "Revoked"}
          </span>
        </p>
        <button type="button" id="revoke" className="btn-ghost-dark tap !px-3 !py-2 text-[13px]" disabled={!active} onClick={revoke}>
          {active ? "Simulate revoking the token" : "Token revoked"}
        </button>
      </div>
    </article>
  );
}
