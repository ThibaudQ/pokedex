
import './App.css'
import charmander from './assets/004.png'
import chameleon from './assets/005.png'
import charizard from './assets/006.png'

function App() {

  return (
    <>
      <div className='flex items-center justify-center min-h-screen bg-orange-100 p-5 relative overflow-hidden'
      style={{ background: "linear-gradient(135deg, #FF9741, #FFCB75)" }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
          {/* Grande pokeball en haut à droite */}
          <g opacity={0.12} stroke="#E8400C" strokeWidth="6">
            <circle cx={500} cy={50} r={130} fill="white" fillOpacity={0.15} />
            <path d="M 370 50 a 130 130 0 0 1 260 0" fill="#E8400C" fillOpacity={0.4} />
            <line x1={370} y1={50} x2={630} y2={50} strokeWidth="7" />
            <circle cx={500} cy={50} r={28} fill="white" strokeWidth="7" />
            <circle cx={500} cy={50} r={13} fill="#E8400C" />
          </g>
          {/* Petite pokeball en bas à gauche */}
          <g opacity={0.10} stroke="#E8400C" strokeWidth="5">
            <circle cx={80} cy={350} r={100} fill="white" fillOpacity={0.15} />
            <path d="M -20 350 a 100 100 0 0 1 200 0" fill="#E8400C" fillOpacity={0.4} />
            <line x1={-20} y1={350} x2={180} y2={350} strokeWidth="6" />
            <circle cx={80} cy={350} r={22} fill="white" strokeWidth="6" />
            <circle cx={80} cy={350} r={10} fill="#E8400C" />
          </g>
        </svg>
        <div className='max-w-4xl w-full bg-white rounded-3xl p-5 md:p-10 shadow-lg relative z-10 overflow-hidden'>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
            <g opacity={0.05} stroke="#888" strokeWidth="6">
              <circle cx={950} cy={50} r={180} fill="none" />
              <path d="M 770 50 a 180 180 0 0 1 360 0" fill="#888" />
              <line x1={770} y1={50} x2={1130} y2={50} strokeWidth="8" />
              <circle cx={950} cy={50} r={40} fill="white" stroke="#888" strokeWidth="8" />
              <circle cx={950} cy={50} r={18} fill="#888" />
            </g>
            <g opacity={0.04} stroke="#888" strokeWidth="5">
              <circle cx={80} cy={550} r={120} fill="none" />
              <path d="M -40 550 a 120 120 0 0 1 240 0" fill="#888" />
              <line x1={-40} y1={550} x2={200} y2={550} strokeWidth="6" />
              <circle cx={80} cy={550} r={26} fill="white" stroke="#888" strokeWidth="6" />
              <circle cx={80} cy={550} r={12} fill="#888" />
            </g>
          </svg>
          <div className='flex flex-col lg:flex-row relative z-10 items-baseline justify-baseline gap-8 lg:gap-40'>

          {/* left-section */}
          <div className='flex flex-col w-full lg:flex-1 min-w-0 items-center lg:items-baseline'>

            {/* Name-section */}
            <div className='flex flex-col items-center lg:items-baseline gap-1.5 mb-8 ml-5'>
              <div className='flex flex-row gap-1 items-baseline'>
                <h1 className='text-xl font-bold'>Charmander</h1>
                <p className='text-lg text-gray-500'>#004</p>
              </div>
              <div className='bg-orange-500 flex rounded-4xl items-center justify-center py-1 px-0.5 w-15'>Fire</div>
            </div>

            {/* img-section */}
            <div>
              <img src={charmander} alt="" className='max-h-75'/>
            </div>

            {/* evolutions-section */}
            <div className='flex flex-col mt-5 items-center lg:items-baseline'>
              <h1 className='text-sm font-bold'>Evolutions</h1>
              <div className='flex flex-row flex-wrap lg:flex-nowrap mt-2 gap-2 lg:gap-5 justify-center lg:justify-start'>
                <div className='flex flex-col items-center gap-1.5'>
                  <img src={charmander} alt="" className='rounded-full border-2 border-orange-400 max-h-20 md:max-h-30'/>
                  <div className='flex flex-row gap-2'>
                    <p className='font-bold'>Charmander</p>
                    <p className='text-gray-500'>#004</p>
                  </div>
                  <div className='bg-orange-500 flex rounded-4xl items-center justify-center py-1 px-3 '>Fire</div>               
                </div>
                
                <div className='flex flex-col items-center gap-1.5'>
                  <img src={chameleon} alt="" className='rounded-full border-2 border-orange-400 max-h-20 md:max-h-30'/>
                  <div className='flex flex-row gap-2'>
                    <p className='font-bold'>Chameleon</p>
                    <p className='text-gray-500'>#005</p>
                  </div>
                  <div className='bg-orange-500 flex rounded-4xl items-center justify-center py-1 px-3 '>Fire</div>               
                </div>

                <div className='flex flex-col items-center gap-1.5'>
                  <img src={charizard} alt="" className='rounded-full border-2 border-orange-400 max-h-20 md:max-h-30'/>
                  <div className='flex flex-row gap-2'>
                    <p className='font-bold'>Charizard</p>
                    <p className='text-gray-500'>#006</p>
                  </div>
                  <div className='flex flex-row gap-2'>
                    <div className='bg-orange-500 flex rounded-4xl items-center justify-center py-1 px-3 '>Fire</div>
                    <div className='bg-blue-300 flex rounded-4xl items-center justify-center py-1 px-3 '>Flying</div>
                  </div>               
                </div>
              </div>
            </div>
          </div>

          {/* right-section */}
          <div className="flex w-full max-w-md lg:max-w-none mx-auto lg:mx-0 lg:flex-1 flex-col min-w-0">

            {/* categories-section */}
            <div className='flex flex-row gap-5 justify-center md:justify-baseline'>
              <div className='flex items-center px-2 font-bold border-b-2 border-b-orange-500 text-sm'>About</div>
              <p className='text-gray-500 text-sm'>Moves</p>
              <p className='text-gray-500 text-sm'>Episodes</p>
              <p className='text-gray-500 text-sm'>Cards</p>
            </div>

            {/* weaknesses-section */}
            <div className='flex flex-col gap-5 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-5'>Weaknesses</h1>
              <div className='flex flex-row mt-1 gap-2'>
                <div className='bg-[#4694c5] text-white flex rounded-4xl items-center justify-center py-1 px-5 text-sm'>Water</div>
                <div className='bg-[#f7de41] flex rounded-4xl items-center justify-center py-1 px-5 text-sm'>Ground</div>
                <div className='bg-[#a38c22] flex rounded-4xl items-center justify-center py-1 px-5 text-sm'>Rock</div>
              </div>
            </div>

            {/* story-section */}
            <div className='flex flex-col gap-2 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-4'>Story</h1>
              <p className=' text-sm text-center'>From the time it is born, a flame burns at the tip of its tail. Its life would end if the flame were to go out. It has a preference for hot things. When it rains, steam is said to spout from the tip of its tail</p>
            </div>

            {/* version-section */}
            <div className='flex flex-col gap-3 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-3'>Versions</h1>
              <div className='flex flex-row gap-10 mt-1 mb-2'>
                <div className='border-orange-500 border-2 rounded-4xl px-4 text-sm'>Normal</div>
                <div className='text-sm'>Shiny</div>
              </div>
            </div>

            {/* specs-section */}
            <div className='flex flex-col gap-2 items-center lg:items-start'>
              <div className='flex flex-row flex-wrap justify-center lg:justify-start mt-3 gap-2'>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#fdf0ef] rounded-2xl px-5 py-2 w-25 lg:flex-1'>
                  <h1 className='text-sm font-bold'>Height</h1>
                  <p className='text-xs'>0.6 m</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#fdf0ef] rounded-2xl px-8 py-2 w-25 lg:flex-1'>
                  <h1 className='text-sm font-bold'>Category</h1>
                  <p className='text-xs'>Lizard</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#fdf0ef] rounded-2xl px-5 py-2 w-25 lg:flex-1'>
                  <h1 className='text-sm font-bold'>Gender</h1>
                  <div className='flex flex-row'>
                    <p className='text-xs'>♂️</p>
                    <p className='text-xs'>♀️</p>
                  </div>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#fdf0ef] rounded-2xl px-5 py-2 w-25 lg:flex-1'>
                  <h1 className='text-sm font-bold'>Weight</h1>
                  <p className='text-xs'>8.5 kg</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#fdf0ef] rounded-2xl px-5 py-2 w-25 lg:flex-1'>
                  <h1 className='text-sm font-bold'>Abilities</h1>
                  <p className='text-xs'>Blaze</p>
                </div>
              </div>
            </div>

            {/* stats-section */}
            <div className='flex flex-col mt-5 mr-5 items-center lg:items-start w-full'>
              <h1 className='font-bold '>Stats</h1>
              <div className='flex flex-col gap-3'>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>HP</h2>
                  <p className='text-sm'>45</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-orange-500 h-2 rounded-full' style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Attack</h2>
                  <p className='text-sm'>60</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-green-500 h-2 rounded-full' style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Defense</h2>
                  <p className='text-sm'>48</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-orange-500 h-2 rounded-full' style={{ width: '48%' }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Sp.Attack</h2>
                  <p className='text-sm'>66</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-green-500 h-2 rounded-full' style={{ width: '66%' }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Sp.Defense</h2>
                  <p className='text-sm'>66</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-green-500 h-2 rounded-full' style={{ width: '66%' }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Speed</h2>
                  <p className='text-sm'>45</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className='bg-orange-500 h-2 rounded-full' style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
      
    </>
  )
}

export default App
