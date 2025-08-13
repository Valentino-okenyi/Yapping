
import React from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip = ({ text, children }: TooltipProps): React.ReactNode => {
  return (
    <div className="group relative flex items-center">
      {children}
      <div className="absolute left-full ml-4 w-auto min-w-max scale-0 transform rounded-md bg-black px-3 py-2 text-xs font-medium text-white shadow-md transition-transform duration-100 group-hover:scale-100">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
