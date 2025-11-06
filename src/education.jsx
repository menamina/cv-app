function Education(){
    return (
        <div>
            <h1>Education</h1>
            <form>
                <label htmlFor="School Name" required>School Name:</label> <input type="text" />
                <label htmlFor="Degree" required>Degree:</label> <input type="text" />
                <label htmlFor="Date Completed Degree" reqeuired>Date Completed:</label> <input type="date" />
            </form>
            <div class="edit submit btn">
                <button>edit</button>
                <button>submit</button>
            </div>
        </div>
    )
}