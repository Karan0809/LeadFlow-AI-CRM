import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color,
}: Props) {

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-base-content/70">
            {title}
          </p>

          <h2 className="text-5xl font-bold mt-4">
            {value}
          </h2>

        </div>

        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center ${color}`}
        >

          <Icon
            className="text-neutral-content"
            size={30}
          />

        </div>

      </div>

    </div>
  );
}