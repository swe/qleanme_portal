
<<<<<<< Updated upstream
export default function Subscription() {
  return (
      <section className="mil-p-0-15">
          <div className="container">
              <div className="mil-section-title mil-mb-f">
                  <h2 className="mil-fs-36">Cleaning subscription</h2>
                  <div className="mil-dots"></div>
                  <b className="mil-fs-24">04</b>
              </div>
              <div className="row">
                  <div className="col-md-6 col-lg-4 mil-mb-15">
                      <div className="mil-subscription-card mil-bg-m-4 mil-br-md">
                          <div className="mil-card-head mil-bg-m-1">
                              <h4 className="mil-fs-24 mil-m-4">Basic Care</h4>
                          </div>
                          <div className="mil-card-body">
                              <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                  className="mil-fs-52">199</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                              </div>
                              <p className="mil-mb-30">Once a week</p>

                              <div className="mil-dots mil-mb-30"></div>
                              <div className="col-sm-12">
                                  <ul className="mil-check-list mil-mb-40">
                                      <li>Dust all surfaces</li>
                                      <li>Mop floors</li>
                                      <li>Clean kitchen surfaces</li>
                                      <li>Disinfect bathroom and toilet</li>
                                      <li>Take out trash</li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="col-md-6 col-lg-4 mil-mb-15">
                      <div className="mil-subscription-card mil-bg-m-4 mil-br-md">
                          <div className="mil-card-head mil-bg-a-2">
                              <h4 className="mil-fs-24 mil-m-4">Essential Clean</h4>
                          </div>
                          <div className="mil-card-body">
                              <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                  className="mil-fs-52">399</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                              </div>
                              <p className="mil-mb-30">4 times a month, 1 time a week</p>

                              <div className="mil-dots mil-mb-30"></div>
                              <div className="col-sm-12">
                                  <ul className="mil-check-list mil-mb-40">
                                      <li>Dust all surfaces</li>
                                      <li>Mop floors</li>
                                      <li>Clean kitchen surfaces</li>
                                      <li>Disinfect bathroom and toilet</li>
                                      <li>Take out trash</li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                  </div>
                  <div className="col-md-6 col-lg-4 mil-mb-15">
                      <div className="mil-subscription-card mil-bg-m-4 mil-br-md">
                          <div className="mil-card-head mil-bg-a-1">
                              <h4 className="mil-fs-24 mil-m-1">Premium Shine</h4>
                          </div>
                          <div className="mil-card-body">
                              <div className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">from $ <span
                                  className="mil-fs-52">599</span> <span className="mil-fw-400 mil-fs-16">/month</span>
                              </div>
                              <p className="mil-mb-30">4 times a month, 1 time a week</p>

                              <div className="mil-dots mil-mb-30"></div>
                              <div className="col-sm-12">
                                  <ul className="mil-check-list mil-mb-40">
                                      <li>Dust all surfaces</li>
                                      <li>Mop floors</li>
                                      <li>Clean kitchen surfaces</li>
                                      <li>Disinfect bathroom and toilet</li>
                                      <li>Take out trash</li>
                                  </ul>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>
  )
}
=======
export default function Subscription({ number, showIntro = true }: { number?: string; showIntro?: boolean }) {
    return (
        <section className="mil-p-0-15" id="plans" aria-labelledby="plans-title">
            <div className="container">
                <SectionTitle id="plans-title" number={number}>
                    Keep it clean.
                </SectionTitle>
                {showIntro && (
                    <p className="mil-fs-20 mil-lh-160 mil-mb-60 q-measure">
                        Imagine coming home to a clean place without having to think about it. Pick a schedule that
                        works for you, and we&apos;ll handle the rest. A plan holds your time slot and, when we can, your
                        cleaner, so you never have to rebook. We set each plan up by phone or email, so we can check the
                        details of your place first.
                    </p>
                )}
                <div className="row">
                    {plans.map((plan) => (
                        <div key={plan.id} className="col-md-6 col-lg-4 mil-mb-15">
                            <div className="mil-subscription-card mil-bg-m-4 mil-br-md">
                                <div className={`mil-card-head ${plan.accent}`}>
                                    <h3 className={`mil-fs-24 ${plan.accent === 'mil-bg-a-1' ? 'mil-m-1' : 'mil-m-4'}`}>{plan.name}</h3>
                                </div>
                                <div className="mil-card-body">
                                    <p className="mil-m-1 mil-fs-20 mil-fw-600 mil-mb-15">
                                        from $<span className="mil-fs-52">{plan.pricePerMonth}</span>{' '}
                                        <span className="mil-fw-400 mil-fs-16">/month</span>
                                    </p>
                                    <p className="mil-mb-10">
                                        {plan.visits}, about ${Math.round(plan.pricePerMonth / plan.visitsPerMonth)} a visit
                                    </p>
                                    <p className="mil-mb-30 q-muted">{plan.fits}</p>
                                    <div className="mil-dots mil-mb-30" aria-hidden="true"></div>
                                    <ul className="mil-check-list mil-mb-40">
                                        {plan.includes.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={`/contact?topic=${encodeURIComponent(`${plan.name} plan`)}#write`}
                                        className="mil-btn mil-sm mil-bg-m-3 mil-br-xl mil-hover-bri-105"
                                        aria-label={`Start this plan: ${plan.name}`}
                                    >
                                        Start this plan
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {showIntro && (
                    <p className="q-note mil-mt-15">
                        Prices are per month and include GST. Skipping a visit, pausing and cancelling are covered in the
                        questions below.
                    </p>
                )}
            </div>
        </section>
    );
}
>>>>>>> Stashed changes
