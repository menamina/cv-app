function Info(){
    return (
        <div>
            <h1>Contact Info</h1>
            <form>
                <label htmlFor="Name" required>Name:</label> <input type="text" />
                <label htmlFor="Email" required>Email:</label> <input type="email" />
                <label htmlFor="Phone" reqeuired>Phone</label> <input type="number" />
            </form>
            <div class="edit submit btn">
                <button>edit</button>
                <button>submit</button>
            </div>
        </div>
    )
}