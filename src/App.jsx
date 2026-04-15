import React from "react";
import Navbar from "./Components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Pages/Home";
import Topic from "./Pages/Topic";
import Pattern from "./Pages/Pattern";
import Difficulty from "./Pages/Difficulty";
import QuestionsPattern from "./Components/QuestionsPattern";
import QuestionsTopic from "./Components/QuestionsTopic"
import QuestionsDifficulty from "./Components/QuestionDifficulty";
import Footer from "./Components/Footer";

const App = () =>{
  const isOwnerPath = useLocation().pathname.includes("owner");
  return(
    <div>
      {!isOwnerPath && <Navbar/>}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path="/topic" element={<Topic />} />
          <Route path="/pattern" element={<Pattern/>}/>
          <Route path="/difficulty" element={<Difficulty/>}/>
          <Route path="/topic-questions/:topicName" element={<QuestionsTopic />} />
          <Route path="/pattern/:patternName" element={<QuestionsPattern/>} />
          <Route path="/difficulty-questions/:level" element={<QuestionsDifficulty />} />
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App