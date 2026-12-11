import React from "react";
import { ArrowDown, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export function AutoTaskXSchematic() {
  const layers = [
    {
      tier: "CLIENT OS",
      name: "Textile OS · Next.js 16 + React 19",
      detail: "60fps Canvas Telemetry · Unix VFS",
      badge: "Multi-Window",
    },
    {
      tier: "SERVING TIER",
      name: "FastAPI AsyncIO · Python 3.12",
      detail: "NNLS Dye Solver (<15ms) · sqlglot AST Guard",
      badge: "Outbox Workers",
    },
    {
      tier: "REAL-TIME BUS",
      name: "Redis 7.2 Pub/Sub · WebSockets",
      detail: "Broadcast Latency <25ms · 60 m/min HUD Sync",
      badge: "<25ms",
      accent: true,
    },
    {
      tier: "VAULT & ERP",
      name: "TimescaleDB + SAP S/4HANA / Datatex",
      detail: "124ms PLC Hypertables · Bi-directional MM/QM",
      badge: "ACID + DLQ",
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-[2px] border border-line bg-canvas p-5">
      <div className="mb-3.5 flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-[11px] font-medium text-ink-muted">
          serving-topology.arch
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-emerald-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-emerald" />
          PROD · SUB-25MS
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {layers.map((layer, idx) => (
          <React.Fragment key={layer.tier}>
            <div
              className={`flex items-center justify-between gap-3 rounded-[2px] border px-3.5 py-2.5 ${
                layer.accent
                  ? "border-accent/40 bg-accent-soft"
                  : "border-line bg-surface"
              }`}
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] font-semibold tracking-wider text-ink-muted">
                  {layer.tier}
                </div>
                <div className="truncate text-xs font-semibold text-ink">
                  {layer.name}
                </div>
                <div className="truncate font-mono text-[10.5px] text-ink-secondary">
                  {layer.detail}
                </div>
              </div>
              <span
                className={`shrink-0 rounded-[2px] border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                  layer.accent
                    ? "border-accent/40 text-accent"
                    : "border-line text-ink-muted"
                }`}
              >
                {layer.badge}
              </span>
            </div>
            {idx < layers.length - 1 && (
              <div className="flex justify-center text-ink-muted">
                <ArrowDown size={11} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function GitRabbitSchematic() {
  const agents = [
    { name: "Repo Ingestion", role: "Dependency Graph & AST", status: "Indexed" },
    { name: "Architecture Agent", role: "Cross-File Coupling Check", status: "GPT-4o" },
    { name: "Security & Perf", role: "N+1 · Async/Sync · Auth", status: "Claude" },
    { name: "pgvector RAG", role: "Top-K Semantic Context", status: "Verified" },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-[2px] border border-line bg-canvas p-5">
      <div className="mb-3.5 flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-[11px] font-medium text-ink-muted">
          multi-agent-pipeline.graph
        </span>
        <span className="rounded-[2px] border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
          2,000+ USERS TESTED
        </span>
      </div>

      <div className="mb-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-[2px] border border-line bg-surface p-3 text-center">
        <div>
          <div className="font-mono text-[10px] text-ink-muted">TRADITIONAL</div>
          <div className="text-[11px] font-medium text-ink-secondary line-through">
            Changed lines only
          </div>
        </div>
        <ArrowRight size={13} className="text-accent" />
        <div>
          <div className="font-mono text-[10px] text-accent">GITRABBIT</div>
          <div className="text-[11px] font-semibold text-ink">
            Full-repo graph
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {agents.map((agent, i) => (
          <div
            key={agent.name}
            className="flex items-center justify-between gap-2 rounded-[2px] border border-line bg-surface px-3.5 py-2"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-[10px] text-ink-muted">
                0{i + 1}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-ink">
                  {agent.name}
                </div>
                <div className="truncate font-mono text-[10px] text-ink-muted">
                  {agent.role}
                </div>
              </div>
            </div>
            <span className="shrink-0 rounded-[2px] border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
              {agent.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-[2px] border border-accent/30 bg-accent-soft px-3.5 py-2 font-mono text-[10.5px] text-accent">
        <span className="flex items-center gap-1.5 font-medium">
          <ShieldCheck size={13} />
          Zero-Noise Policy Filter
        </span>
        <span>High-Signal Only</span>
      </div>
    </div>
  );
}

export function NestAPISchematic() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[2px] border border-line bg-canvas p-5">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="font-mono text-[11px] font-medium text-ink-muted">
          $ pip install &quot;nestapi-framework[all]&quot;
        </span>
        <span className="inline-flex items-center gap-1 rounded-[2px] bg-emerald-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald">
          <CheckCircle2 size={11} />
          v3.0.0 · PYPI
        </span>
      </div>

      <pre className="overflow-x-auto rounded-[2px] border border-line bg-surface p-4 font-mono text-[11.5px] leading-relaxed text-ink-secondary">
        <code>
          <span className="text-ink-muted">
            # NestAPI v3.0.0 — AOT O(1) DI + @App + Prisma SAVEPOINTs
          </span>
          {"\n"}
          <span className="text-accent">@Controller</span>(
          <span className="text-emerald">&quot;/notes&quot;</span>, version=
          <span className="text-emerald">&quot;1&quot;</span>){"\n"}
          <span className="text-accent">@UseGuards</span>(JwtAuthGuard){"\n"}
          <span className="text-ink">class</span>{" "}
          <span className="font-semibold text-ink">NotesController</span>:{"\n"}
          {"  "}
          <span className="text-ink">def</span> __init__(self, notes: NotesService):
          {"\n"}
          {"    "}self._notes = notes{"  "}
          <span className="text-ink-muted"># Boot-time AOT plan</span>
          {"\n\n"}
          {"  "}
          <span className="text-accent">@Post</span>(
          <span className="text-emerald">&quot;/&quot;</span>, status_code=201)
          {"\n"}
          {"  "}
          <span className="text-accent">@Transactional</span>(propagation=Propagation.NESTED)
          {"\n"}
          {"  "}
          <span className="text-ink">async def</span> create(self, dto: CreateNoteDTO, user: CurrentUser):
          {"\n"}
          {"    "}
          <span className="text-ink">return await</span> self._notes.create(dto, user[
          <span className="text-emerald">&quot;sub&quot;</span>])
        </code>
      </pre>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { label: "DI Hot Path", val: "O(1) AOT" },
          { label: "Middleware", val: "Pure-ASGI" },
          { label: "Data Studio", val: "/admin" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-[2px] border border-line bg-surface px-2.5 py-2 text-center"
          >
            <div className="font-mono text-xs font-semibold text-accent">
              {stat.val}
            </div>
            <div className="font-mono text-[10px] text-ink-muted">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
