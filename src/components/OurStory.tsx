import SectionTitle from './SectionTitle';

export default function OurStory({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="our-story" aria-labelledby="our-story-title">
            <div className="container">
                <SectionTitle id="our-story-title" number={number}>
                    How this happened.
                </SectionTitle>
                <div className="q-story mil-bg-m-4 mil-br-md">
                    <div className="q-story-text">
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            We&apos;re a bunch of friends who love a good party. Hosting one, going to one, staying way too
                            late at one.
                        </p>
                        <p className="mil-fs-20 mil-lh-160 mil-mb-20">
                            The part nobody loves is the morning after. Cups on every surface, a floor that sticks to your
                            socks, and a bathroom you&apos;d rather not talk about. After one too many of those mornings, we
                            figured other people had the same problem.
                        </p>
                        <p className="mil-fs-20 mil-lh-160">
                            So we started a cleaning service for fellow party people: you have the fun, we deal with the
                            evidence. Cleaning is supposed to be a boring business. We don&apos;t think it has to be.
                        </p>
                    </div>
                    <blockquote className="q-story-quote">
                        Boring business. <span>Not a boring company.</span>
                    </blockquote>
                </div>
            </div>
        </section>
    );
}
