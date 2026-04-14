import { GAME_COLORS, EXCLUDED_VERSIONS } from '../../../utils/gameColors';
import type { GameIndex } from '../../../interfaces/pokemonInterfaces';

interface Props {
  gameIndices: GameIndex[];
  primaryTypeColor: string;
}

const GamesTab = ({ gameIndices, primaryTypeColor }: Props) => {
  const games = gameIndices.filter((g) => !EXCLUDED_VERSIONS.has(g.version.name));

  return (
    <div className='flex justify-center mt-10 lg:mt-20'>
      {/* Game Boy body */}
      <div
        className='relative w-56 rounded-t-4xl rounded-b-[3rem] px-4 pt-4 pb-5 shadow-2xl flex flex-col gap-3'
        style={{ backgroundColor: primaryTypeColor }}
      >
        {/* Screen bezel */}
        <div className='rounded-xl p-2.5' style={{ backgroundColor: '#1A1A1A' }}>
          {/* Power LED */}
          <div className='flex items-center gap-1.5 mb-1.5 px-1'>
            <div className='w-1.5 h-1.5 rounded-full bg-red-500' style={{ boxShadow: '0 0 5px #ef4444' }} />
          </div>

          {/* Screen */}
          <div
            className='h-59 overflow-y-auto rounded flex flex-col gap-1 p-2'
            style={{ backgroundColor: '#7A8F5A' }}
          >
            {games.length === 0 ? (
              <p className='text-xs text-center mt-4' style={{ color: '#3A4A2A' }}>No data</p>
            ) : (
              games.map(({ version }) => {
                const colors = GAME_COLORS[version.name];
                if (!colors) return null;
                return (
                  <div
                    key={version.name}
                    className='rounded px-2 py-1 text-[11px] font-bold text-center shrink-0'
                    style={{ backgroundColor: colors.bg, color: colors.text }}
                  >
                    Pokemon {colors.label}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Brand */}
        <div className='text-center -mt-1'>
          <span className='text-[10px] font-black italic tracking-[0.25em]' style={{ color: '#3A3A8C' }}>
            GAME BOY
          </span>
        </div>

        {/* Controls */}
        <div className='flex items-center justify-between px-1'>

          {/* D-pad */}
          <div className='relative w-12 h-12'>
            <div className='absolute top-1/2 left-0 w-full h-3.5 -translate-y-1/2 rounded-sm' style={{ backgroundColor: '#1A1A1A' }} />
            <div className='absolute left-1/2 top-0 w-3.5 h-full -translate-x-1/2 rounded-sm' style={{ backgroundColor: '#1A1A1A' }} />
          </div>

          {/* Select / Start */}
          <div className='flex flex-col gap-1.5 items-center -mt-2'>
            {['SELECT', 'START'].map((label) => (
              <div key={label} className='flex flex-col items-center gap-0.5'>
                <div className='w-7 h-1.5 rounded-full' style={{ backgroundColor: '#555' }} />
                <span className='text-[6px] font-bold' style={{ color: '#666' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* A / B buttons */}
          <div className='relative w-12 h-12'>
            <div
              className='absolute top-0 right-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white shadow'
              style={{ backgroundColor: '#7A1040' }}
            >
              A
            </div>
            <div
              className='absolute bottom-0 left-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white shadow'
              style={{ backgroundColor: '#7A1040' }}
            >
              B
            </div>
          </div>
        </div>

        {/* Speaker grille */}
        <div className='flex justify-end gap-0.5 pr-2'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='w-0.5 h-4 rounded-full' style={{ backgroundColor: '#A0A088' }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamesTab;
