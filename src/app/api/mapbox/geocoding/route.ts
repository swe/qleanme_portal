import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const query = searchParams.get('q');
        const proximity = searchParams.get('proximity'); // Optional: "longitude,latitude" for bias results

        if (!query || query.trim().length === 0) {
            return NextResponse.json(
                { error: 'Query parameter "q" is required' },
                { status: 400 }
            );
        }

        const mapboxToken = process.env.MAPBOX_ACCESS_TOKEN?.trim();

        if (!mapboxToken) {
            return NextResponse.json(
                { error: 'Mapbox service is not configured. Please set MAPBOX_ACCESS_TOKEN environment variable.' },
                { status: 500 }
            );
        }

        const baseUrl = 'https://api.mapbox.com/geocoding/v5/mapbox.places';
        const encodedQuery = encodeURIComponent(query);
        
        const countryCode = 'ca';
        const vancouverBbox = '-123.35,49.0,-122.0,49.5';
        
        let url = `${baseUrl}/${encodedQuery}.json?access_token=${mapboxToken}&country=${countryCode}&bbox=${vancouverBbox}&types=address,poi&limit=5`;
        
        if (proximity) {
            url += `&proximity=${proximity}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            const errorData = await response.text();
            return NextResponse.json(
                { error: 'Failed to fetch addresses from Mapbox', details: errorData },
                { status: response.status }
            );
        }

        const data = await response.json();

        const vancouverBboxCoords = {
            west: -123.35,
            south: 49.0,
            east: -122.0,
            north: 49.5
        };
        
        const vancouverFeatures = data.features.filter((feature: any) => {
            const countryContext = feature.context?.find((ctx: any) => 
                ctx.id?.startsWith('country')
            );
            const isCanada = countryContext?.short_code === 'ca' || countryContext?.short_code === 'CA';
            
            const [longitude, latitude] = feature.geometry.coordinates;
            const isInVancouver = longitude >= vancouverBboxCoords.west && 
                                 longitude <= vancouverBboxCoords.east &&
                                 latitude >= vancouverBboxCoords.south && 
                                 latitude <= vancouverBboxCoords.north;
            
            return isCanada && isInVancouver;
        });

        const suggestions = vancouverFeatures.map((feature: any) => ({
            id: feature.id,
            placeName: feature.place_name,
            address: feature.place_name,
            coordinates: feature.geometry.coordinates, // [longitude, latitude]
            context: feature.context || [],
        }));

        return NextResponse.json({ suggestions }, { status: 200 });
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json(
            { 
                error: 'Failed to fetch address suggestions',
                details: errorMessage
            },
            { status: 500 }
        );
    }
}

