import {useState} from "react";

interface EditProfileProps {
    close: () => void;
}

const EditProfile = ({close}: EditProfileProps) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    function handleClickSave() {
        //TODO: Implement edit profile save  logic
        alert('EditProfile updated');
        close();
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
            <button onClick={close}>Close without save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    );
};

export default EditProfile;