import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory rate limiting (resets on function cold start)
const submissionTracker: { [key: string]: number[] } = {};

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hourAgo = now - 60 * 60 * 1000; // 1 hour ago

  if (submissionTracker[ip]) {
    submissionTracker[ip] = submissionTracker[ip].filter(
      (timestamp) => timestamp > hourAgo
    );
  } else {
    submissionTracker[ip] = [];
  }

  if (submissionTracker[ip].length >= 2) {
    return true;
  }

  submissionTracker[ip].push(now);
  return false;
}

function validateContact(contact: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telegramRegex = /^@?[a-z][a-z0-9_]{3,31}$/i;
  return emailRegex.test(contact) || telegramRegex.test(contact);
}

// Visitors may type Persian or Arabic digits.
function normalizePhone(phone: string): string {
  return phone
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\s().-]/g, '');
}

function validatePhone(phone: string): boolean {
  return /^\+?[0-9]{7,15}$/.test(phone);
}

function sanitizeInput(input: string): string {
  return input.trim().slice(0, 1000);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-real-ip') ||
    'unknown';

  const { kind, ...body } = await request.json();
  const isCall = kind === 'call';
  const name = sanitizeInput(String(body.name ?? ''));
  const message = sanitizeInput(String(body.message ?? ''));
  const contact = isCall
    ? normalizePhone(sanitizeInput(String(body.phone ?? '')))
    : sanitizeInput(String(body.email ?? ''));

  if (!name || !contact || (!isCall && !message)) {
    return NextResponse.json(
      { error: isCall ? 'Name and phone number are required' : 'All fields are required' },
      { status: 400 }
    );
  }

  if (isCall && !validatePhone(contact)) {
    return NextResponse.json(
      { error: 'Enter a phone number, such as 0912 345 6789 or +971 50 123 4567' },
      { status: 400 }
    );
  }

  if (!isCall && !validateContact(contact)) {
    return NextResponse.json(
      { error: 'Enter an email address or a Telegram username' },
      { status: 400 }
    );
  }

  // Checked after validation so a mistyped number does not use up an attempt.
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429 }
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error('Missing Telegram environment variables');
    return NextResponse.json(
      { error: 'Server configuration error' },
      { status: 500 }
    );
  }

  const telegramMessage = isCall
    ? `Call request: ${name}
Phone: ${contact}${message ? `\nAbout: ${message}` : ''}`
    : `New message: ${name}
Email or Telegram: ${contact}
Message: ${message}`;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Telegram API error:', errorData);
      throw new Error('Telegram API error');
    }

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
    });
  } catch (error) {
    console.error('Error sending to Telegram:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}
