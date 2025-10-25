export function FeatureCard({
    icon,
    title,
    desc,
}: {
    icon: React.ReactNode;
    title: string;
    desc: string;
}) {
    return (
        <div className="bg-card/60 backdrop-blur-md border border-border/20 rounded-2xl p-8 hover:shadow-md hover:bg-card/80 transition">
            {icon}
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground">{desc}</p>
        </div>
    );
}