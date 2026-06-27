import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Recommend from "./pages/Recommend";

import { Routes, Route } from "react-router-dom";

function App(){

    return(

        <>

            <Navbar/>

            <Routes>

                <Route

                    path="/"

                    element={<Home/>}

                />

                <Route

                    path="/recommend"

                    element={<Recommend/>}

                />

            </Routes>

        </>

    );

}

export default App;