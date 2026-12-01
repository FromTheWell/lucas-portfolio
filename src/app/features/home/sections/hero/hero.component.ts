import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Github, Linkedin, LucideAngularModule, Mail } from 'lucide-angular';
import { PROFILE } from '../../../../data/site.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  readonly profile = PROFILE;
  readonly icons: Record<string, typeof Github> = { github: Github, linkedin: Linkedin, mail: Mail };
  // Decorative code fragments floating behind the photo
  // Only short fragments, placed in the open space around the head so none is cut off by the
  // photo. Left ones anchor from the left edge, right ones from the right edge.
  readonly snippets = [
    { text: 'ng serve --open', side: 'left', x: 2, y: 16 },
    { text: '<app-root>', side: 'right', x: 2, y: 10 },
    { text: 'signal<T>()', side: 'left', x: 0, y: 40 },
    { text: '@RestController', side: 'right', x: 0, y: 24 },
  ] as const;
}
