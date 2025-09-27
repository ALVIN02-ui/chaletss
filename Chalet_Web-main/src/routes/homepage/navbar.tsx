import React from 'react';
import LanguageSelector from '@/components/LanguageSelector';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { href: '/', label: 'Homepage' },
    { href: '/about', label: 'About Us' },
    { href: '/accommodation', label: 'Accommodation' },
    { href: '/food-beverage', label: 'Food & Beverage' },
    { href: '/meetings-events', label: 'Meeting & Events' },
    { href: '/golf', label: 'Golf' },
    { href: '/experiences', label: 'Experiences' },
  ];

  const isCurrentPage = (href: string) => {
    if (href === '/' && location.pathname === '/') return true;
    if (href !== '/' && location.pathname.startsWith(href)) return true;
    return false;
  };
  return (
    <header>
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800 border-b-2">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link to="/" className="flex items-center">
            {/* <img
              src="https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/greatriftvalleylodge_hotel_bin/favicon.ico"
              className="mr-3 h-6 sm:h-9"
              alt="Logo"
            /> */}
            <span className="self-center text-xl text-[#27534c] font-extrabold whitespace-nowrap dark:text-white">
              GRVL
            </span>
          </Link>

          <div className="flex items-center lg:order-2">
            <LanguageSelector />
            {/* <a
              href="#"
              className="text-white bg-[#27534c] hover:bg-[#1c3d38] focus:ring-4 focus:ring-bg-[#1c3d38] font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2"
            >
              Become a member
            </a> */}

            {/* Mobile Menu Sheet */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-[#27534c] p-0">
                  <div className="py-4">
                    <ul className="space-y-2">
                      {navLinks.map((link) => (
                        <li key={link.label}>
                          <Link
                            to={link.href}
                            className={`block px-6 py-3 text-white hover:bg-[#1c3d38] transition-colors ${
                              isCurrentPage(link.href) ? 'bg-[#1c3d38]' : ''
                            }`}
                            onClick={() => setIsOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div
            className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`block py-2 pr-4 pl-3 transition-colors lg:px-0 lg:py-0
                      ${
                        isCurrentPage(link.href)
                          ? 'text-[#27534c] lg:text-[#27534c]'
                          : 'text-gray-700 dark:text-gray-400'
                      }
                      hover:text-white hover:bg-[#27534c] lg:hover:bg-transparent lg:hover:underline lg:hover:text-[#27534c]
                    `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
