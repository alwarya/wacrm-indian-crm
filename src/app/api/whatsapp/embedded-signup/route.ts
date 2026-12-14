import { NextResponse } from 'next/server'
import { embeddedSignupEnv } from '@/lib/whatsapp/embedded-signup'

/**
 * GET /api/whatsapp/embedded-signup
 *
 * Tells Settings whether to show "Connect with Facebook". Only a
 * boolean: no ids or secrets leave the server.
 */
export async function GET() {
  return NextResponse.json({ enabled: embeddedSignupEnv() !== null })
}
