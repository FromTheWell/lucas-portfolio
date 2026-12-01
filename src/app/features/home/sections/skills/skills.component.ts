import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../../../data/site.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  template: `
    <section class="section" id="skills" aria-labelledby="skills-title">
      <h2 class="section-title" id="skills-title">Skills</h2>
      <div class="groups">
        @for (g of groups; track g.id) {
          <div class="group">
            <h3 [id]="'skills-' + g.id">{{ g.label }}</h3>
            <ul [attr.aria-labelledby]="'skills-' + g.id">
              @for (s of g.skills; track s.label) {
                <li>
                  <img [src]="s.icon" alt="" width="40" height="40" loading="lazy" />
                  <span>{{ s.label }}</span>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; border-bottom: 1px solid var(--line); }
    .groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 2.5rem 2rem; }
    h3 {
      margin: 0 0 1.1rem; font-size: .85rem; font-weight: 500;
      letter-spacing: .08em; text-transform: uppercase; color: var(--muted);
    }
    ul { display: grid; gap: .35rem; margin: 0; padding: 0; list-style: none; }
    li { display: flex; align-items: center; gap: .85rem; padding: .3rem 0; }
    img {
      width: 40px; height: 40px; padding: 7px; flex: none; object-fit: contain; border-radius: .7rem;
      /* Light tile keeps dark logos (MySQL, Java, Cypress) readable on the dark theme */
      background: radial-gradient(circle, rgba(230, 237, 243, .26), rgba(230, 237, 243, .1));
      filter: drop-shadow(0 0 .5px rgba(255, 255, 255, .4));
    }
    span { font-size: .95rem; color: var(--text-soft); }
  `
})
export class SkillsComponent {
  readonly groups = SKILL_GROUPS;
}
