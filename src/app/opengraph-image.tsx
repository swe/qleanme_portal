import { ImageResponse } from 'next/og';
import { site } from '@/content/site';
import { formatCad, startingPrice } from '@/lib/pricing';

export const alt = `${site.name}: dirty condo? We don't judge. Condo cleaning in Downtown Vancouver only.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px 80px',
                    background: '#0B0B0F',
                    color: '#F4F1EC',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <svg width="60" height="60" viewBox="0 0 100 100">
                        <path
                            d="M88.4 24.4A46.1 46.1 0 1 0 88.4 75.6L71.5 67.1A27.5 27.5 0 1 1 71.5 32.9Z"
                            fill="#F4F1EC"
                            stroke="#F4F1EC"
                            strokeWidth="4"
                            strokeLinejoin="round"
                        />
                        <circle cx="50" cy="50" r="13.8" fill="#FF2E88" />
                    </svg>
                    <div style={{ fontSize: 44, fontWeight: 800 }}>cleaningus.</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.0, textTransform: 'uppercase' }}>Dirty condo?</div>
                    <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.0, textTransform: 'uppercase', color: '#FF2E88' }}>
                        We don&apos;t judge.
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, color: '#C6FF3D' }}>
                    <div>Condos only · Downtown Vancouver only</div>
                    <div style={{ color: '#F4F1EC', fontWeight: 700 }}>
                        {`From ${formatCad(startingPrice('regular'))} + GST`}
                    </div>
                </div>
            </div>
        ),
        size
    );
}
