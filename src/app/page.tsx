import { Suspense } from "react";
import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { CopyLink } from "@/components/copy-link";
import { buildUserLink, getOrCreateLinkCode } from "@/lib/user-link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between px-6 py-4">
        <a href="https://korrel8.ai" className="font-semibold tracking-tight">
          Korrel8
        </a>
        <UserButton />
      </header>

      <main className="flex flex-1 items-center justify-center p-6">
        <section className="flex w-full max-w-lg flex-col gap-4">
          <Suspense fallback={<LinkSkeleton />}>
            <UserLink />
          </Suspense>
        </section>
      </main>
    </div>
  );
}

async function UserLink() {
  // proxy.ts already requires sign-in; this guards against misconfiguration.
  const user = await currentUser();
  if (!user) redirect("/sign-in");

  const code = await getOrCreateLinkCode(user);
  const name = user.firstName || user.primaryEmailAddress?.emailAddress;

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {name ? `Welcome, ${name}` : "Welcome"}
      </h1>
      <p className="text-black/60 dark:text-white/60">
        This is your personal link. Share it anywhere — it&apos;s unique to
        your account.
      </p>
      <CopyLink link={buildUserLink(code)} />
    </>
  );
}

function LinkSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your link" className="flex flex-col gap-4">
      <div className="h-8 w-56 animate-pulse rounded bg-black/10 dark:bg-white/10" />
      <div className="h-5 w-full animate-pulse rounded bg-black/10 dark:bg-white/10" />
      <div className="h-11 w-full animate-pulse rounded-lg bg-black/10 dark:bg-white/10" />
    </div>
  );
}
