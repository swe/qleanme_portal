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
        // Handle escaped newlines (common in environment variables like Vercel)
        privateKey = privateKey.replace(/\\n/g, '\n');
        
        // Remove any existing whitespace/newlines to normalize
        // Then rebuild the key in proper PEM format
        const hasBeginHeader = privateKey.includes('-----BEGIN');
        const hasEndHeader = privateKey.includes('-----END');
        
        // Extract the key content (remove headers and whitespace)
        let keyContent = privateKey
            .replace(/-----BEGIN[^-]+-----/g, '')
            .replace(/-----END[^-]+-----/g, '')
            .replace(/\s+/g, '') // Remove all whitespace
            .trim();
        
        // If no key content found, try to use the original
        if (!keyContent && !hasBeginHeader) {
            keyContent = privateKey.replace(/\s+/g, '').trim();
        }
        
        // Validate that we have key content
        if (!keyContent) {
            console.error('Invalid private key: No key content found');
            return NextResponse.json(
                { 
                    error: 'Invalid private key format. Please ensure your MAPKIT_PRIVATE_KEY is a valid PEM-formatted private key.',
                    details: 'The key should start with "-----BEGIN PRIVATE KEY-----" and end with "-----END PRIVATE KEY-----"'
                },
                { status: 500 }
            );
        }
        
        // Rebuild the key in proper PEM format with correct line breaks
        // PEM keys should have lines of max 64 characters
        const formattedContent = keyContent.match(/.{1,64}/g)?.join('\n') || keyContent;
        privateKey = `-----BEGIN PRIVATE KEY-----\n${formattedContent}\n-----END PRIVATE KEY-----`;

        // Ensure it ends with newline (required for PEM format)
        if (!privateKey.endsWith('\n')) {
            privateKey += '\n';
        }
        
        // Final validation - ensure proper PEM format
        if (!privateKey.startsWith('-----BEGIN PRIVATE KEY-----') || 
            !privateKey.includes('-----END PRIVATE KEY-----')) {
            console.error('Invalid private key format after processing');
            return NextResponse.json(
                { 
                    error: 'Invalid private key format. Please ensure your MAPKIT_PRIVATE_KEY is a valid PEM-formatted private key.',
                    details: 'The key should start with "-----BEGIN PRIVATE KEY-----" and end with "-----END PRIVATE KEY-----"'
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

