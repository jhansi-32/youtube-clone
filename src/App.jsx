// import React from 'react'
// import Navbar from './Components/Navbar/Navbar'
// import  Home from './Pages/Home/Home'
// import  Routes  from 'react-router-dom'


// function App() {
//   return (
//     <div>
//       <Navbar/>
//       <Routes>
//         <Route path='/' element={<Home/>}/>
//         <Route path='/video/:categoryId/:videoId' element={<Video/>}/>
//       </Routes>
//     </div>
//   )
// }

// export default App
// import React from 'react'
// import Navbar from './Components/Navbar/Navbar'
// import Home from './Pages/Home/Home'
// import Video from './Pages/Video/Video'
// import { Routes, Route } from 'react-router-dom'

// function App() {
//   return (
//     <div>
//       <Navbar />
//       <Routes>
//         <Route path='/' element={<Home />} />
//         {/* <Route path='/video/:categoryId/:videoId' element={<Video />} /> */}
//       </Routes>
//     </div>
//   )
// }

// export default App
// import React,{ useState  } from "react";
// import Navbar from "./Components/Navbar/Navbar";
// import Home from "./Pages/Home/Home";

// export default function App() {
//   const [sidebar,setSidebar] = useState(true);
//   return (
//     <>
//       <Navbar setSidebar={setSidebar} />
//       <Home sidebar={sidebar} />
//     </>
//   );
// }
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import  Video  from "./Pages/Video/Video";

export default function App() {
  const [sidebar, setSidebar] = useState(true);

  return (
    <div>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path="/" element={<Home sidebar={sidebar} />} />
        <Route path="/video/:categoryId/:videoId" element={<Video />} />
      </Routes>
    </div>
  );
}


