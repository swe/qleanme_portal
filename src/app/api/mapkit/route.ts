import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function GET() {
    try {
        // Get MapKit credentials from environment variables
        const teamId = process.env.MAPKIT_TEAM_ID?.trim();
        const keyId = process.env.MAPKIT_KEY_ID?.trim();
        let privateKey = process.env.MAPKIT_PRIVATE_KEY?.trim() || '';

        // Validate that credentials exist
        if (!teamId || !keyId || !privateKey) {
            console.error('Missing MapKit credentials:', {
                hasTeamId: !!teamId,
                hasKeyId: !!keyId,
                hasPrivateKey: !!privateKey,
            });
            return NextResponse.json(
                { 
                    error: 'MapKit credentials are not configured. Please set MAPKIT_TEAM_ID, MAPKIT_KEY_ID, and MAPKIT_PRIVATE_KEY environment variables.' 
                },
                { status: 500 }
            );
        }

        // Format private key properly for PEM format
        // Handle escaped newlines (common in environment variables)
        privateKey = privateKey.replace(/\\n/g, '\n');
        
        // Ensure the key has proper PEM headers if they're missing
        if (!privateKey.includes('BEGIN')) {
            // If key doesn't have headers, try to add them
            // This handles cases where only the key content is provided
            const keyContent = privateKey.replace(/\s+/g, '');
            privateKey = `-----BEGIN PRIVATE KEY-----\n${keyContent.match(/.{1,64}/g)?.join('\n') || keyContent}\n-----END PRIVATE KEY-----`;
        }

        // Validate key format
        if (!privateKey.includes('BEGIN PRIVATE KEY') || !privateKey.includes('END PRIVATE KEY')) {
            console.error('Invalid private key format. Key should be in PEM format.');
            return NextResponse.json(
                { 
                    error: 'Invalid private key format. The key must be in PEM format (starting with -----BEGIN PRIVATE KEY-----).' 
                },
                { status: 500 }
            );
        }

        // Generate JWT token for MapKit
        // Token expires in 1 hour
        const now = Math.floor(Date.now() / 1000);
        
        try {
            const token = jwt.sign(
                {
                    iss: teamId,
                    iat: now,
                    exp: now + 3600, // 1 hour expiration
                },
                privateKey,
                {
                    algorithm: 'ES256',
                    header: {
                        alg: 'ES256',
                        kid: keyId,
                    },
                }
            );

            return NextResponse.json({ token }, { status: 200 });
        } catch (jwtError: unknown) {
            const errorMessage = jwtError instanceof Error ? jwtError.message : 'Unknown JWT error';
            console.error('JWT signing error:', errorMessage);
            console.error('Error details:', jwtError);
            
            // Provide more specific error messages
            if (errorMessage.includes('PEM') || errorMessage.includes('key')) {
                return NextResponse.json(
                    { 
                        error: 'Invalid private key format. Please ensure your MAPKIT_PRIVATE_KEY is a valid PEM-formatted private key.',
                        details: 'The key should start with "-----BEGIN PRIVATE KEY-----" and end with "-----END PRIVATE KEY-----"'
                    },
                    { status: 500 }
                );
            }
            
            return NextResponse.json(
                { 
                    error: 'Failed to generate MapKit authorization token',
                    details: errorMessage
                },
                { status: 500 }
            );
        }
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error generating MapKit token:', errorMessage);
        console.error('Full error:', error);
        return NextResponse.json(
            { 
                error: 'Failed to generate MapKit authorization token',
                details: errorMessage
            },
            { status: 500 }
        );
    }
}

