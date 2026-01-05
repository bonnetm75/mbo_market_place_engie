import { Link } from 'react-router-dom';
import { ExternalLink, Linkedin, Twitter, Youtube } from 'lucide-react';
import logoImage from '../../assets/logo.png';

interface FooterProps {
  withSidebar?: boolean;
}

const Footer = ({ withSidebar = false }: FooterProps) => {
  const sidebarMargin = withSidebar ? 'lg:ml-20' : '';
  const currentYear = new Date().getFullYear();
  
  // Menu links - Main navigation sections
  const menuLinks = [
    {
      title: 'Marketplace',
      links: [
        { label: 'Browse Datasets', path: '/marketplace' },
        { label: 'Business Domains', path: '/marketplace?category=energy-balancing' },
        { label: 'Corporate Functions', path: '/marketplace?category=finance' },
        { label: 'My Data', path: '/my-data' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', path: '/documentation' },
        { label: 'API Reference', path: '/api-docs' },
        { label: 'Getting Started', path: '/getting-started' },
        { label: 'Support', path: '/support' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About ENGIE', path: 'https://www.engie.com', external: true },
        { label: 'Careers', path: 'https://www.engie.com/en/candidates', external: true },
        { label: 'Press', path: 'https://www.engie.com/en/journalists', external: true },
        { label: 'Contact Us', path: '/contact' },
      ]
    },
  ];

  // Social links
  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/engie', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/ENGIEgroup', label: 'Twitter' },
    { icon: Youtube, href: 'https://www.youtube.com/user/aboratorin', label: 'YouTube' },
  ];

  // Legal/bottom links
  const legalLinks = [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Use', path: '/terms' },
    { label: 'Cookie Settings', path: '/cookies' },
    { label: 'Accessibility', path: '/accessibility' },
  ];

  return (
    <footer className={`mt-auto transition-all duration-300 ${sidebarMargin}`}>
      {/* Gradient Ray - ENGIE Brand Element */}
      <div className="h-1 bg-gradient-to-r from-[#00AAFF] via-[#23D2B5] to-[#00AAFF]"></div>
      
      {/* Main Footer - Light Background following ENGIE Fluid Design System */}
      <div className="bg-[#F5F5F5] dark:bg-slate-800">
        <div className={`px-6 lg:px-8 py-10 ${withSidebar ? '' : 'container mx-auto'}`}>
          
          {/* Top Section - Logo and Menu Links */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <Link to="/" className="inline-block group">
                <img 
                  src={logoImage} 
                  alt="ENGIE" 
                  className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
                Acting to accelerate the transition towards a carbon-neutral economy.
              </p>
            </div>
            
            {/* Menu Links Grid */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
              {menuLinks.map((section) => (
                <div key={section.title}>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {section.links.map((link) => (
                      <li key={link.path}>
                        {link.external ? (
                          <a 
                            href={link.path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#00AAFF] dark:hover:text-[#00AAFF] transition-colors duration-200 inline-flex items-center"
                          >
                            {link.label}
                            <ExternalLink className="w-3 h-3 ml-1 opacity-50" />
                          </a>
                        ) : (
                          <Link 
                            to={link.path}
                            className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#00AAFF] dark:hover:text-[#00AAFF] transition-colors duration-200"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="flex-shrink-0">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide mb-4">
                Follow Us
              </h3>
              <div className="flex items-center space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-[#00AAFF] hover:bg-[#00AAFF] flex items-center justify-center transition-all duration-300 group shadow-sm"
                  >
                    <social.icon className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar - Separator and Legal */}
        <div className="border-t border-slate-200 dark:border-slate-700">
          <div className={`px-6 lg:px-8 py-5 ${withSidebar ? '' : 'container mx-auto'}`}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              
              {/* Copyright */}
              <p className="text-sm text-slate-500 dark:text-slate-500">
                © {currentYear} ENGIE SA. All rights reserved.
              </p>
              
              {/* Legal Links */}
              <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {legalLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm text-slate-500 dark:text-slate-500 hover:text-[#00AAFF] dark:hover:text-[#00AAFF] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
