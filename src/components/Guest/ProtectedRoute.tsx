import {Outlet} from "react-router";
import SingUp from "./SingUp.tsx";

type Props ={
    token: string
}

const ProtectedRoute = ({token}:  Props) => {
    return token ? <Outlet/> : <SingUp/>
};

export default ProtectedRoute;