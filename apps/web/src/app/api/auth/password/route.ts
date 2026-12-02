import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@reliability/db/prisma';
import { AuthService } from '@reliability/core/auth.service';
import { getSession } from '@reliability/web/lib/auth';

const back = (result: string) =>
  NextResponse.redirect(
    new URL(`/account?result=${result}`, process.env.APP_URL),
    303
  );

export const POST = async (request: NextRequest) => {
  const session = await getSession();
  if (!session || session.actor !== session.member.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const form = await request.formData();
  const current = String(form.get('current') || '');
  const next = String(form.get('next') || '');
  if (
    !session.member.password ||
    !AuthService.comparePassword(current, session.member.password)
  ) {
    return back('wrong');
  }
  if (
    next.length < 12 ||
    Buffer.byteLength(next) > 72 ||
    next !== String(form.get('confirm') || '')
  ) {
    return back('invalid');
  }
  await prisma.$transaction([
    prisma.member.update({
      where: { id: session.member.id },
      data: { password: AuthService.hashPassword(next) },
      select: { id: true },
    }),
    prisma.auditLog.create({
      data: { memberId: session.member.id, actor: session.actor, action: 'member.password' },
    }),
  ]);
  return back('changed');
};
