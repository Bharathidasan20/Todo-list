 const register = () => {
    return (
        <div>
            <form action="summit">
                <label htmlFor = "userName">User Name</label>
                <input type="text" id="userName" name="userName" required />
                <br />
                <label htmlFor ="email">Email</label>
                <input type="text" id="email" name="emial" required />
                <br />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required />
                <br />
                <button type="submit">Register</button> 
            </form>
        </div>
    )
 }
 
 export default register;

 