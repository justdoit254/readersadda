import { useEffect, useRef, useState } from 'react';
import './HeroSection.css';
import { FaSearch } from 'react-icons/fa';
import { titleSearch } from '../../api';

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  console.log(searchResults, 'scrollY', scrollY);

  const heroSectionRef = useRef(null);
  const debounceTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      console.log('sfe');

      setScrollY(window.scrollY);
      setShowResults(false);
    };
    window.addEventListener("click", handleScroll);

    return () => window.removeEventListener("click", handleScroll);
  }, []);

  const searchInputChangeHandler = (e) => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current)
    }

    setSearchInput(e.target.value)

    if (searchInput.length > 3) {
      debounceTimeout.current = setTimeout(async () => {
        const searchResultData = await titleSearch(searchInput);
        setSearchResults(searchResultData);
        setShowResults(true);
      }, 500);
    } else {
      setSearchResults([])
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchInput(e.target.value)
    setShowResults(true)
    const searchResultData = await titleSearch(searchInput);
    setSearchResults(searchResultData);
  }

  return (
    <div ref={heroSectionRef} className='hero-section'>
      <div className='search-section'>
        <div className='search-input-section'>
          <form onSubmit={handleSearch}>
            <input
              name="search-input"
              value={searchInput}
              onChange={searchInputChangeHandler}
              onFocus={() => setShowResults(true)}
              placeholder='Search'
              type='text'
              className='search-input'
            />
          </form>
        </div>
        <button name='search-button' className='search-icon' onClick={handleSearch}><FaSearch size={20} /></button>
        {showResults && searchResults.length > 0 && (
          <div className="search-results-container">
            {searchResults?.map(each => (
              <p className="search-result-item" onClick={() => console.log('id', each.key)} key={each.key}>{each.title}</p>
            ))}
          </div>
        )}
      </div>
      <div className='hero-section-text'>
        <p className='welcome-text'>Welcome to ReadersAdda</p>
        <p className='message-text'>Unlock new worlds with just a search</p>
        {/* <p className='message-text'>Unlock new worlds and discover your next read with just a search</p> */}
      </div>
      {/* Embark on your reading journey - find your next book with a single search */}
    </div>
  )
}