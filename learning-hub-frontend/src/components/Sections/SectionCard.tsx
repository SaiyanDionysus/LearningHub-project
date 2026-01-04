import React from 'react';
import type { Section } from '../../types/section';
import { ChevronRight, Clock } from 'lucide-react';

interface SectionCardProps {
  section: Section;
  onClick: () => void;
}

const SectionCard: React.FC<SectionCardProps> = ({ section, onClick }) => {
  const getCompletionTime = (itemsCount: number) => {
    const minutes = Math.ceil(itemsCount * 2.5);
    return `${minutes} мин`;
  };

  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
    >
      <div className={`relative overflow-hidden rounded-2xl p-6 text-white bg-gradient-to-br ${section.gradient}`}>
        <div className="absolute top-0 right-0 h-32 w-32 translate-x-16 -translate-y-16 rounded-full bg-white/10"></div>
        <div className="absolute bottom-0 left-0 h-24 w-24 -translate-x-12 translate-y-12 rounded-full bg-white/10"></div>
        
        <div className="relative z-10">
          <div className="mb-4 flex items-start justify-between">
            <div className="rounded-2xl bg-white/20 p-3 text-3xl">
              {section.icon}
            </div>
            <ChevronRight className="h-6 w-6 translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
          
          <h3 className="mb-2 text-xl font-bold">{section.title}</h3>
          <p className="line-clamp-2 mb-4 text-sm text-white/80">
            {section.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm">
              <span className="rounded-full bg-white/20 px-3 py-1">
                {section.items.length} шагов
              </span>
              <span className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{getCompletionTime(section.items.length)}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionCard;