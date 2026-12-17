// The fields each form collects when the site renders the form itself
// (Formspree or Netlify Forms). Kept to what the chapter actually needs.
export type Field = { name: string; label: string; type?: string; required?: boolean; autocomplete?: string; textarea?: boolean; hint?: string };

export const formFields: Record<string, { title: string; submit: string; fields: Field[] }> = {
  interest: {
    title: 'Rush sign-up',
    submit: 'Sign me up',
    fields: [
      { name: 'name', label: 'Name', required: true, autocomplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel', autocomplete: 'tel', hint: 'So we can text you event reminders.' },
      { name: 'class_year', label: 'Graduation year', type: 'text', required: true, hint: 'For example, 2030.' },
    ],
  },
  recommendation: {
    title: 'Recommend a recruit',
    submit: 'Send recommendation',
    fields: [
      { name: 'your_name', label: 'Your name', required: true, autocomplete: 'name' },
      { name: 'your_email', label: 'Your email', type: 'email', required: true, autocomplete: 'email' },
      { name: 'your_connection', label: 'How you know him', hint: "For example: alumnus '88, parent, high school coach." },
      { name: 'student_name', label: "Student's name", required: true },
      { name: 'student_contact', label: "Student's email or phone", required: true },
      { name: 'student_hometown', label: 'High school or hometown' },
      { name: 'notes', label: 'Anything else we should know', textarea: true },
    ],
  },
  alumniUpdate: {
    title: 'Update your information',
    submit: 'Update my info',
    fields: [
      { name: 'name', label: 'Name', required: true, autocomplete: 'name' },
      { name: 'class_year', label: 'Class year', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
      { name: 'address', label: 'Mailing address', textarea: true, autocomplete: 'street-address', hint: 'Only if you want chapter mail.' },
    ],
  },
  newsletter: {
    title: "The Lion's Tale by email",
    submit: 'Subscribe',
    fields: [
      { name: 'name', label: 'Name', required: true, autocomplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
    ],
  },
  mentorship: {
    title: 'Mentor a brother',
    submit: 'Sign me up to mentor',
    fields: [
      { name: 'name', label: 'Name', required: true, autocomplete: 'name' },
      { name: 'class_year', label: 'Class year', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
      { name: 'field', label: 'Your field or industry', required: true },
    ],
  },
};

/** Turns a Tally or Google Forms share link into its embeddable address. */
export function embedUrl(provider: string, url: string): string {
  if (provider === 'tally') {
    const id = url.match(/tally\.so\/(?:r|embed)\/([\w-]+)/)?.[1];
    return id ? `https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1` : url;
  }
  if (provider === 'google') {
    const u = new URL(url);
    u.searchParams.set('embedded', 'true');
    return u.href;
  }
  return url;
}
