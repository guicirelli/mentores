import { FiInstagram, FiLinkedin, FiMessageCircle } from 'react-icons/fi';

export default function Footer({ business, theme }) {
  const socialIcons = {
    instagram: FiInstagram,
    linkedin: FiLinkedin,
    whatsapp: FiMessageCircle,
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo e Tagline */}
          <div>
            <h3 className="font-bold text-xl mb-2">{business.brandName}</h3>
            <p className="text-gray-400">{business.brandTagline}</p>
          </div>

          {/* Links Úteis */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-2">
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                Sobre Nós
              </a>
              <a href="#features" className="text-gray-400 hover:text-white transition-colors">
                Diferenciais
              </a>
              <a href="#pricing" className="text-gray-400 hover:text-white transition-colors">
                Planos
              </a>
              <a href="#testimonials" className="text-gray-400 hover:text-white transition-colors">
                Depoimentos
              </a>
            </nav>
          </div>

          {/* Contato e Social */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="flex flex-col gap-2 text-gray-400 mb-4">
              <a href={`mailto:${business.brandEmail}`} className="hover:text-white transition-colors">
                {business.brandEmail}
              </a>
              <a href={`tel:${business.brandPhone}`} className="hover:text-white transition-colors">
                {business.brandPhone}
              </a>
            </div>

            {theme.footer.showSocial && (
              <div className="flex gap-4">
                {Object.entries(business.social).map(([platform, url]) => {
                  const Icon = socialIcons[platform];
                  if (!Icon) return null;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand transition-colors"
                      aria-label={platform}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>{theme.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

