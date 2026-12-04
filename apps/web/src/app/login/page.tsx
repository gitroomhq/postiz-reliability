import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@reliability/web/lib/auth';

const input = 'rounded border border-neutral-700 bg-neutral-950 px-3 py-2';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getSession()) {
    redirect('/');
  }
  const { error } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        action="/api/auth/login"
        method="post"
        className="flex w-80 flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-6"
      >
        <h1 className="text-lg font-semibold">Postiz Reliability</h1>
        {!!error && <div className="text-red-400">Wrong email or password.</div>}
        <input name="email" type="email" required placeholder="name@postiz.com" className={input} />
        <input name="password" type="password" required placeholder="Password" className={input} />
        <button className="rounded bg-neutral-700 px-3 py-2 font-medium">Sign in</button>
        <Link href="/signup" className="text-center text-sm text-neutral-400 hover:text-neutral-200">
          No account? Sign up
        </Link>
      </form>
    </div>
  );
}
