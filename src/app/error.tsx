"use client";

import { ArrowIcon } from "@/components/icons";
import { MessageCard } from "@/components/layout";

type HomeErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function HomeError({ reset }: HomeErrorProps) {
  return (
    <MessageCard
      title="We lost count"
      description="Something broke on our side. Try again and enter the date once more."
    >
      <button type="button" onClick={reset} className="group/action v-action">
        Try again
        <span className="v-disc group-hover/action:bg-off-black">
          <ArrowIcon className="h-6 w-auto md:h-11" />
        </span>
      </button>
    </MessageCard>
  );
}
