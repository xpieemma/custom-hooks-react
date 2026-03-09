
# ⚡ Custom React Hooks Lab - usePagination & useDebounce

A practical implementation of reusable custom React hooks for managing pagination and debouncing functionality, built with Vite for fast development and optimal performance.

## 📋 Overview

This project demonstrates the creation and implementation of two essential custom React hooks in a modern Vite environment:

- **`usePagination`**

Client-side pagination logic for managing item lists

- **`useDebounce`**
 Debouncing rapidly changing values (ideal for search inputs)

Built with Vite for lightning-fast HMR (Hot Module Replacement) and optimized builds.

## 🎯 Learning Objectives

- Design and implement reusable custom React hooks from scratch
- Encapsulate complex logic and state management within custom hooks
- Manage dependencies and side effects effectively
- Create generic, reusable hook APIs
- Apply hooks to solve common UI/UX challenges
- Understand Vite's development workflow with React

## 🚀 Features

### usePagination Hook

Manages pagination state and calculations for any list of items.

#### API Reference

```typescript
const {
  currentPage,          // Current active page number
  totalPages,           // Total number of pages
  startIndex,           // Start index for current page (0-based)
  endIndex,             // End index for current page (0-based)
  itemsOnCurrentPage,   // Number of items on current page
  setPage,              // Function to jump to specific page
  nextPage,             // Go to next page
  prevPage,             // Go to previous page
  canNextPage,          // Boolean: has next page?
  canPrevPage           // Boolean: has previous page?
} = usePagination(
  totalItems: number,    // Required: total items to paginate
  itemsPerPage: number,  // Optional: default 10
  initialPage: number    // Optional: default 1
); 

```

Example Usage

``` tsx
function PaginationDemo() {
  const items = Array.from({ length: 123 }, (_, i) => `Item ${i + 1}`);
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
  } = usePagination(items.length, 10, 1);

  const currentItems = items.slice(startIndex, endIndex + 1);

  return (
    <div className="pagination-demo">
      <div className="items-list">
        {currentItems.map(item => (
          <div key={item} className="item">{item}</div>
        ))}
      </div>
      
      <div className="pagination-controls">
        <button onClick={prevPage} disabled={!canPrevPage}>
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button onClick={nextPage} disabled={!canNextPage}>
          Next
        </button>
      </div>
      
      <div className="page-numbers">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={currentPage === page ? 'active' : ''}
          >
            {page}
          </button>
        ))}
      </div>
      
      <div className="info">
        Showing items {startIndex + 1} - {endIndex + 1} 
        (Total on this page: {itemsOnCurrentPage})
      </div>
    </div>
  );
}
```

useDebounce Hook
Debounces rapidly changing values to optimize performance.

API Reference
typescript
const debouncedValue = useDebounce(
  value: T,              // Value to debounce
  delay: number          // Optional: delay in ms (default: 500)
);
Example Usage

```tsx
function SearchDemo() {
  const [searchTerm, setSearchTerm] = useState('');
  const [delay, setDelay] = useState(500);
  const debouncedSearch = useDebounce(searchTerm, delay);
  const [searchResults, setSearchResults] = useState<string[]>([]);

  // Simulate API call when debounced value changes
  useEffect(() => {
    if (debouncedSearch) {
      // Simulate API call
      console.log('Searching for:', debouncedSearch);
      setSearchResults([
        `Result 1 for "${debouncedSearch}"`,
        `Result 2 for "${debouncedSearch}"`,
        `Result 3 for "${debouncedSearch}"`
      ]);
    } else {
      setSearchResults([]);
    }
  }, [debouncedSearch]);

  return (
    <div className="search-demo">
      <div className="delay-control">
        <label>
          Debounce Delay (ms):
          <input
            type="number"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            min="0"
            max="2000"
            step="100"
          />
        </label>
      </div>

      <div className="search-input">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Type to search..."
        />
      </div>

      <div className="values-display">
        <p><strong>Current Input:</strong> {searchTerm || '(empty)'}</p>
        <p><strong>Debounced Value:</strong> {debouncedSearch || '(empty)'}</p>
      </div>

      <div className="search-results">
        <h3>Simulated Search Results:</h3>
        {searchResults.length > 0 ? (
          <ul>
            {searchResults.map((result, index) => (
              <li key={index}>{result}</li>
            ))}
          </ul>
        ) : (
          <p>Type to see results...</p>
        )}
      </div>
    </div>
  );
}
```

🛠️ Installation & Setup
Clone the repository:

bash
git clone https://github.com/xpieemma/custom-hooks-react.git
cd Custom-Hooks-Implementation\
Install dependencies:

bash
npm install
# or  
yarn install
# or
pnpm install
Start the Vite development server:

bash
npm run dev
# or
yarn dev
# or
pnpm dev
Open your browser and navigate to:

text
http://localhost:5173
📦 Available Scripts
npm run dev - Start Vite development server with HMR

npm run build - Build for production

npm run preview - Preview production build locally

export default App;
🧪 Testing Considerations
Edge Cases Tested
usePagination:

Zero items (totalItems = 0)

Single page of items

Last page with fewer items

Invalid page numbers

Changing items per page dynamically

useDebounce:

Rapid input changes

Delay changes during typing

Empty string values

Special characters

Delay set to 0 (immediate updates)

📊 Performance Optimizations
Memoization: Calculated values in usePagination are memoized

Cleanup: Proper cleanup of timeouts prevents memory leaks

Vite HMR: Fast refresh during development

Dependencies: Carefully managed dependency arrays

🔧 Technical Implementation Details
usePagination Core Logic

✅ Requirements Met
Custom hook implementation from scratch

Encapsulated logic and state management

Proper dependency management with useEffect

Cleanup functions for side effects

Reusable generic hooks

Demo components showcasing functionality

Edge case handling

Clean and documented code

Vite integration for modern development

🚦 Vite Features Utilized
⚡ Fast HMR - Instant feedback during development

📦 Optimized builds - Production-ready bundling

🔧 ESBuild - Super-fast transpilation

🎨 CSS support - Built-in CSS handling

📁 Static assets - Easy asset management

🤝 Contributing
This is a learning lab project. Feel free to fork and experiment with:

Adding TypeScript support (npm install -D typescript @types/react @types/react-dom)

Implementing unit tests with Vitest

Adding more complex demos

Creating additional custom hooks

📚 Resources
Vite Documentation

React Custom Hooks Documentation

useEffect Cleanup Guide

Debouncing Explained

✨ Author
- **E. Pierre**
- GitHub - [xpieemma](https://github.com/xpieemma)
- LinkedIn - [E. Pierre](https://www.linkedin.com/in/epierr14)


📄 License
This project is created for educational purposes as part of a React lab assignment.