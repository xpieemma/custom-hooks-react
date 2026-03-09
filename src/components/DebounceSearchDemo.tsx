import { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';
import '../DebounceSearchDemo.css'

const DebounceSearchDemo: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [delay, setDelay] = useState<number>(500);
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  
  const debouncedSearch = useDebounce(searchTerm, delay);

  // Simulate API call when debounced value changes
  useEffect(() => {
    const searchApi = async () => {
      if (!debouncedSearch.trim()) {
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Generate mock results
      const results = Array.from({ length: 5 }, (_, i) => 
        `Result ${i + 1} for "${debouncedSearch}"`
      );
      
      setSearchResults(results);
      setIsSearching(false);
    };

    searchApi();
  }, [debouncedSearch]);

  // Sample data for filtering demonstration
  const fruits = [
    'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry',
    'Fig', 'Grape', 'Honeydew', 'Indian Fig', 'Jackfruit',
    'Kiwi', 'Lemon', 'Mango', 'Nectarine', 'Orange',
    'Papaya', 'Quince', 'Raspberry', 'Strawberry', 'Tomato'
  ];

  const filteredResults = debouncedSearch ? fruits.filter(item =>
    item.toLowerCase().includes(debouncedSearch.toLowerCase())
  ) : fruits;

  return (
    <div className="debounce-demo">
      <h2>🔍 Debounce Search Demo</h2>

      <div className="delay-control">
        <label>
          Debounce Delay (ms):
          <input
            type="range"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            min="0"
            max="2000"
            step="100"
          />
          <span className="delay-value">{delay}ms</span>
        </label>
      </div>

      <div className="search-container">
        <div className="search-input-wrapper">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type to search..."
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-button"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>

        <div className="values-display">
          <div className="value-box">
            <span className="label">Current Input:</span>
            <span className="value">{searchTerm || '(empty)'}</span>
          </div>
          <div className="value-box">
            <span className="label">Debounced Value:</span>
            <span className="value debounced">
              {debouncedSearch || '(empty)'}
              {isSearching && <span className="searching-indicator"> ⟳</span>}
            </span>
          </div>
        </div>
      </div>

      <div className="results-section">
        <h3>Simulated API Results:</h3>
        {isSearching ? (
          <div className="loading">Searching...</div>
        ) : (
          <ul className="results-list">
            {searchResults.length > 0 ? (
              searchResults.map((result, index) => (
                <li key={index} className="result-item">
                  {result}
                </li>
              ))
            ) : (
              <li className="no-results">No results to display</li>
            )}
          </ul>
        )}
      </div>

      <div className="results-section">
        <h3>Filtered Fruits:</h3>
        <div className="fruits-grid">
          {filteredResults.length > 0 ? (
            filteredResults.map((fruit, index) => (
              <div key={index} className="fruit-card">
                {fruit}
              </div>
            ))
          ) : (
            <p className="no-results">No matching fruits found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DebounceSearchDemo;