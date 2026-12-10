
<<<<<<< Updated upstream
export default function FAQ() {
  return (
      <section className="mil-p-0-30" id="faq">
          <div className="container">
              <div className="mil-section-title mil-mb-f">
                  <h2 className="mil-fs-36">FAQ</h2>
                  <div className="mil-dots"></div>
                  <b className="mil-fs-24">08</b>
              </div>
              <div className="row mil-mb-60">
                  <div className="col-lg-6">
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">What cleaning services do you
                              offer?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">We offer a wide range of services, including
                                  residential cleaning, office cleaning, deep cleaning, move-in/move-out cleaning, and
                                  specialized cleaning such as carpet and upholstery cleaning.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">Do you use eco-friendly cleaning
                              products?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">Yes, we prioritize the health and safety of our
                                  clients and the environment. We offer eco-friendly cleaning solutions that are safe
                                  for children, pets, and people with allergies.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">How do I schedule a cleaning
                              service?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">You can easily schedule a cleaning service through our
                                  website or by giving us a call. Just choose your preferred date and time, and we'll
                                  handle the rest!</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">Do I need to be home during the
                              cleaning?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">It's entirely up to you! Some of our clients prefer to
                                  be home, while others provide us with access instructions. Rest assured, our cleaners
                                  are trustworthy and professional.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">What should I do before the cleaners
                              arrive?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">We recommend tidying up personal items and valuables
                                  before the cleaners arrive. This helps us focus on the cleaning tasks more
                                  efficiently.</p>
                          </div>
                      </div>
                  </div>
                  <div className="col-lg-6">
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">Are your cleaners insured and
                              background-checked?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">Yes, all of our cleaners are fully insured and undergo
                                  thorough background checks to ensure your peace of mind.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">What happens if I'm not satisfied with
                              the cleaning?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">Customer satisfaction is our top priority. If you're
                                  not completely happy with the service, please contact us within 24 hours, and we'll
                                  arrange a re-cleaning free of charge.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">Can I customize the cleaning service to
                              fit my needs?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">Absolutely! We offer flexible cleaning plans that can
                                  be tailored to meet your specific needs. Whether it's a particular area that needs
                                  extra attention or special instructions, we've got you covered.</p>
                          </div>
                      </div>
                      <div className="mil-mb-15">
                          <button className="mil-accordion mil-fw-600 mil-fs-20">Do you offer discounts for regular
                              cleaning services?<span className="mil-icon mil-sm mil-bg-m-3">+</span></button>
                          <div className="mil-panel">
                              <p className="mil-lh-160 mil-fs-18">Yes, we offer special pricing for recurring cleaning
                                  services. Whether you need weekly, bi-weekly, or monthly cleaning, we have <a href=""
                                                                                                                className="mil-text-link mil-a-1">Packages</a> that
                                  provide great value.</p>
                          </div>
                      </div>
                  </div>
              </div>
              <div className="row">
                  <div className="col-lg-6 mil-mb-30">
                      <p className="mil-lh-160 mil-fs-18">Didn't find the answer to your question? Visit our Contact
                          page and let us help! We're here to provide the information you need. Reach out to us anytime
                          – we'd love to assist you!</p>
                  </div>
                  <div className="col-lg-6 mil-jce mil-sm-jcs mil-mb-30">
                      <a href="contact.html"
                         className="mil-btn mil-bg-m-2-light mil-br-xl mil-hover-bg-a-1 mil-hover-scale mil-icon-btn">Contact
                          us<i className="far fa-envelope mil-bg-m-4 mil-m-1"></i></a>
                  </div>
              </div>
          </div>
      </section>
  )
} 
=======
import { useId, useState } from 'react';
import Link from 'next/link';
import { faq, type FaqItem } from '@/content/faq';
import { site } from '@/content/site';
import SectionTitle from './SectionTitle';
import Icon from '@/components/icons/Icon';

function Item({ item, open, onToggle, id }: { item: FaqItem; open: boolean; onToggle: () => void; id: string }) {
    return (
        <div className="mil-mb-15">
            <h3 className="q-faq-q">
                <button
                    type="button"
                    className={`mil-accordion mil-fw-600 mil-fs-20 ${open ? 'mil-active' : ''}`}
                    aria-expanded={open}
                    aria-controls={`${id}-panel`}
                    id={`${id}-button`}
                    onClick={onToggle}
                >
                    {item.q}
                    <span className={`mil-icon mil-sm mil-bg-m-3 ${open ? 'mil-rotated' : ''}`} aria-hidden="true">
                        +
                    </span>
                </button>
            </h3>
            <div
                id={`${id}-panel`}
                role="region"
                aria-labelledby={`${id}-button`}
                className={`mil-panel q-panel ${open ? 'mil-panel-open' : ''}`}
                inert={!open}
            >
                <div>
                    <p className="mil-lh-160 mil-fs-18">{item.a}</p>
                </div>
            </div>
        </div>
    );
}

export default function FAQ({ number, items = faq, title = 'Dirty little questions.' }: { number?: string; items?: FaqItem[]; title?: string }) {
    const [open, setOpen] = useState<number | null>(0);
    const baseId = useId();
    const half = Math.ceil(items.length / 2);
    const columns = [items.slice(0, half), items.slice(half)];

    return (
        <section className="mil-p-0-30" id="faq" aria-labelledby={`${baseId}-title`}>
            <div className="container">
                <SectionTitle id={`${baseId}-title`} number={number}>
                    {title}
                </SectionTitle>
                <div className="row mil-mb-60">
                    {columns.map((column, c) => (
                        <div key={c} className="col-lg-6">
                            {column.map((item, i) => {
                                const index = c * half + i;
                                return (
                                    <Item
                                        key={item.q}
                                        item={item}
                                        id={`${baseId}-${index}`}
                                        open={open === index}
                                        onToggle={() => setOpen(open === index ? null : index)}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
                <div className="mil-faq-cta q-form-row">
                    <p className="mil-fs-20 mil-lh-150">
                        Something we didn&apos;t cover? Call <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a> or
                        send us a note and we&apos;ll get back to you.
                    </p>
                    <Link href="/contact" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        Ask a question
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
>>>>>>> Stashed changes
