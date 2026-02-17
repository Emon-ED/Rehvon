"use client";

interface Stat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
}

interface DashboardStatsProps {
  stats: Stat[];
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-luxury-cream rounded-lg flex items-center justify-center text-luxury-black">
              {stat.icon}
            </div>
            {stat.change && (
              <span className="text-xs font-body text-green-600 bg-green-50 px-2 py-1 rounded">
                {stat.change}
              </span>
            )}
          </div>
          <p className="text-2xl font-display font-bold text-luxury-black">
            {stat.value}
          </p>
          <p className="text-sm font-body text-luxury-silver mt-1">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
