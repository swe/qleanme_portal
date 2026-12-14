import { site } from '@/content/site';

/** Downtown peninsula, west,south,east,north. */
const bbox = [-123.148, 49.271, -123.098, 49.297].join(',');
const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
const osmUrl = `https://www.openstreetmap.org/#map=14/${site.serviceArea.latitude}/${site.serviceArea.longitude}`;

export default function ServiceAreaMap() {
    return (
        <figure className="q-map-figure">
            <div className="q-map mil-br-md">
                <iframe src={embedUrl} title={`Map of ${site.serviceArea.name}, the only area we clean`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <figcaption className="q-note mil-mt-15">
                Our whole territory: {site.neighbourhoods.join(', ')}. Postal codes starting{' '}
                {site.serviceArea.postalPrefixes.join(', ')}.{' '}
                <a href={osmUrl} className="mil-a-2" target="_blank" rel="noopener noreferrer">
                    Bigger map
                </a>
            </figcaption>
        </figure>
    );
}
