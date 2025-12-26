import {useState} from "react";
import SignIn from "./SignIn.tsx";
import SignUp from "./SingUp.tsx";

const Guest = () => {
    const [isSignIn, setIsSignIn] = useState(true);
    return(
        <div>
            {isSignIn ? <SignIn/> : <SignUp/>}
            <button onClick={() => setIsSignIn(!isSignIn)}>
                Switch to {isSignIn ? 'SignUp' : 'SignIn'}</button>
        </div>
    )
}

export default Guest;