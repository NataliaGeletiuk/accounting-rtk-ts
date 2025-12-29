import './App.css'
import Profile from "./components/Profile";
import {Route, Routes} from "react-router";
import Guest from "./components/Guest";
import ProtectedRoute from "./components/Guest/ProtectedRoute.tsx";

function App() {
//TODO: Implement token retrieval from global state logic
    const token = '322321';

    return (
        <Routes>
            <Route element={<ProtectedRoute token={token}/>}>
                <Route path="/" element={<Guest/>}/>
                <Route path="/profile" element={<Profile/>}/>

            </Route>
        </Routes>

    )
}

export default App
