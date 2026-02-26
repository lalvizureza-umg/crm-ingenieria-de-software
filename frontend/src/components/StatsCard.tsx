interface StatsCardProps {
  title: string;
  value: number;
  color: 'green' | 'red' | 'blue';
}

const colorClasses = {
  green: 'bg-green-500',
  red: 'bg-red-500',
  blue: 'bg-blue-600',
};

export default function StatsCard({ title, value, color }: StatsCardProps) {
  return (
    <div className={`${colorClasses[color]} text-white rounded-lg p-6 min-w-[200px]`}>
      <p className="text-sm font-medium opacity-90">{title}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}
