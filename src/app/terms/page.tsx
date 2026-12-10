import { readFile } from 'fs/promises';
import { join } from 'path';
import { marked } from 'marked';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

<<<<<<< Updated upstream
async function getTermsAndConditions() {
  const filePath = join(process.cwd(), 'content', 'terms-and-conditions.md');
  const content = await readFile(filePath, 'utf-8');
  return content;
=======
export const metadata: Metadata = pageMetadata('Terms and Conditions', 'Pricing, payment, cancellations, re-cleans and the rest of the fine print for Cleaningus bookings.', '/terms');

export default function TermsPage() {
    return <LegalPage title="Terms" file="terms-and-conditions.md" />;
>>>>>>> Stashed changes
}

export default async function TermsPage() {
  const markdown = await getTermsAndConditions();
  const html = marked.parse(markdown) as string;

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
                      <h1 className="mil-fs-100 mil-sm-fs-72 mil-lh-110">Terms and Conditions</h1>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mil-p-0-15 mil-relative" id="scroll">
        <div className="container">
          <div className="row mil-jcb">
            <div className="col-12 col-lg-8">
              <div className="mil-publication mil-up mil-mb-15">
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              </div>
            </div>
            <div className="col-12 col-lg-4">
              <div className="mil-sidebar mil-mb-f">
                <div className="mil-sidebar-card mil-mb-15 mil-up">
                  <h4 className="mil-mb-40 mil-fs-24">Legal Pages</h4>
                  <div className="mil-dots mil-mb-40"></div>
                  <ul className="mil-categories">
                    <li><Link href="/privacy">Privacy Policy</Link></li>
                    <li><Link href="/terms">Terms and Conditions</Link></li>
                    <li><Link href="/cookies">Cookies Policy</Link></li>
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
                    <input type="email" className="mil-bg-m-3 mil-light mil-br-xl" placeholder="Your email" id="subscribe-terms" name="subscribe" />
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