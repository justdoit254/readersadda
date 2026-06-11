import { useEffect, useState } from "react";
import "./WeekTopPicks.styles.css";
import { fetchWeeklyTopPicks } from "../../api";
import { RiArrowRightSLine as NextArrow, RiArrowLeftSLine as PrevArrow } from "react-icons/ri";

const ROWSIZE = 4

export const WeekTopPicks = () => {
  const [weeklyPicks, setWeeklyPicks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [rowNumber, setRowNumber] = useState(1);    //row numbers starting with 1

  // Calculate total pages based on data length
  const totalPages = Math.ceil(weeklyPicks.length / ROWSIZE) || 1;

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const booksData = await fetchWeeklyTopPicks();
        setWeeklyPicks(booksData);
      } catch (error) {
        console.log(`Error is: ${error}`);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [])

  const handlePrevClick = () => {
    rowNumber > 1 && setRowNumber(prevNumber => prevNumber - 1)
  }
  const handleNextClick = () => {
    rowNumber < totalPages && setRowNumber(prevNumber => prevNumber + 1)
  }

  const BookCard = ({ book }) => {
    const { bookCover } = book || {};
    return (
      <div className='book-card'>
        <img src={bookCover || "https://openlibrary.org/images/icons/avatar_book-sm.png"} className="book-cover" alt="book-cover" />
        <button className="add-to-read-btn">Add to read list</button>
      </div>
    )
  }

  const SkeletonCard = () => (
    <div className="skeleton-card">
      <div className="skeleton-cover"></div>
      <div className="skeleton-btn"></div>
    </div>
  );

  return (
    <div className="week-top-pick-section">
      <div className="week-top-heading-section">
        <p className="week-top-heading-text">This week's top picks</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-evenly", alignItems: "center", width: "100%" }}>
        <div className="book-cards-section">
          {isLoading ? (
            <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
              {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${(rowNumber - 1) * 880}px)`
              }}
            >
              {weeklyPicks.map((each, index) => <BookCard book={each} key={each.key || index} />)}
            </div>
          )}
        </div>
        <div>
          <PrevArrow size={30} onClick={handlePrevClick} color={rowNumber === 1 ? "gray" : null} style={{ cursor: rowNumber === 1 ? "default" : "pointer" }} />
          <NextArrow size={30} onClick={handleNextClick} color={rowNumber === totalPages ? "gray" : null} style={{ cursor: rowNumber === totalPages ? "default" : "pointer" }} />
        </div>
      </div>
    </div>
  )
}