import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';
import { TOPOLOGY as T } from '../homelab';

const MONO = 'JetBrains Mono, ui-monospace, monospace';

/**
 * Homelab topology — mirrors the real network:
 *   public network → natbox → ONT → internal management switch → VRRP pair
 *   → nixbox-gatekeeper → 8 VLANs (services under each)
 *   plus the DNS server, the WireGuard/VPS exposure path, and the two boxes
 *   that sit outside the local-network frame (dnssec-resolver, tailscale-server).
 *
 * Deliberately schematic. No IPs, hostnames, domains or ports are drawn.
 */
export function Homelab() {
  const { t } = useI18n();
  const h = t.homelab;

  const box = (x: number, y: number, w: number, hh: number, rx = 9) => ({
    x,
    y,
    width: w,
    height: hh,
    rx,
    fill: 'var(--surface)',
    stroke: 'var(--line)',
    strokeWidth: 1,
  });

  return (
    <section id="homelab" className="scroll-mt-20 border-t border-line py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{h.label}</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {h.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{h.sub}</p>
        </Reveal>

        {/* ---------- spine: WAN, VRRP pair, gatekeeper, DNS, exposure path ---------- */}
        <Reveal delay={80}>
          <div className="card mt-10 overflow-hidden p-4 sm:p-6">
            <svg
              viewBox="0 0 1000 560"
              className="w-full"
              role="img"
              aria-label={h.heading}
              style={{ fontFamily: MONO }}
            >
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--muted)" />
                </marker>
              </defs>

              {/* public network cloud */}
              <g>
                <rect x="690" y="16" width="200" height="46" rx="23" fill="var(--surface-2)" stroke="var(--line)" />
                <text x="790" y="45" textAnchor="middle" fontSize="13" fill="var(--ink)">
                  {T.publicNetwork}
                </text>
              </g>

              {/* inbound: cloud → natbox */}
              <path
                d="M 690 39 L 340 39 Q 330 39 330 49 L 330 78"
                fill="none"
                stroke="var(--muted)"
                strokeWidth="1.2"
                markerEnd="url(#arrow)"
              />

              {/* natbox → ONT → management switch */}
              <g>
                <rect {...box(250, 80, 160, 40)} />
                <text x="330" y="105" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.natbox}
                </text>
                <line x1="330" y1="120" x2="330" y2="148" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

                <rect {...box(270, 150, 120, 40)} />
                <text x="330" y="175" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.ont}
                </text>
                <line x1="330" y1="190" x2="330" y2="218" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

                <rect {...box(190, 220, 280, 44)} />
                <text x="330" y="247" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.mgmtSwitch}
                </text>
              </g>

              {/* management switch → VRRP pair */}
              <path d="M 270 264 L 230 308" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />
              <path d="M 390 264 L 430 308" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

              {/* the VRRP pair */}
              <g>
                <rect {...box(140, 310, 180, 52)} />
                <text x="230" y="333" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.routers[0].name}
                </text>
                <text x="230" y="350" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
                  ({T.routers[0].detail})
                </text>

                <rect {...box(340, 310, 180, 52)} />
                <text x="430" y="333" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.routers[1].name}
                </text>
                <text x="430" y="350" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
                  ({T.routers[1].detail})
                </text>

                {/* VRRP between the pair */}
                <line
                  x1="320"
                  y1="336"
                  x2="340"
                  y2="336"
                  stroke="var(--muted)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  markerStart="url(#arrow)"
                  markerEnd="url(#arrow)"
                />
                <text x="330" y="300" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
                  {T.vrrp}
                </text>
              </g>

              {/* pair → gatekeeper, with VRRP + healthcheck on the right node */}
              <path d="M 230 362 L 290 418" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />
              <line
                x1="430"
                y1="362"
                x2="430"
                y2="418"
                stroke="var(--muted)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                markerStart="url(#arrow)"
                markerEnd="url(#arrow)"
              />
              <text x="440" y="392" fontSize="9.5" fill="var(--muted)">
                {T.vrrp} · {T.healthcheck}
              </text>

              {/* gatekeeper */}
              <g>
                <rect {...box(180, 420, 300, 52)} />
                <text x="330" y="444" textAnchor="middle" fontSize="12.5" fill="var(--ink)">
                  {T.gatekeeper}
                </text>
                <text x="330" y="460" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
                  {T.vrrp} · {T.healthcheck}
                </text>
              </g>

              {/* ingress / egress labels on the cloud */}
              <text x="690" y="30" textAnchor="end" fontSize="9" fill="var(--muted)">
                ingress
              </text>
              <text x="900" y="30" textAnchor="end" fontSize="9" fill="var(--muted)">
                egress
              </text>

              {/* DNS server pointing inward */}
              <g>
                <rect {...box(10, 420, 130, 52)} />
                <text x="75" y="444" textAnchor="middle" fontSize="12" fill="var(--ink)">
                  {T.dns}
                </text>
                <line x1="140" y1="446" x2="178" y2="446" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />
              </g>

              {/* exposure path: gatekeeper → wireguard → VPS → npm → cloudflare DNS → public */}
              <g>
                <line x1="480" y1="446" x2="558" y2="446" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />
                <text x="519" y="432" textAnchor="middle" fontSize="8.5" fill="var(--muted)">
                  {T.tunnel}
                </text>

                <rect {...box(560, 420, 150, 52)} />
                <text x="635" y="451" textAnchor="middle" fontSize="12" fill="var(--ink)">
                  {T.wireguard}
                </text>

                <path d="M 635 420 L 680 368" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

                <rect {...box(600, 310, 190, 56)} />
                <text x="695" y="334" textAnchor="middle" fontSize="12" fill="var(--ink)">
                  VPS
                </text>
                <text x="695" y="350" textAnchor="middle" fontSize="10" fill="var(--muted)">
                  (ipv4 / ipv6)
                </text>

                <line x1="695" y1="310" x2="695" y2="270" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

                <rect {...box(600, 220, 190, 48)} />
                <text x="695" y="248" textAnchor="middle" fontSize="11.5" fill="var(--ink)">
                  {T.npm}
                </text>

                <rect {...box(810, 220, 180, 48)} />
                <text x="900" y="242" textAnchor="middle" fontSize="10.5" fill="var(--ink)">
                  {T.cfDns.split(' ')[0]} {T.cfDns.split(' ')[1]}
                </text>
                <text x="900" y="257" textAnchor="middle" fontSize="10.5" fill="var(--ink)">
                  {T.cfDns.split(' ').slice(2).join(' ')}
                </text>
                <line x1="810" y1="244" x2="792" y2="244" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />

                {/* npm → public network */}
                <path d="M 720 220 L 770 64" fill="none" stroke="var(--muted)" strokeWidth="1.2" markerEnd="url(#arrow)" />
              </g>
            </svg>

            <p className="mt-2 font-mono text-[11px] text-muted">{h.legend}</p>
          </div>
        </Reveal>

        {/* ---------- 8 VLANs ---------- */}
        <Reveal delay={120}>
          <div className="mt-8">
            <p className="mono-label mb-3">{T.gatekeeper} → 8 VLAN</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {T.vlans.map((v) => (
                <article key={v.id} className="card card-lift flex h-full flex-col p-4">
                  <header className="flex items-baseline justify-between gap-2 border-b border-line pb-2">
                    <h3 className="font-mono text-[12px] font-semibold text-ink">vlan {v.id}</h3>
                    <span className="font-mono text-[10.5px] text-muted">{v.name}</span>
                  </header>

                  <p className="mono-label mt-3">{h.services}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {v.services.map((s) => (
                      <li
                        key={s}
                        className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10.5px] text-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ---------- outside the local-network frame ---------- */}
        <Reveal delay={160}>
          <div className="card mt-8 p-5">
            <p className="mono-label">{h.outside}</p>
            <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <span className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-center font-mono text-[12px] text-ink">
                {T.dnssec}
              </span>
              <span aria-hidden="true" className="text-center font-mono text-muted">
                ↔
              </span>
              <span className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-center font-mono text-[12px] text-ink">
                {T.tailscale}
              </span>
              <span aria-hidden="true" className="text-center font-mono text-muted">
                ↔
              </span>
              <span className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-center font-mono text-[12px] text-muted">
                vlan {T.tailscaleVlanId} · {T.tailscaleService}
              </span>
            </div>
          </div>
        </Reveal>

        {/* ---------- exposure path explanation ---------- */}
        <Reveal delay={200}>
          <div className="mt-8 border-l-2 border-accent/60 pl-4">
            <p className="mono-label">{h.exposure}</p>
            <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted">{h.exposureNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Homelab;
