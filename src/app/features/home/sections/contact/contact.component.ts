import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Github, Linkedin, LucideAngularModule, Send } from 'lucide-angular';
import { CONTACT_FORM_ENDPOINT, PROFILE } from '../../../../data/site.data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly icons: Record<string, typeof Github> = { github: Github, linkedin: Linkedin, send: Send };

  private fb = inject(FormBuilder);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    // Honeypot: hidden from humans, bots tend to fill it in
    website: [''],
  });
  status = signal<Status>('idle');
  private readonly message = toSignal(this.form.controls.message.valueChanges, { initialValue: '' });
  readonly messageLength = () => this.message().length;

  invalid(field: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { name, email, message, website } = this.form.getRawValue();

    // Honeypot filled → almost certainly a bot: pretend success, send nothing
    if (website) {
      this.form.reset();
      this.status.set('sent');
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio contact – ${name}`,
          _template: 'table',
          _honey: website, // FormSubmit also discards submissions where this is filled
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || String(data?.success) !== 'true') throw new Error(data?.message ?? `HTTP ${res.status}`);
      this.form.reset();
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
