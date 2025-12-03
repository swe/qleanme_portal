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

        // Get Mapbox access token from environment variables
        const mapboxToken = process.env.MAPBOX_ACCESS_TOKEN?.trim();

        if (!mapboxToken) {
            console.error('Mapbox access token is not configured');
            return NextResponse.json(
                { error: 'Mapbox service is not configured. Please set MAPBOX_ACCESS_TOKEN environment variable.' },
                { status: 500 }
            );
        }

        // Build Mapbox Geocoding API URL
        // Using forward geocoding endpoint
        const baseUrl = 'https://api.mapbox.com/geocoding/v5/mapbox.places';
        const encodedQuery = encodeURIComponent(query);
        
        // Limit to Canada (CA) and Greater Vancouver Area
        const countryCode = 'ca';
        
        // Greater Vancouver Area bounding box
        // West, South, East, North (longitude, latitude)
        // Covers: Vancouver, Burnaby, Richmond, Surrey, North Vancouver, West Vancouver, Coquitlam, etc.
        const vancouverBbox = '-123.35,49.0,-122.0,49.5';
        
        // Build URL with bbox to restrict to Greater Vancouver Area
        let url = `${baseUrl}/${encodedQuery}.json?access_token=${mapboxToken}&country=${countryCode}&bbox=${vancouverBbox}&types=address,poi&limit=5`;
        
        if (proximity) {
            url += `&proximity=${proximity}`;
        }

        // Fetch from Mapbox API
        const response = await fetch(url);

        if (!response.ok) {
            const errorData = await response.text();
            console.error('Mapbox API error:', response.status, errorData);
            return NextResponse.json(
                { error: 'Failed to fetch addresses from Mapbox', details: errorData },
                { status: response.status }
            );
        }

        const data = await response.json();

        // Filter to ensure only Canadian addresses in Greater Vancouver Area are returned
        // Check context for country code 'CA' and verify coordinates are within bbox
        const vancouverBboxCoords = {
            west: -123.35,
            south: 49.0,
            east: -122.0,
            north: 49.5
        };
        
        const vancouverFeatures = data.features.filter((feature: any) => {
            // Check if country code is CA in context
            const countryContext = feature.context?.find((ctx: any) => 
                ctx.id?.startsWith('country')
            );
            const isCanada = countryContext?.short_code === 'ca' || countryContext?.short_code === 'CA';
            
            // Verify coordinates are within Greater Vancouver Area bbox
            const [longitude, latitude] = feature.geometry.coordinates;
            const isInVancouver = longitude >= vancouverBboxCoords.west && 
                                 longitude <= vancouverBboxCoords.east &&
                                 latitude >= vancouverBboxCoords.south && 
                                 latitude <= vancouverBboxCoords.north;
            
            return isCanada && isInVancouver;
        });

        // Transform Mapbox response to a simpler format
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
        console.error('Error in Mapbox geocoding:', errorMessage);
        console.error('Full error:', error);
        return NextResponse.json(
            { 
                error: 'Failed to fetch address suggestions',
                details: errorMessage
            },
            { status: 500 }
        );
    }
}

