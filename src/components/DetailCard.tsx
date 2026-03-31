import '../styles/DetailCard.css'
import charmander from '../assets/004.png'
import chameleon from '../assets/005.png'
import charizard from '../assets/006.png'
import PokeBallBgLarge from '../assets/PokeBallBgLarge'
import PokeBallCardBg from '../assets/PokeBallCardBg'


const DetailCard = () => {
    return (
        <div className='flex items-center justify-center min-h-screen bg-orange-100 p-5 relative overflow-hidden'
      style={{ background: "linear-gradient(135deg, #FF9741, #FFCB75)" }}>
        <PokeBallBgLarge /> {/*svg de fond*/}
        <div className='max-w-4xl w-full bg-white rounded-3xl p-5 md:p-10 shadow-lg relative z-10 overflow-hidden'>
          <PokeBallCardBg />
          <div className='flex flex-col lg:flex-row relative z-10 items-baseline justify-baseline gap-8 lg:gap-40'>

          {/* left-section */}
          <div className='flex flex-col w-full lg:flex-1 min-w-0 items-center lg:items-baseline lg:mr-15'>

            {/* Name-section */}
            <div className='flex flex-col items-center lg:items-baseline gap-1.5 mb-8 ml-5'>
              <div className='flex flex-row gap-1 items-center'>
                <h1 className='text-xl font-bold'>Charmander</h1>
                <span className='bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#4</span>
              </div>
              <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-0.5 w-15'>Fire</div>
            </div>

            {/* img-section */}
            <div style={{ background: 'radial-gradient(circle, #ff9842 0%, #ffffff 65%)' }}>
              <img src={charmander} alt="" className='max-h-75 mt-5'/>
            </div>

            {/* evolutions-section */}
            <div className='flex flex-col mt-5 items-center lg:items-baseline lg:mt-12'>
              <h1 className='text-sm font-bold'>Evolutions</h1>
              <div className='flex flex-row flex-wrap lg:flex-nowrap mt-2 gap-2 lg:gap-3 justify-center lg:justify-start'>

                <div className='flex flex-row flex-wrap lg:flex-nowrap mt-2 gap-2 lg:gap-7 justify-center lg:justify-start'>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#4</span>
                    <img src={charmander} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Charmander</p>
                    </div>
                    <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                  </div>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#5</span>
                    <img src={chameleon} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Chameleon</p>
                    </div>
                    <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                  </div>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#6</span>
                    <img src={charizard} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Charizard</p>
                    </div>
                    <div className='flex flex-row gap-2'>
                      <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                      <div className='bg-[#4694c5] text-white flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Flying</div>
                    </div>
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
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Moves</p>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Episodes</p>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Cards</p>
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
            <div className='flex flex-col gap-2 items-center lg:items-start w-full'>
              <div className='grid grid-cols-3 mt-3 gap-2 w-full'>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Height</h1>
                  <p className='text-xs'>0.6 m</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Category</h1>
                  <p className='text-xs'>Lizard</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Gender</h1>
                  <div className='flex flex-row'>
                    <p className='text-xs'>♂️</p>
                    <p className='text-xs'>♀️</p>
                  </div>
                </div>

                {/* Weight et Abilities : col-span-3 + flex centré */}
                <div className='col-span-3 flex flex-row gap-2 justify-center'>
                  <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2 w-1/3'>
                    <h1 className='text-sm font-bold'>Weight</h1>
                    <p className='text-xs'>8.5 kg</p>
                  </div>
                  <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2 w-1/3'>
                    <h1 className='text-sm font-bold'>Abilities</h1>
                    <p className='text-xs'>Blaze</p>
                  </div>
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
    )
}

export default DetailCard