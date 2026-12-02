import crypto from 'crypto';
import { hashSync } from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const email = (process.argv[2] || '').trim().toLowerCase();
const role = (process.argv[3] || 'VIEWER').toUpperCase();
if (!/^[^@\s]+@postiz\.com$/.test(email) || !['ADMIN', 'VIEWER'].includes(role)) {
  console.error('Usage: pnpm seed:member <name@postiz.com> [admin|viewer]');
  process.exit(1);
}

const password = crypto.randomBytes(12).toString('base64url');
const prisma = new PrismaClient();
const existing = await prisma.member.findUnique({ where: { email } });
await prisma.$transaction([
  prisma.member.upsert({
    where: { email },
    update: { role, password: hashSync(password, 10), deletedAt: null },
    create: { email, role, password: hashSync(password, 10) },
  }),
  prisma.auditLog.create({
    data: { actor: 'seed', action: 'member.seed', data: { email, role } },
  }),
]);
console.log(
  `${email} (${role.toLowerCase()}) ${existing ? 'password reset' : 'created'}, temporary password: ${password}`
);
await prisma.$disconnect();
