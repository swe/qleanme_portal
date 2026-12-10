import { site, verifiedClaims } from '@/content/site';
import { CLEANING_OPTIONS, startingPrice } from '@/lib/pricing';

export function localBusinessJsonLd() {
    const { address } = site;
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
        priceRange: '$$',
        currenciesAccepted: 'CAD',
        address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country,
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: address.latitude,
            longitude: address.longitude,
        },
        areaServed: site.serviceAreas.map((city) => ({
            '@type': 'City',
            name: `${city}, BC`,
        })),
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00',
            closes: '20:00',
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Home cleaning',
            itemListElement: CLEANING_OPTIONS.map((option) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: option.label },
                priceSpecification: {
                    '@type': 'PriceSpecification',
                    minPrice: startingPrice(option.id) / 100,
                    priceCurrency: 'CAD',
                    valueAddedTaxIncluded: true,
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

export function serviceJsonLd(name: string, description: string, path: string, minPriceCents: number) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        description,
        url: `${site.url}${path}`,
        provider: { '@id': `${site.url}/#business` },
        areaServed: site.serviceAreas.map((city) => `${city}, BC`),
        offers: {
            '@type': 'Offer',
            priceCurrency: 'CAD',
            price: minPriceCents / 100,
            priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: minPriceCents / 100,
                priceCurrency: 'CAD',
                valueAddedTaxIncluded: true,
            },
        },
    };
}
