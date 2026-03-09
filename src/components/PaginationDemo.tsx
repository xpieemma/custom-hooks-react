import { useState } from 'react';
import usePagination from '../hooks/usePagination';
import '../Pagination.css'

const PaginationDemo: React.FC = () => {

  const allItems = Array.from({ length: 123 }, (_, i) => `Item ${i + 1}`);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  
  const {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    nextPage,
    prevPage,
    setPage,
    canNextPage,
    canPrevPage
  } = usePagination(allItems.length, itemsPerPage, 1);

  // Get current page items
  const currentItems = allItems.slice(startIndex, endIndex + 1);

  // Generate page numbers to display (show max 5 pages)
  const getPageNumbers = () : (number | string)[] => {
    const delta = 2;
    const range = [];
    const rangeWithDots: (number | string)[] =  [];
    let l : number | undefined;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  return (
    <div className="pagination-demo">
      <h2>📄 Pagination Demo</h2>
      
      <div className="controls">
        <label>
          Items per page:
          <select 
            value={itemsPerPage} 
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </label>
        <span className="total-items">Total Items: {allItems.length}</span>
      </div>

      <div className="items-container">
        {currentItems.map((item, index) => (
          <div key={index} className="item">
            {item}
          </div>
        ))}
      </div>

      <div className="pagination-controls">
        <button 
          onClick={prevPage} 
          disabled={!canPrevPage}
          className="nav-button"
        >
          ← Previous
        </button>
        
        <div className="page-numbers">
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' ? setPage(page) : null}
              className={`page-button ${currentPage === page ? 'active' : ''} ${typeof page !== 'number' ? 'dots' : ''}`}
              disabled={typeof page !== 'number'}
            >
              {page}
            </button>
          ))}
        </div>

        <button 
          onClick={nextPage} 
          disabled={!canNextPage}
          className="nav-button"
        >
          Next →
        </button>
      </div>

      <div className="info">
        <p>
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </p>
        <p>
          Showing items <strong>{startIndex + 1}</strong> - <strong>{endIndex + 1}</strong> 
          {' '}(Total on this page: <strong>{itemsOnCurrentPage}</strong>)
        </p>
      </div>
    </div>
  );
};

export default PaginationDemo;