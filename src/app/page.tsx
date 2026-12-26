import { AgeCalculator } from "@/views/home";

export default function Home() {
  return (
    <main className="grow px-4 pt-22 pb-12 md:px-6 md:pt-[max(2rem,50dvh-20.375rem)]">
      <h1 className="sr-only">Age calculator</h1>
      <AgeCalculator />
    </main>
  );
}
