// Small inline icons (24px grid, stroke style) so no icon font or extra request is needed.
const base = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

const paths: Record<string, React.ReactNode> = {
  prayer: <><path d="M12 3a6 6 0 0 0-6 6c0 4 6 12 6 12s6-8 6-12a6 6 0 0 0-6-6z" /><circle cx="12" cy="9" r="2" /></>,
  rings: <><circle cx="9" cy="14" r="5" /><circle cx="15" cy="14" r="5" /><path d="M9 6l1.5-3h3L15 6" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M9 7h6" /></>,
  home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10M10 20v-6h4v6" /></>,
  people: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20a6 6 0 0 1 12 0M15 14.5a5 5 0 0 1 6 5" /></>,
  beads: <><circle cx="12" cy="4" r="1.6" /><circle cx="18" cy="8" r="1.6" /><circle cx="18" cy="15" r="1.6" /><circle cx="12" cy="19" r="1.6" /><circle cx="6" cy="15" r="1.6" /><circle cx="6" cy="8" r="1.6" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

export const serviceIcon: Record<string, string> = {
  "online-istikhara": "prayer",
  "istikhara-for-marriage": "rings",
  "istikhara-for-love-marriage": "heart",
  "istikhara-for-business-career": "briefcase",
  "quran-and-dua-guidance": "book",
  "waiting-for-a-rishta": "clock",
  "marriage-guidance": "home",
  "family-disputes": "people",
  "wazaif-and-duas": "beads",
  "islamic-consultation": "chat",
};

export default function Icon({ name }: { name: string }) {
  return <svg {...base}>{paths[name] ?? paths.prayer}</svg>;
}
