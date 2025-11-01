import { FiStar } from 'react-icons/fi';

export default function TestimonialCard({ name, role, rating, text }) {
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-200">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
          {initials}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold">{name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">{role}</p>
        </div>
      </div>
      
      <div className="flex gap-1 mb-3">
        {[...Array(rating)].map((_, i) => (
          <FiStar key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      
      <p className="text-gray-700 dark:text-gray-300 italic">
        &ldquo;{text}&rdquo;
      </p>
    </div>
  );
}

