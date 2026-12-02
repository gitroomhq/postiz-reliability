import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@reliability/db/prisma';
import { AuthService } from '@reliability/core/auth.service';
import { loginResponse } from '@reliability/web/lib/auth';

export const POST = async (request: NextRequest) => {
  const form = await request.formData();
  const email = String(form.get('email') || '').trim().toLowerCase();
  const password = String(form.get('password') || '');
  const member = await prisma.member.findFirst({
    where: { email, deletedAt: null },
  });
  if (!member?.password || !AuthService.comparePassword(password, member.password)) {
    return NextResponse.redirect(
      new URL('/login?error=credentials', process.env.APP_URL),
      303
    );
  }
  return loginResponse(member);
};
