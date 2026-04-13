type SpecsSectionProps = {
  primaryTypeColor: string;
  height: string;
  weight: string;
  category: string;
  abilities: string;
  genderType: 'male' | 'female' | 'mixed' | 'genderless';
};

const SpecCard = ({ label, children, primaryTypeColor, className = '' }: {
  label: string;
  children: React.ReactNode;
  primaryTypeColor: string;
  className?: string;
}) => (
  <div
    className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl px-3 py-2 ${className}`}
    style={{ backgroundColor: primaryTypeColor + '99' }}
  >
    <h1 className='text-sm font-bold text-center'>{label}</h1>
    {children}
  </div>
);

const SpecsSection = ({ primaryTypeColor, height, weight, category, abilities, genderType }: SpecsSectionProps) => (
  <div className='flex flex-col gap-2 items-center lg:items-start w-full'>
    <div className='grid grid-cols-3 mt-3 gap-2 w-full'>
      <SpecCard label='Height' primaryTypeColor={primaryTypeColor}>
        <p className='text-xs text-center'>{height} m</p>
      </SpecCard>

      <SpecCard label='Category' primaryTypeColor={primaryTypeColor}>
        <p className='text-xs text-center'>{category}</p>
      </SpecCard>

      <SpecCard label='Gender' primaryTypeColor={primaryTypeColor}>
        <div className='flex flex-row gap-1 items-center text-center'>
          {genderType === 'genderless' && <span className='text-xs font-bold'>◌</span>}
          {genderType === 'male' && <span className='text-center'>♂️</span>}
          {genderType === 'female' && <span className='text-center'>♀️</span>}
          {genderType === 'mixed' && (
            <>
              <span className='text-xs font-bold text-center text-blue-600'>♂️</span>
              <span className='text-xs font-bold text-center text-pink-500'>♀️</span>
            </>
          )}
        </div>
      </SpecCard>

      {/* Weight et Abilities : col-span-3 + flex centré */}
      <div className='col-span-3 flex flex-row gap-2 justify-center'>
        <SpecCard label='Weight' primaryTypeColor={primaryTypeColor} className='w-1/3'>
          <p className='text-xs text-center'>{weight} kg</p>
        </SpecCard>
        <SpecCard label='Abilities' primaryTypeColor={primaryTypeColor} className='w-1/3'>
          <p className='text-xs text-center'>{abilities}</p>
        </SpecCard>
      </div>
    </div>
  </div>
);

export default SpecsSection;
