import { useEffect, useState } from "react"
import { fetchBookData } from "../api";

const SingleBookPage = () => {
  const [bookData, setBookData] = useState(null);
  const {bookCover = "https://openlibrary.org/images/icons/avatar_book-sm.png", title, authorName, description, subjects} = bookData || {}
  console.log('b', bookData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const resData = await fetchBookData("/works/OL1864135W");
        const resData = await fetchBookData("/works/OL17590212W");
        console.log({resData});
        setBookData(resData);
      } catch (error) {
        console.log(`Error is: ${error}`);
      }
    }
    fetchData()
  }, [])

  return (
    <div style={{width: "100%", padding: "2vw 3vw"}}>
      <div style={{display: "grid", gridAutoColumns: "1fr", gridTemplateColumns: "1fr 2fr", gridTemplateRows: "auto", rowGap: "16px", columnGap: "45px"}}>
        <img src={bookCover} alt="Book cover" style={{width: "25vw", height: "80%", borderRadius: "15px"}}/>
      <div>
        <div>
          <h1 style={{fontSize: "5rem", marginTop: "-10px", textAlign: "left", color: "#414040"}}>{title}</h1>
          <p style={{textAlign: "right", marginBottom: "10px", fontSize: "1.5rem"}}>{`by ${authorName}`}</p>
        </div>
        <div>
          <div style={{height: "1px", backgroundColor: "#e1d6c4"}}></div>
          <h3 style={{margin: "10px 0", fontSize: "1.5rem", color: "#2b7484"}}>Description</h3>
          <p style={{textAlign: "left", marginBottom: "10px", fontSize: "1.25rem"}}>{description}</p>
          <div style={{height: "1px", backgroundColor: "#e1d6c4"}}></div>
        </div>
        <div>
          <h4 style={{margin: "10px 0", fontSize: "1.25rem", color: "#2b7484"}}>Subjects</h4>
          <p style={{textAlign: "left", marginBottom: "10px", fontSize: "1.15rem"}}>{subjects?.slice(0, 10).join(", ")}</p>
          <div style={{width: "100%"}}><button style={{textAlign: "center", border: "2px solid #f1ae60", backgroundColor: "#f1ae60", borderRadius: "5px", width: "100%", marginRight: "5px", marginTop: "10px", padding: "10px", fontWeight: 600, fontSize: "1.25rem", lineHeight: 1, color: "white", cursor: "pointer"}}>Add to read list</button></div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default SingleBookPage