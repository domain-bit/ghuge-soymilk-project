import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowDownRight, ArrowRight, Check, ChevronRight, CircleAlert, Clock3,
  Droplets, FlaskConical, Grape, Leaf, Mail, MapPin, Menu, PackageCheck,
  MessageCircle, Phone, RotateCcw, Send, ShieldCheck, Sprout, X
} from 'lucide-react';

type OrderForm = {
  name: string;
  phone: string;
  address: string;
  quantity: string;
  gmail: string;
};

const initialOrder: OrderForm = { name: '', phone: '', address: '', quantity: '20', gmail: '' };

const processSteps = [
  { number: '01', title: 'Soak', duration: '12 hours', copy: 'Whole soybeans rest in clean water, softening slowly before any machinery touches them.', icon: Clock3 },
  { number: '02', title: 'Grind', duration: 'Machine grinding', copy: 'The soaked beans are ground into a smooth, workable base in a dedicated machine.', icon: FlaskConical },
  { number: '03', title: 'Smash', duration: 'Full release', copy: 'A second pass smashes the ground beans so the useful liquid is properly released.', icon: Droplets },
  { number: '04', title: 'Filter', duration: 'Fine screen', copy: 'The mixture passes through a fine filter to separate the liquid from the heavier solids.', icon: ShieldCheck },
  { number: '05', title: 'Separate', duration: 'Waste from milk', copy: 'Residual waste is kept apart from the milk. Nothing is left to guess at in the container.', icon: Leaf },
  { number: '06', title: 'Store', duration: 'Clean containers', copy: 'The finished liquid is placed in containers, ready to travel from Maledumala to your field.', icon: PackageCheck },
];

const crops = [
  { rank: '01', crop: 'Grapes', note: 'Strong vines, better fruit', copy: 'Helps nourish grape vines for healthy growth, stronger plants, flowering, and fuller fruit development.', icon: Grape, tone: 'plum' },
  { rank: '02', crop: 'Tomatoes', note: 'Healthy plants, more produce', copy: 'Supports tomato plants with nourishment for strong growth, flowering, and productive fruiting.', icon: Sprout, tone: 'terracotta' },
  { rank: '03', crop: 'Other crops', note: 'Growth across the field', copy: 'A natural crop-growth input for vegetable beds and other fruits and vegetables grown by local farmers.', icon: Leaf, tone: 'ochre' },
];

function IntroScreen({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="intro-screen fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#f4b64c] text-[#193a2a]">
      <div className="intro-sky pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="intro-sun" />
        <div className="intro-cloud intro-cloud-one" />
        <div className="intro-cloud intro-cloud-two" />
        <svg className="intro-birds" viewBox="0 0 300 110" role="presentation">
          <path d="M18 58c7-9 15-9 22 0 7-12 16-12 24 0M116 27c6-8 13-8 19 0 6-10 14-10 20 0M216 70c6-8 13-8 19 0 6-10 14-10 20 0" />
        </svg>
        <svg className="intro-mountains" viewBox="0 0 1440 430" preserveAspectRatio="none" role="presentation">
          <path className="intro-mountain-back" d="M0 280 185 120l105 95L460 38l210 238L840 125l160 146 190-205 250 214v150H0Z" />
          <path className="intro-snow" d="m460 38 58 66-29-9 20 39-49-28-37 37 18-54-28 12Z M1190 66l55 64-29-10 19 38-48-28-35 38 17-54-26 12Z M840 125l48 55-25-8 18 33-42-23-30 31 15-46-24 10Z" />
          <path className="intro-mountain-front" d="M0 338 230 180l150 108 194-198 246 207 195-151 185 117 240-165v332H0Z" />
        </svg>
        <div className="intro-horizon" />
        <div className="intro-evergreens intro-evergreens-left" aria-hidden="true">
          <span className="intro-tree tree-one" /><span className="intro-tree tree-two" /><span className="intro-tree tree-three" />
        </div>
        <div className="intro-evergreens intro-evergreens-right" aria-hidden="true">
          <span className="intro-tree tree-one" /><span className="intro-tree tree-two" /><span className="intro-tree tree-three" />
        </div>
        <div className="intro-grass intro-grass-back" />
        <div className="intro-grass intro-grass-front" />
      </div>
      <div className="intro-ring pointer-events-none absolute h-[78vw] w-[78vw] max-h-[800px] max-w-[800px] rounded-full border border-[#fff3c4]/35" />
      <div className="pointer-events-none absolute h-[52vw] w-[52vw] max-h-[550px] max-w-[550px] rounded-full border border-[#fff3c4]/25" />
      <div className="intro-copy-panel relative z-10 mx-auto w-full max-w-5xl px-6">
        <div className="intro-stagger eyebrow mb-8 text-[#6a3d24]">Maledumala · Vani · Maharashtra</div>
        <div className="intro-stagger serif max-w-3xl text-[clamp(4rem,12vw,10rem)] leading-[.84] tracking-[-.07em]">
          From bean<br /><span className="text-[#8c4929]">to field.</span>
        </div>
        <div className="intro-stagger mt-10 flex items-end justify-between gap-6">
          <p className="max-w-xs text-sm leading-6 text-[#4f492d]">A carefully processed liquid soil input, made close to the crops it serves.</p>
          <button onClick={onSkip} data-testid="button-skip-intro" className="focus-ring group flex items-center gap-3 pb-1 text-xs uppercase tracking-[.18em] text-[#193a2a]">
            Enter the field <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
      <div className="absolute bottom-8 left-6 right-6 flex items-center gap-3">
        <div className="pulse-line h-px flex-1 bg-[#6a3d24]" />
        <span className="mono text-[10px] text-[#4f492d]">A LOCAL PRODUCT NOTE</span>
        <div className="pulse-line h-px flex-1 bg-[#6a3d24]" />
      </div>
    </div>
  );
}

function BrandMark() {
  return (
    <a href="#top" data-testid="link-brand" className="focus-ring flex items-center gap-3">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#193a2a] text-[#f4eddf]">
        <Sprout size={17} strokeWidth={1.7} />
        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#ba5535]" />
      </span>
      <span className="leading-[.95]">
        <span className="block text-[11px] font-bold tracking-[.12em]">GHUGE SOYA</span>
        <span className="mono block text-[8px] tracking-[.1em] text-[#74806f]">MILEDUMALA / VANI</span>
      </span>
    </a>
  );
}

function Header({ onOrder }: { onOrder: () => void }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="relative z-30 border-b border-[#d6cebb] bg-[#f4eddf]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
        <BrandMark />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <a href="#why" data-testid="link-why" className="nav-link text-sm">Why this input</a>
          <a href="#process" data-testid="link-process" className="nav-link text-sm">The process</a>
          <a href="#crops" data-testid="link-crops" className="nav-link text-sm">Crop notes</a>
          <a href="#owner" data-testid="link-owner" className="nav-link text-sm">Meet the maker</a>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={onOrder} data-testid="button-header-order" className="order-button hidden rounded-full bg-[#ba5535] px-5 py-2.5 text-xs font-bold uppercase tracking-[.12em] text-[#fff5e7] md:block">Order litres <ArrowDownRight className="ml-2 inline" size={14} /></button>
          <button onClick={() => setOpen(!open)} data-testid="button-mobile-menu" className="focus-ring rounded-full border border-[#d6cebb] p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav border-t border-[#d6cebb] px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-5">
            <a onClick={close} href="#why" data-testid="mobile-link-why" className="text-sm">Why this input</a>
            <a onClick={close} href="#process" data-testid="mobile-link-process" className="text-sm">The process</a>
            <a onClick={close} href="#crops" data-testid="mobile-link-crops" className="text-sm">Crop notes</a>
            <a onClick={close} href="#owner" data-testid="mobile-link-owner" className="text-sm">Meet the maker</a>
            <button onClick={() => { close(); onOrder(); }} data-testid="button-mobile-order" className="order-button w-full rounded-full bg-[#ba5535] px-5 py-3 text-xs font-bold uppercase tracking-[.12em] text-[#fff5e7]">Order litres <ArrowRight className="ml-2 inline" size={14} /></button>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f4eddf]">
      <div className="pointer-events-none absolute -right-32 -top-36 h-[32rem] w-[32rem] rounded-full border border-[#df9b60]/25" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-[26rem] w-[26rem] rounded-full border border-[#df9b60]/20" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.04fr_.96fr] lg:gap-14 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="field-reveal">
          <div className="eyebrow mb-7 flex items-center gap-3 text-[#ba5535]"><span className="h-px w-9 bg-[#ba5535]" /> Soil input, made local</div>
          <h1 className="display-title max-w-4xl text-[#193a2a]">A little more <em>life</em> for the ground.</h1>
          <p className="mt-8 max-w-lg text-[1.05rem] leading-7 text-[#536052]">GHUGE SOYA MILK is a carefully processed liquid input from Maledumala, made for growers who notice what happens beneath the crop.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button onClick={onOrder} data-testid="button-hero-order" className="order-button rounded-full bg-[#193a2a] px-6 py-3.5 text-sm font-bold text-[#f4eddf]">Plan your order <ArrowRight className="ml-2 inline" size={16} /></button>
            <a href="#process" data-testid="link-hero-process" className="group flex items-center gap-2 px-2 py-3 text-sm font-semibold text-[#193a2a]">See how it is made <ChevronRight className="transition-transform group-hover:translate-x-1" size={16} /></a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#d6cebb] pt-5">
            <div><span className="mono block text-[10px] text-[#ba5535]">01</span><span className="mt-1 block text-xs text-[#536052]">Pure soya milk</span></div>
            <div><span className="mono block text-[10px] text-[#ba5535]">02</span><span className="mt-1 block text-xs text-[#536052]">High production</span></div>
            <div><span className="mono block text-[10px] text-[#ba5535]">03</span><span className="mt-1 block text-xs text-[#536052]">Best crop growth</span></div>
          </div>
        </div>
        <div className="field-reveal relative min-h-[29rem]">
          <div className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6c67b]/60 blur-3xl" />
          <div className="absolute right-2 top-8 rounded-full bg-[#193a2a] px-4 py-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#f4eddf]">Field batch / 24</div>
          <div className="float-tank absolute left-1/2 top-1/2 w-[min(78vw,19rem)] -translate-x-1/2 -translate-y-1/2">
            <div className="relative mx-auto h-[23rem] w-[13.5rem] rounded-[44%_44%_24%_24%/18%_18%_12%_12%] border-[7px] border-[#193a2a] bg-[#e8e1ce] shadow-[18px_24px_0_#d6cebb]">
              <div className="absolute -top-6 left-1/2 h-7 w-20 -translate-x-1/2 rounded-t-xl border-[7px] border-b-0 border-[#193a2a] bg-[#e8e1ce]" />
              <div className="absolute inset-x-3 bottom-3 top-12 overflow-hidden rounded-[38%_38%_18%_18%/12%_12%_8%_8%] bg-[#c7d79c]">
                <div className="absolute -left-10 top-10 h-28 w-52 rotate-[-8deg] rounded-[50%] bg-[#d8e7b0]/70" />
                <div className="absolute -right-12 top-32 h-24 w-52 rotate-[10deg] rounded-[50%] bg-[#b0c680]/60" />
                <div className="absolute bottom-10 left-8 right-8 h-px bg-[#193a2a]/30" />
              </div>
              <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-center text-[#193a2a]">
                <div className="serif text-3xl tracking-[-.04em]">ghuge</div>
                <div className="mono text-[8px] tracking-[.18em]">SOYA MILK / INPUT</div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 left-0 rounded-2xl border border-[#d6cebb] bg-[#f4eddf] p-4 shadow-[var(--shadow-sm)]">
            <Droplets className="mb-3 text-[#ba5535]" size={20} />
            <div className="mono text-[9px] uppercase tracking-[.15em] text-[#74806f]">Processed nearby</div>
            <div className="mt-1 text-sm font-semibold text-[#193a2a]">Maledumala, Vani</div>
          </div>
        </div>
      </div>
       <div className="border-y border-[#d6cebb] bg-[#efe6d5]">
         <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 lg:px-8">
           <span className="eyebrow text-[#ba5535]">OUR PROMISS</span>
           <div className="flex flex-1 flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#536052]">
             <span><strong className="text-[#193a2a]">01</strong> Pure soya milk</span>
             <span><strong className="text-[#193a2a]">02</strong> High production of crop fruits or vegetables</span>
             <span><strong className="text-[#193a2a]">03</strong> Best growth of crops</span>
           </div>
         </div>
       </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section id="process" className="section-pad bg-[#193a2a] text-[#f4eddf]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[.62fr_1.38fr]">
          <div>
            <div className="eyebrow mb-6 text-[#df9b60]">The making of it</div>
            <h2 className="serif max-w-sm text-5xl leading-[.95] tracking-[-.05em] sm:text-6xl">Six steps.<br /><span className="text-[#df9b60]">No shortcuts.</span></h2>
            <p className="mt-7 max-w-sm text-sm leading-6 text-[#c3ccb8]">The useful part is in the details: time, separation, clean containers, and knowing what belongs in the field.</p>
            <div className="mt-10 flex items-center gap-3 text-xs text-[#a8b6a4]"><span className="h-px w-10 bg-[#df9b60]" /> Made at the pace of the crop</div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#49614d] bg-[#49614d] sm:grid-cols-2">
            {processSteps.map(({ number, title, duration, copy, icon: Icon }) => (
              <article key={number} data-testid={`card-process-${number}`} className="process-card min-h-[14rem] bg-[#244633] p-6">
                <div className="mb-10 flex items-start justify-between"><span className="mono text-[11px] text-[#df9b60]">{number}</span><Icon size={20} strokeWidth={1.5} className="text-[#df9b60]" /></div>
                <h3 className="serif text-3xl">{title}</h3>
                <div className="mono mt-2 text-[10px] uppercase tracking-[.1em] text-[#a8b6a4]">{duration}</div>
                <p className="mt-4 text-sm leading-6 text-[#c3ccb8]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CropSection() {
  return (
    <section id="crops" className="section-pad bg-[#e6c67b]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><div className="eyebrow mb-5 text-[#8d482d]">Crop guidance</div><h2 className="serif max-w-2xl text-5xl leading-[.95] tracking-[-.05em] text-[#193a2a] sm:text-6xl">Start with what grows <span className="text-[#8d482d]">here.</span></h2></div>
          <p className="max-w-xs text-sm leading-6 text-[#536052]">Guidance from a local product is a starting point, not a guarantee. Watch the soil, and let the plot answer.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.12fr_1fr_1fr]">
          {crops.map(({ rank, crop, note, copy, icon: Icon, tone }, index) => (
            <article key={rank} data-testid={`card-crop-${rank}`} className={`crop-card relative min-h-[24rem] overflow-hidden rounded-2xl p-7 ${index === 0 ? 'bg-[#193a2a] text-[#f4eddf]' : 'bg-[#f4eddf] text-[#193a2a]'}`}>
              <div className="flex items-start justify-between"><span className={`mono text-[11px] ${index === 0 ? 'text-[#df9b60]' : 'text-[#ba5535]'}`}>{rank}</span><Icon size={26} strokeWidth={1.4} className={index === 0 ? 'text-[#df9b60]' : tone === 'terracotta' ? 'text-[#ba5535]' : 'text-[#a57b26]'} /></div>
              <div className="absolute -bottom-7 -right-7 h-36 w-36 rounded-full border border-current opacity-15" />
              <div className="absolute bottom-7 left-7 right-7">
                <div className={`eyebrow mb-3 ${index === 0 ? 'text-[#df9b60]' : 'text-[#ba5535]'}`}>{note}</div>
                <h3 className="serif text-5xl tracking-[-.05em]">{crop}</h3>
                <p className={`mt-4 max-w-xs text-sm leading-6 ${index === 0 ? 'text-[#c3ccb8]' : 'text-[#536052]'}`}>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseNote() {
  return (
    <section id="note" className="section-pad bg-[#f4eddf]">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div><div className="eyebrow mb-5 text-[#ba5535]">How it helps crops</div><h2 className="serif max-w-md text-5xl leading-[.94] tracking-[-.05em] text-[#193a2a]">Build stronger crops, <span className="text-[#ba5535]">from the soil up.</span></h2></div>
        <div className="rounded-2xl border border-[#d6cebb] bg-[#efe6d5] p-7 sm:p-9">
          <div className="mb-7 flex items-center gap-3 text-[#ba5535]"><Sprout size={22} strokeWidth={1.7} /><span className="font-bold">From nourishment to harvest</span></div>
          <p className="max-w-2xl text-lg leading-8 text-[#193a2a]">Soya milk gives the crop-growth routine a nourishing natural input that helps support healthy roots, strong leaves, active flowering, and better fruit and vegetable development.</p>
          <div className="mt-8 grid gap-3 border-t border-[#d6cebb] pt-6 sm:grid-cols-3">
            <div><span className="mono text-[10px] text-[#ba5535]">01</span><p className="mt-2 text-sm font-semibold text-[#193a2a]">Stronger roots</p></div>
            <div><span className="mono text-[10px] text-[#ba5535]">02</span><p className="mt-2 text-sm font-semibold text-[#193a2a]">Healthy crop growth</p></div>
            <div><span className="mono text-[10px] text-[#ba5535]">03</span><p className="mt-2 text-sm font-semibold text-[#193a2a]">Better fruit and vegetables</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrderPanel({ order, setOrder, onSubmit, error }: { order: OrderForm; setOrder: (value: OrderForm) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; error: string }) {
  const update = (key: keyof OrderForm, value: string) => setOrder({ ...order, [key]: value });
  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="input-shell block rounded-xl border border-[#d6cebb] bg-[#f4eddf] px-4 py-3"><span className="eyebrow mb-2 block text-[#74806f]">Your name</span><input data-testid="input-name" value={order.name} onChange={(event) => update('name', event.target.value)} placeholder="Full name" autoComplete="name" /></label>
        <label className="input-shell block rounded-xl border border-[#d6cebb] bg-[#f4eddf] px-4 py-3"><span className="eyebrow mb-2 block text-[#74806f]">Phone number</span><input data-testid="input-phone" value={order.phone} onChange={(event) => update('phone', event.target.value)} placeholder="10-digit number" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label className="input-shell block rounded-xl border border-[#d6cebb] bg-[#f4eddf] px-4 py-3"><span className="eyebrow mb-2 block text-[#74806f]">Delivery address</span><textarea data-testid="input-address" value={order.address} onChange={(event) => update('address', event.target.value)} placeholder="Village, taluka, and any useful directions" rows={3} autoComplete="street-address" /></label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="input-shell block rounded-xl border border-[#d6cebb] bg-[#f4eddf] px-4 py-3"><span className="eyebrow mb-2 block text-[#74806f]">Quantity in litres</span><input data-testid="input-quantity" value={order.quantity} onChange={(event) => update('quantity', event.target.value)} type="number" min="1" step="1" inputMode="numeric" /></label>
        <label className="input-shell block rounded-xl border border-[#d6cebb] bg-[#f4eddf] px-4 py-3"><span className="eyebrow mb-2 block text-[#74806f]">Gmail for the handoff</span><input data-testid="input-gmail" value={order.gmail} onChange={(event) => update('gmail', event.target.value)} placeholder="you@gmail.com" type="email" autoComplete="email" /></label>
      </div>
      {error && <div data-testid="status-order-error" className="flex items-center gap-2 rounded-xl border border-[#d58e78] bg-[#f9e3da] px-4 py-3 text-sm text-[#8d3c2a]"><CircleAlert size={16} />{error}</div>}
      <button type="submit" data-testid="button-submit-order" className="order-button w-full rounded-full bg-[#ba5535] px-6 py-4 text-sm font-bold uppercase tracking-[.12em] text-[#fff5e7]">Prepare my order <Send className="ml-2 inline" size={16} /></button>
      <p className="text-center text-xs leading-5 text-[#74806f]">Your request opens a prefilled email to GHUGE SOYA MILK PVT. No payment is taken here.</p>
    </form>
  );
}

function OrderSection() {
  const [order, setOrder] = useState<OrderForm>(initialOrder);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [mailHref, setMailHref] = useState('');
  const [whatsappHref, setWhatsappHref] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!order.name.trim() || !order.phone.trim() || !order.address.trim() || !order.quantity || !order.gmail.trim()) {
      setError('Please complete all five fields so the producer can reach you.');
      return;
    }
    if (!/^[^\s@]+@gmail\.com$/i.test(order.gmail.trim())) {
      setError('Please use a Gmail address for the email handoff.');
      return;
    }
    if (Number(order.quantity) < 1) {
      setError('Please enter at least 1 litre.');
      return;
    }
    setError('');
    const subject = `Soya milk order · ${order.quantity} litres · ${order.name}`;
    const body = [
      'Hello GHUGE SOYA MILK PVT,',
      '',
      'I would like to place an order for the local soya milk soil input.',
      `Name: ${order.name}`,
      `Phone: ${order.phone}`,
      `Address: ${order.address}`,
      `Quantity: ${order.quantity} litres`,
      `Gmail: ${order.gmail}`,
      '',
      'Please confirm availability and next steps.',
    ].join('\n');
    const href = `mailto:omghuge1529@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const whatsappMessage = [
      'Hello OM SUBHASH GHUGE,',
      '',
      'I would like to place an order for soya milk.',
      `Name: ${order.name}`,
      `Phone: ${order.phone}`,
      `Address: ${order.address}`,
      `Quantity: ${order.quantity} litres`,
      `Gmail: ${order.gmail}`,
    ].join('\n');
    const whatsapp = `https://wa.me/919309040106?text=${encodeURIComponent(whatsappMessage)}`;
    setMailHref(href);
    setWhatsappHref(whatsapp);
    setSubmitted(true);
  };

  return (
    <section id="order" className="section-pad bg-[#d6cebb]">
      <div className="mx-auto max-w-6xl">
        <div className="grid overflow-hidden rounded-3xl bg-[#efe6d5] shadow-[var(--shadow-md)] lg:grid-cols-[.75fr_1.25fr]">
          <div className="relative overflow-hidden bg-[#8d482d] p-7 text-[#fff5e7] sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-[#df9b60]/40" />
            <div className="pointer-events-none absolute -bottom-10 -right-6 h-44 w-44 rounded-full border border-[#df9b60]/30" />
            <div className="eyebrow mb-7 text-[#f3c495]">Small batch, direct line</div>
            <h2 className="serif max-w-sm text-5xl leading-[.93] tracking-[-.05em] sm:text-6xl">Bring the field into the conversation.</h2>
            <p className="mt-7 max-w-sm text-sm leading-6 text-[#f3d8bd]">Tell Subhash what you need. Your details become an email draft, ready for a real person in Maledumala to answer.</p>
            <div className="absolute bottom-8 left-7 right-7 flex items-center gap-3 sm:left-10 sm:right-10 lg:left-12 lg:right-12"><div className="h-px flex-1 bg-[#e1ad7d]/60" /><span className="mono text-[10px] text-[#f3c495]">DIRECT / LOCAL / MEASURED</span></div>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            {!submitted ? (
              <div>
                <div className="mb-8 flex items-start justify-between gap-5"><div><div className="eyebrow mb-3 text-[#ba5535]">Order request</div><h3 className="serif text-3xl text-[#193a2a]">Your field details</h3></div><div className="rounded-full bg-[#dbe7bd] px-3 py-2 text-xs font-bold text-[#193a2a]">No account needed</div></div>
                <OrderPanel order={order} setOrder={setOrder} onSubmit={submit} error={error} />
              </div>
            ) : (
              <div data-testid="status-order-confirmation" className="flex min-h-[28rem] flex-col justify-center">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#dbe7bd] text-[#193a2a]"><Check size={27} strokeWidth={2} /></div>
                <div className="eyebrow mb-3 text-[#ba5535]">Order request prepared</div>
                <h3 className="serif max-w-lg text-5xl leading-[.95] tracking-[-.05em] text-[#193a2a]">Your note is ready to leave the field.</h3>
                <p className="mt-5 max-w-lg text-sm leading-6 text-[#536052]">We prepared a message addressed to <strong>omghuge1529@gmail.com</strong>. Open your email app to send it and Subhash can confirm the next step.</p>
                <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 rounded-xl border border-[#d6cebb] bg-[#f4eddf] p-4 text-sm"><div><span className="eyebrow block text-[#74806f]">Litres</span><strong className="mt-1 block text-[#193a2a]">{order.quantity}</strong></div><div><span className="eyebrow block text-[#74806f]">Prepared for</span><strong className="mt-1 block truncate text-[#193a2a]">{order.name}</strong></div></div>
                 <div className="mt-7 flex flex-wrap gap-3"><a href={mailHref} data-testid="link-open-mail" className="order-button rounded-full bg-[#193a2a] px-5 py-3 text-sm font-bold text-[#f4eddf]">Open email app <Mail className="ml-2 inline" size={15} /></a><a href={whatsappHref} target="_blank" rel="noreferrer" data-testid="link-open-whatsapp" className="order-button rounded-full bg-[#2f8f57] px-5 py-3 text-sm font-bold text-white">WhatsApp message <MessageCircle className="ml-2 inline" size={15} /></a><button onClick={() => { setSubmitted(false); setError(''); }} data-testid="button-edit-order" className="rounded-full border border-[#bfb5a1] px-5 py-3 text-sm font-semibold text-[#193a2a]">Edit details <RotateCcw className="ml-2 inline" size={15} /></button></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function OwnerFooter({ onOrder }: { onOrder: () => void }) {
  return (
    <footer id="owner" className="bg-[#193a2a] px-5 pb-8 pt-16 text-[#f4eddf] lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 border-b border-[#49614d] pb-14 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div><div className="eyebrow mb-6 text-[#df9b60]">The person behind the can</div><h2 className="serif max-w-xl text-5xl leading-[.92] tracking-[-.05em] sm:text-6xl">Made by a grower’s neighbor, not a distant label.</h2><button onClick={onOrder} data-testid="button-footer-order" className="order-button mt-8 rounded-full bg-[#df9b60] px-5 py-3 text-sm font-bold text-[#193a2a]">Start an order <ArrowRight className="ml-2 inline" size={15} /></button></div>
          <div><div className="eyebrow mb-5 text-[#a8b6a4]">Owner</div><p data-testid="text-owner-name" className="serif text-2xl">OM SUBHASH GHUGE</p><p className="mt-3 text-sm leading-6 text-[#c3ccb8]">A local producer keeping the process close to the people and fields that use it.</p></div>
          <div><div className="eyebrow mb-5 text-[#a8b6a4]">Find the line</div><a href="tel:9309040106" data-testid="link-owner-phone" className="focus-ring mb-3 flex items-center gap-3 text-sm hover:text-[#df9b60]"><Phone size={16} />9309040106</a><p data-testid="text-owner-address" className="flex items-start gap-3 text-sm leading-6 text-[#c3ccb8]"><MapPin className="mt-1 shrink-0" size={16} />MALEDUMALA,<br />VANI</p><a href="mailto:omghuge1529@gmail.com" data-testid="link-owner-email" className="mt-4 flex items-center gap-3 text-sm text-[#c3ccb8] hover:text-[#df9b60]"><Mail size={16} />omghuge1529@gmail.com</a></div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-[#a8b6a4] sm:flex-row"><span className="mono text-[10px] tracking-[.12em]">GHUGE SOYA MILK PVT · MALedumala / VANI</span><a href="#top" data-testid="link-back-top" className="flex items-center gap-2 text-xs hover:text-[#f4eddf]">Back to top <ArrowDownRight size={14} className="-rotate-135" /></a></div>
      </div>
    </footer>
  );
}

function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [orderOpen, setOrderOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  const openOrder = () => {
    setOrderOpen(true);
    window.setTimeout(() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 20);
  };

  return (
    <div className="grain min-h-[100dvh]">
      {showIntro && <IntroScreen onSkip={() => setShowIntro(false)} />}
      <Header onOrder={openOrder} />
      <main>
        <Hero onOrder={openOrder} />
        <section id="why" className="section-pad bg-[#f4eddf]">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div><div className="eyebrow mb-6 text-[#ba5535]">Why this input</div><h2 className="serif max-w-md text-5xl leading-[.94] tracking-[-.05em] text-[#193a2a]">A known place. A known process. <span className="text-[#ba5535]">A closer loop.</span></h2></div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="border-t-2 border-[#193a2a] pt-5"><div className="mono text-[10px] text-[#ba5535]">FIELD PROXIMITY</div><p className="mt-4 text-lg leading-7 text-[#193a2a]">Made in Maledumala, Vani — close enough to ask questions and notice what your soil is telling you.</p></div>
              <div className="border-t-2 border-[#ba5535] pt-5"><div className="mono text-[10px] text-[#ba5535]">PROCESS VISIBILITY</div><p className="mt-4 text-lg leading-7 text-[#193a2a]">Six visible steps turn an unfamiliar input into something you can understand before you trial it.</p></div>
              <div className="border-t-2 border-[#e6c67b] pt-5 sm:col-span-2"><div className="flex flex-wrap items-center justify-between gap-5"><p className="serif max-w-2xl text-3xl leading-tight text-[#193a2a]">For the vineyard row. For the tomato bed. For a smaller, more attentive loop.</p><span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e6c67b] text-[#193a2a]"><ArrowDownRight size={22} /></span></div></div>
            </div>
          </div>
        </section>
        <ProcessSection />
        <CropSection />
        <UseNote />
        <OrderSection />
      </main>
      <OwnerFooter onOrder={openOrder} />
      {orderOpen && <button onClick={() => setOrderOpen(false)} data-testid="button-order-status" className="fixed bottom-5 right-5 z-20 rounded-full bg-[#193a2a] px-4 py-3 text-xs font-bold text-[#f4eddf] shadow-[var(--shadow-md)]">Order section open <Check className="ml-2 inline" size={14} /></button>}
    </div>
  );
}

function App() {
  return <Home />;
}

export default App;
