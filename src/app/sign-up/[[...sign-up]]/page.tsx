import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";

// Placeholder links — replace with the real pages when they exist.
const TERMS_URL = "#";
const PRIVACY_URL = "#";

export default function SignUpPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
      <Suspense>
        <SignUp />
      </Suspense>
      <p className="max-w-[25rem] text-center text-xs leading-relaxed text-black/60 dark:text-white/60">
        By signing up, I agree to Korrel8&apos;s{" "}
        <a href={TERMS_URL} className="underline underline-offset-2 hover:text-foreground">
          Terms of Service
        </a>{" "}
        and acknowledge the{" "}
        <a href={PRIVACY_URL} className="underline underline-offset-2 hover:text-foreground">
          Privacy Statement
        </a>
        .
      </p>
    </main>
  );
}
