type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number | ((prev: number) => number)) => void;
};

const PaginationControls = ({ currentPage, totalPages, onPageChange }: PaginationControlsProps) => {
  const pagesToShow = 5;
  // Afficher la currentPage au centre quand on avance dans les pages
  const startPage = Math.max(1, currentPage - Math.floor(pagesToShow / 2));
  // Afficher au maximum 5 pages, en s'assurant de ne pas dépasser totalPages
  const endPage = Math.min(totalPages, startPage + pagesToShow - 1);
  // Générer les numéros de pages à afficher dans un tableau [1, 2, 3, 4, 5] ou [6, 7, 8, 9, 10] etc.
  const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

  return (
    <div className='flex items-center justify-center gap-2 py-4 relative z-20'>
      <button
        onClick={() => onPageChange((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className='p-2 rounded-full text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 transition-transform'
        style={{ backgroundColor: currentPage === 1 ? '#cccccc' : '#E63946' }}
        aria-label="Page précédente"
      >
        <svg viewBox='0 0 24 24' className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2.5'>
          <path d='M15 18l-6-6 6-6' />
        </svg>
      </button>

      <div className='flex gap-1'>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 rounded font-bold text-sm transition-all ${
              page === currentPage
                ? 'text-white'
                : 'text-gray-700 hover:bg-[#E63946] hover:text-white'
            }`}
            style={{ backgroundColor: page === currentPage ? '#E63946' : 'transparent' }}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange((prev) => Math.min(prev + 1, totalPages))}
        disabled={currentPage === totalPages}
        className='p-2 rounded-full text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 transition-transform'
        style={{ backgroundColor: currentPage === totalPages ? '#cccccc' : '#E63946' }}
        aria-label="Page suivante"
      >
        <svg viewBox='0 0 24 24' className='w-5 h-5' fill='none' stroke='currentColor' strokeWidth='2.5'>
          <path d='M9 18l6-6-6-6' />
        </svg>
      </button>
    </div>
  );
};

export default PaginationControls;
