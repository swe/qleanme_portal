import { readFile } from 'fs/promises';
import { join } from 'path';
import { marked } from 'marked';
import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';
import PageHero from './PageHero';
import { site } from '@/content/site';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

const LEGAL_LINKS = [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms and Conditions' },
    { href: '/cookies', label: 'Cookies Policy' },
];

interface LegalPageProps {
    title: string;
    file: string;
}

const FACTS: Record<string, string> = {
    address: `${site.address.city}, ${site.address.region}`,
    domain: new URL(site.url).host,
    email: site.email,
    phone: site.phone.display,
    cancelHours: String(site.cancellationNoticeHours),
    reCleanHours: String(site.reCleanWindowHours),
};

/** Renders a markdown file from /content. The files are ours, not user input. {{fact}} tokens come from site.ts. */
export default async function LegalPage({ title, file }: LegalPageProps) {
    const source = await readFile(join(process.cwd(), 'content', file), 'utf-8');
    const markdown = source.replace(/\{\{(\w+)\}\}/g, (token, key: string) => {
        if (!(key in FACTS)) throw new Error(`Unknown fact ${token} in content/${file}`);
        return FACTS[key];
    });
    const html = await marked.parse(markdown);

    return (
        <>
            <Header />
            <main id="main">
                <PageHero title={title} showScrollCue={false} />
                <div className="mil-p-0-15 mil-relative">
                    <div className="container">
                        <div className="row mil-jcb">
                            <div className="col-12 col-lg-8">
                                <article className="mil-publication mil-mb-15 q-prose" dangerouslySetInnerHTML={{ __html: html }} />
                            </div>
                            <div className="col-12 col-lg-4">
                                <aside className="mil-sidebar mil-mb-f">
                                    <nav className="mil-sidebar-card mil-mb-15" aria-label="Legal pages">
                                        <h2 className="mil-mb-40 mil-fs-24">{withDot('Legal pages')}</h2>
                                        <div className="mil-dots mil-mb-40" aria-hidden="true"></div>
                                        <ul className="mil-categories">
                                            {LEGAL_LINKS.map((link) => (
                                                <li key={link.href}>
                                                    <Link href={link.href}>{link.label}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </nav>
                                    <div className="mil-sidebar-card mil-aic mil-mb-15 mil-jcb mil-bg-a-2">
                                        <h2 className="mil-fs-24 mil-m-4 mil-mb-30">{withDot('Question about any of this?')}</h2>
                                        <Link href="/contact" className="mil-link mil-m-4 mil-mb-30">
                                            Ask us
                                            <Icon name="arrow-right" className="mil-bg-a-1 mil-m-1" />
                                        </Link>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
