import { useState } from 'react';

function Education(){

    const [school, setSchool] = useState("");
    const [degree, setDegree] = useState("");
    const [dateComplete, setDateComplete] = useState("");
    const [isSubmitted, setSubmitted] = useState(false);

    if (isSubmitted) {
        return (
            <div>
                <h2>Education</h2>
                <p>School Name: {school} </p>
                <p>Degree: {degree}</p>
                <p>Date Completed: {dateComplete}</p>
                <button onClick = {() => setSubmitted(false)}>Edit</button>
            </div>
        )
    }

    return (
        <div>
            <h2>Education</h2>
            <form>
                <div><label htmlFor="School Name" required>School Name:</label> <input type="text" value={school} onChange={(e) => setSchool(e.target.value)}/></div>
                <div><label htmlFor="Degree" required>Degree:</label> <input type="text" value={degree} onChange={(e) => setDegree(e.target.value)}/></div>
                <div><label htmlFor="Date Completed Degree" reqeuired>Date Completed:</label> <input type="date" value={dateComplete} onChange={(e) => setDateComplete(e.target.value)}/></div>

                <button onClick={()=> setSubmitted(true)}>submit</button>
           
            </form>
        </div>
    )
}

export default Education;