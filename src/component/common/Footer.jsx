

import React from 'react';
import { FOOTER_SECTIONS } from '../../utils/constants';

const Footer = () => {
  return (
    <footer className="bg-blue-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">E</span>
              </div>
              <span className="font-bold text-xl">E-Comm</span>
            </div>
            <p className="text-gray-600 text-sm">
              Lorem ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>
          
          {FOOTER_SECTIONS.map(section => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 text-sm hover:text-gray-900">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
