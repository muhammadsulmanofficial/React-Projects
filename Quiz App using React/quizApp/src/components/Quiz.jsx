// import React, { useState } from 'react'
// import QuestionList from './QuestionList';


// function Quiz() {
//     const questions  = [
//         {
//             question : "What is React?",
//             options : ["CSS Framework","React Library","React Framework","Testing tool"],
//             answer : "React Library"
//         },
//         {
//             question : "What is 2+2?",
//             options : ["3","4","5","6"],
//             answer : "4"
//         },
//     ]

//     const [currentQuestionIndex,setCurrentQuestionIndex] = useState(0);
//     const [currentAnswer,setCurrentAnswer] = useState(null);
//     const [score,setScore] = useState(0);
    
//     const handleClick = (option) =>{
//         setCurrentAnswer(option);
//         if(option === questions[currentQuestionIndex].answer){
//             setScore(score+1);
//         }
//     }

//     const handleNext = () => {
//         setCurrentQuestionIndex(currentQuestionIndex+1);
//         setCurrentAnswer(null);   
//     }

    
    
//   return (
//     <div>
//         {currentQuestionIndex < questions.length ? 
//         <div>
//             <QuestionList 
//             question={questions[currentQuestionIndex].question} //prop ha question name say
//             options={questions[currentQuestionIndex].options} //prop ha options name say
//             handleClick={handleClick}
//             currentAnswer={currentAnswer}
//             />
//             <button onClick={handleNext} disabled={currentAnswer === null} className={currentAnswer === null ? "button-disable" : "button"}>Next Button</button>
//         </div>  : <div>Your score is {score}</div>}
//     </div>
//   )
// }

// export default Quiz





















// import React, {useState} from 'react'
// import QuestionList from './QuestionList';

// function Quiz() {
//     const questions  = [
//         {
//             question : "What is React?",
//             options : ["CSS Framework","React Library","React Framework","Testing tool"],
//             answer : "React Library"
//         },
//         {
//             question : "What is 2+2?",
//             options : ["3","4","5","6"],
//             answer : "4"
//         },
//     ]


//     const [currentQuestionIndex,setCurrentQuestionIndex] = useState(0);
//     const [currentAnswer,setCurrentAnswer] = useState(null);
//     const [score,setScore] = useState(0);




//     const handleClick = (option) => {
//         setCurrentAnswer(option);
//         console.log(option);
//         if(option === questions[currentQuestionIndex].answer){
//             setScore(prev => prev+1);
//         }
//     }


//     const handleNext = () => {
//         setCurrentQuestionIndex(currentQuestionIndex+1);
//         setCurrentAnswer(null);
//     }

//   return (
//     <div>
//         {currentQuestionIndex < questions.length ? 
//         <>
//         <div>
//             <QuestionList 
//             question={questions[currentQuestionIndex].question}
//             options={questions[currentQuestionIndex].options}
//             handleClick={handleClick}
//             currentAnswer={currentAnswer}
//             />
//         </div>
//         <button onClick={handleNext} disabled={currentAnswer===null} className={currentAnswer === null ? "button-disable" : "button"} >Next</button>
//        </>  : 
       
//        <>
//         <div><h2>Your score is : {score}</h2></div>
//        </>
//        }
//     </div>
//   )
// }

// export default Quiz
























import React,{useState} from 'react'
import QuestionList from './QuestionList';



function Quiz() {
    const questions = [
        {
            question : "What is React?",
            options : ["CSS Framework","React Library","React Framework","Testing tool"],
            answer : "React Library"
        },
        {
            question : "What is 2+2?",
            options : ["3","4","5","6"],
            answer : "4"
        },
    ]


    const [currentQuestionIndex,setCurrentQuestionIndex] = useState(0);
    const [currentAnswer,setCurrentAnswer] = useState(null);
    const [score,setScore] = useState(0);

    const handleClick = (option) => {
        setCurrentAnswer(option);
        if(option  === questions[currentQuestionIndex].answer){
            setScore(prev => prev+1);
        }
    }


    const handleNext = () => {
        setCurrentQuestionIndex(prev => prev+1);
        setCurrentAnswer(null);
    }


    const restartQuiz = () => {
        setCurrentQuestionIndex(0);
        setCurrentAnswer(null);
        setScore(0);
    }

  return (
    <div>
        {currentQuestionIndex < questions.length ? 
    <>
        <div>
            <p>Question {currentQuestionIndex+1}/{questions.length}</p>
            <QuestionList
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            handleClick={handleClick}
            currentAnswer={currentAnswer}
            />
            
        </div>
        <button onClick={handleNext} disabled={currentAnswer===null} className={currentAnswer===null ? "button-disable":"button"}>Next</button>
        </> : <>
        <h1>Quiz was completed!</h1>
        <h2>Your score {score}</h2>

        <button onClick={restartQuiz} className='restart'>Restart Quiz</button>
        </>
        }
    </div>
  )
}

export default Quiz