import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function GET() {
    try {
        const teamId = process.env.MAPKIT_TEAM_ID?.trim();
        const keyId = process.env.MAPKIT_KEY_ID?.trim();
        let privateKey = process.env.MAPKIT_PRIVATE_KEY?.trim() || '';

        if (!teamId || !keyId || !privateKey) {
            return NextResponse.json(
                { 
                    error: 'MapKit credentials are not configured. Please set MAPKIT_TEAM_ID, MAPKIT_KEY_ID, and MAPKIT_PRIVATE_KEY environment variables.' 
                },
                { status: 500 }
            );
        }

        privateKey = privateKey.replace(/\\n/g, '\n');
        
        const hasBeginHeader = privateKey.includes('-----BEGIN');
        const hasEndHeader = privateKey.includes('-----END');
        
        let keyContent = privateKey
            .replace(/-----BEGIN[^-]+-----/g, '')
            .replace(/-----END[^-]+-----/g, '')
            .replace(/\s+/g, '')
            .trim();
        
        if (!keyContent && !hasBeginHeader) {
            keyContent = privateKey.replace(/\s+/g, '').trim();
        }
        
        if (!keyContent) {
            return NextResponse.json(
                { 
                    error: 'Invalid private key format. Please ensure your MAPKIT_PRIVATE_KEY is a valid PEM-formatted private key.',
                    details: 'The key should start with "-----BEGIN PRIVATE KEY-----" and end with "-----END PRIVATE KEY-----"'
                },
                { status: 500 }
            );
        }
        
        const formattedContent = keyContent.match(/.{1,64}/g)?.join('\n') || keyContent;
        privateKey = `-----BEGIN PRIVATE KEY-----\n${formattedContent}\n-----END PRIVATE KEY-----`;

        if (!privateKey.endsWith('\n')) {
            privateKey += '\n';
        }
        
        if (!privateKey.startsWith('-----BEGIN PRIVATE KEY-----') || 
            !privateKey.includes('-----END PRIVATE KEY-----')) {
            return NextResponse.json(
                { 
                    error: 'Invalid private key format. Please ensure your MAPKIT_PRIVATE_KEY is a valid PEM-formatted private key.',
                    details: 'The key should start with "-----BEGIN PRIVATE KEY-----" and end with "-----END PRIVATE KEY-----"'
                },
                { status: 500 }
            );
        }

        const now = Math.floor(Date.now() / 1000);
        
        try {
            const token = jwt.sign(
                {
                    iss: teamId,
                    iat: now,
                    exp: now + 3600,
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
        return NextResponse.json(
            { 
                error: 'Failed to generate MapKit authorization token',
                details: errorMessage
            },
            { status: 500 }
        );
    }
}

