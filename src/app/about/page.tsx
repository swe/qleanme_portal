import Header from '@/components/Header';
import Footer from '@/components/Footer';
<<<<<<< Updated upstream
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <Header />
      <div className="mil-hero-inner mil-relative" id="top">
        <img src="/img/bg.png" alt="background" className="mil-bg" style={{ top: 0 }} />
        <div className="container mil-column mil-jcb mil-h-100">
          <div className="row mil-jcb mil-h-100">
            <div className="col-lg-7 mil-mb-60">
              <div className="mil-main-title mil-jcc mil-ais mil-column">
                <div className="mil-column mil-sm-mb-0 mil-w-100">
                  <div className="mil-aic">
                    <div className="mil-word-frame">
                      <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">About Us</h1>
=======
import PageHero from '@/components/PageHero';
import MeetTheTeam from '@/components/MeetTheTeam';
import { site } from '@/content/site';
import { areaPath, areas } from '@/content/areas';
import SectionTitle from '@/components/SectionTitle';
import Icon from '@/components/icons/Icon';

export const metadata: Metadata = pageMetadata('About us', 'Cleaningus is a home cleaning service in Metro Vancouver for people who\'ve got better things to do than scrub toilets. Here\'s why we exist and how we work.', '/about');

export default function AboutPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="About"
                    titleEnd="us"
                    intro={<p>A home cleaning service for people who&apos;ve got better things to do.</p>}
                />

                <section className="mil-p-0-15 mil-relative" id="scroll">
                    <div className="container">
                        <div className="row mil-jcb">
                            <div className="col-12 col-lg-8">
                                <article className="mil-publication mil-mb-15 q-prose">
                                    <h2>Why Cleaningus exists</h2>
                                    <p>We think weekends are too short to spend them scrubbing toilets.</p>
                                    <p>
                                        That&apos;s why we created Cleaningus: a home cleaning service for people who&apos;ve got
                                        better things to do.
                                    </p>
                                    <p>
                                        No complicated booking processes, unnecessary phone calls, or outdated ways of doing
                                        things. Just professional cleaning that fits around your life.
                                    </p>
                                    <blockquote>We&apos;re serious about cleaning. Everything else? Not so much.</blockquote>

                                    <h2>What a clean looks like</h2>
                                    <p>
                                        You pick the clean, the date and your address, and the calculator shows your price.
                                        Pay online, and that&apos;s the booking done.
                                    </p>
                                    <p>
                                        The day before, we check how to get in and anything we should know. On the day, we
                                        bring the supplies and text you when we&apos;re on the way. You don&apos;t need to be
                                        home.
                                    </p>
                                    <p>
                                        Afterwards, have a look around. If something&apos;s not right, tell us and we&apos;ll
                                        sort it out.
                                    </p>

                                    <h2>How we work</h2>
                                    <ul>
                                        <li>You see your price before you book. GST is included.</li>
                                        <li>
                                            Missed a spot? Tell us within {site.reCleanWindowHours} hours and we&apos;ll come back
                                            and redo it at no charge.
                                        </li>
                                        <li>
                                            Reviews on this site are real. Each one links to where the customer wrote it.
                                        </li>
                                    </ul>

                                    <h2>Where we are now</h2>
                                    <p>
                                        We&apos;re new, and based in {site.address.city}. That means fewer reviews than the big
                                        names. It also means we&apos;re a small local team. Call {site.phone.display} and
                                        you&apos;ll reach us.
                                    </p>
                                </article>
                            </div>
                            <div className="col-12 col-lg-4">
                                <div className="mil-sidebar mil-mb-f">
                                    <nav className="mil-sidebar-card mil-mb-15" aria-labelledby="about-nav">
                                        <h2 id="about-nav" className="mil-mb-40 mil-fs-24">
                                            Services
                                        </h2>
                                        <div className="mil-dots mil-mb-40" aria-hidden="true"></div>
                                        <ul className="mil-categories">
                                            <li><Link href="/regular">Regular cleaning</Link></li>
                                            <li><Link href="/deep">Deep cleaning</Link></li>
                                            <li><Link href="/moving">Move in/out cleaning</Link></li>
                                            <li><Link href="/subscription">Recurring plans</Link></li>
                                        </ul>
                                    </nav>
                                    <div className="mil-sidebar-card mil-mb-15 mil-bg-a-2">
                                        <h2 className="mil-fs-24 mil-m-4 mil-mb-30">Want to talk first?</h2>
                                        <Link href="/contact" className="mil-link mil-m-4">
                                            Get in touch <Icon name="arrow-right" className="mil-bg-a-1 mil-m-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
>>>>>>> Stashed changes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

<<<<<<< Updated upstream
      <div className="mil-p-0-15 mil-relative" id="scroll">
        <div className="container">
          <div className="row mil-jcb">
            <div className="col-12 col-lg-8">
              <div className="mil-publication mil-up mil-mb-15">
                <div className="prose prose-lg max-w-none">
                  <h2 className="mil-fs-48 mil-sm-fs-36 mil-lh-120 mil-mb-40">Our Story</h2>
                  
                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    It all began in Vancouver, where fate brought together two friends — a visionary and a tech expert. 
                    One of them saw beauty in simple things and dreamed of making the world cleaner and more understandable. 
                    The other was a master of systems and technology, turning ideas into reality. 
                    Their meeting became the beginning of something greater than just friendship — it was a meeting 
                    of two worldviews that perfectly complemented each other.
                  </p>

                  <blockquote className="mil-mb-60 mil-fs-24 mil-bg-a-2 mil-m-4 mil-lh-160 mil-up" style={{ translate: 'none', rotate: 'none', scale: 'none', transform: 'translate(0px, 0px)', opacity: 1 }}>
                    <i>"Cleaning is not just about making things look good, it's about creating a space that feels good to be in."</i>
                  </blockquote>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    One day, looking at how difficult it was to find honest and quality cleaning services, they realized — 
                    it was time for change. The industry had too many uncertainties: hidden fees, unclear pricing, 
                    unexpected surcharges. The two friends decided that cleaning should be simple, transparent, 
                    and accessible to everyone.
                  </p>

                  <h3 className="mil-fs-36 mil-sm-fs-28 mil-lh-120 mil-mb-30 mil-mt-60">Our Mission</h3>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    We believe that every home deserves to be clean, and every person deserves to receive 
                    fair compensation for their work. Our goal is to make cleaning fairly paid, transparent, 
                    and understandable. No hidden fees, no surprises in the bill. 
                    Just an honest price for honest work.
                  </p>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    The visionary brought to our project the understanding that cleaning is not just tidying up. 
                    It's caring for the spaces where people live, work, and dream. It's creating an atmosphere 
                    where thinking flows easily and breathing comes naturally. And the tech expert built a system 
                    that makes all of this simple and accessible — one click, clear pricing, professional service.
                  </p>

                  <blockquote className="mil-mb-60 mil-fs-24 mil-bg-a-2 mil-m-4 mil-lh-160 mil-up" style={{ translate: 'none', rotate: 'none', scale: 'none', transform: 'translate(0px, 0px)', opacity: 1 }}>
                    <i>"Simplicity is the ultimate sophistication. We believe cleaning should be simple, transparent, and fair for everyone."</i>
                  </blockquote>

                  <h3 className="mil-fs-36 mil-sm-fs-28 mil-lh-120 mil-mb-30 mil-mt-60">Our Values</h3>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    <strong>Honesty</strong> — this is the foundation of everything we do. We don't promise what 
                    we can't deliver, and we don't hide what's important to know. Every price is the final price. 
                    Every service is a quality service.
                  </p>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    <strong>Transparency</strong> — we tell you everything you need to know. 
                    No secrets, no hidden catches. You see what you're paying for, and you get 
                    exactly what you paid for.
                  </p>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    <strong>Respect</strong> — for your spaces, for your time, for our specialists. 
                    We value every client and every employee. Because only in an atmosphere of mutual 
                    respect does true quality emerge.
                  </p>

                  <h3 className="mil-fs-36 mil-sm-fs-28 mil-lh-120 mil-mb-30 mil-mt-60">What's Next?</h3>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    We continue to grow and evolve, but our principles remain unchanged. 
                    Two friends from Vancouver dream of making cleaning simple, understandable, and 
                    honest for everyone. And we're doing everything we can to make that dream a reality.
                  </p>

                  <p className="mil-fs-18 mil-lh-160 mil-mb-30">
                    Join us on this journey. Let's together create an industry where honesty is the norm, 
                    quality is the standard, and simplicity is the rule.
                  </p>

                  <blockquote className="mil-mb-60 mil-fs-24 mil-bg-a-2 mil-m-4 mil-lh-160 mil-up" style={{ translate: 'none', rotate: 'none', scale: 'none', transform: 'translate(0px, 0px)', opacity: 1 }}>
                    <i>"Every clean space tells a story. We're here to make sure it's a story of care, respect, and excellence."</i>
                  </blockquote>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="mil-sidebar mil-mb-f">
                <div className="mil-sidebar-card mil-mb-15 mil-up">
                  <h4 className="mil-mb-40 mil-fs-24">Navigation</h4>
                  <div className="mil-dots mil-mb-40"></div>
                  <ul className="mil-categories">
                    <li><Link href="/about">About Us</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                    <li><Link href="/regular">Regular Cleaning</Link></li>
                    <li><Link href="/deep">Deep Cleaning</Link></li>
                    <li><Link href="/moving">Moving Cleaning</Link></li>
                  </ul>
                </div>

                <div className="mil-sidebar-card mil-aic mil-mb-15 mil-jcb mil-bg-a-2 mil-up">
                  <h5 className="mil-fs-24 mil-md-fs-32 mil-m-4 mil-mb-30 mil-md-mb-30">Get in touch</h5>
                  <Link href="/contact" className="mil-link mil-m-4 mil-mb-30">
                    Contact us<i className="fa-solid fa-arrow-right mil-bg-a-1 mil-m-1"></i>
                  </Link>
                </div>

                <div className="mil-sidebar-card mil-mb-15 mil-up">
                  <h4 className="mil-mb-40 mil-fs-24">Subscribe our newsletter</h4>
                  <div className="mil-dots mil-mb-40"></div>
                  <form className="mil-subscribe mil-mb-30">
                    <input type="email" className="mil-bg-m-3 mil-light mil-br-xl" placeholder="Your email" id="subscribe-about" name="subscribe" />
                    <button type="submit" className="mil-bg-a-1"><i className="fa-solid fa-arrow-right"></i></button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
} 
=======
                <section className="mil-p-0-15" aria-labelledby="about-areas">
                    <div className="container">
                        <SectionTitle id="about-areas" number="02">
                            Where we clean.
                        </SectionTitle>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20 q-measure">
                            We&apos;re based in {site.address.city} and clean homes across Metro Vancouver. Pick your city
                            to see what&apos;s different about cleaning there.
                        </p>
                        <ul className="q-areas">
                            {areas.map((area) => (
                                <li key={area.slug} className="q-pill-light">
                                    <Link href={areaPath(area)}>{area.city}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <MeetTheTeam number="03" />
            </main>
            <Footer />
        </>
    );
}
>>>>>>> Stashed changes
