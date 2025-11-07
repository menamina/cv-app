import {useState} from 'react';
import './styles/info.css';

function Info(){
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNum, setPhone] = useState("");
    const [isSubmitted, setSubmitted] = useState(false);

    function handleSubmit(e){
        e.preventDefault();
        setSubmitted(true);
    }

    if (isSubmitted){
        return (
            <div>
                <h2>Contact Info</h2>
                <p>Name: {name}</p>
                <p>Email: {email}</p>
                <p>Email: {phoneNum}</p>

                <button onClick={() => setSubmitted(false)}>Edit</button>
            </div>
        )
    }

    return (
        <div>
            <h2>Contact Info</h2>
            <form>
                <div>
                    <label htmlFor="Name" required>Name:</label> <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>

                <div>
                    <label htmlFor="Email" required>Email:</label> <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>

                <div>
                    <label htmlFor="Phone" reqeuired>Phone</label> <input type="number" value={phoneNum} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <button onClick={handleSubmit}>submit</button>
            </form>
        </div>
    )
}

export default Info;