import { ImageResponse } from 'next/og';
import { site } from '@/content/site';
import { formatCad, startingPrice } from '@/lib/pricing';

export const alt = `${site.name}: life's dirty. We get it. Home cleaning in Metro Vancouver.`;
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
                    background: '#f3f4f6',
                    color: '#323842',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 28, background: '#EDCE29' }} />
                    <div style={{ fontSize: 44, fontWeight: 700 }}>cleaningus.</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>Life&apos;s dirty.</div>
                    <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, color: '#5A8CF5' }}>We get it.</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, color: '#5f6b7d' }}>
                    <div>{site.serviceAreas.slice(0, 4).join(' · ')}</div>
                    <div style={{ color: '#323842', fontWeight: 700 }}>
                        {`From ${formatCad(startingPrice('regular'), { decimals: false })}`}
                    </div>
                </div>
            </div>
        ),
        size
    );
}
