import Image from 'next/image';
import { reviews } from '@/content/site';
import SectionTitle from './SectionTitle';

export default function Reviews({ number }: { number?: string }) {
    if (reviews.length === 0) {
        return (
            <section className="mil-p-0-15" id="reviews" aria-labelledby="reviews-title">
                <div className="container">
                    <SectionTitle id="reviews-title" number={number}>
                        Don&apos;t just take our word for it.
                    </SectionTitle>
                    <p className="mil-fs-20 mil-lh-160 q-measure">
                        There&apos;s nothing here yet, because we&apos;re new and we won&apos;t make reviews up. After your
                        clean, we&apos;ll ask for an honest review on Google. Good or bad, it&apos;ll show up here with a
                        link to the original. And if something&apos;s off, we&apos;ll make it right.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="mil-p-0-15" id="reviews" aria-labelledby="reviews-title">
            <div className="container">
                <SectionTitle id="reviews-title" number={number}>
                    Don&apos;t just take our word for it.
                </SectionTitle>
                <ul className="q-reviews">
                    {reviews.map((review) => (
                        <li key={review.sourceUrl} className="q-review mil-bg-m-4 mil-br-md">
                            <figure>
                                <blockquote className="mil-fs-18 mil-lh-160" cite={review.sourceUrl}>
                                    {review.text}
                                </blockquote>
                                <figcaption className="q-review-author">
                                    {review.photo && (
                                        <Image src={review.photo} alt="" width={56} height={56} className="q-review-photo" />
                                    )}
                                    <span>
                                        <strong>{review.name}</strong>
                                        <span className="q-muted">
                                            {review.city} · {review.service} ·{' '}
                                            <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">
                                                See the original
                                            </a>
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
