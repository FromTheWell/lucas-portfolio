import { TIMELINE } from './timeline.data';
import { TimelineKind } from '../models/timeline';

// ── Profile & contact ───────────────────────────────────
export const PROFILE = {
  name: 'Lucas del Pozo',
  role: 'Frontend Developer',
  email: 'lucas23delp@gmail.com',
  photo: 'images/lucas.webp',
  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/FromTheWell' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/carlos-lucas-del-pozo-dom%C3%ADnguez-47aa96183/' },
  ],
} as const;

// Contact form backend (FormSubmit AJAX endpoint). After activating, you can swap the
// email in the URL for the random alias FormSubmit sends you.
export const CONTACT_FORM_ENDPOINT = 'https://formsubmit.co/ajax/lucas23delp@gmail.com';

// ── Services ────────────────────────────────────────────
export interface Service {
  id: 'frontend' | 'backend';
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'I build fast, accessible and maintainable web applications with Angular: from reusable component libraries documented in Storybook to data-dense dashboards powered by signals, RxJS and NgRx.',
    tags: ['Angular', 'TypeScript', 'NgRx', 'Accessibility'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'I design REST APIs and business logic with Spring Boot on top of PostgreSQL, owning the API contract end to end so frontend and backend evolve together.',
    tags: ['Spring Boot', 'Java', 'PostgreSQL'],
  },
];

// ── Skills (derived from the technologies used in the timeline) ──
export type SkillGroupId = 'frontend' | 'backend' | 'tooling';
export interface Skill { label: string; icon: string; group: SkillGroupId; }
export interface SkillGroup { id: SkillGroupId; label: string; skills: Skill[]; }

// Normalizes the free-text tech names of the timeline to an icon in /public/icons/tech
const TECH_ICONS: Array<{ match: RegExp; label: string; icon: string; group: SkillGroupId }> = [
  { match: /^angular/i, label: 'Angular', icon: 'angular', group: 'frontend' },
  { match: /^javascript$/i, label: 'JavaScript', icon: 'javascript', group: 'frontend' },
  { match: /^java$/i, label: 'Java', icon: 'java', group: 'backend' },
  { match: /^spring\s?boot$/i, label: 'Spring Boot', icon: 'spring', group: 'backend' },
  { match: /^php$/i, label: 'PHP', icon: 'php', group: 'backend' },
  { match: /^mysql$/i, label: 'MySQL', icon: 'mysql', group: 'backend' },
  { match: /^ngrx$/i, label: 'NgRx', icon: 'ngrx', group: 'frontend' },
  { match: /^rxjs$/i, label: 'RxJS', icon: 'rxjs', group: 'frontend' },
  { match: /^bootstrap$/i, label: 'Bootstrap', icon: 'bootstrap', group: 'frontend' },
  { match: /^nx$/i, label: 'Nx', icon: 'nx', group: 'tooling' },
  { match: /^storybook$/i, label: 'Storybook', icon: 'storybook', group: 'tooling' },
  { match: /^cypress$/i, label: 'Cypress', icon: 'cypress', group: 'tooling' },
  { match: /^jenkins$/i, label: 'Jenkins', icon: 'jenkins', group: 'tooling' },
  { match: /^python$/i, label: 'Python', icon: 'python', group: 'backend' },
  { match: /^react$/i, label: 'React', icon: 'react', group: 'frontend' },
  { match: /^next(\.?js)?$/i, label: 'Next.js', icon: 'nextjs', group: 'frontend' },
  { match: /^node(\.?js)?$/i, label: 'Node.js', icon: 'nodejs', group: 'backend' },
  { match: /^postgre(s|sql)$/i, label: 'PostgreSQL', icon: 'postgresql', group: 'backend' },
];

// Same spelling everywhere ("Javascript" -> "JavaScript"); Angular keeps its version number
const techLabel = (t: string): string => {
  const def = TECH_ICONS.find(d => d.match.test(t.trim()));
  return def && !/^angular\s/i.test(t.trim()) ? def.label : t.trim();
};

// Skills shown even if no timeline entry uses them yet
const EXTRA_SKILLS = ['react', 'nextjs', 'nodejs', 'postgresql'];

export const SKILLS: Skill[] = (() => {
  // Most used technologies first
  const count = new Map<string, number>(EXTRA_SKILLS.map(icon => [icon, 0]));
  for (const it of TIMELINE) {
    for (const t of new Set(it.tech ?? [])) {
      const def = TECH_ICONS.find(d => d.match.test(t.trim()));
      if (def) count.set(def.icon, (count.get(def.icon) ?? 0) + 1);
    }
  }
  return TECH_ICONS
    .filter(d => count.has(d.icon))
    .sort((a, b) => count.get(b.icon)! - count.get(a.icon)!)
    .map(d => ({ label: d.label, icon: `icons/tech/${d.icon}.svg`, group: d.group }));
})();

export const SKILL_GROUPS: SkillGroup[] = ([
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & data' },
  { id: 'tooling', label: 'Tooling & quality' },
] as const).map(g => ({ ...g, skills: SKILLS.filter(s => s.group === g.id) }));

// ── Portfolio (derived from the links in the timeline) ──
export interface PortfolioItem {
  label: string;
  url: string;
  host: string;
  role: string;
  org?: string;
  kind: TimelineKind;
  year: string;
  summary?: string;
  tech: string[];
  preview?: string;
}

// What I did on each project, condensed from the timeline descriptions. Keyed by link URL.
const SUMMARIES: Record<string, string> = {
  'https://github.com/FromTheWell/meet-hints': 'A CLI that records meetings, transcribes them with Whisper, summarises the transcript with Claude and exports it to Notion.',
  'https://www.cafmobility.com/soluciones/servicios/': 'Angular 20 front end and Spring Boot 3 APIs for a data-dense unit lifecycle management app, owning the API contract from both sides.',
  'https://www.tribunavalladolid.com/': 'Front-end work on the Tribuna Digital news site: the upgrade to Angular 19, plus performance, readability and UX improvements.',
  'https://hub.isquad.es/': 'Full-stack PHP and JavaScript for sports management systems used by national federations (tennis, table tennis, handball).',
  'https://www.jccm.es/': 'Lead front-end developer for the Castilla-La Mancha regional government, migrating legacy platforms to a modern Angular architecture.',
  'https://www.futurespace.es/plataforma-de-investigacion/': 'Angular data visualisation and Spring Boot microservices for a graph-based platform that detects insurance fraud.',
};

// Screenshots in /public/images/portfolio, keyed by link URL. Links without one show a placeholder.
const PREVIEWS: Record<string, string> = {
  'https://www.cafmobility.com/soluciones/servicios/': 'between-caf',
  'https://www.tribunavalladolid.com/': 'tribuna',
  'https://hub.isquad.es/': 'isquad',
  'https://www.jccm.es/': 'jccm',
  'https://www.futurespace.es/plataforma-de-investigacion/': 'smartgraph',
  'https://github.com/FromTheWell/meet-hints': 'meet-hints',
};

export const PORTFOLIO: PortfolioItem[] = TIMELINE
  .filter(it => it.links?.length)
  .sort((a, b) => b.start.localeCompare(a.start))
  .flatMap(it => it.links!.map(l => ({
    label: l.label.split(/\s[:\-–]\s/)[0].trim(),
    url: l.url,
    host: new URL(l.url).hostname.replace(/^www\./, ''),
    // "FullStack Developer (Angular/SpringBoot)" -> "FullStack Developer"; side projects have no role
    role: it.kind === 'job' ? it.title.replace(/\s*\(.*\)\s*$/, '') : 'Side project',
    org: it.kind === 'job' ? it.org : undefined,
    kind: it.kind,
    year: it.start.slice(0, 4),
    summary: SUMMARIES[l.url],
    tech: (it.tech ?? []).slice(0, 3).map(techLabel),
    preview: PREVIEWS[l.url] ? `images/portfolio/${PREVIEWS[l.url]}.webp` : undefined,
  })));
