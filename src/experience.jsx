function Experience(){
    return (
        <div>
            <h1>Relevant Experience</h1>
            <form>
                <label htmlFor="Company name" required>Company Name:</label> <input type="text" />
                <label htmlFor="Title" required>Title:</label> <input type="text" />
                <label htmlFor="Start date" reqeuired>Start Date:</label> <input type="date" />
                <label htmlFor="End date" reqeuired>End Date:</label> <input type="date" />
            </form>
            <div class="edit submit btn">
                <button>edit</button>
                <button>submit</button>
            </div>
        </div>
    )
}