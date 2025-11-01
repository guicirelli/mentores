import * as Icons from 'react-icons/fi';

export default function FeatureCard({ icon, title, description }) {
  const Icon = Icons[icon] || Icons.FiStar;

  return (
    <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-brand" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

