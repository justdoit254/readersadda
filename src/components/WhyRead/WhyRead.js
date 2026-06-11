import { useState } from "react";
import "./WhyRead.styles.css";

const whyReadAnswers = [
  {
    index: 1,
    title: "Knowledge Expansion",
    text: "Exposes you to new information, broadens your understanding and keep you informed about various topics"
  },
  {
    index: 2,
    title: "Cognitive Growth",
    text: "Strengthens brain function by enhancing memory, focus, and critical thinking, trial text"
  },
  {
    index: 3,
    title: "Mental Well-being",
    text: "Reduce stress level by relaxing and offer an escape from everyday chores, trial text"
  },
  {
    index: 4,
    title: "Communiation Mastery",
    text: "Enhances vocabulary and improves the ability to express yourself clealy, trial text"
  },
]

const WhyPoints = ({index, title, text}) => {

  const [cardClicked, setCardClicked] = useState(false);

  const handleClick = () => {
    setCardClicked(prevClicked => !prevClicked)
  }

  return (
    <div className="why-read-card" onClick={handleClick}>
      <div className="why-read-top">
        <div className="why-read-index">{index}</div>
        <p className={`why-read-title ${cardClicked ? 'activate-title' : ''}`}>{title}</p>
        <div className="why-read-circles-container">
          <div className="circle-1"></div>
          <div className="circle-2"></div>
          <div className="circle-3"></div>
        </div>
      </div>
      <div className={`why-read-bottom ${cardClicked ? 'activate-text' : ''}`}>{text}</div>
    </div>)
}

export const WhyRead = () => {
  return (
    <div className="why-read-section">
      <p className="why-read-heading">
        Why you should read?
      </p>
      <div className="why-read-points">
        {whyReadAnswers.map(each => <WhyPoints index={each.index} title={each.title} text={each.text}/>)}
      </div>
    </div>
  )
}
