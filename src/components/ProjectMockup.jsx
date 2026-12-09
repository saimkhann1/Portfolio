import React from 'react';

const WindowFrame = ({ title, tag, children }) => (
  <div className="aspect-video w-full bg-canvas border border-hairline rounded-lg overflow-hidden flex flex-col select-none transition-colors duration-150">
    {/* Minimal window top bar */}
    <div className="h-7 px-3 bg-nested border-b border-hairline flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="w-2 h-2 rounded-full bg-hairline" />
        <span className="w-2 h-2 rounded-full bg-hairline" />
        <span className="w-2 h-2 rounded-full bg-hairline" />
        <span className="ml-2 font-mono text-[10px] text-slate truncate">
          {title}
        </span>
      </div>
      <span className="font-mono text-[10px] text-accent bg-accent-tint border border-accent-border px-1.5 py-0.5 rounded shrink-0">
        {tag}
      </span>
    </div>
    <div className="flex-1 p-3 sm:p-4 overflow-hidden">{children}</div>
  </div>
);

const ClinicMockup = () => (
  <WindowFrame title="clinic.internal/triage-console" tag="RBAC: 3 PORTALS">
    <div className="h-full grid grid-cols-12 gap-2.5">
      {/* Left schedule table */}
      <div className="col-span-7 bg-surface border border-hairline rounded p-2.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-hairline">
            <span className="font-mono text-[10px] font-semibold text-ink">
              APPOINTMENT QUEUE
            </span>
            <span className="font-mono text-[9px] text-accent">
              CONFLICT GUARD: ON
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { time: '09:30', doc: 'Dr. Tariq', dept: 'Cardiology', status: 'Confirmed' },
              { time: '10:00', doc: 'Dr. Ayesha', dept: 'General Med', status: 'In Triage' },
              { time: '10:30', doc: 'Dr. Tariq', dept: 'Follow-up', status: 'Slot Free' },
            ].map((row) => (
              <div
                key={row.time + row.doc}
                className="flex items-center justify-between text-[10px] py-1 px-1.5 rounded bg-nested border border-hairline"
              >
                <span className="font-mono text-ink">{row.time}</span>
                <span className="text-slate truncate max-w-[65px]">{row.doc}</span>
                <span className="text-muted hidden sm:inline">{row.dept}</span>
                <span
                  className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                    row.status === 'Confirmed'
                      ? 'bg-accent-tint text-accent'
                      : 'bg-surface border border-hairline text-slate'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pt-2 border-t border-hairline flex items-center justify-between font-mono text-[9px] text-muted">
          <span>ADMIN / DOCTOR / PATIENT</span>
          <span>MYSQL TX</span>
        </div>
      </div>

      {/* Right bilingual AI triage pane */}
      <div className="col-span-5 bg-surface border border-hairline rounded p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-1.5 border-b border-hairline">
          <span className="font-mono text-[10px] font-semibold text-ink">
            AI TRIAGE
          </span>
          <span className="font-mono text-[9px] text-muted">EN / URDU</span>
        </div>
        <div className="space-y-2 my-auto">
          <div className="bg-nested border border-hairline rounded p-1.5 text-[10px] text-ink">
            <span className="font-mono text-[8px] text-muted block mb-0.5">
              PATIENT (ROMAN URDU)
            </span>
            &ldquo;Do din se tez bukhar aur sar dard hai.&rdquo;
          </div>
          <div className="bg-accent-tint border border-accent-border rounded p-1.5 text-[10px] text-ink">
            <span className="font-mono text-[8px] text-accent block mb-0.5">
              TRIAGE ROUTE
            </span>
            General Physician &bull; Moderate
          </div>
        </div>
        <div className="font-mono text-[9px] text-muted pt-1 border-t border-hairline">
          Gemini API &rarr; /api/triage
        </div>
      </div>
    </div>
  </WindowFrame>
);

const FoodMockup = () => (
  <WindowFrame title="marketplace.spa/vendor-pipeline" tag="SANCTUM + QUEUES">
    <div className="h-full flex flex-col justify-between gap-2">
      <div className="grid grid-cols-3 gap-2">
        {[
          { step: '01 INCOMING', count: '14', note: 'Cart verified' },
          { step: '02 KITCHEN', count: '08', note: 'Vendor policy ok' },
          { step: '03 DISPATCH', count: '23', note: 'Mail queued' },
        ].map((col, idx) => (
          <div
            key={col.step}
            className="bg-surface border border-hairline rounded p-2"
          >
            <div className="font-mono text-[9px] text-muted">{col.step}</div>
            <div className="text-base font-semibold text-ink mt-0.5">
              {col.count}
            </div>
            <div
              className={`font-mono text-[9px] mt-1 ${
                idx === 1 ? 'text-accent' : 'text-slate'
              }`}
            >
              {col.note}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface border border-hairline rounded p-2.5 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between font-mono text-[9px] text-muted border-b border-hairline pb-1">
          <span>ORDER #4092 &bull; VENDOR_ID: 12</span>
          <span className="text-accent">POLICY: CAN_MANAGE_ORDER</span>
        </div>
        <div className="flex items-center justify-between text-[10px] py-1">
          <span className="font-medium text-ink">
            Tenant Isolation: Menu &amp; Inventory Scoped
          </span>
          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-nested border border-hairline text-slate">
            Queue::push()
          </span>
        </div>
      </div>
    </div>
  </WindowFrame>
);

const HotelMockup = () => (
  <WindowFrame title="pms.hotel/reservations-grid" tag="OVERLAP GUARD">
    <div className="h-full bg-surface border border-hairline rounded p-2.5 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-hairline pb-1.5">
        <span className="font-mono text-[10px] font-semibold text-ink">
          ROOM AVAILABILITY LEDGER
        </span>
        <span className="font-mono text-[9px] text-accent">
          SEASONAL RATE ACTIVE
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1 text-center font-mono text-[9px] text-muted my-1">
        <span className="text-left">ROOM</span>
        <span>MON</span>
        <span>TUE</span>
        <span>WED</span>
        <span>THU</span>
      </div>
      <div className="space-y-1.5 flex-1 flex flex-col justify-center">
        {[
          { room: 'RM-201', slots: [true, true, false, false] },
          { room: 'RM-202', slots: [false, true, true, true] },
          { room: 'RM-203', slots: [false, false, false, true] },
        ].map((r) => (
          <div key={r.room} className="grid grid-cols-5 gap-1 items-center">
            <span className="font-mono text-[10px] text-ink">{r.room}</span>
            {r.slots.map((booked, i) => (
              <div
                key={i}
                className={`h-5 rounded border text-[9px] font-mono flex items-center justify-center ${
                  booked
                    ? 'bg-accent-tint border-accent-border text-accent'
                    : 'bg-nested border-hairline text-muted'
                }`}
              >
                {booked ? 'OCC' : 'OPEN'}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="pt-1.5 border-t border-hairline font-mono text-[9px] text-muted flex justify-between">
        <span>check_in &lt; req_out AND check_out &gt; req_in</span>
        <span className="text-slate">92% OCC</span>
      </div>
    </div>
  </WindowFrame>
);

const EditorialMockup = () => (
  <WindowFrame title="editorial.app/posts/system-design" tag="OPTIMISTIC UI">
    <div className="h-full bg-surface border border-hairline rounded p-3 flex flex-col justify-between">
      <div>
        <div className="font-mono text-[9px] text-accent mb-1">
          ARTICLE &bull; 6 MIN READ
        </div>
        <div className="text-xs font-semibold text-ink leading-snug">
          Structuring Recursive Eloquent Trees Without N+1 Queries
        </div>
        <div className="mt-1.5 h-1.5 w-3/4 bg-hairline rounded-full" />
        <div className="mt-1 h-1.5 w-1/2 bg-hairline rounded-full" />
      </div>

      <div className="border-t border-hairline pt-2 space-y-1.5">
        <div className="text-[10px] text-ink bg-nested border border-hairline rounded px-2 py-1">
          <span className="font-mono text-[9px] text-slate mr-1.5">@sara:</span>
          Eager loading replies with parent_id cut response time cleanly.
        </div>
        <div className="ml-5 pl-2 border-l-2 border-accent text-[10px] text-slate">
          <span className="font-mono text-[9px] text-accent mr-1.5">@saim:</span>
          Agreed—paired with query scopes for the feed index.
        </div>
      </div>
    </div>
  </WindowFrame>
);

const FigmaMockup = () => (
  <WindowFrame title="figma.com/yg-portal-and-my-rights" tag="DESIGN SYSTEM">
    <div className="h-full grid grid-cols-12 gap-2.5">
      <div className="col-span-7 bg-surface border border-hairline rounded p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-hairline pb-1">
          <span className="font-mono text-[10px] font-semibold text-ink">
            YG KONNECT / PORTAL
          </span>
          <span className="font-mono text-[9px] text-muted">DESKTOP 1440</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-auto">
          <div className="col-span-1 h-14 bg-nested border border-hairline rounded p-1.5 space-y-1">
            <div className="h-1.5 w-8 bg-ink rounded-full" />
            <div className="h-1 w-10 bg-hairline rounded-full" />
            <div className="h-1 w-7 bg-hairline rounded-full" />
          </div>
          <div className="col-span-2 h-14 bg-nested border border-hairline rounded p-1.5 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div className="h-1.5 w-14 bg-ink rounded-full" />
              <div className="h-2.5 w-8 rounded bg-accent" />
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 bg-surface border border-hairline rounded" />
              <div className="h-5 bg-surface border border-hairline rounded" />
            </div>
          </div>
        </div>
        <div className="font-mono text-[9px] text-muted flex gap-2">
          <span>TOKENS: 8PX</span>
          <span>&bull;</span>
          <span>STATES: 4</span>
        </div>
      </div>

      <div className="col-span-5 bg-surface border border-hairline rounded p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-hairline pb-1">
          <span className="font-mono text-[10px] font-semibold text-ink">
            MY RIGHTS APP
          </span>
          <span className="font-mono text-[9px] text-accent">MOBILE</span>
        </div>
        <div className="mx-auto w-24 h-20 bg-nested border border-hairline rounded-md p-1.5 flex flex-col justify-between">
          <div className="font-mono text-[8px] text-accent">STEP 1 OF 3</div>
          <div className="h-2 w-full bg-surface border border-hairline rounded" />
          <div className="h-2 w-3/4 bg-surface border border-hairline rounded" />
          <div className="h-3 w-full bg-ink rounded" />
        </div>
        <div className="font-mono text-[9px] text-muted text-center">
          Bilingual Legal Flow
        </div>
      </div>
    </div>
  </WindowFrame>
);

const ProjectMockup = ({ type }) => {
  switch (type) {
    case 'clinic':
      return <ClinicMockup />;
    case 'food':
      return <FoodMockup />;
    case 'hotel':
      return <HotelMockup />;
    case 'editorial':
      return <EditorialMockup />;
    case 'figma':
      return <FigmaMockup />;
    default:
      return <ClinicMockup />;
  }
};

export default ProjectMockup;
