import {useState} from 'react';


function NameChanger() {
  
    const [name, setName] = useState("John Doe");
    const handleChangeName = () => {
        setName("Jane Smith");
    }
    return (
        <div>
            <h2>Name : {name}</h2>
            <button onClick={handleChangeName}>Change Name</button>
        </div>
    );

}
export default NameChanger;