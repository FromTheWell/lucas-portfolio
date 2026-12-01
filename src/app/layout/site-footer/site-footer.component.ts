import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/site.data';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer>
      <p>© {{ year }} {{ name }}. Designed and built in Angular.</p>
      <nav aria-label="Footer">
        <a [href]="'mailto:' + email">{{ email }}</a>
        <a routerLink="/" fragment="top">Back to top ↑</a>
      </nav>
    </footer>
  `,
  styles: `
    :host { display: block; font-family: var(--font-display); border-top: 1px solid var(--line); }
    footer {
      max-width: 1080px; margin: 0 auto; padding: 1.75rem 1.25rem;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 2rem;
    }
    p { margin: 0; color: var(--muted); font-size: .8rem; }
    nav { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; }
    a {
      display: inline-block; padding: .35rem 0;
      color: var(--text-soft); font-size: .8rem; text-decoration: none; text-underline-offset: .2em;
      &:hover { color: var(--fg); text-decoration: underline; }
    }
  `
})
export class SiteFooterComponent {
  readonly year = new Date().getFullYear();
  readonly name = PROFILE.name;
  readonly email = PROFILE.email;
}
