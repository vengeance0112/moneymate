import { useState } from 'react';
import { Menu, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
}

export default function Navbar({ onMenuClick, selectedMonth, onMonthChange }: NavbarProps) {
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  const months = [
    'October 2025', 'November 2025', 'December 2025',
    'January 2026', 'February 2026', 'March 2026',
    'April 2026', 'May 2026', 'June 2026'
  ];

  const handleMonthSelect = (month: string) => {
    onMonthChange(month);
    setShowMonthDropdown(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 lg:px-6 py-3 sticky top-0 z-40 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="HDFC MoneyMate logo" className="h-10 w-10 object-contain" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#003366]">HDFC AI MoneyMate</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:relative">
            <button
              onClick={() => setShowMonthDropdown(!showMonthDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
            >
              <span className="text-sm text-gray-700">{selectedMonth}</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>

            {showMonthDropdown && (
              <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                {months.map((month) => (
                  <button
                    key={month}
                    onClick={() => handleMonthSelect(month)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                      selectedMonth === month
                        ? 'bg-[#003366] text-white font-semibold'
                        : 'text-gray-700 hover:bg-gray-100'
                    } ${months.indexOf(month) === 0 ? 'rounded-t-lg' : ''} ${months.indexOf(month) === months.length - 1 ? 'rounded-b-lg' : ''}`}
                  >
                    {month}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-10 h-10 rounded-full bg-[#E30B17] flex items-center justify-center text-white font-semibold cursor-pointer hover:bg-[#c00a14] transition-colors">
            RG
          </div>
        </div>
      </div>
    </nav>
  );
}
