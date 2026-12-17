import PageHeading from '../components/PageHeading'
import { contact } from '../data/portfolio'

const contactOptions = [
  { label: 'EMAIL', value: contact.email, href: contact.emailHref, detail: 'Best for opportunities and project enquiries.' },
  { label: 'PHONE', value: contact.phone, href: contact.phoneHref, detail: 'Call or message me.' },
  { label: 'GITHUB', value: 'github.com/JohnNKamau', href: contact.github, detail: 'Explore my projects and code.', external: true },
]

export default function Contact() {
  return (
    <main className="mx-auto min-h-[70vh] w-[min(1160px,calc(100%-40px))] py-16 sm:w-[min(1160px,calc(100%-64px))] sm:py-24" id="main">
      <PageHeading
        accent="talk."
        description="I’m open to software engineering and IT opportunities. Reach out if you’d like to discuss a role, a project, or working together."
        eyebrow="03 / GET IN TOUCH"
        title="Let’s"
      />
      <div className="grid gap-10 border-t border-line pt-8 sm:grid-cols-[1fr_1fr] sm:gap-16">
        <div>
          <p className="font-display text-2xl leading-snug font-medium tracking-[-0.04em]">
            Good people. Interesting problems. <span className="serif-accent text-forest">Let’s connect.</span>
          </p>
          <p className="mt-5 text-sm leading-7 text-muted">{contact.location}</p>
        </div>
        <div className="divide-y divide-line">
          {contactOptions.map((option) => (
            <a
              className="group flex items-start justify-between gap-5 py-5 first:pt-0"
              href={option.href}
              key={option.label}
              rel={option.external ? 'noreferrer' : undefined}
              target={option.external ? '_blank' : undefined}
            >
              <span>
                <span className="block font-mono text-[9px] tracking-[0.08em] text-muted">{option.label}</span>
                <span className="mt-2 block text-sm font-semibold transition-colors group-hover:text-forest">{option.value}</span>
                <span className="mt-1 block text-xs text-muted">{option.detail}</span>
              </span>
              <span aria-hidden="true" className="text-lg transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
