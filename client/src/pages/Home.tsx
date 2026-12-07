import { useState } from 'react'
import { useNavigate, Navigate, useSearchParams, Link } from 'react-router-dom'
import {
  ClipboardList,
  ShieldCheck,
  FileLock2,
  Users,
  MapPin,
  FileOutput,
  ArrowRight,
  Check,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import logo from '../assets/humanora-logo.png'
import { usePageMeta } from '../lib/seo'
import { GapCheckPopup } from '../components/GapCheckPopup'

// Public marketing page, the front door for visitors who aren't signed in
// yet. Deliberately its own layout (not the in-app Topbar/Layout), since it
// needs a nav with Login/Sign up instead of the app's Dashboard/Cases/Team/
// Billing links. Original copy and layout, not adapted from any other site.

const FEATURES = [
  {
    icon: ClipboardList,
    title: 'Hazard register with a built-in library',
    description:
      'Pull from a reference library of psychosocial hazards aligned to Safe Work Australia\'s model, rate them with plain English descriptions and get a staged pathway of controls for each one.',
  },
  {
    icon: MapPin,
    title: 'State-aware legislation citations',
    description:
      'Every assessment carries its own state or territory, so an organisation with sites in more than one state gets the right WHS regulation and code-of-practice citation for each site, not a generic national summary.',
  },
  {
    icon: ShieldCheck,
    title: 'Action plans that track themselves',
    description:
      'Turn a recommended control into an action item in one click, assign an owner and due date and let overdue items surface automatically instead of getting lost in a spreadsheet.',
  },
  {
    icon: Users,
    title: 'Worker consultation, logged properly',
    description:
      'Record consultation dates, methods, attendees, and outcomes against the assessment they relate to, so you can show the legislated consultation requirement was actually met.',
  },
  {
    icon: FileLock2,
    title: 'Cryptographic sealing',
    description:
      'When an assessment is closed, every hazard, action, and consultation entry is locked in with Secure Hash Algorithms and stamped through an independent RFC 3161 time stamp authority, giving anyone reviewing it later a way to confirm both its contents and its closing time.',
  },
  {
    icon: FileOutput,
    title: 'Management ready PDF export',
    description:
      'One click produces a report with a risk-level chart, an action plan ordered by urgency, the consultation log, and a compliance reference section, ready to hand to a board or regulator.',
  },
]

const STEPS = [
  { title: 'Create your organisation', description: 'Sign up, and you\'re in, no sales call required to start your 7-day free trial.' },
  { title: 'Set your state and industry', description: 'A short profile drives which legislation citations show up everywhere else.' },
  { title: 'Run the assessment', description: 'Add hazards from the library, rate them, assign actions, and log consultations as you go.' },
  { title: 'Export and seal', description: 'Download a management-ready PDF, then close the assessment to lock in a verifiable, tamper-evident seal.' },
]

const TIERS = [
  {
    label: 'Starter',
    price: '$89',
    annual: '$979',
    seats: '1 seat',
    blurb: 'A single person running one assessment at a time.',
    features: ['Full hazard register & action plans', 'Management ready PDF export', 'Tamper-evident assessment sealing'],
  },
  {
    label: 'Growth',
    price: '$179',
    annual: '$1,969',
    seats: 'Up to 5 seats',
    blurb: 'A WHS/HR team collaborating across assessments.',
    features: ['Everything in Starter', 'Unlimited assessments', 'Priority email support'],
    highlighted: true,
  },
  {
    label: 'Enterprise',
    price: '$599',
    annual: '$6,589',
    seats: 'Up to 20 seats',
    blurb: 'A larger organisation with a dedicated WHS function.',
    features: [
      'Everything in Growth',
      'Audit log with CSV export',
      'Mandatory 2FA for every user',
      'Read-only viewer role',
      'Onboarding setup: we load your sites, teams and starting hazards',
      'Priority email support',
    ],
  },
]

export function Home() {
  usePageMeta(
    'Psychosocial Risk Assessment Software for Australian Workplaces | Humanora',
    'Humanora is psychosocial risk management software for Australian employers. Assess hazards, assign actions, log worker consultation and seal a tamper-evident record.',
    '/',
  )
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  // The app's globe icon links to "/?site=1" so signed-in users can view the website.
  const viewingSite = params.get('site') === '1'
  const [annual, setAnnual] = useState(false)

  // A signed-in visitor landing on "/" belongs in the app, not the pitch. Wait
  // for the auth check to resolve before deciding, so an already-logged-in
  // visitor doesn't see a flash of marketing copy before being redirected.
  if (loading) return <div className="min-h-screen bg-canvas" />
  if (user && !viewingSite) return <Navigate to="/dashboard" replace />

  return (
    <div className="bg-canvas">
      <GapCheckPopup />
      <header className="sticky top-0 z-10 bg-navy">
        <div className="h-[3px] bg-gradient-to-r from-accent via-accent to-navy" />
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            
            <div className="font-serif text-lg font-semibold text-navy-contrast">Humanora</div>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <Button onClick={() => navigate('/dashboard')}>Back to the app</Button>
            ) : (
              <>
                <button onClick={() => navigate('/login')} className="text-sm font-medium text-navy-contrast/80 hover:text-navy-contrast">
                  Log in
                </button>
                <Button onClick={() => navigate('/signup')}>Start free trial</Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <img src={logo} alt="Humanora" className="mx-auto mb-8 h-16 w-auto sm:h-20" />
<h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          Psychosocial risk management
        </h1><h2 className="mx-auto mt-4 max-w-3xl font-serif text-xl text-ink sm:text-2xl">Identify and manage the Psychosocial risks in your organisation.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          Humanora is a psychosocial risk management system. It's built for any
          organisation that needs to assess hazards, manage controls and keep a defensible record.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => navigate('/signup')} className="px-6 py-3 text-base">
            Start your free 7-day trial <ArrowRight size={18} />
          </Button>
          <Button variant="secondary" onClick={() => navigate('/login')} className="px-6 py-3 text-base">
            Log in
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted">No credit card required to start.</p>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">Everything one assessment needs</h2>
            <p className="mt-3 text-muted">
              Built specifically for Australian workplace psychosocial hazards, not adapted from a generic risk tool.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title}>
                <f.icon size={22} className="text-accent" />
                <h3 className="mt-3 font-serif text-base text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">From sign-up to sealed report</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.title}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-serif text-sm text-accent">
                  {i + 1}
                </div>
                <h3 className="mt-3 font-serif text-base text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-2xl text-ink sm:text-3xl">Simple pricing</h2>
            <p className="mt-3 text-muted">Every plan includes the full hazard register, action plans, and sealed PDF export.</p>
          </div>
          <div className="mt-6 flex justify-center">
            <div className="inline-flex rounded-lg border border-border bg-canvas p-0.5 text-sm">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-md px-4 py-1.5 ${!annual ? 'bg-accent text-white' : 'text-muted'}`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`rounded-md px-4 py-1.5 ${annual ? 'bg-accent text-white' : 'text-muted'}`}
              >
                Annual <span className="text-xs opacity-80">(pay for 11 months, get 12)</span>
              </button>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {TIERS.map((t) => (
              <div
                key={t.label}
                className={`flex flex-col rounded-2xl border p-6 ${t.highlighted ? 'border-accent bg-accent/5' : 'border-border bg-canvas'}`}
              >
                <div className="font-serif text-lg text-ink">{t.label}</div>
                <div className="mt-1 font-serif text-3xl text-ink">
                  {annual ? t.annual : t.price}
                  <span className="text-base font-normal text-muted">{annual ? '/yr' : '/mo'}</span>
                </div>
                <div className="mt-1 text-xs text-muted">{t.seats}</div>
                <p className="mt-3 text-sm text-muted">{t.blurb}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={14} className="mt-0.5 shrink-0 text-success" /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={t.highlighted ? 'primary' : 'secondary'}
                  className="mt-5 w-full"
                  onClick={() => navigate('/signup')}
                >
                  Start free trial
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">All prices are in Australian dollars (AUD). No GST is charged.</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-serif text-2xl text-navy-contrast sm:text-3xl">Ready to run your first assessment?</h2>
          <p className="mt-3 text-navy-contrast/70">Start your free 7-day trial, no credit card required.</p>
          <Button onClick={() => navigate('/signup')} className="mt-6 px-6 py-3 text-base">
            Start free trial <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      {/* Free resources: real links so crawlers can reach the guides, sector pages and articles */}
      <section className="border-t border-border bg-canvas py-14">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-serif text-2xl text-ink">Free resources for employers</h2>
          <div className="mt-6 space-y-5 text-sm text-muted">
            <p>
              <strong className="text-ink">Check your records.</strong> Run the free three-minute{' '}
              <Link to="/gap-check" className="text-accent hover:underline">Gap Check</Link> to see where your psychosocial risk records fall short.
            </p>
            <p>
              <strong className="text-ink">State and territory guides.</strong>{' '}
              <Link to="/guides/victoria-psychosocial-hazards" className="text-accent hover:underline">Victoria</Link> ·{' '}
              <Link to="/guides/nsw-psychosocial-hazards" className="text-accent hover:underline">New South Wales</Link> ·{' '}
              <Link to="/guides/queensland-psychosocial-hazards" className="text-accent hover:underline">Queensland</Link> ·{' '}
              <Link to="/guides/wa-psychosocial-hazards" className="text-accent hover:underline">Western Australia</Link> ·{' '}
              <Link to="/guides/sa-psychosocial-hazards" className="text-accent hover:underline">South Australia</Link> ·{' '}
              <Link to="/guides/tasmania-psychosocial-hazards" className="text-accent hover:underline">Tasmania</Link> ·{' '}
              <Link to="/guides/act-psychosocial-hazards" className="text-accent hover:underline">ACT</Link> ·{' '}
              <Link to="/guides/nt-psychosocial-hazards" className="text-accent hover:underline">Northern Territory</Link>
            </p>
            <p>
              <strong className="text-ink">By industry.</strong>{' '}
              <Link to="/sectors/construction" className="text-accent hover:underline">Construction</Link> ·{' '}
              <Link to="/sectors/education" className="text-accent hover:underline">Education</Link> ·{' '}
              <Link to="/sectors/emergency-services" className="text-accent hover:underline">Emergency Services</Link> ·{' '}
              <Link to="/sectors/healthcare-aged-care" className="text-accent hover:underline">Healthcare &amp; Aged Care</Link> ·{' '}
              <Link to="/sectors/mining-resources" className="text-accent hover:underline">Mining &amp; Resources</Link> ·{' '}
              <Link to="/sectors/transport-logistics" className="text-accent hover:underline">Transport &amp; Logistics</Link>
            </p>
            <p>
              <strong className="text-ink">Latest articles.</strong>{' '}
              <Link to="/articles/officers-due-diligence-psychosocial-hazards" className="text-accent hover:underline">What officers must do about psychosocial hazards</Link> ·{' '}
              <Link to="/articles/psychosocial-risk-register" className="text-accent hover:underline">What a psychosocial risk register should contain</Link> ·{' '}
              <Link to="/articles/psychosocial-risk-assessment-four-steps" className="text-accent hover:underline">The four steps of a psychosocial risk assessment</Link> ·{' '}
              <Link to="/blog" className="text-accent hover:underline">All articles</Link>
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-muted">
          <div className="flex items-center gap-2">
            
            <span>© {new Date().getFullYear()} Humanora</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/guides" className="hover:text-ink">Guides</Link>
            <Link to="/blog" className="hover:text-ink">Blog</Link>
            <Link to="/gap-check" className="hover:text-ink">Free Gap Check</Link>
            <Link to="/help" className="hover:text-ink">Help</Link>
            <Link to="/contact" className="hover:text-ink">Contact</Link>
            <Link to="/support" className="hover:text-ink">Support</Link>
            <Link to="/legal" className="hover:text-ink">Legal</Link>
            <Link to="/privacy" className="hover:text-ink">Privacy</Link>
            <Link to="/terms" className="hover:text-ink">Terms</Link>
            <Link to="/login" className="hover:text-ink">Log in</Link>
            <Link to="/signup" className="hover:text-ink">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
