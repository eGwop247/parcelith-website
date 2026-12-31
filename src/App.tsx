import EmailPopup from "./EmailPopup";
import { ParcelithChat } from './ParcelithChat';
import { FormEvent, useEffect, useRef, useState } from 'react';
import parcelithMark from './assets/parcelith-mark.webp'
import processLand from './assets/process-01-land.webp'
import processReview from './assets/process-02-review.webp'
import processBuild from './assets/process-03-build.webp'
import processFinish from './assets/process-04-finish.webp';
type PageRoute =
  | '/'
  | '/sell-land'
  | '/builders'
  | '/about'
  | '/privacy-policy'
  | '/terms-of-service';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/sell-land',
  '/builders',
  '/about',
  '/privacy-policy',
  '/terms-of-service',
];

function getCurrentRoute(): PageRoute {
  const clean = window.location.pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(clean as PageRoute) ? (clean as PageRoute) : '/';
}

const processSlides = [
  { image: processLand, stage: '01', label: '', title: 'Buildable lots' },
  { image: '/Staked infill lot.jpeg', stage: '02', label: '', title: 'Site assembly & mapping' },
  { image: processReview, stage: '03', label: '', title: 'Due diligence' },
  { image: '/Architectural plans.jpeg', stage: '04', label: '', title: 'Site plans & permitting' },
  { image: processBuild, stage: '05', label: '', title: 'Modern builds' },
  { image: '/Daytime completed townhomes.jpeg', stage: '06', label: '', title: 'Exterior facade & streetscape' },
  { image: processFinish, stage: '07', label: '', title: 'In-demand homes' },
  { image: '/Occupied twilight townhomes.jpeg', stage: '08', label: '', title: 'Thriving neighborhoods' },
];

const landownerSlides = [
  { image: '/download (1).jpeg', stage: '01', label: '', title: 'Clean cash for inherited land' },
  { image: '/download (2).jpeg', stage: '02', label: '', title: 'Zero cleanup, listing, or upkeep' },
  { image: '/download (3).jpeg', stage: '03', label: '', title: 'Delinquent balances resolved at closing' },
  { image: '/download (5).jpeg', stage: '04', label: '', title: 'Preventing mounting municipal fines' },
  { image: '/download (9).jpeg', stage: '05', label: '', title: 'Convenient closing from any location' },
  { image: '/download (10).jpeg', stage: '06', label: '', title: 'In-person or mobile notary coordination' },
  { image: '/download (11).jpeg', stage: '07', label: '', title: 'Exit stalled projects cleanly' },
  { image: '/download (12).jpeg', stage: '08', label: '', title: 'Eliminating ongoing taxes & HOA dues' },
];

const Arrow = ({ down = false }: { down?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={down ? 'M6 9l6 6 6-6' : 'M5 12h14m-5-5 5 5-5 5'} />
  </svg>
)

const MiniIcon = ({ type }: { type: 'owner' | 'builder' | 'review' | 'offer' | 'close' }) => {
  const paths = {
    owner: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15M15 6v15" /><circle cx="15" cy="10" r="2" /></>,
    builder: <><path d="m3 11 9-7 9 7" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    review: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5M8 11l2 2 4-5" /></>,
    offer: <><path d="M3 7h18v12H3z" /><path d="M7 11h.01M17 15h.01M12 9c-2 0-3 1-3 3s1 3 3 3 3-1 3-3-1-3-3-3Z" /></>,
    close: <><path d="M5 4h14v16H5z" /><path d="M8 9h8M8 13h5M9 4V2M15 4V2" /></>,
  }
  return <svg className="mini-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>
}

const Logo = () => (
  <a className="logo" href="#top" aria-label="Parcelith Capital Group home">
    <img src={parcelithMark} alt="" />
    <span className="logo-text">
      <strong>PARCELITH CAPITAL GROUP<sup>℠</sup></strong>
      <small>WE FIND THE LAND. BUILDERS CREATE THE FUTURE.</small>
    </span>
  </a>
)
function FitInHeading({ animateW }: { animateW: boolean }) {
  const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    const syncLang = () => {
      const htmlLang = document.documentElement.lang?.toLowerCase() || '';
      const isEs =
        document.cookie.includes('googtrans=/en/es') ||
        htmlLang.startsWith('es');
      setLang(isEs ? 'es' : 'en');
    };

    syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });
    const timer = window.setInterval(syncLang, 400);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const renderAnimatedText = (text: string) =>
    Array.from(text).map((char, idx) => {
      if (char === ' ') return ' ';
      const tx = Math.round((Math.random() - 0.5) * 90);
      const ty = Math.round((Math.random() - 0.5) * 80);
      const rot = Math.round((Math.random() - 0.5) * 70);
      const sc = (0.65 + Math.random() * 0.6).toFixed(2);
      const delay = (Math.random() * 1.4).toFixed(2);
      const dur = (3.0 + Math.random() * 1.2).toFixed(2);
      return (
      <span
          key={`${lang}-${idx}`}
          className={animateW ? 'fit-in-char' : undefined}
          style={
            animateW
              ? ({
                  '--tx': `${tx}px`,
                  '--ty': `${ty}px`,
                  '--rot': `${rot}deg`,
                  '--sc': sc,
                  '--delay': `${delay}s`,
                  '--dur': `${dur}s`,
                } as React.CSSProperties)
              : { opacity: 0 }
          }
        >
          {char}
        </span>
      );
    });

  return lang === 'es' ? (
    <h2 className="notranslate">
      {renderAnimatedText('¿Dónde ')}
      <em>{renderAnimatedText('encajas?')}</em>
    </h2>
  ) : (
    <h2 className="notranslate">
      {renderAnimatedText('Where do you ')}
      <em>{renderAnimatedText('fit in?')}</em>
    </h2>
  );
}

function AnimatedTitle({
  enMain,
  enEm,
  esMain,
  esEm,
  inlineEm = false,
}: {
  enMain: string;
  enEm: string;
  esMain: string;
  esEm: string;
  inlineEm?: boolean;
}) {

  const [animate, setAnimate] = useState(false);
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const syncLang = () => {
      const htmlLang = document.documentElement.lang?.toLowerCase() || '';
      const isEs =
        document.cookie.includes('googtrans=/en/es') ||
        htmlLang.startsWith('es');
      setLang(isEs ? 'es' : 'en');
    };

    syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });
    const timer = window.setInterval(syncLang, 400);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const renderAnimatedText = (text: string) =>
    text.split(' ').map((word, wIdx, arr) => (
      <span
        key={`${lang}-w-${wIdx}`}
        style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
      >
        {Array.from(word).map((char, cIdx) => {
          const tx = Math.round((Math.random() - 0.5) * 90);
          const ty = Math.round((Math.random() - 0.5) * 80);
          const rot = Math.round((Math.random() - 0.5) * 70);
          const sc = (0.65 + Math.random() * 0.6).toFixed(2);
          const delay = (Math.random() * 1.4).toFixed(2);
          const dur = (3.0 + Math.random() * 1.2).toFixed(2);
          return (
            <span
              key={`${lang}-${wIdx}-${cIdx}`}
              className={animate ? 'fit-in-char' : undefined}
              style={
                animate
                  ? ({
                      '--tx': `${tx}px`,
                      '--ty': `${ty}px`,
                      '--rot': `${rot}deg`,
                      '--sc': sc,
                      '--delay': `${delay}s`,
                      '--dur': `${dur}s`,
                    } as React.CSSProperties)
                  : { opacity: 0 }
              }
            >
              {char}
            </span>
          );
        })}
        {wIdx < arr.length - 1 ? '\u00A0' : ''}
      </span>
    ));

  return lang === 'es' ? (
    <h2 ref={ref} className="notranslate">
      {renderAnimatedText(esMain)}
      {inlineEm ? '\u00A0' : <br />}
      <em>{renderAnimatedText(esEm)}</em>
    </h2>
  ) : (
    <h2 ref={ref} className="notranslate">
      {renderAnimatedText(enMain)}
      {inlineEm ? '\u00A0' : <br />}
      <em>{renderAnimatedText(enEm)}</em>
    </h2>
  );

}

function ConstructionTitle() {
  const [phase, setPhase] = useState<'idle' | 'building' | 'done'>('idle');
  const [inView, setInView] = useState(false);
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const syncLang = () => {
      const htmlLang = document.documentElement.lang?.toLowerCase() || '';
      const isEs =
        document.cookie.includes('googtrans=/en/es') ||
        htmlLang.startsWith('es');
      setLang(isEs ? 'es' : 'en');
    };

    syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });
    const timer = window.setInterval(syncLang, 400);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
    }, [lang]);

  useEffect(() => {
    if (!inView) return;
    setPhase('idle');
    const startTimer = setTimeout(() => setPhase('building'), 100);
    const doneTimer = setTimeout(() => setPhase('done'), 4600);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(doneTimer);
    };
  }, [inView, lang]);

  const renderBricks = (text: string, offset = 0) =>
    text.split(' ').map((word, wIdx, arr) => (
      <span key={wIdx} className="word-block">
        {word.split('').map((char, cIdx) => (
          <span
            key={cIdx}
            className="char-brick"
            style={{ animationDelay: `${0.45 + (offset + wIdx * 3 + cIdx) * 0.08}s` }}
          >
            {char}
          </span>
        ))}
        {wIdx < arr.length - 1 ? '\u00A0' : ''}
      </span>
    ));

     return (
    <h2
      key={lang}
      ref={ref}
      className={`notranslate construction-title phase-${phase}`}
      translate="no"
      aria-label={
        lang === 'es'
          ? 'Cuéntanos qué estás buscando.'
          : "Tell us what you're looking for."
      }
    >
      <span className="crew-stage" aria-hidden="true">
        <svg className="crew-crane" viewBox="0 0 120 70" fill="none">
          <rect x="8" y="4" width="6" height="62" rx="1" fill="#d97706" />
          <rect x="4" y="62" width="14" height="5" rx="1" fill="#374151" />
          <rect x="6" y="8" width="106" height="5" rx="1" fill="#f59e0b" />
          <path d="M14 13 L34 26 M14 26 L34 13" stroke="#b45309" strokeWidth="2" />
          <line className="crane-cable" x1="88" y1="13" x2="88" y2="44" stroke="#4b5563" strokeWidth="2" />
          <path className="crane-hook" d="M84 44 h8 l-2 6 a3 3 0 1 1 -4 0 z" fill="#1f2937" />
        </svg>

        <svg className="crew-worker worker-left" viewBox="0 0 48 56" fill="none">
          <path d="M15 15 a9 8 0 0 1 18 0 z" fill="#facc15" />
          <rect x="12" y="14" width="24" height="3" rx="1.5" fill="#eab308" />
          <circle cx="24" cy="21" r="5" fill="#d1a377" />
          <rect x="16" y="27" width="16" height="15" rx="3" fill="#f97316" />
          <rect x="19" y="27" width="2.5" height="15" fill="#fef08a" />
          <rect x="26.5" y="27" width="2.5" height="15" fill="#fef08a" />
          <path d="M16 30 L9 22" stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 30 L39 22" stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="20" y1="42" x2="18" y2="54" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
          <line x1="28" y1="42" x2="30" y2="54" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        </svg>

        <svg className="crew-worker worker-right" viewBox="0 0 56 56" fill="none">
          <path d="M19 15 a9 8 0 0 1 18 0 z" fill="#facc15" />
          <rect x="16" y="14" width="24" height="3" rx="1.5" fill="#eab308" />
          <circle cx="28" cy="21" r="5" fill="#d1a377" />
          <rect x="20" y="27" width="16" height="15" rx="3" fill="#f97316" />
          <rect x="23" y="27" width="2.5" height="15" fill="#fef08a" />
          <rect x="30.5" y="27" width="2.5" height="15" fill="#fef08a" />
          <path d="M20 31 L10 27" stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
          <g className="weld-sparks">
            <circle cx="6" cy="23" r="1.8" fill="#fde047" />
            <circle cx="3" cy="28" r="1.5" fill="#fb923c" />
            <circle cx="7" cy="32" r="1.6" fill="#fef08a" />
            <line x1="8" y1="26" x2="2" y2="21" stroke="#facc15" strokeWidth="1.5" />
            <line x1="8" y1="28" x2="2" y2="33" stroke="#fb923c" strokeWidth="1.5" />
          </g>
          <line x1="24" y1="42" x2="22" y2="54" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
          <line x1="32" y1="42" x2="34" y2="54" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>

      <span className="scaffold-line top-beam" aria-hidden="true" />
      {lang === 'es' ? (
        <>
          {renderBricks('Cuéntanos qué', 0)}
          <br />
          {renderBricks('estás ', 10)}
          <em>{renderBricks('buscando.', 15)}</em>

        </>
      ) : (
        <>
          {renderBricks('Tell us what', 0)}
          <br />
          {renderBricks("you're ", 10)}
          <em>{renderBricks('looking for.', 15)}</em>
        </>
      )}
      <span className="scaffold-line bottom-beam" aria-hidden="true" />
    </h2>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false); const [animateW, setAnimateW] = useState(false);
  const builderHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const [builderVisible, setBuilderVisible] = useState(false);
  const [showBuyBoxUpload, setShowBuyBoxUpload] = useState(false);
  const [route, setRoute] = useState<PageRoute>(() => getCurrentRoute());
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [isSpanish, setIsSpanish] = useState(false);

  useEffect(() => {
    const checkLang = () => {
      const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      const activeBtn = document.querySelector('.gtranslate_wrapper a.gt-current-lang');
      const es =
        combo?.value === 'es' ||
        activeBtn?.textContent?.trim().toLowerCase() === 'es' ||
        document.documentElement.lang === 'es' ||
        document.cookie.includes('googtrans=/en/es');
      setIsSpanish((prev) => (prev !== Boolean(es) ? Boolean(es) : prev));
    };
    checkLang();
    const interval = setInterval(checkLang, 250);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onPopState = () => setRoute(getCurrentRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: PageRoute) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(to);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = builderHeadingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBuilderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [route]);

  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(() => {
    if (window.location.pathname === "/privacy-policy") return "privacy";
    if (window.location.pathname === "/terms" || window.location.pathname === "/terms-of-service") return "terms";
    return null;
  });
const closeLegalModal = () => {
  const savedScrollY = window.scrollY;
  setLegalModal(null);
  if (
    window.location.pathname === '/privacy-policy' ||
    window.location.pathname === '/terms' ||
    window.location.pathname === '/terms-of-service'
  ) {
    window.history.replaceState({}, '', '/');
  }
  requestAnimationFrame(() => {
    window.scrollTo(0, savedScrollY);
  });
};

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const scrollTarget = params.get('scroll');
  if (scrollTarget === 'contact') {
    window.history.replaceState({}, '', window.location.pathname);
    setTimeout(() => {
      const target = document.getElementById('contact') || document.querySelector('footer');
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  } else if (scrollTarget === 'legal' || scrollTarget === 'faq') {
    window.history.replaceState({}, '', window.location.pathname);
    setTimeout(() => {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  }
}, []);

useEffect(() => {
  const el = document.getElementById('landowners');
  if (!el) return;
  const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAnimateW(true); obs.disconnect(); } }, { threshold: 0.2 });
  obs.observe(el);
  return () => obs.disconnect();
}, []);

  const [landownerSubmitted, setLandownerSubmitted] = useState(false)
  const [landownerSubmitting, setLandownerSubmitting] = useState(false)
  const [builderSubmitted, setBuilderSubmitted] = useState(false)
  const [builderSubmitting, setBuilderSubmitting] = useState(false)
  const [buyBoxFileName, setBuyBoxFileName] = useState<string>('')
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [landownerSmsConsent, setLandownerSmsConsent] = useState(false);
  const [landownerPromoSmsConsent, setLandownerPromoSmsConsent] = useState(false);
  const [landownerTermsAccepted, setLandownerTermsAccepted] = useState(false);
  const [builderSmsConsent, setBuilderSmsConsent] = useState(false);
  const [builderTermsAccepted, setBuilderTermsAccepted] = useState(false);
    const [lang, setLang] = useState<'en' | 'es'>('en');

  useEffect(() => {
    const syncLang = () => {
      const htmlLang = document.documentElement.lang?.toLowerCase() || '';
      const isEs =
        document.cookie.includes('googtrans=/en/es') ||
        htmlLang.startsWith('es');
      setLang(isEs ? 'es' : 'en');
    };

    syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang', 'class'],
    });
    const timer = window.setInterval(syncLang, 400);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % processSlides.length),
      7500,
    )
    return () => window.clearInterval(timer)
  }, [])
    const A2P_LOG_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyOw7lGlhqSQvaUGHMw0OKeCQfupJlyVEt1KNvzJqKwJ_62_O28yZ89lFDKSXCfmHMzqA/exec';
    const submitLandowner = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
          if (honeypot.trim() !== '' || Date.now() - formLoadedAt < 2000) return;
    if (landownerSubmitting) return
    setLandownerSubmitting(true)

    const form = event.currentTarget
    const getVal = (id: string) =>
      (form.querySelector(`#${id}`) as HTMLInputElement | HTMLTextAreaElement | null)?.value || ''

    const payload = {
      formType: 'landowner',
      firstName: getVal('first-name'),
      lastName: getVal('last-name'),
      email: getVal('email'),
      phone: getVal('phone'),
      property: getVal('property'),
      market: getVal('market'),
      details: getVal('details'),
    }

   try {
      const requests = [
          fetch('https://script.google.com/macros/s/AKfycby_g66cGe5ulnNiKMUJM6uCcHRJ6XDeO5WD9wwGTv4HZi28O_mjhCTR7V01aRpHBzuQ/exec', {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }),
      ];

      if (payload.phone.trim()) {
        requests.push(
          fetch(A2P_LOG_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              record_type: 'OPT_IN',
              phone_e164: payload.phone,
              contact_id: payload.email,
              form_or_source: 'Confidential Parcel Review',
              sms_checkbox_checked: landownerSmsConsent,
              promo_sms_checkbox_checked: landownerPromoSmsConsent,
              disclosure_version_id: 'DISC-V1.3',
              disclosure_text_snapshot:
                'Non-marketing: I agree to receive non-marketing SMS/text messages from Parcelith Capital Group LLC regarding my parcel submission, desktop site review, and acquisition offer updates. | Promotional: I agree to receive promotional SMS/text messages from Parcelith Capital Group LLC regarding future land acquisition programs, market updates, and follow-up offers. Message frequency varies. Message & data rates may apply. Reply STOP to opt out or HELP for help.',
            }),
               
          })
  );
}

      await Promise.all(requests);
      setLandownerSubmitted(true)

            if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'form',
          event_label: 'landowner_inquiry'
        })
      }

    } catch (error) {
      console.error('Landowner form submission error:', error)
      setLandownerSubmitting(false)
    }
  }


   const submitBuilder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
         if (honeypot.trim() !== '' || Date.now() - formLoadedAt < 2000) return;
    if (builderSubmitting) return
setBuilderSubmitting(true)
 
    const form = event.currentTarget

    const getVal = (id: string) =>
      (form.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement | null)?.value || ''

    const fileInput = form.querySelector('#buy-box') as HTMLInputElement | null
    const file = fileInput?.files ? fileInput.files[0] : undefined

    let fileBase64 = ''
    let fileName = ''
    let fileMimeType = ''


    if (file) {
      fileBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve((reader.result as string).split(',')[1])
        reader.onerror = (err) => reject(err)
      })
      fileName = `${getVal('firm') || 'Builder'}_${file.name}`
      fileMimeType = file.type
    }

    const payload = {
      companyName: getVal('firm'),
      contactName: getVal('builder-name'),
      workEmail: getVal('builder-email'),
      directPhone: getVal('builder-phone'),
      targetMarkets: getVal('markets'),
      productType: getVal('product'),
      priceAndVolume: getVal('volume'),
      fileBase64,
      fileName,
      fileMimeType,
    }

    try {
      const requests = [
        fetch('https://script.google.com/macros/s/AKfycby_g66cGe5ulnNiKMUJM6uCcHRJ6XDeO5WD9wwGTv4HZi28O_mjhCTR7V01aRpHBzuQ/exec', {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }),
      ];

      if (payload.directPhone.trim()) {
        requests.push(
          fetch(A2P_LOG_WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              record_type: 'OPT_IN',
              phone_e164: payload.directPhone,
              contact_id: payload.workEmail,
              form_or_source: 'Builder & Buyer Onboarding',
              sms_checkbox_checked: builderSmsConsent,
disclosure_version_id: 'DISC-V1.2',
disclosure_text_snapshot:
        'I agree to receive SMS/text alerts from Parcelith Capital Group LLC regarding matching land deals and direct-to-owner acquisition opportunities. ' +
        'Message frequency varies. Message & data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.'
            }),
          })
        );
      }

      await Promise.all(requests);
      setBuilderSubmitted(true)

           if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'form',
          event_label: 'builder_inquiry'
        })
      }
 
    } catch (error) {
      console.error('Builder form submission error:', error)
      setBuilderSubmitting(false)
    }
  }

        return (
    <div id="top">
      <style>{`
        .form-footer-stacked {
          display: grid !important;
          grid-template-columns: minmax(0, 1fr) !important;
          grid-column: 1 / -1 !important;
          width: 100% !important;
          gap: 0.75rem !important;
        }
        .form-footer-stacked > label {
          display: flex !important;
          width: 100% !important;
          max-width: 100% !important;
          margin-bottom: 0.5rem !important;
        }
        .form-footer-stacked > button {
          display: inline-flex !important;
          width: auto !important;
          justify-self: start !important;
          margin-top: 0.25rem !important;
        }
      `}</style>

      <header className="site-header">

<button
  type="button"
  className="notranslate nav-link-btn"
  aria-label="Parcelith Capital Group Home"
  onClick={() => {
    window.location.href = '/';
  }}
>
  <Logo />
</button>
        
              <nav className={menuOpen ? 'nav open notranslate' : 'nav notranslate'} translate="no" aria-label="Main navigation">
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = '/';
                  }}
                >
                  {isSpanish ? 'Inicio' : 'Home'}
                </button>
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = '/sell-land';
                  }}
                >
                  {isSpanish ? 'Propietarios' : 'For Landowners'}
                </button>
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = '/builders';
                  }}
                >
                  {isSpanish ? 'Constructores' : 'For Builders'}
                </button>
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = '/about';
                  }}
                >
                  {isSpanish ? 'Nosotros' : 'About'}
                </button>
                <button
                  type="button"
                  className="nav-link-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = `${window.location.pathname}?scroll=contact`;
                  }}
                >
                  {isSpanish ? 'Contacto' : 'Contact'}
                </button>

                {route === '/builders' ? (
                  <button
                    type="button"
                    className="pill-cta-btn-header"
                    onClick={() => {
                      setMenuOpen(false);
                      window.location.hash = 'builder-form';
                      window.location.reload();
                    }}
                  >
                    <span>{isSpanish ? 'Enviar Criterios' : 'Submit Buy Box'}</span>
                    <span className="pill-cta-icon">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="pill-cta-btn-header"
                    onClick={() => {
                      setMenuOpen(false);
                      window.location.href = '/sell-land';
                    }}
                  >
                    <span>{isSpanish ? 'Oferta en Efectivo' : 'Get A Cash Offer'}</span>
                    <span className="pill-cta-icon">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                )}
                <div className="gtranslate_wrapper desktop-gt notranslate" translate="no" />
              </nav>

              <div className="gtranslate_wrapper mobile-gt notranslate" translate="no" />
              <button
                className={menuOpen ? 'menu-button active' : 'menu-button'}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
              >
                <span /><span />
              </button>
            </header>
 
      <main>
              {route === '/' && (
      <>
        <div className="home-fold">
          <section className="hero">
            <div className="hero-image" />
            <div className="hero-grid" aria-hidden="true" />
            <div className="survey-shape" aria-hidden="true"><i /><i /><i /><i /></div>
            <div className="hero-content">
              <p className="eyebrow light"><span /> Nationwide land acquisition</p>
              <h1>Direct land acquisitions,<br /><em>built for what comes next.</em></h1>
              <p className="hero-copy">We acquire direct-to-owner land parcels and prepare build-ready infill sites for residential builders.</p>

            <div className="hero-actions">

<button
  type="button"
className="button button-primary"
  onClick={() => navigate('/sell-land')}
>
  <span>Get a cash offer</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

<button
  type="button"
className="button button-ghost"
  onClick={() => navigate('/builders')}
>
  <span>Join the Buyers List</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>
              
            </div>
            <p className="hero-note">No seller commissions / fees · No obligation · Direct communication</p>
          </div>
          
        </section>

        <section className="trust-bar" aria-label="Service highlights">
          <div><strong>48 hr</strong><span>Initial desktop review</span></div>
          <div><strong>$0</strong><span>Seller commissions / fees</span></div>
          <div><strong>As-Is</strong><span>Any parcel condition</span></div>
          <div><strong>Direct-Source</strong><span>Pre-vetted deal flow</span></div>
        </section>
      </div>

      <section className="pathways section-pad" id="landowners">
        <div className="section-heading">
          <div>

              <p className="eyebrow"><span /> One firm, two clear paths</p>
 <FitInHeading animateW={animateW} />

            </div>
            <p>Whether you own an underused parcel or need your next build site, our team helps move land from possibility to a clear next step.</p>
          </div>
          <div className="path-grid">
            <article className="path-card owner-card">
              <div className="card-number">01</div>
              <MiniIcon type="owner" />
              <p className="card-kicker">For property owners</p>
              <h3>Turn your land into a straightforward sale.</h3>
              <p>Receive a direct, no-obligation evaluation without listing delays, signage, or broker commissions.</p>
              <ul>
                <li>As-is purchase with zero realtor commissions</li>
                <li>Standard title &amp; closing costs covered</li>
                <li>Flexible closing timelines &amp; one point of contact</li>
              </ul>
              
<button
  type="button"
  className="pill-cta-btn-dark"
  onClick={() => navigate('/sell-land')}
>
  <span>Get a Cash Offer</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

            </article>
            <article className="path-card builder-card" id="builders">
              <div className="card-number">02</div>
              <MiniIcon type="builder" />
              <p className="card-kicker">For builders & development partners</p>
              <h3>Access sites that match how you build.</h3><p>Share your buy box and receive relevant direct-to-owner opportunities screened against practical development criteria.</p>
              <ul>
                <li>Buy-box matched deal flow</li>
                <li>Pre-screened for buildability and utility access</li>
                <li>Clear disposition terms</li>
              </ul>

                <button
                  type="button"
                  className="pill-cta-btn"
                  onClick={() => navigate('/builders')}
                >
                  <span>Submit your buy box</span>
                  <span className="pill-cta-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>

            </article>
          </div>

        </section>
                  </>
      )}

      {route === '/sell-land' && (
        <>
<section className="seller-situations section-pad" id="situations">

        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Common seller situations</p>
<AnimatedTitle
              enMain="Sell your unwanted land,"
              enEm="hassle-free."
              esMain="Venda su terreno no deseado"
              esEm="sin complicaciones."
/>

          </div>
          <p>
            Whether you inherited vacant acreage or want to offload a lot with back taxes, Parcelith Capital Group LLC handles the due diligence and title coordination.
          </p>
        </div>

        <div className="situations-grid">
          <article className="path-card">
            <div className="card-number">01</div>
            <p className="card-kicker">Estate &amp; probate</p>
            <h3>Inherited or Unwanted Land</h3>
            <p>
              Convert a parcel you never plan to use or build on into cash without managing long-distance upkeep.
            </p>
          </article>

          <article className="path-card">
            <div className="card-number">02</div>
            <p className="card-kicker">Delinquent balances</p>
            <h3>Back Taxes &amp; Code Liens</h3>
            <p>
              Avoid tax deed auctions and mounting municipal fines—eligible balances are settled directly out of closing proceeds.
            </p>
          </article>

          <article className="path-card">
            <div className="card-number">03</div>
            <p className="card-kicker">Remote closing</p>
            <h3>Out-of-State Ownership</h3>
            <p>
              Sell from anywhere in the country with mobile notary coordination and digital closing documents.
            </p>
          </article>

          <article className="path-card">
            <div className="card-number">04</div>
            <p className="card-kicker">Holding costs</p>
            <h3>Stalled Plans or Tired of Holding</h3>
            <p>
              Eliminate ongoing property taxes, HOA dues, and liability on vacant infill lots you no longer want to carry.
            </p>
          </article>
        </div>

      </section>

        <section className="process section-pad" id="process">
          <div className="process-intro">
            <p className="eyebrow light"><span /> A clear route to closing</p>

<AnimatedTitle
  enMain="From parcel to"
  enEm="possibility."
  esMain="De un paquete a una"
  esEm="posibilidad."
/>

            <p>Our process is designed to surface important questions early and keep every party informed.</p>

          <div className="process-collage" style={{ marginTop: '28px' }}>
            <div className="collage-main">
              <img
                key={`landowner-${activeSlide % landownerSlides.length}`}
                src={landownerSlides[activeSlide % landownerSlides.length].image}
                alt={landownerSlides[activeSlide % landownerSlides.length].title}
              />
            </div>
            <div className="collage-caption">
<span>
  {landownerSlides[activeSlide % landownerSlides.length].label}
</span>
<strong>{landownerSlides[activeSlide % landownerSlides.length].title}</strong>
            </div>
          </div>
            
          </div>
          <div className="process-steps">
          {[
            ['01', 'review', 'Share the parcel', 'Send the property address or folio number. We review location, access, zoning, utilities, flood data, and recent comps.'],
            ['02', 'offer', 'Review clear terms', 'If the property fits our criteria, Parcelith Capital Group LLC sends a written, no-obligation offer with proposed price and timeline.'],
            ['03', 'offer', 'Choose your timeline', 'Review and sign digitally on a schedule that works for you—no open houses, prep work, or seller agent commissions.'],
            ['04', 'close', 'Close & get paid', 'A licensed local title company handles all paperwork, clears eligible liens or back taxes, and wires your proceeds.'],
          ].map(([number, icon, title, text]) => (

              <article className="process-step" key={number}>
                <span className="step-number">{number}</span>
                <MiniIcon type={icon as 'review' | 'offer' | 'close'} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      <section className="focus section-pad">
        <div className="corridors-wrapper">
          <div className="corridors-header">
            <p className="eyebrow"><span /> Active Acquisition Corridors</p>
            <AnimatedTitle
              enMain="Priority growth markets"
              enEm="across 46 U.S. states."
              esMain="Mercados prioritarios"
              esEm="en 46 estados de EE. UU."
            />
            <p>
              Parcelith Capital Group LLC actively evaluates residential infill lots, redevelopment sites, and small-scale acreage across high-demand U.S. housing corridors (excluding Illinois, Oklahoma, South Carolina, and Philadelphia).
            </p>
          </div>

          <div className="corridors-grid">
            <div className="corridor-card">
              <p className="corridor-tag">01 · Florida &amp; Southeast</p>
              <h4>High-Growth Sunbelt Infill</h4>
              <ul className="corridor-list">
                <li><strong>Florida:</strong> Fort Lauderdale, Orlando, Poinciana, Winter Park, Polk County, Indian Lake Estates, Tampa, Pasco County, Pinellas County, Inverness, Pine Ridge, Spring Hill, Citrus Springs, Royal Highlands, Sugar Mill Woods, Ocala, Palm Coast, Marion Oaks, Jacksonville, Daytona Park, Palm Bay, Sebastian, Vero Beach, Port St. John, Port St. Lucie, LaBelle, Cape Coral, Fort Myers, North Port, Deep Creek, Lehigh Acres, Port Charlotte</li>
                <li><strong>Georgia:</strong> Atlanta Metro, Savannah, Augusta</li>
                <li><strong>Carolinas &amp; TN:</strong> Charlotte, Raleigh-Durham, Nashville, Knoxville</li>
              </ul>
            </div>

                <div className="corridor-card">
                  <p className="corridor-tag">02 · Texas &amp; Southwest</p>
                  <h4>Expanding Metro &amp; Suburban Lots</h4>
                  <ul className="corridor-list">
                    <li><strong>Texas:</strong> Austin, Dallas-Fort Worth, Houston, San Antonio</li>
                    <li><strong>Arizona &amp; Mountain West:</strong> Phoenix Metro, Tucson, Boise, Salt Lake City</li>
                    <li><strong>Midwest &amp; Mid-Atlantic:</strong> Columbus, Indianapolis, Northern Virginia</li>
                  </ul>
                </div>

                <div className="corridor-card">
                  <p className="corridor-tag">03 · Nationwide Coverage</p>
                  <h4>46-State Acquisition Footprint</h4>
                  <p className="corridor-copy">
                    Own a buildable parcel outside our primary corridors? We evaluate infill lots and development tracts nationwide across <strong>46 U.S. states</strong>.
                  </p>
                  <p className="corridor-note">
                    *Parcelith Capital Group LLC does not operate in Illinois, Oklahoma, South Carolina, or Philadelphia.
                  </p>
                </div>
              </div>
            </div> 
 </section>         
  </>
)}

      {route === '/builders' && (
        <>

        <section className="diligence section-pad">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow"><span /> Initial site intelligence</p>
<AnimatedTitle
  enMain="Every site starts"
  enEm="with better questions."
  esMain="Cada sitio comienza"
  esEm="con mejores preguntas."
/>            
            </div>
          </div>
          <div className="diligence-grid">
            {[
              ['01', 'Zoning & yield', 'Use, setbacks, density, and lot coverage'],
              ['02', 'Access & frontage', 'Recorded access and right-of-way context'],
              ['03', 'Flood & environment', 'FEMA mapping and initial environmental screen'],
              ['04', 'Utility proximity', 'Available water, sewer, and power indicators'],
              ['05', 'Title & liens', 'Ownership, encumbrance, and municipal search'],
              ['06', 'Market context', 'Nearby land and new-construction activity'],
            ].map(([n, title, body]) => (
              <article key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
  
        <p className="builders-early-review-note">
          Our early review helps identify material issues before a site moves deeper into diligence. Final feasibility remains subject to buyer verification and municipal approval.
        </p>
      </section>
            
                  <section className="focus section-pad">
          <div className="focus-visual">
            <div className="process-collage">
              <div className="collage-main">
                <img key={`main-${activeSlide}`} src={processSlides[activeSlide].image} alt={`${processSlides[activeSlide].title} stage of land acquisition`} />
              </div>

              <div className="collage-caption">
<span>{processSlides[activeSlide].label}</span>
                <strong>{processSlides[activeSlide].title}</strong>
              </div>      
            </div>
          </div>
          <div className="focus-copy">
            <p className="eyebrow"><span /> National reach, site-specific review</p>

<AnimatedTitle
  enMain="Opportunity exists"
  enEm="across the map."
  esMain="La oportunidad existe"
  esEm="en todo el mapa."
/>

            <p>Parcelith evaluates land opportunities throughout the United States, applying a disciplined review to each property’s market, municipality, access, and development context.</p>
            <div className="focus-list">
              <div><span>01</span><p><strong>Infill residential lots</strong>Single-family and small-scale residential sites.</p></div>
              <div><span>02</span><p><strong>Redevelopment parcels</strong>Properties where the land may hold the greater value.</p></div>
              <div><span>03</span><p><strong>Acreage & assemblages</strong>Larger tracts and adjacent parcels with development potential.</p></div>
              </div>
            </div>

          </section>
        </>
)}

      {route === '/about' && (
        <>

        <section className="about section-pad" id="about">
          <div className="about-copy">
            <p className="eyebrow light"><span /> About Parcelith</p>
<AnimatedTitle
  enMain="Built around the"
  enEm="land itself."
  esMain="Construido en torno al"
  esEm="terreno mismo."
/>

        <p>Parcelith Capital Group LLC is a Fort Lauderdale-based land acquisition and advisory company. We work directly with owners, builders, and development partners to create a more disciplined path from underutilized parcels to development opportunity.</p>
<button
  type="button"
  className="pill-cta-btn"
  onClick={() => setIsPopupOpen(true)}
>
  <span>Start a conversation</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

          </div>
         <blockquote style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', alignSelf: 'center' }}> 
            
          <p>“Clear terms. Careful review. Built on integrity.”</p>
            <span>Our operating standard</span>
          </blockquote>
        </section>
        </>
      )}

      {route === '/sell-land' && (
        <>

        <section className="offer section-pad" id="offer">
          <div className="offer-copy">
            <p className="eyebrow"><span /> Confidential parcel review</p>
          <AnimatedTitle
            enMain="Let's take a look at"
            enEm="your land."
            esMain="Echemos un vistazo"
            esEm="a tu terreno."
          />

            <p>Enter your property address or parcel folio number below to receive a direct, no-obligation offer within 48 hours.</p>
            <p style={{ marginTop: '0.5rem', fontWeight: 500 }}>100% direct review — no call centers, no auto-dialers, and $0 seller commissions / fees.</p>

            <div className="contact-details">
  <button
    type="button"
    onClick={() => {
      window.location.href = 'tel:+19547999698';
    }}
  >
    (954) 799-9698
  </button>
  <button
    type="button"
    onClick={() => {
      window.location.href = 'mailto:acquisitions@parcelithcapitalgroup.com';
    }}
  >
    acquisitions@parcelithcapitalgroup.com
  </button>
</div>
      
          </div>
          {landownerSubmitted ? (
            <div className="success-card">
              <span>Submission prepared</span>
              <h3>Thank you for sharing your parcel.</h3>
              <p>Your property details have been logged with our acquisitions team for an initial desktop review.</p>
<a className="button button-dark" href="mailto:acquisitions@parcelithcapitalgroup.com">Email acquisitions <Arrow /></a>
            </div>
          ) : (
            <form onSubmit={submitLandowner}>
                                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                      <label htmlFor="landowner_company_url">Company Website</label>
                      <input
                        type="text"
                        id="landowner_company_url"
                        name="company_url"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

              <div className="field"><label htmlFor="first-name">First name *</label><input id="first-name" required placeholder="First name" /></div>
              <div className="field"><label htmlFor="last-name">Last name *</label><input id="last-name" required placeholder="Last name" /></div>
              <div className="field"><label htmlFor="email">Email address *</label><input id="email" type="email" required placeholder="you@email.com" /></div>
              <div className="field"><label htmlFor="phone">Phone number {(landownerSmsConsent || landownerPromoSmsConsent) ? '*' : '(OPTIONAL)'}</label><input id="phone" type="tel" required={landownerSmsConsent || landownerPromoSmsConsent} placeholder="(555) 555-5555" /></div>
              <div className="field full"><label htmlFor="property">Property address or parcel folio ID *</label><input id="property" required placeholder="Street address or county folio number" /></div>
              <div className="field full"><label htmlFor="market">City, county, and state *</label><input id="market" required placeholder="Example: Austin, Travis County, Texas" /></div>
              <div className="field full"><label htmlFor="details">Additional parcel details</label><textarea id="details" rows={3} placeholder="Tell us anything helpful about the parcel, ownership, or preferred timeline" /></div>
              <div className="form-footer-stacked" style={{ gridColumn: '1 / -1', width: '100%', display: 'grid', gridTemplateColumns: 'minimax(0, 1fr)', alignItems: 'flex-start', gap: '0.75rem', marginTop: '1.25rem' }}>
              {/* Checkbox 1A: Non-Marketing / Evaluation Updates */}
              <label
                style={{
                  gridColumn: '1 / -1',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '0.82rem',
                  lineHeight: '1.45',
                  cursor: 'pointer',
                  marginBottom: '10px',
                }}
              >
                <input
                  type="checkbox"
                  name="sms_consent"
                  checked={landownerSmsConsent}
                  onChange={(e) => setLandownerSmsConsent(e.target.checked)}
                  style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
                />
                <span>
                  I agree to receive non-marketing SMS/text messages from Parcelith Capital Group LLC regarding my parcel submission, desktop site review, and acquisition offer updates. Message frequency varies. Message &amp; data rates may apply. Reply STOP to opt out or HELP for help. View our{' '}

<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('privacy');
  }}
>
  Privacy Policy
</button>{' '}
and{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('terms');
  }}
>
  Terms of Service
</button>
                  .
                </span>
              </label>

              {/* Checkbox 1B: Promotional & Future Program Updates */}
              <label
                style={{
                  gridColumn: '1 / -1',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '0.82rem',
                  lineHeight: '1.45',
                  cursor: 'pointer',
                  marginBottom: '10px',
                }}
              >
                <input
                  type="checkbox"
                  name="promo_sms_consent"
                  checked={landownerPromoSmsConsent}
                  onChange={(e) => setLandownerPromoSmsConsent(e.target.checked)}
                  style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
                />
                <span>
                  I agree to receive promotional SMS/text messages from Parcelith Capital Group LLC regarding future land acquisition programs, market updates, and follow-up offers. Consent is not a condition of purchase. Message frequency varies. Message &amp; data rates may apply. Reply STOP to opt out or HELP for help.
                </span>
              </label>

{/* Checkbox 2: Separate Terms & Privacy Agreement */}
<label
  style={{
    gridColumn: '1 / -1', width: '100%',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '0.82rem',
    lineHeight: '1.45',
    cursor: 'pointer',
    marginBottom: '14px',
  }}
>
  <input
    type="checkbox"
    name="terms_accepted"
    checked={landownerTermsAccepted}
    onChange={(e) => setLandownerTermsAccepted(e.target.checked)}
    required
    style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
  />
  <span>
    I agree to the{' '}

<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('privacy');
  }}
>
  Privacy Policy
</button>{' '}
and{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('terms');
  }}
>
  Terms of Service
</button>

    .
  </span>
</label>

<button className="pill-cta-btn-submit" type="submit" disabled={landownerSubmitting}>
  <span>{landownerSubmitting ? 'Submitting...' : 'Request review'}</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

              </div>
            </form>
          )}
        </section>
                  </>
      )}

      {route === '/builders' && (
        <>

                <section className="builder-form-section section-pad" id="builder-form">
          <div className="builder-form-copy">
            <p className="eyebrow"><span /> Builder & buyer onboarding</p>

          <AnimatedTitle
            enMain="Tell us what you're"
            enEm="looking for."
            esMain="Cuéntanos qué"
            esEm="estás buscando."
          />

          <p>Share your acquisition criteria or upload an existing buy box. We'll use it to identify relevant direct-to-owner opportunities before they are broadly marketed.</p>
          <div className="builder-points">
              <span>Buy-box matched opportunities</span>
              <span>Direct disposition communication</span>
              <span>No broker markups</span>
            </div>
          </div>
          {builderSubmitted ? (
            <div className="success-card builder-success">
              <span>Buy box prepared</span>
              <h3>Your acquisition criteria have been received.</h3>
<p>Thank you. Your buy box details and document have been logged with our acquisitions team for review.</p>

              <a className="button button-dark" href="mailto:dispo@parcelithcapitalgroup.com?subject=Builder%20Buy%20Box">Email disposition desk <Arrow /></a>
            </div>
          ) : (
            <form className="builder-form" onSubmit={submitBuilder}>
                                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
                      <label htmlFor="builder_company_url">Company Website</label>
                      <input
                        type="text"
                        id="builder_company_url"
                        name="company_url"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

              <div className="field"><label htmlFor="builder-name">Principal / acquisition contact *</label><input id="builder-name" required placeholder="First and last name" /></div>
              <div className="field"><label htmlFor="firm">Builder / acquisition firm *</label><input id="firm" required placeholder="Company name" /></div>
              <div className="field"><label htmlFor="builder-email">Work email *</label><input id="builder-email" type="email" required placeholder="you@company.com" /></div>
              <div className="field"><label htmlFor="builder-phone">Direct phone {builderSmsConsent ? '*' : '(OPTIONAL)'}</label><input id="builder-phone" type="tel" required={builderSmsConsent} placeholder="(000) 000-0000" /></div>
<div className="field full">
  <label htmlFor="markets">Target acquisition markets *</label>
  <input id="markets" required placeholder="Counties, cities, or tap quick options below" />
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
    {['Florida', 'Southeast', 'Texas', 'Midwest', 'Nationwide (ex. IL, OK, SC)'].map((market) => (
      <button
        key={market}
        type="button"
        onClick={() => {
          const el = document.getElementById('markets') as HTMLInputElement | null;
          if (!el) return;
          const parts = el.value.split(',').map((s) => s.trim()).filter(Boolean);
          el.value = parts.includes(market)
            ? parts.filter((p) => p !== market).join(', ')
            : [...parts, market].join(', ');
        }}
        style={{
          padding: '4px 10px',
          borderRadius: '999px',
          border: '1px solid currentColor',
          background: 'transparent',
          color: 'inherit',
          fontSize: '0.8rem',
          cursor: 'pointer',
          opacity: 0.85,
        }}
      >
        + {market}
      </button>
    ))}
  </div>
</div>

              <div className="field"><label htmlFor="product">Preferred product type *</label><select id="product" required defaultValue=""><option value="" disabled>Select a product type</option><option>Single-family infill lots</option><option>Townhome / duplex parcels</option><option>Multi-lot assemblages</option><option>Acreage / development tracts</option><option>Capital / joint-venture equity</option></select></div>
<div className="field">
  <label htmlFor="volume">Target price range &amp; annual volume</label>
  <input id="volume" placeholder="Example: $100k-$500k / 20 lots per year" />
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
    {['1–5 lots/yr', '5–20 lots/yr', '20+ lots/yr', '$50k–$250k/lot', '$250k+/lot'].map((preset) => (
      <button
        key={preset}
        type="button"
        onClick={() => {
          const el = document.getElementById('volume') as HTMLInputElement | null;
          if (!el) return;
          const parts = el.value.split(' · ').map((s) => s.trim()).filter(Boolean);
          el.value = parts.includes(preset)
            ? parts.filter((p) => p !== preset).join(' · ')
            : [...parts, preset].join(' · ');
        }}
        style={{
          padding: '4px 10px',
          borderRadius: '999px',
          border: '1px solid currentColor',
          background: 'transparent',
          color: 'inherit',
          fontSize: '0.8rem',
          cursor: 'pointer',
          opacity: 0.85,
        }}
      >
        + {preset}
      </button>
    ))}
  </div>
</div>

<div className="field full upload-field">
  {!showBuyBoxUpload && !buyBoxFileName ? (
    <button
      type="button"
      onClick={() => setShowBuyBoxUpload(true)}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        textDecoration: 'underline',
        cursor: 'pointer',
        font: 'inherit',
        color: 'inherit',
        textAlign: 'left',
      }}
    >
      + Attach existing buy box (PDF, DOC, or DOCX) (optional)
    </button>
  ) : (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <label htmlFor="buy-box">Upload your buy box</label>
        {!buyBoxFileName && (
          <button
            type="button"
            onClick={() => setShowBuyBoxUpload(false)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              textDecoration: 'underline',
              cursor: 'pointer',
              font: 'inherit',
              color: 'inherit',
              fontSize: '0.875rem',
            }}
          >
            Hide
          </button>
        )}
      </div>
      <div className="upload-control">
        <strong>{buyBoxFileName ? `Selected: ${buyBoxFileName}` : 'Choose your buy box document'}</strong>
        <span>{buyBoxFileName ? 'Click to replace file or drag a new file here' : 'or drag a file here'}</span>
        <input
          id="buy-box"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => {
            const f = e.target.files?.item(0);
            setBuyBoxFileName(f ? f.name : '');
          }}
        />
        <small>PDF, DOC, or DOCX · Maximum 15 MB</small>
      </div>
      {buyBoxFileName && (
        <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem' }}>
          <span>Attached: <strong>{buyBoxFileName}</strong></span>
          <button
            type="button"
            onClick={() => {
              setBuyBoxFileName('');
              const input = document.getElementById('buy-box') as HTMLInputElement | null;
              if (input) input.value = '';
            }}
            style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', font: 'inherit', color: 'inherit' }}
          >
            Remove file
          </button>
        </div>
      )}
    </>
  )}
</div>

<div className="form-footer-stacked" style={{ gridColumn: '1 / -1', width: '100%', display: 'grid', gridTemplateColumns: 'minimax(0, 1fr)', alignItems: 'flex-start', gap: '0.75rem', marginTop: '1.25rem' }}>
  {/* Checkbox 1: Standalone, Optional SMS Consent */}
  <label
    style={{
      gridColumn: '1 / -1', width: '100%',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      fontSize: '0.82rem',
      lineHeight: '1.45',
      cursor: 'pointer',
      marginBottom: '10px',
    }}
  >
    <input
      type="checkbox"
      name="sms_consent"
      checked={builderSmsConsent}
      onChange={(e) => setBuilderSmsConsent(e.target.checked)}
      style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
    />
<span>
                      I agree to receive SMS/text alerts from Parcelith Capital Group LLC regarding matching land deals and direct-to-owner acquisition opportunities. Message frequency varies. Message &amp; data rates may apply. Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help. Consent is not a condition of purchase. Your mobile information will not be shared with third parties for marketing purposes. View our{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('privacy');
  }}
>
  Privacy Policy
</button>{' '}
and{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('terms');
  }}
>
  Terms of Service
</button>

  .
</span>

  </label>

  {/* Checkbox 2: Separate Terms & Privacy Agreement */}
  <label
    style={{
      gridColumn: '1 / -1', width: '100%',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      fontSize: '0.82rem',
      lineHeight: '1.45',
      cursor: 'pointer',
      marginBottom: '14px',
    }}
  >
    <input
      type="checkbox"
      name="terms_accepted"
      checked={builderTermsAccepted}
      onChange={(e) => setBuilderTermsAccepted(e.target.checked)}
      required
      style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0 }}
    />
    <span>
      I agree to the{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('privacy');
  }}
>
  Privacy Policy
</button>{' '}
and{' '}
<button
  type="button"
  className="legal-inline-btn"
  onClick={(e) => {
    e.stopPropagation();
    setLegalModal('terms');
  }}
>
  Terms of Service
</button>

      .
    </span>
  </label>

<button className="pill-cta-btn-submit" type="submit" disabled={builderSubmitting}>
  <span>{builderSubmitting ? 'Submitting...' : 'Submit buy box'}</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

              </div>
            </form>
          )}
        </section>
                  </>
      )}

      {route === '/about' && (
        <>

        <section className="faq section-pad" id="faq">
          <div className="faq-heading">
            <p className="eyebrow"><span /> Frequently asked questions</p>
            <h2>Useful answers,<br /><em>before we begin.</em></h2>
            <p>Have a question that is not covered here? Contact our acquisitions or disposition desk directly.</p>
          </div>
          <div className="faq-list">
            {[
              ['Where does Parcelith acquire land?', 'Parcelith Capital Group LLC acquires residential infill lots, redevelopment sites, and development acreage across 46 U.S. states—with active focus in high-growth corridors across Florida (including Fort Lauderdale, Orlando, Tampa Bay, Ocala, Palm Coast, Cape Coral, Fort Myers, and Port St. Lucie), Texas (Austin, Dallas-Fort Worth, Houston, San Antonio), Georgia (Atlanta), North Carolina (Charlotte, Raleigh-Durham), Tennessee (Nashville), and Arizona (Phoenix). Note: We do not operate in Illinois, Oklahoma, South Carolina, or Philadelphia.'],
              ['What types of property do you consider?', 'We consider infill residential lots, teardown properties, acreage, assemblages, and other sites with residential or development potential.'],
              ['Do landowners pay commissions or fees?', 'Parcelith acts as a principal buyer for its own account, not as a real estate broker. A direct sale to Parcelith does not include a brokerage commission. Any transaction-specific costs are stated in the written agreement.'],
              ['How quickly will I receive an offer?', 'We target an initial desktop review within 48 hours after receiving sufficient property information. More complex sites may require additional research before terms can be provided.'],
              ['What should builders include in a buy box?', 'Include target markets, product type, lot dimensions, zoning preferences, price range, annual volume, utility requirements, and any underwriting thresholds that determine fit.'],
              ['Does an initial site review guarantee development approval?', 'No. Our review is preliminary and informational. Buyers must conduct independent due diligence and confirm zoning, utilities, environmental conditions, title, access, and development feasibility with qualified professionals and governing authorities.'],
              ['How can I verify Parcelith Capital Group LLC before moving forward?',
    'Parcelith Capital Group LLC is an active, registered Florida Limited Liability Company headquartered at 300 SE 2nd Street, Suite 600, Fort Lauderdale, FL 33301. You can verify our business registration directly on the Florida Department of State (Sunbiz) portal, and call our Fort Lauderdale desk at (954) 799-9698 (Mon–Fri, 9:00 AM – 6:00 PM EST; Sat, 10:00 AM – 2:00 PM EST) to speak directly with our acquisition team during your 48-hour desktop review.',
  ],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
                  </>
      )}

      </main>

      <footer id="contact" style={{ paddingTop: '1.75rem', paddingBottom: '1rem' }}>
        <div className="footer-top">
          <div className="notranslate"><Logo /></div>
          <p style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.3rem)', lineHeight: 1.15 }}>We find the land.<br />Builders create the future.</p>

          <button
  type="button"
  className="footer-link-btn"
  aria-label="Back to top"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  Back to top <Arrow down />
</button>
                </div>
      <div className="footer-grid">
          <div>
            <span>Office</span>
            <p translate="no" className="notranslate">300 SE 2nd Street<br />Suite 600<br />Fort Lauderdale, FL 33301</p>
            <p className="footer-entity-note">
              Parcelith Capital Group LLC acts strictly as a principal buyer or seller for its own account and is not a real estate brokerage.
            </p>
          </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span>Contact</span>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => {
              window.location.href = 'tel:+19547999698';
            }}
          >
            (954) 799-9698
          </button>
                <p style={{ margin: '10px 0 0', fontSize: '0.82rem', lineHeight: 1.2 }}><span style={{ textTransform: 'none', letterSpacing: 'normal', fontSize: 'inherit' }}>General</span></p>
                <button
                  type="button"
                  className="footer-link-btn"
                  style={{ marginTop: 0, paddingTop: 0 }}
                  onClick={() => {
                    window.location.href = 'mailto:info@parcelithcapitalgroup.com';
                  }}
                >
                  info@parcelithcapitalgroup.com
                </button>
                <p style={{ margin: '10px 0 0', fontSize: '0.82rem', lineHeight: 1.2 }}><span style={{ textTransform: 'none', letterSpacing: 'normal', fontSize: 'inherit' }}>Landowners</span></p>
                <button
                  type="button"
                  className="footer-link-btn"
                  style={{ marginTop: 0, paddingTop: 0 }}
                  onClick={() => {
                    window.location.href = 'mailto:acquisitions@parcelithcapitalgroup.com';
                  }}
                >
                  acquisitions@parcelithcapitalgroup.com
                </button>

<p style={{ margin: '10px 0 0', fontSize: '0.82rem', lineHeight: 1.2 }}><span style={{ textTransform: 'none', letterSpacing: 'normal', fontSize: 'inherit' }}>Builders</span></p>
          <button
            type="button"
            className="footer-link-btn"
            style={{ marginTop: 0, paddingTop: 0 }}
            onClick={() => {
              window.location.href = 'mailto:dispo@parcelithcapitalgroup.com';
            }}
          >
            dispo@parcelithcapitalgroup.com
          </button>

             <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: '14px', marginTop: '12px', width: '100%' }}>
<button
  type="button"
  className="footer-link-btn"
  aria-label="Instagram"
  style={{ color: '#ffffff', opacity: 0.9, display: 'inline-flex' }}
  onClick={() => window.open('https://instagram.com/parcelithcapitalgroup/', '_blank', 'noopener,noreferrer')}
>
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
</button>

<button
  type="button"
  className="footer-link-btn"
  aria-label="Facebook"
  style={{ color: '#ffffff', opacity: 0.9, display: 'inline-flex' }}
  onClick={() => window.open('https://facebook.com/ParcelithCapitalGroup', '_blank', 'noopener,noreferrer')}
>

                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </button>
<button
  type="button"
  className="footer-link-btn"
  aria-label="LinkedIn"
  style={{ color: '#ffffff', opacity: 0.9, display: 'inline-flex' }}
                onClick={() => window.open('https://linkedin.com/company/147082388', '_blank', 'noopener,noreferrer')}
>
      
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </button>
<button
  type="button"
  className="footer-link-btn"
  aria-label="X"
  style={{ color: '#ffffff', opacity: 0.9, display: 'inline-flex' }}
  onClick={() => window.open('https://x.com/ParcelithGroup', '_blank', 'noopener,noreferrer')}
>
 <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
</button>

            </div>
          </div>
        <div><span>Hours</span><p>Monday to Friday<br />9:00 AM – 6:00 PM EST<br />Saturday<br />10:00 AM – 2:00 PM EST<br />Sunday Closed</p></div>
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
  <span>Navigate</span>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/';
    }}
  >
    Home
  </button>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/sell-land';
    }}
  >
    Landowners
  </button>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/builders';
    }}
  >
    Builders
  </button>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/about';
    }}
  >
    About
  </button>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/about?scroll=faq';
    }}
  >
    FAQ
  </button>
  <button
    type="button"
    className="footer-link-btn"
    onClick={() => {
      window.location.href = '/about?scroll=legal';
    }}
  >
    Legal
  </button>
</div>

      </div>
                <details id="legal" className="footer-legal-toggle">
          <summary>
            <span>
              <strong>SMS &amp; Legal Notice:</strong> Message frequency varies. Msg &amp; data rates may apply. Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for help.
            </span>
            <span className="toggle-pill">Full Legal &amp; SMS Disclosures ▾</span>
          </summary>

        <div
            className="footer-disclosures"
            style={{ gap: '0.55rem 1.5rem', marginTop: '0.65rem', paddingTop: '0.65rem', fontSize: '0.7rem', lineHeight: 1.35 }}
          >
            <p style={{ margin: 0 }}><strong>Principal Buyer &amp; Non-Brokerage Disclosure:</strong> Parcelith Capital Group LLC is a land acquisitions and real estate consulting firm acting strictly as a principal buyer or seller for its own account. Parcelith is not a real estate brokerage and does not represent third-party buyers or sellers in an agency capacity.</p>
            <p style={{ margin: 0 }}><strong>Due Diligence Notice:</strong> Property information and initial site reviews are preliminary and do not guarantee zoning, utility availability, environmental condition, title status, development feasibility, or governmental approval. Each party should perform independent due diligence with qualified professionals.</p>
            <p style={{ margin: 0, gridColumn: '1 / -1' }}><strong>Communications Consent:</strong> Where consent is provided, Parcelith Capital Group LLC may contact you by email or phone call regarding your inquiry. SMS/text messages are only sent if you explicitly opt in via the SMS consent checkbox on our forms. Message frequency varies. Message &amp; data rates may apply. Reply HELP for Help. Reply STOP to opt out. Consent is not a condition of any purchase or transaction.</p>

            <div style={{ gridColumn: '1 / -1', marginTop: '0.25rem', paddingTop: '0.55rem', borderTop: '1px solid rgba(255, 255, 255, 0.15)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0.55rem 1.5rem' }}>
              <p style={{ margin: 0 }}>
                <strong>Privacy Policy (Effective November 2026):</strong> Parcelith Capital Group LLC collects contact and property information you voluntarily provide through our forms (name, company name, email address, phone number, property address or parcel folio ID, and acquisition criteria). We use buyer and seller lead information solely to evaluate land and real estate opportunities, match acquisition criteria with available properties, and communicate directly with you via email, phone, or SMS/text messages. We do not sell, rent, or distribute buyer or seller lead data to third parties. <strong>Mobile Information &amp; SMS Non-Sharing Policy:</strong> No mobile information, mobile numbers, or SMS opt-in data will be shared with or sold to third parties or affiliates for marketing, promotional, or lead-selling purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. You may opt out of SMS messages at any time by replying STOP to any message, or reply HELP for Help. Message frequency varies. Contact: Parcelith Capital Group LLC, 300 SE 2nd Street, Suite 600, Fort Lauderdale, FL 33301 · <a href="mailto:acquisitions@parcelithcapitalgroup.com" translate="no" className="notranslate">acquisitions@parcelithcapitalgroup.com</a>

              </p>
              <p style={{ margin: 0 }}>
          <strong>Terms of Service (Effective November 2026):</strong> By accessing or using the Parcelith Capital Group LLC website, you agree to these Terms of Service. Parcelith Capital Group LLC is a land acquistions and real estate consulting firm acting as a principal buyer for its own account, not as a real estate broker; website content does not constitute legal, tax, or financial advice, nor does submitting a form create a binding contract until a formal written agreement is executed by both parties. <strong>SMS &amp; Electronic Communications:</strong> Reply STOP to cancel or Reply HELP for help at <a href="mailto:info@parcelithcapitalgroup.com" translate="no" className="notranslate">info@parcelithcapitalgroup.com</a> or <a href="tel:+19547999698" translate="no" className="notranslate">(954) 799-9698</a>. Message frequency varies. Message and data rates may apply. Carriers are not liable for delayed or undelivered messages. All trademarks, logos, text, and website materials belong to Parcelith Capital Group LLC and are governed by the laws of the State of Florida. This website is provided on an "as-is" basis without liability for indirect or consequential damages.
              </p>
            </div>
          </div>
    </details>

        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
  <span className="notranslate">Parcelith Capital Group LLC • All rights reserved.</span>
  <div style={{ display: 'flex', gap: '1.5rem' }}>

    <button
  type="button"
  className="legal-inline-btn"
  onClick={() => {
    window.history.pushState({}, '', '/privacy-policy');
    setLegalModal('privacy');
  }}
>
  Privacy Policy
</button>
<button
  type="button"
  className="legal-inline-btn"
  onClick={() => {
    window.history.pushState({}, '', '/terms-of-service');
    setLegalModal('terms');
  }}
>
  Terms of Service
</button>

  </div>
</div>

    </footer>

    {legalModal && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1.5rem",
      zIndex: 9999,
    }}
      onClick={closeLegalModal}
  >
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#111827",
        maxWidth: "680px",
        width: "100%",
        maxHeight: "80vh",
        overflowY: "auto",
        borderRadius: "12px",
        padding: "2rem",
        position: "relative",
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={closeLegalModal}
        style={{
          position: "absolute",
          top: "1rem",
          right: "1rem",
          background: "none",
          border: "none",
          fontSize: "1.5rem",
          cursor: "pointer",
        }}
        aria-label="Close legal modal"
      >
        &times;
      </button>

      {legalModal === "privacy" ? (
        <div>
          <h2>Privacy Policy — Parcelith Capital Group LLC</h2>
          <p><strong>Effective Date:</strong> December 2026</p>
          <p>
            Parcelith Capital Group LLC (&ldquo;we&rdquo;, &ldquo;our,&rdquo;, or &ldquo;us&rdquo;) respects your privacy. This Privacy Policy explains how we collect, use, and protect information submitted through our website.
          </p>
          <h4>1. Information We Collect</h4>
          <p>
            We collect contact and property information you voluntarily provide through our forms, including your name, company name, email address, phone number, property address or parcel folio ID, and acquisition criteria (&ldquo;buy box&rdquo;).
          </p>
          <h4>2. How We Use Your Information</h4>
          <p>
          We use buyer and seller lead information solely to evaluate land and real estate opportunities, match acquisition criteria with available properties, and communicate directly with you via email, phone, or SMS/text messages. We do not sell, rent, or distribute buyer or seller lead data to third parties.
          </p>
          <h4>3. Mobile Information &amp; SMS Non-Sharing Policy</h4>
          <p>
            <strong>
          No mobile information, mobile numbers, or SMS opt-in data will be shared with or sold to third parties or affiliates for marketing, promotional, or lead-selling purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
            </strong>
          </p>
          <h4>4. Opt-Out &amp; Your Choices</h4>
          <p>
          You may opt out of SMS messages at any time by replying <strong>STOP</strong> to any message, or reply <strong>HELP</strong> for Help. Message frequency varies. To unsubscribe from emails, use the unsubscribe link or contact us directly.
          </p>
          <h4>5. Contact Us</h4>
          <p>
            Parcelith Capital Group LLC · 300 SE 2nd Street, Suite 600, Fort Lauderdale, FL 33301 · <strong>acquisitions@parcelithcapitalgroup.com</strong>
          </p>
        </div>
      ) : (
        <div>
          <h2>Terms of Service — Parcelith Capital Group LLC</h2>
          <p><strong>Effective Date:</strong> December 2026</p>
          <p>
            By accessing or using the Parcelith Capital Group LLC website, you agree to these Terms of Service.
          </p>
          <h4>1. Principal Buyer &amp; Informational Purpose</h4>
          <p>
            Parcelith Capital Group LLC is a land acquisitions and real estate consulting firm acting as a principal buyer for its own account, not as a real estate broker. Content on this website does not constitute legal, tax, or financial advice, nor does submitting a form create a binding contract until a formal written agreement is executed by both parties.
          </p>
          <h4>2. SMS &amp; Electronic Communications</h4>
<p>
  Reply STOP to cancel or Reply HELP for Help at info@parcelithcapitalgroup.com or (954) 799-9698. Carriers are not liable for delayed or undelivered messages. Message and data rates may apply. Message frequency varies.
</p>
          <h4>3. Intellectual Property &amp; Governing Law</h4>
          <p>
            All trademarks, logos, text, and website materials belong to Parcelith Capital Group LLC and may not be reproduced without written permission. These Terms are governed by the laws of the State of Florida.
          </p>
          <h4>4. Limitation of Liability</h4>
          <p>
            Parcelith Capital Group LLC provides this website on an &ldquo;as-is&rdquo; basis and is not liable for any indirect or consequential damages arising from site use.
          </p>
        </div>
      )}
  </div>
 </div>
      )}
           <EmailPopup 
        isOpen={isPopupOpen} 
        onClose={() => setIsPopupOpen(false)} 
      />
<ParcelithChat />
      
    </div>
  );
  }
