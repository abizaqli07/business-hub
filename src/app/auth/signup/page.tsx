import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Settings2, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function Features() {
  return (
    <section className="bg-zinc-50 py-16 md:py-32 dark:bg-transparent">
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center animate-in fade-in-0 zoom-in-80 slide-in-from-top-40 duration-1000">
          <h2 className="text-balance text-3xl font-semibold lg:text-4xl">
            Create Your Account
          </h2>
          <p className="mt-4">
            Join our community and connect with the right business partners.
            Choose your role to get started.
          </p>
        </div>
        <div className="@min-4xl:max-w-2xl @min-4xl:grid-cols-2 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
          <Link href={"/auth/signup/seller"}>
            <Card className="group shadow-zinc-950/5 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-1000">
              <CardHeader className="pb-3">
                <CardDecorator>
                  <Zap className="size-6" aria-hidden />
                </CardDecorator>

                <h3 className="mt-6 font-medium text-xl">I'm a Seller</h3>
              </CardHeader>

              <CardContent>
                <p className="text-sm">
                  List your business, reach the right buyers, and take the first
                  step toward closing your next deal.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href={"/auth/signup/buyer"}>
            <Card className="group shadow-zinc-950/5 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-1500">
              <CardHeader className="pb-3">
                <CardDecorator>
                  <Settings2 className="size-6" aria-hidden />
                </CardDecorator>

                <h3 className="mt-6 font-medium text-xl">I'm a Buyer</h3>
              </CardHeader>

              <CardContent>
                <p className="text-sm">
                  Discover businesses that fit your goals, receive offers
                  directly, and move faster toward your next acquisition.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </section>
  );
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div className="relative mx-auto size-36 duration-200 [--color-border:color-mix(in_oklab,var(--color-zinc-950)10%,transparent)] group-hover:[--color-border:color-mix(in_oklab,var(--color-zinc-950)20%,transparent)] dark:[--color-border:color-mix(in_oklab,var(--color-white)15%,transparent)] dark:group-hover:bg-white/5 dark:group-hover:[--color-border:color-mix(in_oklab,var(--color-white)20%,transparent)]">
    <div
      aria-hidden
      className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px]"
    />
    <div
      aria-hidden
      className="bg-radial to-background absolute inset-0 from-transparent to-75%"
    />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-l border-t">
      {children}
    </div>
  </div>
);
