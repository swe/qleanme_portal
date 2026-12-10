import Link from 'next/link';
import { moveOutSample } from '@/content/services';
import BeforeAfter from './BeforeAfter';
import SectionTitle from './SectionTitle';

export default function Samples({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="samples" aria-labelledby="samples-title">
            <div className="container">
                <SectionTitle id="samples-title" number={number}>
                    From dirty to done.
                </SectionTitle>
                <BeforeAfter before={moveOutSample.before} after={moveOutSample.after} alt={moveOutSample.alt} />
                <p className="q-note mil-mt-15">
                    {moveOutSample.caption} Moving out? See everything a{' '}
                    <Link href="/moving" className="mil-a-2">
                        move-out clean
                    </Link>{' '}
                    covers.
                </p>
            </div>
        </section>
    );
}
