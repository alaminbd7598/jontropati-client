import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main className="wrap grid flex-1 place-items-center py-16 text-center">
      <div>
        <p className="hire-tag text-5xl!">404</p>
        <h1 className="section-title mt-5">We could not find that page</h1>
        <p className="section-text mx-auto">The link may be old, or the equipment is no longer listed.</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/equipment" className="h-12">Browse equipment</ButtonLink>
          <ButtonLink href="/" variant="outline" className="h-12">Go home</ButtonLink>
        </div>
      </div>
    </main>
  );
}
