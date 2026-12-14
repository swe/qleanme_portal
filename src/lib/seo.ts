import type { Metadata } from 'next';
import { site, verifiedClaims } from '@/content/site';
import { CLEANING_OPTIONS, startingPrice } from '@/lib/pricing';

/** Title, description, canonical and share preview for one page. Without openGraph a page would share the home page's preview. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { type: 'website', locale: 'en_CA', siteName: site.name, title, description, url: path },
    };
}

export function localBusinessJsonLd() {
    const { address, serviceArea } = site;
    const rating = verifiedClaims.googleRating;

    return {
        '@context': 'https://schema.org',
        '@type': 'HouseCleaningService',
        '@id': `${site.url}/#business`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        email: site.email,
        telephone: site.phone.href.replace('tel:', ''),
        image: `${site.url}/opengraph-image`,
        logo: `${site.url}/logo.png`,
        priceRange: '$$',
        currenciesAccepted: 'CAD',
        address: {
            '@type': 'PostalAddress',
            addressLocality: address.city,
            addressRegion: address.region,
            addressCountry: address.country,
        },
        areaServed: {
            '@type': 'Place',
            name: `${serviceArea.name}, BC`,
            geo: {
                '@type': 'GeoCoordinates',
                latitude: serviceArea.latitude,
                longitude: serviceArea.longitude,
            },
        },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00',
            closes: '20:00',
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Condo cleaning',
            itemListElement: CLEANING_OPTIONS.map((option) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: option.label },
                priceSpecification: {
                    '@type': 'PriceSpecification',
                    minPrice: startingPrice(option.id) / 100,
                    priceCurrency: 'CAD',
                    valueAddedTaxIncluded: false,
                },
            })),
        },
        ...(rating && {
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: rating.rating,
                reviewCount: rating.count,
            },
        }),
    };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
    };
}

export function areaJsonLd(neighbourhood: string, path: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Condo cleaning in ${neighbourhood}, Vancouver`,
        serviceType: 'Condo cleaning',
        url: `${site.url}${path}`,
        provider: { '@id': `${site.url}/#business` },
        areaServed: { '@type': 'Place', name: `${neighbourhood}, Vancouver, BC` },
    };
}

export function serviceJsonLd(name: string, description: string, path: string, minPriceCents: number) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        url: `${site.url}${path}`,
        provider: { '@id': `${site.url}/#business` },
        areaServed: `${site.serviceArea.name}, BC`,
        offers: {
            '@type': 'Offer',
            priceCurrency: 'CAD',
            price: minPriceCents / 100,
            priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: minPriceCents / 100,
                priceCurrency: 'CAD',
                valueAddedTaxIncluded: false,
            },
        },
    };
}
