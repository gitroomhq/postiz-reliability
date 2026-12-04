import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@reliability/web/lib/auth';

const input = 'rounded border border-neutral-700 bg-neutral-950 px-3 py-2';

const errors: Record<string, string> = {
  email: 'Use your @postiz.com email.',
  password: 'The password must have 12 to 72 characters and match its confirmation.',
  exists: 'An account with this email already exists.',
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getSession()) {
    redirect('/');
  }
  const key = (await searchParams).error || '';
  const error = Object.prototype.hasOwnProperty.call(errors, key) ? errors[key] : undefined;
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        action="/api/auth/signup"
        method="post"
        className="flex w-80 flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-6"
      >
        <h1 className="text-lg font-semibold">Postiz Reliability</h1>
        {!!error && <div className="text-red-400">{error}</div>}
        <input name="email" type="email" required placeholder="name@postiz.com" className={input} />
        <input name="password" type="password" required minLength={12} placeholder="Password (12 to 72 characters)" className={input} />
        <input name="confirm" type="password" required minLength={12} placeholder="Confirm password" className={input} />
        <button className="rounded bg-neutral-700 px-3 py-2 font-medium">Sign up</button>
        <Link href="/login" className="text-center text-sm text-neutral-400 hover:text-neutral-200">
          Have an account? Sign in
        </Link>
      </form>
    </div>
  );
}
