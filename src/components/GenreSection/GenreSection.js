import { useEffect, useState } from 'react'
import './GenreSection.css'

export const GenreSection = () => {
  const [isBelowFold, setIsBelowFold] = useState(false)
  const [isTransitioned, setIsTransitioned] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight && !isTransitioned) {
        setIsBelowFold(true)
        setIsTransitioned(true)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isTransitioned])

  //* `${isBelowFold ? "jump-up" : null}` */
  return (
    <div className={"genre-section"}>   
      <div>
      <p className='genre-heading'>Top Genre</p>
      </div>
      <div className='genre-images'>
        <div className='genre-image fantasy margin88' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>fantasy</p>
          <div className="genre-image-overlay"></div>
        </div>
        <div className='genre-image romance' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>romance</p>
          <div className="genre-image-overlay"></div>
        </div>
        <div className='genre-image mystery margin88' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>mystery</p>
          <div className="genre-image-overlay"></div>
        </div>
        <div className='genre-image self-help' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>self-help</p>
          <div className="genre-image-overlay"></div>
        </div>
        <div className='genre-image biography margin88' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>biography</p>
          <div className="genre-image-overlay"></div>
        </div>
        <div className='genre-image history' onClick={() => console.log("feowefo")}>
          <p className='genre-title'>history</p>
          <div className="genre-image-overlay"></div>
        </div>
      </div>
    </div>
  )
}