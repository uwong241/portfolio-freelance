import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

/**
 * Homelab topology. Deliberately a schematic, not a photo:
 * physical links are solid, virtual/overlay links are dashed.
 */
export function Homelab() {
  const { t } = useI18n();
  const n = t.homelab.nodes;

  return (
    <section id="homelab" className="scroll-mt-20 border-t border-line py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{t.homelab.label}</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.homelab.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{t.homelab.sub}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="card mt-10 overflow-hidden p-6 sm:p-8">
            <svg
              viewBox="0 0 900 380"
              className="w-full"
              role="img"
              aria-label={t.homelab.heading}
            >
              <defs>
                <pattern id="dotgrid" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="currentColor" opacity="0.12" />
                </pattern>
              </defs>
              <rect width="900" height="380" fill="url(#dotgrid)" />

              {/* links */}
              <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5">
                {/* upstream -> mikrotik */}
                <line x1="450" y1="52" x2="450" y2="112" />
                {/* mikrotik -> both proxmox nodes */}
                <line x1="450" y1="112" x2="250" y2="200" />
                <line x1="450" y1="112" x2="650" y2="200" />
                {/* proxmox A <-> B (corosync) */}
                <line x1="250" y1="200" x2="650" y2="200" strokeDasharray="5 5" />
                {/* proxmox -> storage */}
                <line x1="250" y1="200" x2="450" y2="292" />
                <line x1="650" y1="200" x2="450" y2="292" />
                {/* storage -> armbian */}
                <line x1="450" y1="292" x2="700" y2="292" />
                {/* tailscale overlay */}
                <line x1="450" y1="112" x2="780" y2="112" strokeDasharray="4 6" />
                <line x1="780" y1="112" x2="780" y2="200" strokeDasharray="4 6" />
                <line x1="780" y1="200" x2="700" y2="292" strokeDasharray="4 6" />
              </g>

              {/* nodes */}
              {[
                { x: 450, y: 30, label: n[0] },
                { x: 450, y: 112, label: n[1] },
                { x: 250, y: 200, label: n[2] },
                { x: 650, y: 200, label: n[3] },
                { x: 450, y: 292, label: n[4] },
                { x: 700, y: 292, label: n[5] },
                { x: 780, y: 112, label: n[6] },
              ].map((node, i) => (
                <g key={i} transform={`translate(${node.x}, ${node.y})`}>
                  <rect
                    x="-104"
                    y="-24"
                    width="208"
                    height="48"
                    rx="9"
                    fill="var(--surface)"
                    stroke="var(--line)"
                  />
                  <circle cx="-84" cy="0" r="4" fill="var(--accent)" />
                  <text x="-70" y="-3" fontSize="12" fill="var(--ink)" fontFamily="JetBrains Mono, monospace">
                    {node.label.name}
                  </text>
                  <text x="-70" y="13" fontSize="9.5" fill="var(--muted)" fontFamily="JetBrains Mono, monospace">
                    {node.label.detail}
                  </text>
                </g>
              ))}
            </svg>

            <p className="mt-4 font-mono text-[11px] text-muted">{t.homelab.legend}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Homelab;
