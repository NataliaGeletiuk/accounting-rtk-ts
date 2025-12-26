import ProfileData from "./ProfileData.tsx";
import UpdateUser from "./UpdateUser.tsx";

const Index = () => {
    function handleClickLogOut() {
        //TODO: Implement logout functionality
        alert('Log out successful');
    }

    return (
        <div>
            <ProfileData/>
            <button onClick={handleClickLogOut}>Log out</button>
            <UpdateUser/>
        </div>
    );
};

export default Index;