import { ArrowIcon } from "@/components/icons";
import { MessageCard } from "@/components/layout";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There is nothing at this address, so there is no age to work out.";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <MessageCard title="This page was never born" description={description}>
      <Link href="/" className="group/action v-action">
        Back to the calculator
        <span className="v-disc group-hover/action:bg-off-black">
          <ArrowIcon className="h-6 w-auto rotate-90 md:h-11" />
        </span>
      </Link>
    </MessageCard>
  );
}
