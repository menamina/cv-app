import { useState } from 'react';

function Experience(){
    const [companyName, setCompanyName] = useState("");
    const [title, setTitle] = useState("");
    const [startDate, setStart] = useState("");
    const [endDate, setEnd] = useState("");
    const [isSubmitted, setSubmitted] = useState(false);

    if (isSubmitted){
        return (
            <div>
                <h2>Relevant Experience</h2>
                <p>Company Name: {companyName}</p>
                <p>Title: {title}</p>
                <p>From: {startDate}</p>
                <p>Until: {endDate}</p>

                <button onClick={() => setSubmitted(false)}></button>
            </div>
        )
    }

    return (
        <div>
            <h2>Relevant Experience</h2>
            <form>
                <label htmlFor="Company name" required>Company Name:</label> <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)}/>
                <label htmlFor="Title" required>Title:</label> <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                <label htmlFor="Start date" reqeuired>Start Date:</label> <input type="date" value={startDate} onChange={(e) => setStart(e.target.value)}/>
                <label htmlFor="End date" reqeuired>End Date:</label> <input type="date" value={endDate} onChange={(e) => setEnd(e.target.value)} />
            </form>
            <div class="edit submit btn">
                <button onClick={() => setSubmitted(true)} >submit</button>
            </div>
        </div>
    )
}

export default Experience;