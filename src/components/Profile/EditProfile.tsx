import {useState} from "react";

const EditProfile = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    function handleClickSave() {
        //TODO: Implement edit profile save and close logic
        alert('EditProfile updated');
    }

    function handleClickClose() {
        //TODO: Implement edit profile close without save logic
        alert('EditProfile closed');
    }

    function handleClickClear() {
        setFirstName('');
        setLastName('');
    }

    return (
        <>
            <label>First name:
                <input type="text"
                       value={firstName}
                       onChange={(e) => setFirstName(e.target.value)}/>
            </label>

            <label>Last name:
                <input type="text"
                       value={lastName}
                       onChange={(e) => setLastName(e.target.value)}/>
            </label>

            <button onClick={handleClickSave}>Save and close</button>
            <button onClick={handleClickClose}>Close without save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    );
};

export default EditProfile;