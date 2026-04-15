type LevelUpMove = { name: string; level: number };
type SimpleMove = { name: string };

type MovesTabProps = {
  levelUpMoves: LevelUpMove[];
  tmMoves: SimpleMove[];
  eggMoves: SimpleMove[];
  primaryTypeColor: string;
};

const formatMoveName = (name: string) =>
  name.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const MovesTab = ({ levelUpMoves, tmMoves, eggMoves, primaryTypeColor }: MovesTabProps) => (
  <div className='flex flex-col gap-5 mt-5'>

    {/* Level Up */}
    {levelUpMoves.length > 0 && (
      <div className='flex flex-col items-center w-full'>
        <h2 className='text-sm font-bold mb-2'>Level Up</h2>
        <div
          className='max-h-49 overflow-y-auto rounded-xl border border-slate-700/40 p-2 w-full'
          style={{ background: `linear-gradient(135deg, #1c1c1c 0%, ${primaryTypeColor}35 100%)` }}
        >
          <div className='flex flex-col divide-y divide-white/10'>
            {levelUpMoves.map((move) => (
              <div key={move.name} className='flex items-center justify-between px-3 py-2 hover:bg-white/5'>
                <span className='text-sm text-white font-medium'>{formatMoveName(move.name)}</span>
                <span
                  className='text-[11px] font-bold text-white rounded-full px-3 py-0.5 shrink-0 ml-3'
                  style={{ backgroundColor: primaryTypeColor }}
                >
                  {move.level === 0 ? '— / —' : `${move.level} / ${move.level}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )}

    {/* TM / HM */}
    {tmMoves.length > 0 && (
      <div className=' flex flex-col items-center w-full'>
        <h2 className='text-sm font-bold mb-2'>Technichal Machine / Hidden Machine</h2>
        <div className='max-h-44 overflow-y-auto flex flex-wrap gap-1.5 justify-center'>
          {tmMoves.map((move) => (
            <span
              key={move.name}
              className='text-xs text-white rounded-full px-2.5 py-0.5'
              style={{ backgroundColor: primaryTypeColor}}
            >
              {formatMoveName(move.name)}
            </span>
          ))}
        </div>
      </div>
    )}

    {/* Egg Moves */}
    {eggMoves.length > 0 && (
      <div className=' flex flex-col items-center w-full'>
        <h2 className='text-sm font-bold mb-2'>Egg Moves</h2>
        <div className='max-h-38 overflow-y-auto flex flex-wrap gap-1.5 justify-center'>
          {eggMoves.map((move) => (
            <span
              key={move.name}
              className='text-xs text-white rounded-full px-2.5 py-0.5'
              style={{ backgroundColor: primaryTypeColor}}
            >
              {formatMoveName(move.name)}
            </span>
          ))}
        </div>
      </div>
    )}

  </div>
);

export default MovesTab;
