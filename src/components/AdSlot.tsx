import {useLanguage} from '../context/LanguageContext';

interface AdSlotProps {
  id?: string;
  className?: string;
  type?: 'banner' | 'square' | 'horizontal';
}

export default function AdSlot({id = 'ad-default', className = '', type = 'horizontal'}: AdSlotProps) {
  const {language} = useLanguage();

  const isRtl = language === 'ar';

  const dimensions = {
    banner: 'min-h-[100px] md:min-h-[140px]',
    square: 'min-h-[250px] max-w-[300px]',
    horizontal: 'min-h-[90px] md:min-h-[120px]',
  };

  return (
    <div
      id={id}
      className={`relative w-full brutal-border bg-stripes bg-opacity-5 flex flex-col items-center justify-center overflow-hidden my-6 p-2 ${dimensions[type]} ${className}`}
      style={{
        backgroundColor: '#FFFDF5',
        backgroundImage: 'repeating-linear-gradient(45deg, #f0e6cc 0px, #f0e6cc 10px, transparent 10px, transparent 20px)'
      }}
    >
      <div className="absolute top-0 right-0 left-0 bg-ink text-paper text-[10px] font-mono px-3 py-0.5 tracking-wider uppercase text-center flex justify-between items-center z-10">
        <span>{isRtl ? 'مساحة إعلانية مقترحة' : 'Sponsored Placement'}</span>
        <span className="bg-accent text-ink px-1.5 py-0.25 font-bold text-[9px]">
          {isRtl ? 'إعلان' : 'AD'}
        </span>
      </div>
      
      {/* Visual wireframe helper representing physical banner elements */}
      <div className="flex flex-col items-center justify-center p-4 mt-2 text-center select-none z-0">
        <span className="font-mono text-xs uppercase font-bold text-ink opacity-40">
          {isRtl ? 'موقع الإعلانات المتفاعلة (AdSense)' : 'Google AdSense Placeholder Area'}
        </span>
        <span className="text-[10px] font-mono text-ink opacity-40 mt-1">
          {type === 'banner' ? 'Leaderboard (728x90 / 920x150)' : type === 'square' ? 'Square Unit (300x250)' : 'Responsive Banner (Responsive)'}
        </span>
      </div>
    </div>
  );
}
