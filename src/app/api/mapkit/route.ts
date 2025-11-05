import { NextResponse } from 'next/server';

export async function GET() {
    try {
        // Get MapKit key from environment variable (without NEXT_PUBLIC_ prefix)
        const mapkitKey = process.env.MAPKIT_JS_KEY?.trim();

        if (!mapkitKey) {
            return NextResponse.json(
                { error: 'MapKit JS key is not configured. Please set MAPKIT_JS_KEY environment variable.' },
                { status: 500 }
            );
        }

        return NextResponse.json({ key: mapkitKey }, { status: 200 });
    } catch (error) {
        console.error('Error getting MapKit key:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

