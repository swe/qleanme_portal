import { site } from '@/content/site';

const { address } = site;
const fullAddress = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`;
const { latitude: lat, longitude: lng } = address;
const bbox = [lng - 0.006, lat - 0.0035, lng + 0.006, lat + 0.0035].join(',');
const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;

export default function OfficeMap() {
    return (
        <figure className="q-map-figure">
            <div className="q-map mil-br-md">
                <iframe src={embedUrl} title={`Map showing ${fullAddress}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <figcaption className="q-note mil-mt-15">
                {fullAddress} · {address.note}.{' '}
                <a href={osmUrl} className="mil-a-2" target="_blank" rel="noopener noreferrer">
                    Bigger map
                </a>
                {' · '}
                <a href={directionsUrl} className="mil-a-2" target="_blank" rel="noopener noreferrer">
                    Directions
                </a>
            </figcaption>
        </figure>
    );
}
