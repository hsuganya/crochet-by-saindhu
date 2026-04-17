import { loginAction } from "@/app/login/actions";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = (await searchParams) ?? {};
  const hasError = params.error === "1";

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900">Login</h1>
        <p className="mt-1 text-sm text-zinc-600">Sign in to manage crochet classes.</p>
        {hasError ? (
          <p className="mt-3 rounded-lg bg-rose-100 px-3 py-2 text-sm text-rose-700">
            Invalid username or password.
          </p>
        ) : null}

        <form action={loginAction} className="mt-5 space-y-4">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-medium text-zinc-700">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="email"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-zinc-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}
