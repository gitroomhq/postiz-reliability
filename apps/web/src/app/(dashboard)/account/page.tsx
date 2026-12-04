const input = 'rounded border border-neutral-700 bg-neutral-950 px-3 py-2';

const results: Record<string, { text: string; className: string }> = {
  changed: { text: 'Password changed.', className: 'text-green-400' },
  wrong: { text: 'The current password is wrong.', className: 'text-red-400' },
  invalid: {
    text: 'The new password must have 12 to 72 characters and match its confirmation.',
    className: 'text-red-400',
  },
};

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ result?: string }>;
}) {
  const key = (await searchParams).result || '';
  const result = Object.prototype.hasOwnProperty.call(results, key) ? results[key] : undefined;
  return (
    <form
      action="/api/auth/password"
      method="post"
      className="flex w-96 flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-6"
    >
      <h1 className="text-lg font-semibold">Change password</h1>
      {!!result && <div className={result.className}>{result.text}</div>}
      <input name="current" type="password" required placeholder="Current password" className={input} />
      <input name="next" type="password" required minLength={12} placeholder="New password (12 to 72 characters)" className={input} />
      <input name="confirm" type="password" required minLength={12} placeholder="Confirm new password" className={input} />
      <button className="rounded bg-neutral-700 px-3 py-2 font-medium">Change password</button>
    </form>
  );
}
