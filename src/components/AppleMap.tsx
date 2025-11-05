'use client';

import { useEffect, useRef, useState } from 'react';

interface MapKitInitOptions {
    authorizationCallback: (done: (token: string) => void) => void;
}

interface Coordinate {
    latitude: number;
    longitude: number;
}

interface CoordinateSpan {
    latitudeDelta: number;
    longitudeDelta: number;
}

interface CoordinateRegion {
    center: Coordinate;
    span: CoordinateSpan;
}

interface MarkerAnnotationOptions {
    title?: string;
    color?: string;
}

interface MapKitMap {
    region: CoordinateRegion;
    addAnnotation: (annotation: unknown) => void;
}

interface MapKit {
    init: (options: MapKitInitOptions) => void;
    Coordinate: new (latitude: number, longitude: number) => Coordinate;
    CoordinateRegion: new (center: Coordinate, span: CoordinateSpan) => CoordinateRegion;
    CoordinateSpan: new (latitudeDelta: number, longitudeDelta: number) => CoordinateSpan;
    Map: new (element: HTMLElement) => MapKitMap;
    MarkerAnnotation: new (coordinate: Coordinate, options?: MarkerAnnotationOptions) => unknown;
}

declare global {
    interface Window {
        mapkit?: MapKit;
    }
}

interface AppleMapProps {
    latitude: number;
    longitude: number;
    title?: string;
}

export default function AppleMap({ latitude, longitude, title = 'QleanMe Location' }: AppleMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<MapKitMap | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Fetch MapKit key from API route (allows using MAPKIT_JS_KEY without NEXT_PUBLIC_ prefix)
        async function loadMapKit() {
            try {
                const response = await fetch('/api/mapkit');
                if (!response.ok) {
                    const errorData = await response.json();
                    setError(errorData.error || 'Failed to get MapKit key');
                    setIsLoading(false);
                    return;
                }

                const data = await response.json();
                const mapkitKey = data.key;

                if (!mapkitKey) {
                    setError('MapKit JS key is not configured. Please set MAPKIT_JS_KEY environment variable.');
                    setIsLoading(false);
                    return;
                }

                // Load MapKit JS
                if (!window.mapkit) {
                    const script = document.createElement('script');
                    script.src = 'https://cdn.apple-mapkit.com/mk/5.x.x/mapkit.js';
                    script.async = true;
                    script.onload = () => {
                        initializeMap(mapkitKey);
                    };
                    script.onerror = () => {
                        setError('Failed to load MapKit JS');
                        setIsLoading(false);
                    };
                    document.head.appendChild(script);
                } else {
                    initializeMap(mapkitKey);
                }
            } catch (err) {
                setError('Failed to load MapKit configuration');
                setIsLoading(false);
                console.error('Error loading MapKit:', err);
            }
        }

        loadMapKit();

        function initializeMap(key: string) {
            if (!mapRef.current || !window.mapkit) {
                setError('MapKit is not available');
                setIsLoading(false);
                return;
            }

            try {
                // Initialize MapKit
                window.mapkit.init({
                    authorizationCallback: function(done: (token: string) => void) {
                        done(key);
                    }
                });

                // Create coordinate
                const coordinate = new window.mapkit.Coordinate(latitude, longitude);

                // Create map
                const map = new window.mapkit.Map(mapRef.current);
                map.region = new window.mapkit.CoordinateRegion(
                    coordinate,
                    new window.mapkit.CoordinateSpan(0.01, 0.01)
                );

                // Add marker
                const annotation = new window.mapkit.MarkerAnnotation(coordinate, {
                    title: title,
                    color: '#5A8CF5' // Brand blue color
                });
                map.addAnnotation(annotation);

                mapInstanceRef.current = map;
                setIsLoading(false);
            } catch (err) {
                setError('Failed to initialize map');
                setIsLoading(false);
                console.error('MapKit initialization error:', err);
            }
        }

        return () => {
            // Cleanup if needed
            if (mapInstanceRef.current) {
                mapInstanceRef.current = null;
            }
        };
    }, [latitude, longitude, title]);

    if (error) {
        return (
            <div 
                className="mil-map-frame"
                style={{ 
                    width: '100%', 
                    height: '100%', 
                    minHeight: '50vh',
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f3f4f6',
                    color: '#666',
                    padding: '2rem',
                    textAlign: 'center'
                }}
            >
                <div>
                    <p style={{ marginBottom: '1rem' }}>{error}</p>
                    <p style={{ fontSize: '0.9rem' }}>
                        <a 
                            href={`https://maps.apple.com/?q=${latitude},${longitude}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            style={{ color: '#5A8CF5', textDecoration: 'underline' }}
                        >
                            Open in Apple Maps
                        </a>
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div 
            ref={mapRef} 
            className="mil-map-frame"
            style={{ 
                width: '100%', 
                height: '100%', 
                minHeight: '50vh',
                borderRadius: '1rem',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            {isLoading && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f3f4f6',
                    zIndex: 1
                }}>
                    <p style={{ color: '#666' }}>Loading map...</p>
                </div>
            )}
        </div>
    );
}

