import type { ReactNode } from 'react'

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function IconPlay() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

type FeatureIcon = 'script' | 'voice' | 'rotate' | 'layers' | 'crop' | 'captions'

function Icon({ name }: { name: FeatureIcon }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (name) {
    case 'script':
      return (
        <svg {...common}>
          <path d="M4 4h12l4 4v12H4z" />
          <path d="M16 4v4h4" />
          <path d="M8 13h8M8 17h5" />
        </svg>
      )
    case 'voice':
      return (
        <svg {...common}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <path d="M12 18v3" />
        </svg>
      )
    case 'rotate':
      return (
        <svg {...common}>
          <path d="M21 12a9 9 0 1 1-3-6.7" />
          <path d="M21 4v5h-5" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      )
    case 'crop':
      return (
        <svg {...common}>
          <path d="M6 3v15h15" />
          <path d="M3 6h15v15" />
        </svg>
      )
    case 'captions':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M7 11h4M7 14h7" />
        </svg>
      )
  }
}

function Section({
  id,
  eyebrow,
  title,
  lede,
  alt,
  children,
}: {
  id?: string
  eyebrow?: string
  title?: string
  lede?: string
  alt?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className={`section${alt ? ' alt' : ''}`}>
      <div className="container">
        {(eyebrow || title || lede) && (
          <div className="section-head">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2>{title}</h2>}
            {lede && <p>{lede}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

const steps = [
  {
    t: 'Add your product',
    d: 'Upload product photos and paste the details you already have — title, features, price, and any links.',
  },
  {
    t: 'Pick a style and format',
    d: 'Choose a template and the aspect ratios you need. A draft script and voiceover are generated for you to edit.',
  },
  {
    t: 'Review and export',
    d: 'Adjust the script, captions, and pacing, then export in the formats your store and social channels use.',
  },
]

const features: { icon: FeatureIcon; t: string; d: string }[] = [
  {
    icon: 'script',
    t: 'Draft scripts from your details',
    d: 'Turn product titles and bullet points into a structured video script you can edit before anything renders.',
  },
  {
    icon: 'voice',
    t: 'AI voiceover',
    d: 'Generate a narrated voiceover in a range of voices and languages, or mute it and add your own.',
  },
  {
    icon: 'rotate',
    t: 'Product showcase shots',
    d: 'Build rotation-style showcases, feature callouts, and before/after segments from the images you upload.',
  },
  {
    icon: 'crop',
    t: 'Platform-ready formats',
    d: 'Export vertical, square, and widescreen cuts sized for storefronts, Reels, Shorts, and TikTok.',
  },
  {
    icon: 'captions',
    t: 'Captions and subtitles',
    d: 'Auto-generate on-screen captions and subtitle files, then correct wording directly in the editor.',
  },
  {
    icon: 'layers',
    t: 'Variants for testing',
    d: 'Produce alternate cuts of the same product so you can compare hooks and thumbnails across channels.',
  },
]

const formats = [
  { r: '9:16', t: 'Reels & Shorts', d: 'Vertical cuts for Instagram, TikTok, and YouTube Shorts.' },
  { r: '1:1', t: 'Feed & marketplace', d: 'Square videos for social feeds and product listings.' },
  { r: '16:9', t: 'Storefront & ads', d: 'Widescreen for product pages and paid placements.' },
  { r: '4:5', t: 'Mobile feed', d: 'Tall format that fills more of the mobile screen.' },
]

const plans = [
  {
    name: 'Starter',
    price: '$0',
    unit: '/ mo',
    sub: 'Try it on a few products.',
    featured: false,
    cta: 'Start free',
    items: ['Up to 3 videos per month', 'Watermarked exports', '9:16, 1:1, and 16:9 formats', 'Draft scripts and captions'],
  },
  {
    name: 'Seller',
    price: '$29',
    unit: '/ mo',
    sub: 'For an active store.',
    featured: true,
    cta: 'Choose Seller',
    items: [
      'Up to 60 videos per month',
      'No watermark',
      'AI voiceover and subtitle files',
      'All export formats',
      'Variant cuts for testing',
    ],
  },
  {
    name: 'Agency',
    price: 'Custom',
    unit: '',
    sub: 'For teams and clients.',
    featured: false,
    cta: 'Contact sales',
    items: ['Multiple brand workspaces', 'Shared review and approvals', 'Bulk product imports', 'Priority support'],
  },
]

const faqs = [
  {
    q: 'What do I need to get started?',
    a: 'Product photos and the details you already have — a title, a few feature points, and a price. The clearer the source images, the better the result.',
  },
  {
    q: 'Can I edit what the AI generates?',
    a: 'Yes. The generated script, captions, and pacing are drafts. You review and change them in the editor before exporting.',
  },
  {
    q: 'Which formats can I export?',
    a: 'Vertical (9:16 and 4:5), square (1:1), and widescreen (16:9), so one product can produce cuts for storefronts and each social channel.',
  },
  {
    q: 'Do I keep the rights to my videos?',
    a: 'The videos you create are yours to publish and use across your own store and marketing channels.',
  },
]

export default function App() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Shopping Video Pro home">
            <span className="brand-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            Shopping Video Pro
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#formats">Formats</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="nav-cta">
            <a className="btn btn-ghost" href="#pricing">Sign in</a>
            <a className="btn btn-primary" href="#pricing">Start free</a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">Product videos for e-commerce</span>
              <h1>Turn product photos into shopping videos.</h1>
              <p className="lede">
                Shopping Video Pro builds narrated product videos from the photos and details you already
                have — drafted, editable, and exported in the formats your store and social channels use.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#pricing">
                  Start free
                </a>
                <a className="btn btn-ghost" href="#how">
                  <IconPlay /> See how it works
                </a>
              </div>
              <p className="hero-note">No credit card to try. Free plan includes watermarked exports.</p>
            </div>

            <div className="player" aria-hidden="true">
              <div className="player-stage">
                <div className="product-card">
                  <div className="product-swatch" />
                  <div className="pc-title">Everyday Carry Bottle</div>
                  <div className="pc-meta">Insulated · 600ml · $34</div>
                </div>
                <span className="badge-chip chip-a">9:16 draft</span>
                <span className="badge-chip chip-b">Voiceover ready</span>
              </div>
              <div className="player-bar">
                <span className="play-dot">
                  <IconPlay />
                </span>
                <span className="track" />
                <span style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--font-display)' }}>0:18</span>
              </div>
            </div>
          </div>
        </section>

        <Section id="how" eyebrow="How it works" title="From product page to video in three steps" alt>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.t}>
                <div className="step-num">{i + 1}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="features"
          eyebrow="Features"
          title="Everything you need to make the video, nothing you need a studio for"
          lede="Shopping Video Pro handles the script, voiceover, formatting, and captions so you can focus on the product."
        >
          <div className="features">
            {features.map((f) => (
              <div className="feature" key={f.t}>
                <div className="ic">
                  <Icon name={f.icon} />
                </div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="formats"
          eyebrow="Formats"
          title="One product, every channel"
          lede="Export the same product as the cuts each platform expects."
          alt
        >
          <div className="formats">
            {formats.map((f) => (
              <div className="format" key={f.r}>
                <div className="ratio">{f.r}</div>
                <h4>{f.t}</h4>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="pricing"
          eyebrow="Pricing"
          title="Simple plans that scale with your catalog"
          lede="Start free. Upgrade when you are making videos for more of your products."
        >
          <div className="pricing">
            {plans.map((p) => (
              <div className={`plan${p.featured ? ' featured' : ''}`} key={p.name}>
                {p.featured && <span className="plan-tag">Most popular</span>}
                <h3>{p.name}</h3>
                <div className="price">
                  {p.price}
                  {p.unit && <span>{p.unit}</span>}
                </div>
                <p className="sub">{p.sub}</p>
                <ul>
                  {p.items.map((it) => (
                    <li key={it}>
                      <IconCheck />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <a className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'}`} href="#top">
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Questions" title="Good to know" alt>
          <div className="faq">
            {faqs.map((f) => (
              <div key={f.q}>
                <div className="q">{f.q}</div>
                <p className="a">{f.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <div className="cta-band">
            <h2>Make your first shopping video today</h2>
            <p>Add a product, pick a format, and export a draft you can refine. The free plan is enough to try it end to end.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#pricing">
                Start free
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <small>© {new Date().getFullYear()} Shopping Video Pro. Part of the msSaaS product suite.</small>
          <nav className="footer-links" aria-label="Footer">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#how">How it works</a>
          </nav>
        </div>
      </footer>
    </>
  )
}
