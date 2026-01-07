import { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  subtitle?: string;
};

const FeatureCard = ({ icon, title, subtitle }: FeatureCardProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="text-accent-foreground bg-primary/20 flex items-center justify-center rounded-full p-2">
        {icon}
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold">{title}</span>
        {subtitle && (
          <span className="text-xs text-neutral-500">{subtitle}</span>
        )}
      </div>
    </div>
  );
};

export default FeatureCard;
