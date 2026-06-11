import { useState } from "react";
import "./Informational.styles.css";

const qna = [
  {
    question: "Where do I start?",
    answer: "Start with something that excites you. Explore different genres and find what resonates with you. Starting with a popular or bestseller is also a good option. You can get them in out all time best picks section."
  },
  {
    question: "What if I don't like a book?",
    answer: "It's perfectly fine to put a book down if you're no enjoying it after reading few pages. You don't have to finish every book you start-reading should be enjoyable, not a chore. Not every book is for everyone."
  },
  {
    question: "How do I choose the right genre for me?",
    answer: "Start by exploring your personal interests, then try different genres until you find what resonates with you. More than one topics can also interest you, explore popular authors and books further."
  },
  {
    question: "Should I read a book more than once?",
    answer: "Re-reding can be incredibly rewarding, especially for books that are rich in details, themes or lessons. However, it's not mandatory. If you feel a strong connection to a book, rereading is a good option."
  },
  {
    question: "What is the right way to read?",
    answer: "Reading is a journey, there is no right or wrong way to read or to be a reader, so embrance the adventures along the way and enjoy the stories and lessons that come along the way."
  },
];

const FAQ = ({question, answer}) => {
  
  const [questionClicked, setQuestionClicked] = useState(false)

  const handleClick = () => {
    setQuestionClicked(prevClicked => !prevClicked)
  }

  return (
    <div className="faq" onClick={handleClick}>
      <div className="open-close-box">
        <span className={`question ${questionClicked ? 'color' : ''}`}>{question}</span>
        <div className="icon">
          <div className={`vertical-line ${questionClicked ? 'angle' : ''}`}></div>
          <div className={`horizontal-line ${questionClicked ? 'angle' : ''}`}></div>
        </div>
      </div>
      <div className={`answer ${questionClicked ? 'visibility' : ''}`}>{answer}</div>
    </div>
  )
}

export const Informational = () => {
  const [emailInput, setEmailInput] = useState("");

  const emailInputChangeHandler = (e) => {
    console.log(e.target);
    setEmailInput(e.target.value)
  }

  return (
    <div className="informational-section">
      <div className="faq-section">
        {qna.map(each => <FAQ question={each.question} answer={each.answer}/>)}
      </div>
      <div className="newsletter-section">
        <div className="text-section">
          <p className="join-text">Join our community</p>
          <p className="heading-text">Subscribe to our newsletter</p>
          <p className="support-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi eget cursus nunc. Curabitur ac dapibus.</p>
        </div>
        <div className="email-section">
          <div className="email-input-section">
            <input name="email-input" value={emailInput} onChange={emailInputChangeHandler} placeholder='Your email here' type='text' className='eamil-input' />
          </div>
          <button name='add-button' className='add-button'>Add me!</button>
        </div>
      </div>
    </div>
  )
}
