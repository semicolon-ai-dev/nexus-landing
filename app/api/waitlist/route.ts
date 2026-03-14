import { NextRequest, NextResponse } from 'next/server'

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/waitlist
// Accepts { email: string } and stores it.
// Drop-in: swap the console.log for a DB write, Resend email, or Loops.so call.
// ─────────────────────────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const email = (body?.email ?? '').toString().trim().toLowerCase()

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    // ── Plug in your storage / email service here ──────────────────────────
    // Examples:
    //   await db.insert({ email, joinedAt: new Date() })
    //   await loops.createContact({ email })
    //   await resend.emails.send({ to: email, ... })
    // ───────────────────────────────────────────────────────────────────────
    console.log(`[waitlist] new signup: ${email}`)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
