export default function Service({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ReactElement<{ size: number }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex px-2 md:px-8 py-6 gap-4 items-start">
      <div>{Icon}</div>
      <div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-lg text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
