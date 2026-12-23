import { useState, type FormEvent, type ReactNode } from 'react'

const symbols = {
  arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
  diagonal: <><path d="M6 18 18 6M7 6h11v11" /></>,
  phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2c-2.5-1-5-3.5-6-6l2-2-2-5Z" />,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  office: <><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1m-5 10v-5h4v5" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M2 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 5a3 3 0 0 1 0 6m2 3a4 4 0 0 1 4 4v2" /></>,
  screen: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 21h8m-4-5v5" /></>,
  case: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4h8v3M3 13a25 25 0 0 0 18 0m-9 1v2" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  receipt: <><path d="M5 3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2V3Zm4 6h6m-6 4h6m-6 4h3" /></>,
}

function Icon({ name, className = 'size-5' }: { name: keyof typeof symbols; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[name]}</svg>
}

const page = 'mx-auto w-full max-w-[1328px] px-5 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 px-5 py-3 text-sm font-bold transition-colors'
const gold = `${button} bg-brass text-[#16170e] hover:bg-[#d7b24a]`
const heading = 'font-editorial text-[clamp(2.3rem,4.2vw,3.6rem)] leading-[1.08] font-medium tracking-[-0.045em]'
const nav = [['Workspace Options', '#workspaces'], ['Amenities', '#amenities'], ['Locations', '#locations'], ['Reviews', '#reviews'], ['Book a Tour', '#enquire']]
const roseAddress = 'Level 2, The Zone @ Rosebank, 177 Oxford Rd, Rosebank, Johannesburg, 2196'
const rosePhone = '+27 10 142 0200'
const email = 'info@officeandco.co.za'
const directions = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
const sizes = ['1–4 Desks', '4–10 Desks', '10+ Desks', 'Day Office / Meeting Room']
const spaces = [
  { icon: 'office', title: 'Private Office Suites', note: '1–10+ desks', description: 'Customisable, lockable, fully furnished offices tailored to your team size.', size: '' },
  { icon: 'users', title: 'Coworking & Hot Desks', note: 'Flexible workspace', description: 'Collaborative workspaces with fast internet and complimentary refreshments.', size: '' },
  { icon: 'screen', title: 'Day Offices & Meeting Rooms', note: 'Book by the day', description: 'Smart, tech-enabled rooms for client pitches, workshops, and remote work days.', size: sizes[3] },
  { icon: 'case', title: 'Virtual & Satellite Offices', note: 'Business address', description: 'A prestigious 177 Oxford Rd business address with personalised front-desk support.', size: '' },
] as const
const trust = [
  { icon: 'star', title: '4.8 ★ Google Rated', detail: 'Loved by Rosebank teams & founders' },
  { icon: 'pin', title: 'Level 2, The Zone @ Rosebank', detail: 'Steps from Rosebank Gautrain' },
  { icon: 'bolt', title: '100% Uninterrupted Power', detail: 'Solar & backup power + high-speed fiber' },
] as const
const branches = [
  { name: 'Rosebank Flagship', type: 'FLAGSHIP', area: 'ROSEBANK, JOHANNESBURG', address: roseAddress, phone: rosePhone, tel: '+27101420200' },
  { name: 'Kyalami Branch', type: 'SECOND LOCATION', area: 'KYALAMI, JOHANNESBURG', address: '134 River Road, Barbeque Downs, Kyalami, Johannesburg', phone: '+27 11 267 0500', tel: '+27112670500' },
]
const reviews = [
  { name: 'Lebohang Pangwa', initials: 'LP', text: 'Really welcoming and friendly workspace. Regina is just the perfect manager of the space with her professionalism and super friendly mannerism.' },
  { name: 'Phumulani Mazwabo', initials: 'PM', text: 'Multiple co-working areas are yours to call your office space within the branch, with complimentary fast internet and meeting rooms.' },
]

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm leading-snug font-bold tracking-[0.15em] uppercase ${light ? 'text-[#f1cf73]' : 'text-[#775910]'}`}><span aria-hidden="true" className={`h-px w-6 shrink-0 ${light ? 'bg-brass' : 'bg-[#9b7519]'}`} />{children}</p>
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#top" aria-label="Office & Co. Rosebank — home" className={`inline-flex min-h-12 shrink-0 items-center gap-3 ${footer ? 'text-white' : 'text-forest'}`}>
    <span aria-hidden="true" className={`grid size-12 place-items-center rounded-full border font-editorial text-[14px] font-medium tracking-[-0.07em] ${footer ? 'border-[#bfaa69] text-[#f1cf73]' : 'border-[#90702e] text-forest'}`}>O&amp;CO</span>
    <span><span className="block font-editorial text-xl leading-tight font-medium tracking-[-0.035em]">Office &amp; Co.</span><span className={`mt-0.5 block text-sm ${footer ? 'text-[#e0eae3]' : 'text-copy'}`}>Rosebank · Johannesburg</span></span>
  </a>
}

function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role="img" aria-label={alt} className={`${className} bg-[linear-gradient(140deg,#12352b,#46624c_55%,#a68850)]`} />
    : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className={`${className} object-cover`} />
}

function RosebankMap() {
  const blocks = [
    [24, 34, 94, 50], [145, 34, 126, 50], [303, 34, 129, 50], [466, 34, 98, 50],
    [23, 109, 94, 62], [145, 109, 128, 62], [305, 109, 126, 62], [465, 109, 108, 62],
    [24, 200, 94, 48], [145, 200, 126, 48], [305, 200, 126, 48], [467, 200, 98, 48],
    [24, 276, 94, 45], [145, 276, 126, 45], [305, 276, 126, 45], [465, 276, 103, 45],
  ]
  return <svg viewBox="0 0 580 317" className="block h-full min-h-58 w-full bg-[#e8ebe1] object-cover" role="img" aria-label="Illustrated neighbourhood map showing The Zone at Rosebank on Oxford Road near Rosebank Gautrain" preserveAspectRatio="xMidYMid slice">
    <rect width="580" height="317" fill="#e9ebe1" />
    <path d="M464 0h116v94H462zM0 201h120v49H0zM309 277h124v40H310z" fill="#dce6d5" />
    <g fill="#dedfd4" stroke="#d1d5c8" strokeWidth="1">
      {blocks.map(([x, y, w, h]) => <g key={`${x}-${y}`}><rect x={x} y={y} width={w * .51} height={h * .74} rx="3" /><rect x={x + w * .58} y={y + h * .16} width={w * .36} height={h * .76} rx="3" /></g>)}
    </g>
    <path d="M0 94h580M0 185h580M0 262h580M130 0v317M289 0v317M449 0v317" stroke="#fffdf8" strokeWidth="13" />
    <path d="M449 0v317" stroke="#e9d9a7" strokeWidth="6" />
    <path d="M0 17h580M67 17v77m145 0v91m-28 77v55M500 94v91m39 0v77" stroke="#fffdf8" strokeWidth="7" />
    <g fill="#49544b" fontSize="14" fontFamily="Inter, sans-serif">
      <text x="32" y="89">Bath Ave area</text><text x="31" y="180">Tyrwhitt Ave</text><text x="174" y="257">Baker St</text>
      <text x="282" y="309" transform="rotate(-90 282 309)">Cradock Ave</text>
      <text x="461" y="73" transform="rotate(-90 461 73)">Oxford Rd</text>
      <text x="435" y="218" textAnchor="end" fontWeight="600">Rosebank Gautrain</text>
    </g>
    <rect x="443" y="204" width="13" height="13" rx="3" fill="#327388" />
    <circle cx="449.5" cy="210.5" r="2.5" fill="white" />
    <g transform="translate(398 122)"><circle r="25" fill="#12352b" fillOpacity=".13" /><path d="M0 19S-15 8-15-3a15 15 0 1 1 30 0C15 8 0 19 0 19Z" fill="#12352b" stroke="white" strokeWidth="2" /><circle cy="-3" r="4.5" fill="#e9bf54" /></g>
    <rect x="224" y="102" width="147" height="38" rx="6" fill="#fffdf8" stroke="#d1d5c8" />
    <text x="297.5" y="126" textAnchor="middle" fill="#12352b" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="700">The Zone @ Rosebank</text>
  </svg>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [intent, setIntent] = useState('Office pricing')
  const [size, setSize] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function choose(next: string, desks = '') {
    setMenu(false)
    setIntent(next)
    setSize(desks)
    setSubmitted(false)
  }

  function enquire(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [`Hello Office & Co. Rosebank,`, '', `I'd like to enquire about: ${intent}.`, '', `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Email: ${data.get('email')}`, `Desk size: ${size || 'Not specified'}`, `Preferred move-in / notes: ${data.get('notes') || 'Not specified'}`].join('\n')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${intent} | Office & Co. Rosebank`)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <>
      <a href="#main" className="fixed top-2 left-2 z-60 -translate-y-24 rounded bg-white p-3 font-bold text-forest focus:translate-y-0">Skip to content</a>
      <div id="top" aria-hidden="true" />
      <header className="sticky top-0 z-50 border-b border-rule bg-paper">
        <div className={`${page} flex min-h-[78px] items-center justify-between gap-5`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:gap-7 lg:flex">
            {nav.map(([label, href]) => <a className="inline-flex min-h-11 items-center text-sm font-semibold whitespace-nowrap text-forest hover:underline" key={label} href={href} onClick={href === '#enquire' ? () => choose('Book a tour') : undefined}>{label}</a>)}
          </nav>
          <a href="#enquire" onClick={() => choose('Office pricing')} className={`${button} hidden border border-forest whitespace-nowrap text-forest hover:bg-forest hover:text-white lg:inline-flex`}>Request a Quote <Icon name="diagonal" className="size-4" /></a>
          <button type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-navigation" className="grid size-11 shrink-0 place-items-center rounded border border-forest/25 text-forest lg:hidden" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className={`${page} border-t border-forest/10 pb-5 lg:hidden`}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => href === '#enquire' ? choose('Book a tour') : setMenu(false)} className="flex min-h-11 items-center font-semibold text-forest">{label}</a>)}
          <a className={`${gold} mt-2`} href="#enquire" onClick={() => choose('Office pricing')}>Request a Quote <Icon name="diagonal" className="size-4" /></a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="bg-paper">
        <section aria-labelledby="hero-title" className={`${page} pt-9 pb-7 sm:pt-12 lg:pt-11`}>
          <div className="grid gap-8 lg:grid-cols-[1.04fr_1fr] lg:items-center lg:gap-10 xl:gap-16">
            <div className="py-2 lg:pb-9">
              <Eyebrow>The Zone @ Rosebank · Turn-key Offices</Eyebrow>
              <h1 id="hero-title" className="mt-5 max-w-2xl text-[clamp(3rem,8.4vw,4.7rem)] leading-[1.02] font-medium tracking-[-0.06em] text-forest font-editorial lg:text-[clamp(4rem,5.45vw,5.65rem)]">Your business home in the heart of <em className="font-medium text-[#526446]">Rosebank.</em></h1>
              <p className="mt-6 max-w-[460px] border-l border-[#a88b46] pl-4 text-base leading-relaxed text-copy">Fully serviced private suites, day offices, and coworking spaces with uninterrupted backup power and all-inclusive monthly pricing.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href="#enquire" onClick={() => choose('Office pricing')} className={`${button} min-h-13 bg-forest text-white hover:bg-[#234e3e]`}>Book a Space / Quote <Icon name="arrow" className="size-4" /></a>
                <a href="tel:+27101420200" className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-forest hover:underline"><Icon name="phone" className="size-4 shrink-0" /> Call {rosePhone}</a>
              </div>
            </div>
            <figure className="min-w-0">
              <Photo src="/images/rosebank-boardroom.png" alt="Sunlit meeting room with a walnut table, cognac chairs and tall windows" eager className="h-auto max-h-[480px] min-h-0 w-full aspect-[5/4] object-[center_51%] lg:aspect-[1.08]" />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-rule py-3 text-sm font-semibold text-forest"><span className="inline-flex items-center gap-2"><Icon name="pin" className="size-4 shrink-0 text-[#775910]" /> The Zone @ Rosebank</span><span className="text-copy">Johannesburg, South Africa</span></figcaption>
            </figure>
          </div>
        </section>

        <div className="border-y border-rule bg-[#eeede3]">
          <div className={`${page} grid md:grid-cols-3`}>
            {trust.map(item => <div key={item.title} className="flex min-w-0 items-center gap-3.5 border-b border-rule py-4 last:border-0 md:border-r md:border-b-0 md:px-4 md:first:pl-0 md:last:pr-0 lg:px-7">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#b9a979] text-[#76580f]"><Icon name={item.icon} /></span>
              <div><p className="text-sm leading-snug font-bold text-forest lg:text-base">{item.title}</p><p className="mt-1 text-sm leading-snug text-copy">{item.detail}</p></div>
            </div>)}
          </div>
        </div>

        <section id="workspaces" className={`${page} pt-19 pb-20 sm:pt-22 lg:pb-25`}>
          <div className="grid items-end gap-4 lg:grid-cols-[1fr_0.4fr] lg:gap-10">
            <div><Eyebrow>Workspace Options</Eyebrow>
            <h2 className={`${heading} mt-3 text-forest`}>A space for the way you work.</h2></div>
            <p className="max-w-xl text-base leading-relaxed text-copy">From a desk for the day to a private home for your team, find a space that fits the way you work.</p>
          </div>
          <div className="mt-8 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {spaces.map((space, index) => <article key={space.title} className="flex flex-col border-b border-rule px-3 py-5 transition-colors hover:bg-[#f0eee3] sm:px-5 sm:odd:border-r lg:border-r lg:last:border-r-0">
              <div className="flex items-center justify-between text-forest"><Icon name={space.icon} className="size-6" /><span aria-hidden="true" className="text-sm text-[#775910]">0{index + 1}</span></div>
              <p className="mt-5 text-sm font-semibold text-[#775910]">{space.note}</p>
              <h3 className="mt-1 font-editorial text-[1.6rem] leading-tight font-medium tracking-tight text-forest">{space.title}</h3>
              <p className="mt-3 mb-4 text-sm leading-relaxed text-copy">{space.description}</p>
              <a href="#enquire" aria-label={`Enquire about ${space.title}`} onClick={() => choose(space.title, space.size)} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-forest hover:underline">Enquire now <Icon name="arrow" className="size-4" /></a>
            </article>)}
          </div>
        </section>

        <section id="amenities" className="bg-forest py-16 text-white lg:py-23">
          <div className={`${page} grid items-center gap-10 lg:grid-cols-2 lg:gap-17`}>
            <div className="relative pb-4">
              <Photo src="/images/office-lounge.png" alt="Sunlit executive office lounge with warm neutral seating and a view of the city" className="aspect-[5/4] w-full object-[53%_center]" />
              <div className="absolute right-3 bottom-0 flex items-center gap-3 bg-paper px-4 py-4 text-forest sm:right-5 sm:px-5">
                <Icon name="receipt" className="size-6 shrink-0 text-[#775910]" /><p className="text-sm font-bold">All-Inclusive Monthly Pricing</p>
              </div>
            </div>
            <div>
              <Eyebrow light>Why Office &amp; Co.</Eyebrow>
              <h2 className={`${heading} mt-4`}>Designed for Focus, Flexibility &amp; Uninterrupted Productivity</h2>
              <p className="mt-5 text-base leading-relaxed text-[#e0eae3]">One predictable monthly bill, zero hidden fees. Rent, electricity, high-speed internet, stylish furniture and backup power are all included, so you can focus on your work.</p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {['Fully furnished spaces', 'Solar & backup power', 'High-speed fiber', 'Front-desk support'].map(text => <p key={text} className="flex items-center gap-2 text-sm font-semibold"><Icon name="check" className="size-4 shrink-0 text-[#f1cf73]" />{text}</p>)}
              </div>
              <div className="mt-8 grid grid-cols-3 gap-2 border-t border-white/30 pt-6">
                {[['4.8★', 'Google Rating'], ['24/7', 'Power Uptime'], ['1', 'Invoice / Month']].map(([value, label]) => <div key={label}><p className="font-editorial text-2xl font-medium text-[#f1cf73] sm:text-3xl">{value}</p><p className="mt-1 text-sm text-[#e0eae3]">{label}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="locations" className={`${page} py-17 lg:py-23`}>
          <Eyebrow>Our Locations</Eyebrow>
          <h2 className={`${heading} mt-4 text-forest`}>Two locations. One Office &amp; Co.</h2>
          <div className="mt-8 grid border-t border-rule md:grid-cols-2">
            {branches.map((branch, index) => <article key={branch.name} className={`flex flex-col border-b border-rule px-5 py-6 text-forest sm:p-8 ${index === 0 ? 'bg-[#eeede3] md:border-r' : ''}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-full border border-[#b9a979]"><Icon name="pin" /></span>
                <span className="border border-rule px-3 py-1 text-xs font-bold tracking-wider text-[#684d0e]">{branch.type}</span>
              </div>
              <p className="mt-6 text-sm font-bold tracking-[0.13em] text-[#775910]">{branch.area}</p>
              <h3 className="mt-2 font-editorial text-3xl font-medium tracking-tight sm:text-4xl">{branch.name}</h3>
              <p className="mt-3 max-w-[340px] text-sm leading-relaxed text-copy">{branch.address}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 pt-4">
                <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline" href={`tel:${branch.tel}`}><Icon name="phone" className="size-4" />{branch.phone}</a>
                <a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline" href={directions(branch.address)} target="_blank" rel="noreferrer">Get directions <Icon name="diagonal" className="size-4" /></a>
              </div>
            </article>)}
          </div>
        </section>

        <section id="reviews" className="border-y border-rule bg-[#eeede3] py-16 lg:py-22">
          <div className={`${page} grid items-start gap-9 lg:grid-cols-2 lg:gap-13`}>
            <div>
              <Eyebrow>Client Reviews</Eyebrow>
              <h2 className={`${heading} mt-4 text-forest`}>What our clients say.</h2>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-rule py-3">
                <strong className="font-editorial text-3xl font-medium text-forest">4.8</strong>
                <span className="text-xl tracking-wide text-[#8b6509]" aria-hidden="true">★★★★★</span>
                <span className="text-sm font-semibold text-copy">Google Rating · 12 reviews</span>
              </div>
              <div className="mt-3 grid gap-3">
                {reviews.map(review => <figure key={review.name} className="border-b border-rule py-4">
                  <blockquote className="font-editorial text-lg leading-relaxed text-forest italic">“{review.text}”</blockquote>
                  <figcaption className="mt-3 text-sm font-bold text-forest">— {review.name}</figcaption>
                </figure>)}
              </div>
            </div>
            <div className="overflow-hidden border border-rule bg-paper">
              <RosebankMap />
              <div className="p-5 sm:p-7">
                <h3 className="font-editorial text-2xl font-medium text-forest">Visit our Rosebank workspace</h3>
                <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-copy"><Icon name="pin" className="size-5 shrink-0 text-forest" />{roseAddress}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-copy"><Icon name="clock" className="size-5 shrink-0 text-forest" />Mon–Fri: closes 6:00 PM</p>
                <div className="mt-3 flex flex-wrap gap-x-5">
                  <a href="tel:+27101420200" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline"><Icon name="phone" className="size-4" />{rosePhone}</a>
                  <a href={directions(roseAddress)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline">Open in Google Maps <Icon name="diagonal" className="size-4" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="enquire" className="py-16 lg:py-23">
          <div className={`${page} grid items-start gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`}>
            <div className="lg:pt-8">
              <Eyebrow>Let’s Talk Workspace</Eyebrow>
              <h2 className={`${heading} mt-4 text-forest`}>{intent === 'Book a tour' ? 'Come see the space.' : 'Make Rosebank your business home.'}</h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-copy">{intent === 'Book a tour' ? 'Tell us when you’d like to visit and open an email draft to arrange a tour with our Rosebank team.' : 'Tell us what you need and open an email draft to request a tailored quote from our Rosebank team.'}</p>
              <a href="tel:+27101420200" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline"><Icon name="phone" className="size-4" />{rosePhone}</a>
            </div>
            <form onSubmit={enquire} className="grid gap-x-4 gap-y-4 border border-rule bg-white p-5 sm:grid-cols-2 sm:p-7">
              <h3 className="border-b border-rule pb-4 font-editorial text-2xl font-medium text-forest sm:col-span-2">{intent === 'Office pricing' ? 'Tailored office space enquiry' : intent}</h3>
              {submitted && <p role="status" className="rounded bg-[#edf1eb] p-3 text-sm text-forest sm:col-span-2">Send the draft from your email app to complete your enquiry. If it didn’t open, email <a className="underline" href={`mailto:${email}`}>{email}</a>.</p>}
              {[
                { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name' },
                { label: 'Phone', name: 'phone', type: 'tel', placeholder: 'Your phone number' },
                { label: 'Email', name: 'email', type: 'email', placeholder: 'you@company.com' },
              ].map(field => <label key={field.name} className="grid gap-2 text-sm font-semibold text-forest">{field.label}<input required name={field.name} type={field.type} autoComplete={field.name === 'phone' ? 'tel' : field.name} placeholder={field.placeholder} className="min-h-12 w-full min-w-0 rounded-md border border-[#bfc6bb] bg-white px-3 text-sm font-normal text-ink placeholder:text-copy" /></label>)}
              <label className="grid gap-2 text-sm font-semibold text-forest">Desk Size
                <select name="size" value={size} onChange={event => setSize(event.target.value)} className="min-h-12 w-full min-w-0 rounded-md border border-[#bfc6bb] bg-white px-3 text-sm font-normal text-ink">
                  <option value="">Select a desk size</option>
                  {sizes.map(option => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-forest sm:col-span-2">Preferred Move-In / Notes
                <textarea name="notes" rows={3} placeholder={intent === 'Book a tour' ? 'Preferred date and time for your visit' : 'Tell us about your ideal workspace or move-in date'} className="w-full rounded-md border border-[#bfc6bb] bg-white px-3 py-3 text-sm font-normal text-ink placeholder:text-copy" />
              </label>
              <button type="submit" className={`${gold} sm:col-span-2`}>{intent === 'Book a tour' ? 'Request a Tour' : 'Get Office Pricing'} <Icon name="arrow" className="size-4" /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-white">
        <div className={`${page} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_.8fr_1.05fr]`}>
          <div><Brand footer /><p className="mt-4 max-w-65 text-sm leading-relaxed text-[#e0eae3]">Turn-key serviced office spaces &amp; coworking in Rosebank, Johannesburg.</p></div>
          <div><h2 className="font-bold">Explore</h2><div className="mt-2 flex flex-col items-start">
            {nav.map(([label, href]) => <a key={label} href={href} onClick={href === '#enquire' ? () => choose('Book a tour') : undefined} className="inline-flex min-h-11 items-center text-sm text-[#e0eae3] hover:underline">{label}</a>)}
          </div></div>
          <div><h2 className="font-bold">Office &amp; Co. – Rosebank</h2><address className="mt-3 text-sm leading-relaxed text-[#e0eae3] not-italic">
            <p>{roseAddress}</p>
            <a className="flex min-h-11 w-fit items-center gap-2 break-all hover:underline" href={`mailto:${email}`}><Icon name="mail" className="size-4 shrink-0" />{email}</a>
            <a className="flex min-h-11 w-fit items-center gap-2 hover:underline" href="tel:+27101420200"><Icon name="phone" className="size-4" />{rosePhone}</a>
            <p>Monday–Friday · Closes 6:00 PM</p>
          </address></div>
        </div>
        <div className={`${page}`}><p className="border-t border-white/20 py-5 text-sm text-[#e0eae3]">© {new Date().getFullYear()} Office &amp; Co. – Rosebank. All rights reserved.</p></div>
      </footer>
    </>
  )
}
