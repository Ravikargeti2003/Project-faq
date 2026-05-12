// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <Route path="/adminfaq" element={<AdminFAQ />} />
//     </div>
//   );
// }

// export default App;


import './App.css';

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import AdminFAQ from "./pages/AdminFAQ";

function Home() {
  return (
    <h1 style={{ color: "black" }}>
      Home Page
    </h1>
  );
}

function App() {

  return (

    <BrowserRouter>

      <div className="App">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/adminfaq"
            element={<AdminFAQ />}
          />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;