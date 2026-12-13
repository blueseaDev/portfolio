import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { Accent, buttonStyles, Container, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-44 pb-32">
      <Container className="relative text-center">
        <div className="flex justify-center">
          <Eyebrow index="404">Not found</Eyebrow>
        </div>
        <h1 className="mx-auto mt-6 max-w-2xl text-5xl font-semibold tracking-[-0.045em] text-balance md:text-6xl">
          This page has been <Accent>refactored</Accent> out of existence.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          The link may be broken, or the page may have moved.
        </p>
        <div className="mt-10 flex justify-center">
          <Link href="/" className={buttonStyles.primary}>
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Back to home
          </Link>
        </div>
      </Container>
    </section>
  );
}
