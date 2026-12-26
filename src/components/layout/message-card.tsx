import AgeRows from "./age-rows";

type MessageCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function MessageCard({
  title,
  description,
  children,
}: MessageCardProps) {
  return (
    <main className="v-main">
      <div className="v-card">
        <h1 className="text-input-sm md:text-input">{title}</h1>
        <p className="mt-2 font-italic text-note text-smokey-grey italic">
          {description}
        </p>
        <div className="v-rule mt-8 md:mt-0">{children}</div>
        <AgeRows age={null} />
      </div>
    </main>
  );
}
