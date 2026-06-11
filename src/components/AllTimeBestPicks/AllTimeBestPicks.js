import { useEffect, useState } from "react";
import { fetchAllTimeBestPicks } from "../../api";
import "./AllTimeBestPicks.styles.css";


const arr = [1,2,3,4]
export const AllTimeBestPicks = () => {
  const [allTimePicks, setAllTimePicks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksData = await fetchAllTimeBestPicks();
        setAllTimePicks(booksData);
      } catch(error) {
        console.log(`Error is: ${error}`);
      }
    }
    fetchData();
  }, [])

  const BookCard = ({book}) => {
    const {bookCover, key, authorKey} = book || {};

    return (
      <div className='book-card'>
        <img src={bookCover} className="book-cover" />
        <button className="add-to-read-btn">Add to read list</button>
      </div>
    )
  }
  return (
    <div className="all-time-pick-section">
      <div className="book-cards-section">
       {allTimePicks.map(each => <BookCard book={each}/>)}
      </div>
      <div className="all-time-heading-section">
        <p className="all-time-heading-text">All time best picks</p>
      </div>
    </div>
  )
}