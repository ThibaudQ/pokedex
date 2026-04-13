import { getTypeColor } from '../../../utils/typeColors';
import StatsSection from './StatsSection';
import SpecsSection from './SpecsSection';

type AboutTabProps = {
  primaryTypeColor: string;
  weaknesses: string[];
  story: string;
  height: string;
  weight: string;
  category: string;
  abilities: string;
  genderType: 'male' | 'female' | 'mixed' | 'genderless';
  hp: number;
  attack: number;
  defense: number;
  spAttack: number;
  spDefense: number;
  speed: number;
};

const AboutTab = ({
  primaryTypeColor,
  weaknesses,
  story,
  height,
  weight,
  category,
  abilities,
  genderType,
  hp,
  attack,
  defense,
  spAttack,
  spDefense,
  speed,
}: AboutTabProps) => (
  <>
    {/* weaknesses-section */}
    <div className='flex flex-col gap-5 items-center lg:items-start'>
      <h1 className='text-sm font-bold mt-5'>Weaknesses</h1>
      <div className='flex flex-row flex-wrap gap-2'>
        {weaknesses.map((weakness) => (
          <div
            key={weakness}
            className='text-white flex rounded-4xl items-center justify-center py-1 px-5 text-sm'
            style={{ backgroundColor: getTypeColor(weakness) }}
          >
            {weakness.charAt(0).toUpperCase() + weakness.slice(1)}
          </div>
        ))}
      </div>
    </div>

    {/* story-section */}
    <div className='flex flex-col gap-2 items-center lg:items-start'>
      <h1 className='text-sm font-bold mt-4'>Story</h1>
      <p className='text-sm text-center'>{story}</p>
    </div>

    {/* version-section */}
    <div className='flex flex-col gap-3 items-center lg:items-start'>
      <h1 className='text-sm font-bold mt-3'>Versions</h1>
      <div className='flex flex-row gap-10 mb-2'>
        <div className='border-orange-500 border-2 rounded-4xl px-4 text-sm'>Normal</div>
        <div className='text-sm'>Shiny</div>
      </div>
    </div>

    <SpecsSection
      primaryTypeColor={primaryTypeColor}
      height={height}
      weight={weight}
      category={category}
      abilities={abilities}
      genderType={genderType}
    />

    <StatsSection
      hp={hp}
      attack={attack}
      defense={defense}
      spAttack={spAttack}
      spDefense={spDefense}
      speed={speed}
    />
  </>
);

export default AboutTab;
