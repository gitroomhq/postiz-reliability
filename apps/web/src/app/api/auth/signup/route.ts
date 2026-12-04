import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@reliability/db/prisma';
import { AuthService } from '@reliability/core/auth.service';
import { loginResponse } from '@reliability/web/lib/auth';

const back = (error: string) =>
  NextResponse.redirect(new URL(`/signup?error=${error}`, process.env.APP_URL), 303);

export const POST = async (request: NextRequest) => {
  const form = await request.formData();
  const email = String(form.get('email') || '').trim().toLowerCase();
  const password = String(form.get('password') || '');
  if (!/^[^@\s]+@postiz\.com$/.test(email)) {
    return back('email');
  }
  if (
    password.length < 12 ||
    Buffer.byteLength(password) > 72 ||
    password !== String(form.get('confirm') || '')
  ) {
    return back('password');
  }
  if (await prisma.member.findUnique({ where: { email }, select: { id: true } })) {
    return back('exists');
  }
  const member = await prisma.member.create({
    data: {
      email,
      role: 'ADMIN',
      password: AuthService.hashPassword(password),
      auditLogs: { create: { actor: email, action: 'member.signup' } },
    },
  });
  return loginResponse(member);
};
