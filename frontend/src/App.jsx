// import Home from "./pages/Home/Home";

// function App() {
//   return <Home />;
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import Account from "./pages/Account/Account";
import Files from "./pages/Files/Files";
import QuestionPaper from "./pages/QuestionPaper/QuestionPaper";
import Summarization from "./pages/Summarization/Summarization";
import ImportantTopics from "./pages/ImportantTopics/ImportantTopics";
import StudyPlanner from "./pages/StudyPlanner/StudyPlanner";
import Activities from "./pages/Activities/Activities";
import MyFiles from "./pages/MyFiles/MyFiles";
import Chat from "./pages/Chat/Chat";
import StudyReport from "./pages/StudyReport/StudyReport";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/account" element={<Account />} />

        <Route path="/files" element={<Files />} />

        <Route path="/my-files" element={<MyFiles/>} />

        <Route
  path="/question-paper"
  element={<QuestionPaper />}
/>

<Route
  path="/summarization"
  element={<Summarization />}
/>


<Route 
  path="/important-topics"
  element={<ImportantTopics/>}
/>

<Route 
  path="/study-planner"
  element={<StudyPlanner/>}
/>

<Route path="/activities" element={<Activities />} />

<Route path="/chat" element={<Chat />} />

<Route path="/study-report" element={<StudyReport />} />


      </Routes>

    </BrowserRouter>
  );
}


export default App;