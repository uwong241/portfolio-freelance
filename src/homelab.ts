/**
 * Homelab topology — the real network as of Dec 2026.
 * Technical identifiers stay in English in both locales; only the prose around
 * them is translated (see `homelab` in content.ts).
 *
 * Nothing here is a secret: no IPs, no hostnames, no domains, no ports.
 */

export interface Vlan {
  id: string;
  name: string;
  services: string[];
}

export const TOPOLOGY = {
  publicNetwork: 'public network',
  localNetwork: 'local network',

  // WAN entry, top to bottom
  natbox: 'natbox',
  ont: 'ONT',
  mgmtSwitch: 'internal management switch',

  // VRRP pair
  routers: [
    { name: 'network', detail: 'vlan' },
    { name: 'nixbox', detail: 'gatekeeper' },
  ],
  vrrp: 'VRRP',
  gatekeeper: 'nixbox-gatekeeper',
  healthcheck: 'healthcheck',

  dns: 'DNS server',

  // Edge / exposure path
  wireguard: 'wireguard',
  vps: 'VPS (ipv4 / ipv6)',
  tunnel: 'tunnel',
  npm: 'nginx proxy manager',
  cfDns: 'cloudflare DNS record',

  // Eight VLANs, numerically ordered
  vlans: [
    { id: '20', name: 'public', services: ['web-hosting', 'web-local'] },
    { id: '25', name: 'network', services: ['nginx proxy manager'] },
    { id: '30', name: 'AI', services: ['docker-proxy', 'llama2', 'vllm'] },
    {
      id: '60',
      name: 'storage',
      services: ['omv', 'immich', 'cloudflare-tunnel', 'forgejo', 'postgresql'],
    },
    { id: '65', name: 'development', services: ['development'] },
    { id: '70', name: 'monitoring', services: ['uptime kuma', 'prometheus'] },
    { id: '80', name: 'media', services: ['jellyfin', 'autobrr'] },
    {
      id: '90',
      name: 'experimental',
      services: ['LFS', 'laravel sail/d', 'laravel crypte', 'VMI testing'],
    },
  ] as Vlan[],

  // Outside the local-network frame
  dnssec: 'dnssec-resolver',
  tailscale: 'tailscale-server',
  tailscaleVlanId: '30',
  tailscaleService: 'llama2',
};
