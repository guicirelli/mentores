import { FiCheck } from 'react-icons/fi';
import CtaButton from './CtaButton';

export default function PricingCard({ name, price, period, features, cta, featured }) {
  return (
    <div className={`
      relative p-8 rounded-lg border-2 transition-all duration-200 hover:shadow-xl
      ${featured 
        ? 'border-brand bg-brand/5 dark:bg-brand/10 scale-105' 
        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
      }
    `}>
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white px-4 py-1 rounded-full text-sm font-semibold">
          Mais Popular
        </div>
      )}
      
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        <div className="flex items-end justify-center gap-1 mb-1">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-gray-600 dark:text-gray-400 mb-1">{period}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <FiCheck className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <CtaButton variant={featured ? "primary" : "outline"} href="#cta">
        {cta}
      </CtaButton>
    </div>
  );
}

