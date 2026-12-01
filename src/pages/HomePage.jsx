import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { emailjsConfig } from '@/lib/emailjs-config';
import { useToast } from '@/components/ui/use-toast';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';

const IMG = '/images/home';
const PHONE_DISPLAY = '07510 359770';
const PHONE_TEL = 'tel:+447510359770';
const EMAIL = 'groundcovergardencare@gmail.com';

// The site uses HashRouter, so plain "#section" links would change the route.
// Scroll to the section instead.
const scrollTo = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Eyebrow = ({ children, light = false }) => (
  <p
    className={`m-0 mb-2.5 font-serif italic text-sm font-bold tracking-[0.18em] uppercase ${
      light ? 'text-[#FFDD55]' : 'text-[#7A6C14]'
    }`}
  >
    {children}
  </p>
);

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5C6A26" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none mt-1">
    <path d="M4 12l5 5L20 6" />
  </svg>
);

const CheckList = ({ items, className = '' }) => (
  <ul className={`m-0 p-0 list-none flex flex-col gap-2 text-base ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-2.5">
        <Check />
        {item}
      </li>
    ))}
  </ul>
);

const Icon = ({ size = 22, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#1E1F14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const IconTile = ({ size = 44, children }) => (
  <span className="flex-none rounded-xl bg-[#FFDD55] flex items-center justify-center" style={{ width: size, height: size }}>
    {children}
  </span>
);

const icons = {
  sprout: (
    <>
      <path d="M12 21V11" />
      <path d="M12 11c0-4 3-7 7-7 0 4-3 7-7 7z" />
      <path d="M12 14c0-3-2.5-5.5-6-5.5 0 3.5 2.5 5.5 6 5.5z" />
    </>
  ),
  house: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V10l7-5 7 5v11" />
      <path d="M10 21v-6h4v6" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="9" r="3" />
      <path d="M12 6V3M12 15v6M9 9H6M18 9h-3M9.9 6.9 8 5M16 13l-1.9-1.9M14.1 6.9 16 5M8 13l1.9-1.9" />
    </>
  ),
  school: (
    <>
      <path d="M3 10l9-5 9 5-9 5-9-5z" />
      <path d="M7 12v5c3 2 7 2 10 0v-5" />
    </>
  ),
  office: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-4h4v4" />
    </>
  ),
  homes: (
    <>
      <path d="M3 21V9l5-4 5 4v12" />
      <path d="M13 21V12l4-3 4 3v9" />
      <path d="M3 21h18" />
    </>
  ),
  grass: (
    <>
      <path d="M4 20h16" />
      <path d="M6 20v-4M9 20v-6M12 20v-3M15 20v-7M18 20v-4" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z" />
      <path d="M5 19L13 11" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

const stats = [
  { value: '400,000 m²+', label: 'of grass maintained every year' },
  { value: '12,000 m+', label: 'of native hedgerow planted and maintained' },
  { value: '7,000+', label: 'plants in the town floral displays we manage every year' },
];

const clients = [
  { src: 'meadfleet', alt: 'Meadfleet Open Space Management', basis: 'basis-[170px] grow', maxH: 56 },
  { src: 'chepstow', alt: 'Chepstow Town Council', basis: 'basis-[300px] grow-[2]', maxH: 56 },
  { src: 'magor-undy', alt: 'Magor with Undy Town Council', basis: 'basis-[300px] grow-[2]', maxH: 30 },
  { src: 'eg-carter', alt: 'E G Carter & Co Ltd', basis: 'basis-[140px] grow', maxH: 60 },
  { src: 'hml', alt: 'HML', basis: 'basis-[140px] grow', maxH: 40 },
  { src: 'churchill', alt: 'Churchill Living', basis: 'basis-[120px] grow', maxH: 66 },
];

const audiences = [
  { icon: 'sprout', title: 'Landscape contractors & housebuilders', text: 'Planting, hedgerow, turf and soft landscaping packages delivered to programme.' },
  { icon: 'house', title: 'Management companies & developers', text: 'Open space on new-build estates, kept to schedule.' },
  { icon: 'flower', title: 'Town & parish councils', text: 'Floral displays, planters and public green spaces.' },
  { icon: 'school', title: 'Schools & academy trusts', text: 'Heavy work in the holidays, safe sites in term time.' },
  { icon: 'office', title: 'Business parks & commercial', text: 'Offices, care homes, surgeries and retail frontages.' },
  { icon: 'homes', title: 'Housing associations', text: 'Communal gardens and estate grounds.' },
];

const services = [
  {
    icon: (
      <>
        {icons.sprout}
        <path d="M5 21h14" />
      </>
    ),
    kicker: 'Bespoke projects & subcontract packages',
    title: 'Landscape construction',
    text: 'Bespoke landscaping, where we work alongside garden designers and our team of trusted trades to deliver and manage large-scale projects from start to handover. We also deliver soft landscaping packages for contractors and developers.',
    items: [
      'Bespoke schemes built with garden designers and trusted specialist trades',
      'Native hedgerow and whip planting',
      'Shrub, tree and border planting schemes',
      'Turfing, seeding, fencing and boundaries',
      'Patios and paths, plus stonework, lighting and resin with specialist partners',
    ],
  },
  {
    icon: icons.grass,
    kicker: 'Year-round contracts',
    title: 'Grounds maintenance',
    text: 'Programmes priced per year, with a visit plan agreed at the start of the season and a named team leader for every site.',
    items: [
      'Grass cutting, strimming and edging',
      'Hedge, shrub and bed maintenance',
      'Floral displays and seasonal bedding',
      'Weed and moss control by NPTC PA1 & PA6 certified operators',
    ],
  },
  {
    icon: icons.leaf,
    kicker: 'One-off & seasonal',
    title: 'Seasonal & reactive works',
    text: 'One-off jobs for existing and new sites, booked in around your programme.',
    items: [
      'Winter cut-backs and hedge reductions',
      'Site clearances and leaf clearance programmes',
      'Pressure washing',
      'Pre-handover tidy-ups for developers',
    ],
  },
];

const standards = [
  {
    icon: 'shield',
    title: 'Safe and insured',
    items: [
      "Public and employer's liability insurance, certificates on request",
      'Enhanced DBS checks for every team member',
      'Site-specific risk assessments and method statements',
      'NPTC PA1 & PA6 certified operators, COSHH assessments available',
    ],
  },
  {
    icon: 'clock',
    title: 'Reliable and easy to deal with',
    items: [
      'A fixed visit plan agreed at the start of the season',
      'A short report with photos after every visit',
      'One point of contact, who answers the phone',
      'Fixed prices, with no call-out charges or hidden extras',
    ],
  },
  {
    icon: 'leaf',
    title: 'Wildlife-friendly practice',
    items: [
      'Hedges checked for nesting birds before any cutting',
      'Native hedgerow planting that supports local wildlife',
      'Targeted treatments only, using approved products',
      'Green waste taken away for composting',
    ],
  },
];

const steps = [
  'We meet on site to agree the scope, access and any no-go areas',
  'You get a clear, fixed price and a visit or build programme',
  'We share our risk assessment, DBS and insurance certificates',
  'Work starts, with a short report and photos after every visit',
];

const workTypes = [
  'Landscape contractor / subcontract package',
  'Landscaping project',
  'Housing development / estate maintenance',
  'Council or public space',
  'School',
  'Business or commercial site',
];

// Same before/after pairs as the Gallery page.
const transformations = [
  {
    title: 'Elegant Chapel Revival',
    before: 'before.jpg',
    after: 'after.jpg',
    text: "We revitalised the chapel's flower beds with structured borders, fresh soil and seasonal planting.",
  },
  {
    title: 'Planting Redefined',
    before: 'before1.JPG',
    after: 'after1.JPG',
    text: 'What was once overgrown and uneven is now a balanced mix of greenery and flowering structure.',
  },
  {
    title: 'A Tidy Finish',
    before: 'before2.jpg',
    after: 'after2.jpg',
    text: 'We reshaped and pruned this unruly bush into a defined, well-maintained feature.',
  },
];

const BeforeAfterCard = () => {
  const [active, setActive] = useState(0);
  const t = transformations[active];
  const dir = '/images/wetransfer_img_6702-jpeg_2025-07-01_0636';
  return (
    <article className="flex-[1_1_520px] min-w-0 bg-white border border-[#EBE5CD] rounded-[20px] overflow-hidden flex flex-col">
      <div className="[&_.before-after-slider]:rounded-none [&_.before-after-slider]:shadow-none [&_.before-after-container]:h-[260px] cursor-ew-resize">
        <BeforeAfterSlider key={t.title} beforeImage={`${dir}/${t.before}`} afterImage={`${dir}/${t.after}`} />
      </div>
      <div className="p-6 flex flex-col gap-2">
        <p className="m-0 text-[13px] font-bold tracking-[0.1em] uppercase text-[#9A6510]">Before &amp; after · Drag to compare</p>
        <h3 className="m-0 text-[22px] font-bold tracking-[-0.02em] text-[#353D1C]">{t.title}</h3>
        <p className="m-0 text-[#55554C]">{t.text}</p>
        <div className="flex flex-wrap gap-2 mt-2" role="tablist" aria-label="Before and after projects">
          {transformations.map((p, i) => (
            <button
              key={p.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors ${
                i === active
                  ? 'bg-[#353D1C] text-white border-[#353D1C]'
                  : 'bg-[#FDFBF3] text-[#353D1C] border-[#EBE5CD] hover:border-[#5C6A26]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};

const Placeholder = ({ children, className = '' }) => (
  <div className={`bg-[#F4EFDC] flex items-center justify-center text-[#55554C] text-[15px] text-center p-4 box-border ${className}`}>
    {children}
  </div>
);

const WorkCard = ({ media, kicker, title, children }) => (
  <article className="flex-[1_1_520px] min-w-0 bg-white border border-[#EBE5CD] rounded-[20px] overflow-hidden flex flex-col">
    {media}
    <div className="p-6 flex flex-col gap-2">
      <p className="m-0 text-[13px] font-bold tracking-[0.1em] uppercase text-[#9A6510]">{kicker}</p>
      <h3 className="m-0 text-[22px] font-bold tracking-[-0.02em] text-[#353D1C]">{title}</h3>
      <p className="m-0 text-[#55554C]">{children}</p>
    </div>
  </article>
);

const Wave = ({ className = '', style, height = 90, top = false }) => (
  <svg
    viewBox={`0 0 1440 ${height}`}
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`block w-full ${className}`}
    style={style}
  >
    {top ? (
      <g transform="translate(0 90) scale(1 -1)">
        <path d="M0 45 C 360 13 720 71 1080 39 C 1260 22 1360 26 1440 19 L1440 90 L0 90 Z" fill="#5C6A26" />
        <path d="M0 71 C 400 45 760 84 1100 61 C 1280 50 1380 53 1440 48 L1440 90 L0 90 Z" fill="#6F7D30" />
      </g>
    ) : (
      <>
        <path d="M0 70 C 360 20 720 110 1080 60 C 1260 35 1360 40 1440 30 L1440 140 L0 140 Z" fill="#5C6A26" />
        <path d="M0 110 C 400 70 760 130 1100 95 C 1280 78 1380 82 1440 75 L1440 140 L0 140 Z" fill="#6F7D30" />
      </>
    )}
  </svg>
);

const emptyForm = { name: '', organisation: '', contact: '', postcode: '', workType: workTypes[0], message: '' };

const EnquiryForm = () => {
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const contact = form.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.contactTemplateId,
        {
          from_name: form.name,
          // EmailJS rejects the send if the reply-to address isn't a real email, so when the
          // visitor only gives a phone number, replies go to our own inbox instead.
          from_email: isEmail ? contact : EMAIL,
          reply_to: isEmail ? contact : EMAIL,
          phone: isEmail ? 'Not provided' : contact,
          service: form.workType,
          location: form.postcode || 'Not specified',
          project_budget: 'Not specified',
          timeline: 'Not specified',
          message: [
            `Organisation: ${form.organisation || 'Not specified'}`,
            `Contact: ${contact}${isEmail ? '' : ' (phone - no email given)'}`,
            '',
            form.message || 'No additional details provided',
          ].join('\n'),
          to_email: EMAIL,
        },
        emailjsConfig.publicKey
      );
      toast({ title: 'Enquiry sent', description: "Thanks, we'll be in touch to arrange a site visit." });
      setForm(emptyForm);
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast({
        title: 'Error sending enquiry',
        description: `${error?.text || error?.message || 'Something went wrong'}. Please try again or contact us directly at ${EMAIL}`,
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  const field = 'w-full min-w-0 max-w-full box-border min-h-[46px] px-3 py-2.5 border border-[#D9D4B8] rounded-[10px] font-normal text-[#1E1F14] bg-white text-base';
  const label = 'min-w-0 flex flex-col gap-1.5 text-sm font-semibold text-white';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Project or contract enquiry"
      className="flex-[1_1_520px] min-w-0 bg-[#434A2C] border border-[#5A6140] rounded-[20px] p-5 sm:p-7 box-border flex flex-wrap gap-4 content-start"
    >
      <label className={`${label} flex-[1_1_220px]`}>
        Name
        <input name="name" type="text" required value={form.name} onChange={update} className={field} />
      </label>
      <label className={`${label} flex-[1_1_220px]`}>
        Organisation
        <input name="organisation" type="text" value={form.organisation} onChange={update} className={field} />
      </label>
      <label className={`${label} flex-[1_1_220px]`}>
        Email or phone
        <input name="contact" type="text" required value={form.contact} onChange={update} className={field} />
      </label>
      <label className={`${label} flex-[1_1_220px]`}>
        Site postcode
        <input name="postcode" type="text" value={form.postcode} onChange={update} className={field} />
      </label>
      <label className={`${label} basis-full`}>
        Type of work
        <select name="workType" value={form.workType} onChange={update} className={field}>
          {workTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={`${label} basis-full`}>
        What do you need?
        <textarea name="message" rows={4} value={form.message} onChange={update} className={field} />
      </label>
      <button
        type="submit"
        disabled={sending}
        className="bg-[#FFDD55] hover:bg-[#FFE57A] text-[#1E1F14] border-none px-7 py-3.5 rounded-[10px] font-bold min-h-[50px] cursor-pointer disabled:opacity-60 transition-colors"
      >
        {sending ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
};

const HomePage = () => {
  const { state } = useLocation();
  useEffect(() => {
    if (state?.scrollTo) {
      const t = setTimeout(() => document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
      return () => clearTimeout(t);
    }
  }, [state]);

  return (
  <div className="pt-16 font-['Inter',system-ui,sans-serif] text-[#1E1F14] bg-white leading-[1.55] text-[17px]">

    {/* Hero */}
    <section id="top" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 md:pt-[88px] pb-12 flex flex-col gap-11 items-center">
        <div className="max-w-[880px] flex flex-col gap-[22px] items-center text-center">
          <div className="w-24 h-1.5 bg-[#FFCC00]" />
          <p className="m-0 text-[13px] font-bold tracking-[0.14em] uppercase text-[#7A6C14]">
            Landscape construction · Grounds maintenance
          </p>
          <h1 className="m-0 text-[clamp(44px,7vw,80px)] leading-none tracking-[-0.04em] font-extrabold text-[#1E1F14]">
            Building &amp; maintaining outdoor spaces
          </h1>
          <p className="m-0 text-[21px] text-[#5C6A26] font-medium">
            Bristol · South Wales · Somerset · Gloucestershire · Wiltshire
          </p>
          <p className="m-0 max-w-[680px] text-[#55554C] text-[19px]">
            From planting and soft landscaping on development sites to year-round maintenance contracts, we create outdoor
            spaces and keep them at their best for landscape contractors, developers, councils and managing agents.
          </p>
          <div className="flex flex-wrap gap-3 mt-1.5 justify-center">
            <a
              href="#contact"
              onClick={scrollTo('contact')}
              className="no-underline bg-[#353D1C] hover:bg-[#4A5427] text-white px-[26px] py-[15px] rounded-[10px] font-semibold min-h-[50px] box-border inline-flex items-center transition-colors"
            >
              Discuss a project or contract
            </a>
            <a
              href="#work"
              onClick={scrollTo('work')}
              className="no-underline bg-[#FFDD55] hover:bg-[#FFE57A] text-[#1E1F14] px-[26px] py-[15px] rounded-[10px] font-semibold min-h-[50px] box-border inline-flex items-center transition-colors"
            >
              See our work
            </a>
          </div>
        </div>
        <img
          src={`${IMG}/hero-development.jpg`}
          alt="Ground Cover crew member clearing up beside newly planted beds on a residential development"
          className="w-full h-[320px] md:h-[520px] object-cover rounded-[20px] block"
          style={{ objectPosition: '45% 55%' }}
        />
      </div>
      <div className="max-w-[1200px] mx-auto px-6 pb-[72px] flex flex-wrap gap-5">
        {stats.map((s) => (
          <div key={s.value} className="flex-[1_1_220px] bg-[#FDFBF3] border border-[#EBE5CD] rounded-[18px] p-6">
            <div className="text-[clamp(32px,2.9vw,40px)] whitespace-nowrap font-extrabold tracking-[-0.03em] text-[#5C6A26]">{s.value}</div>
            <div className="text-[15px] text-[#55554C]">{s.label}</div>
          </div>
        ))}
        <div className="flex-[1_1_220px] bg-[#353D1C] rounded-[18px] p-6">
          <div className="text-[40px] font-extrabold tracking-[-0.03em] text-[#FFDD55]">15+ years</div>
          <div className="text-[15px] text-[#E9E6D2]">experience in the trade, with directors on every contract</div>
        </div>
      </div>
    </section>

    {/* Trusted by */}
    <section aria-label="Clients" className="bg-[#FDFBF3] border-y border-[#EBE5CD]">
      <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-wrap items-center gap-x-11 gap-y-4">
        <p className="m-0 font-serif italic text-sm font-bold tracking-[0.18em] uppercase text-[#7A6C14]">Trusted by</p>
        <ul className="basis-full m-0 p-0 list-none flex flex-wrap gap-3.5">
          {clients.map((c) => (
            <li key={c.alt} className={`${c.basis} shrink h-[88px] bg-white border border-[#EBE5CD] rounded-[14px] flex items-center justify-center px-[18px] py-3 box-border`}>
              <img
                src={`/images/clients/${c.src}@1x.png`}
                srcSet={`/images/clients/${c.src}@1x.png 1x, /images/clients/${c.src}@2x.png 2x, /images/clients/${c.src}@3x.png 3x`}
                alt={c.alt}
                className="max-w-full w-auto object-contain block"
                style={{ height: c.maxH }}
              />
            </li>
          ))}
          <li className="basis-[120px] grow shrink h-[88px] bg-white border border-[#EBE5CD] rounded-[14px] flex items-center justify-center px-[18px] py-3 box-border font-extrabold text-2xl tracking-[0.04em] text-[#353D1C]">
            SIX
          </li>
        </ul>
      </div>
    </section>

    {/* Who we work for */}
    <section className="max-w-[1200px] mx-auto px-6 pt-[88px] pb-8">
      <Eyebrow>Who we work for</Eyebrow>
      <h2 className="m-0 mb-3 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#353D1C]">Built right, and kept that way</h2>
      <p className="m-0 mb-9 max-w-[680px] text-[#55554C]">
        One accountable contractor for the landscape you build and the grounds you need looked after.
      </p>
      <div className="flex flex-wrap gap-4">
        {audiences.map((a) => (
          <div key={a.title} className="flex-[1_1_300px] bg-[#FDFBF3] border border-[#EBE5CD] rounded-[18px] p-6 flex flex-col gap-2.5">
            <IconTile>
              <Icon>{icons[a.icon]}</Icon>
            </IconTile>
            <h3 className="m-0 text-lg font-bold text-[#353D1C]">{a.title}</h3>
            <p className="m-0 text-[15px] text-[#55554C]">{a.text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Services */}
    <section id="services" className="max-w-[1200px] mx-auto px-6 pt-16 pb-[88px] scroll-mt-20">
      <Eyebrow>Services</Eyebrow>
      <h2 className="m-0 mb-9 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#353D1C]">What we do</h2>
      <div className="flex flex-col gap-[18px]">
        {services.map((s) => (
          <div key={s.title} className="border border-[#EBE5CD] rounded-[20px] p-5 sm:p-7 flex flex-wrap gap-x-10 gap-y-6">
            <div className="flex-[1_1_420px] min-w-0 flex flex-col sm:flex-row gap-4 sm:gap-5">
              <IconTile size={48}>
                <Icon size={24}>{s.icon}</Icon>
              </IconTile>
              <div className="flex flex-col gap-2">
                <p className="m-0 text-[13px] font-bold tracking-[0.1em] uppercase text-[#9A6510]">{s.kicker}</p>
                <h3 className="m-0 text-2xl font-bold tracking-[-0.02em] text-[#353D1C]">{s.title}</h3>
                <p className="m-0 text-[#55554C]">{s.text}</p>
              </div>
            </div>
            <CheckList items={s.items} className="flex-[1_1_360px] min-w-0 text-[#1E1F14]" />
          </div>
        ))}
      </div>
    </section>

    {/* Our work */}
    <section id="work" className="bg-[#FDFBF3] border-y border-[#EBE5CD] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 py-[88px]">
        <Eyebrow>Our work</Eyebrow>
        <h2 className="m-0 mb-3 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#353D1C]">
          Projects we've built and sites we look after
        </h2>
        <p className="m-0 mb-9 max-w-[680px] text-[#55554C]">A few of the clients and places we work for across the region.</p>
        <div className="flex flex-wrap gap-6">
          <WorkCard
            kicker="Maintenance contract · Since 2024"
            title="14 residential developments for Meadfleet"
            media={
              <div className="grid grid-cols-2 gap-[3px] bg-white">
                <img src={`${IMG}/work-planting.jpg`} alt="Two Ground Cover crew members planting a new shrub bed on a residential development open space" className="w-full h-[130px] sm:h-[190px] object-cover block" style={{ objectPosition: 'center 60%' }} />
                <img src={`${IMG}/work-hedge.jpg`} alt="Crew member hand-trimming a photinia hedge" className="w-full h-[130px] sm:h-[190px] object-cover block" style={{ objectPosition: 'center' }} />
                <img src={`${IMG}/work-lavender.jpg`} alt="Lavender and white daisies in a maintained planting bed" className="w-full h-[130px] sm:h-[190px] object-cover block" style={{ objectPosition: 'center' }} />
                <img src={`${IMG}/work-pruning.jpg`} alt="Crew member in Ground Cover uniform pruning a young climber" className="w-full h-[130px] sm:h-[190px] object-cover block" style={{ objectPosition: 'center 40%' }} />
              </div>
            }
          >
            Fortnightly visits across Bristol, Weston-super-Mare, Cheddar, Glastonbury, Swindon and Cirencester: grass,
            hedges, shrub beds and litter, delivered by a dedicated crew.
          </WorkCard>

          <WorkCard
            kicker="Long-term contracts · Monmouthshire"
            title="Floral displays for two town councils"
            media={
              <img
                src={`${IMG}/work-floral.jpg`}
                alt="Yellow and white flowers in a floral display maintained by Ground Cover"
                loading="lazy"
                className="w-full h-[260px] object-cover block"
              />
            }
          >
            Long-term contracts to plant and look after the town floral displays for Chepstow Town Council and Magor with
            Undy Town Council.
          </WorkCard>

          <BeforeAfterCard />

          <WorkCard
            kicker="Private client · Clifton, Bristol"
            title="Front and rear landscaping in Clifton"
            media={
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[3px] bg-white">
                <img
                  src={`${IMG}/clifton-front.jpg`}
                  alt="New sandstone patio looking out over striped lawn and planted borders"
                  loading="lazy"
                  className="w-full h-[220px] sm:h-[260px] object-cover block"
                />
                <img
                  src={`${IMG}/clifton-rear.jpg`}
                  alt="Timber raised beds with lavender and grasses in front of slatted screening"
                  loading="lazy"
                  className="w-full h-[220px] sm:h-[260px] object-cover block"
                />
              </div>
            }
          >
            Stone walling, planting, lighting, ironmongery and a resin-bound driveway, with specialist trades coordinated by
            Ground Cover.
          </WorkCard>
        </div>
      </div>
    </section>

    {/* Standards */}
    <section id="standards" className="max-w-[1200px] mx-auto px-6 py-[88px] scroll-mt-20">
      <Eyebrow>Our standards</Eyebrow>
      <h2 className="m-0 mb-3 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#353D1C]">Safe, reliable and easy to deal with</h2>
      <p className="m-0 mb-9 max-w-[680px] text-[#55554C]">
        Everything your procurement checklist will ask for, and the way we work on every site.
      </p>
      <div className="flex flex-wrap gap-[18px]">
        {standards.map((s) => (
          <div key={s.title} className="flex-[1_1_340px] bg-[#FDFBF3] border border-[#EBE5CD] rounded-[20px] p-[26px] flex flex-col gap-3.5">
            <IconTile>
              <Icon>{icons[s.icon]}</Icon>
            </IconTile>
            <h3 className="m-0 text-[19px] font-bold text-[#353D1C]">{s.title}</h3>
            <CheckList items={s.items} />
          </div>
        ))}
      </div>
      <div className="mt-[22px] bg-[#FFF4CC] rounded-[20px] px-7 py-6 flex flex-wrap gap-x-10 gap-y-3 items-center justify-between">
        <p className="m-0 font-bold text-[#353D1C] text-lg">Documents available on request</p>
        <p className="m-0 text-[#1E1F14] text-base">
          Insurance certificates · DBS certificates · Risk assessments · COSHH assessments · References · [CHAS / SafeContractor]
        </p>
      </div>
    </section>

    {/* About */}
    <section className="bg-[#FDFBF3] border-t border-[#EBE5CD]">
      <div className="max-w-[1200px] mx-auto px-6 py-[88px] flex flex-wrap gap-12 items-center">
        <div className="flex-[1_1_380px] min-w-0 grid grid-cols-2 gap-3">
          {[
            { src: 'Dave.jpg', name: 'David Jones', alt: 'David Jones, director of Ground Cover' },
            { src: 'Jack.jpg', name: 'Jack Fleming', alt: 'Jack Fleming, director of Ground Cover' },
          ].map((p) => (
            <figure key={p.name} className="m-0 flex flex-col gap-2">
              <img
                src={`/images/wetransfer_img_6702-jpeg_2025-07-01_0636/${p.src}`}
                alt={p.alt}
                loading="lazy"
                className="w-full h-[300px] md:h-[360px] object-cover object-top rounded-[20px] block"
              />
              <figcaption className="text-sm font-semibold text-[#353D1C]">
                {p.name}
                <span className="block font-normal text-[#55554C]">Director</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-4">
          <Eyebrow>About us</Eyebrow>
          <h2 className="m-0 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-[#353D1C]">Run by the people who do the work</h2>
          <p className="m-0 text-[#55554C]">
            Ground Cover is run by its directors, David Jones and Jack Fleming, with over 15 years' experience in the trade
            between them. We still visit every site, so you always deal with someone who knows it and can make a decision.
          </p>
          <blockquote className="mt-2 mx-0 mb-0 px-[26px] py-[22px] bg-white border border-[#EBE5CD] border-l-4 border-l-[#FFCC00] rounded-[14px] text-[17px]">
            <p className="m-0 mb-2">
              "Jack, David and their team are a great bunch of guys. They work extremely hard and have a lot of knowledge
              and experience in the industry. They have carried out some great work for me across a variety of landscapes."
            </p>
            <footer className="text-sm text-[#55554C]">George, Meadfleet Ltd</footer>
          </blockquote>
        </div>
      </div>
    </section>

    {/* Contact */}
    <section id="contact" className="bg-[#353D1C] text-white relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 sm:pt-[88px] pb-16 sm:pb-[88px] flex flex-wrap gap-5 sm:gap-7">
        <div className="basis-full flex flex-wrap justify-between gap-6 items-start">
          <div className="flex-[1_1_520px] min-w-0 flex flex-col gap-3">
            <Eyebrow light>Get in touch</Eyebrow>
            <h2 className="m-0 text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold">Talk to us about a project or contract</h2>
            <p className="m-0 text-[#E9E6D2] max-w-[620px]">
              Tell us about your project or site and we'll arrange a visit and a fixed price.
            </p>
          </div>
          <img
            src="/images/logo/logo-120.png"
            srcSet="/images/logo/logo-120.png 1x, /images/logo/logo-240.png 2x, /images/logo/logo-360.png 3x"
            alt=""
            className="w-[88px] h-[88px] sm:w-[120px] sm:h-[120px] block"
          />
        </div>

        <div className="flex-[1_1_360px] min-w-0 bg-[#434A2C] border border-[#5A6140] rounded-[20px] p-5 sm:p-7 flex flex-col gap-[18px]">
          <h3 className="m-0 text-[19px] font-bold">What happens next</h3>
          <ol className="m-0 p-0 list-none flex flex-col gap-3.5">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-3.5 items-start">
                <span className="flex-none w-[30px] h-[30px] rounded-full bg-[#FFDD55] text-[#1E1F14] font-bold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-[#F2F0E4]">{step}</span>
              </li>
            ))}
          </ol>
          <div className="border-t border-[#5A6140] pt-[18px] flex flex-col gap-1">
            <span className="text-sm text-[#FFDD55]">Phone</span>
            <a href={PHONE_TEL} className="text-white font-semibold no-underline text-lg">{PHONE_DISPLAY}</a>
            <span className="text-sm text-[#FFDD55] mt-2.5">Email</span>
            <a href={`mailto:${EMAIL}`} className="text-white font-semibold no-underline text-[15px] sm:text-base [overflow-wrap:anywhere]">{EMAIL}</a>
            <span className="text-sm text-[#FFDD55] mt-2.5">Area</span>
            <span className="text-[#F2F0E4]">Based in Chepstow, covering Bristol, South Wales and the South West</span>
          </div>
        </div>

        <EnquiryForm />
      </div>
    </section>

  </div>
  );
};

export default HomePage;
