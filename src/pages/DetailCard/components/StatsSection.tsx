type StatRowProps = {
  label: string;
  value: number;
};

const getStatColor = (stat: number) => {
  if (stat >= 60) return 'bg-green-500';
  if (stat >= 1) return 'bg-orange-500';
  return 'bg-red-500';
};

const StatRow = ({ label, value }: StatRowProps) => (
  <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
    <h2 className='text-sm'>{label}</h2>
    <p className='text-sm'>{value}</p>
    <div className='col-span-2'>
      <div className='w-full bg-gray-200 rounded-full h-2'>
        <div
          className={`${getStatColor(value)} h-2 rounded-full`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  </div>
);

type StatsSectionProps = {
  hp: number;
  attack: number;
  defense: number;
  spAttack: number;
  spDefense: number;
  speed: number;
};

const StatsSection = ({ hp, attack, defense, spAttack, spDefense, speed }: StatsSectionProps) => (
  <div className='flex flex-col mt-5 mr-5 items-center lg:items-start w-full'>
    <h1 className='font-bold'>Stats</h1>
    <div className='flex flex-col gap-3'>
      <StatRow label='HP' value={hp} />
      <StatRow label='Attack' value={attack} />
      <StatRow label='Defense' value={defense} />
      <StatRow label='Sp.Attack' value={spAttack} />
      <StatRow label='Sp.Defense' value={spDefense} />
      <StatRow label='Speed' value={speed} />
    </div>
  </div>
);

export default StatsSection;
