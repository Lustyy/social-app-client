import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const zodErrorParser = (zodErrorArray) => {
    const result = [];

    zodErrorArray.forEach(element => {

        result[element.path[0]] = element.message

        result.push(result);
    });

    return result;
}
const Registration = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [firstNameError, setFirstNameError] = useState("");
    const [lastNameError, setLastNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    async function onSubmit(event) {
        event.preventDefault();

        if (firstName.trim() === "") {
            console.log("First name cannot be empty");
            setFirstNameError("First name is required!")
            return;
        }

        if (lastName.trim() === "") {
            console.log("Last name cannot be empty");
            setLastNameError("First name is required!")
            return;
        }
        if (email.trim() === "") {
            console.log("Email cannot be empty");
            setEmailError("First name is required!")
            return;
        }
        if (password.trim() === "") {
            console.log("Password cannot be empty");
            setPasswordError("First name is required!")
            return;
        }

        const response = await fetch("http://localhost:4000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ firstName, lastName, email, password }),
        });

        if (response.ok === false) {
            console.log("Failed to fetch registration")
            const jsonData = await response.json();
            const jsonError = JSON.parse(jsonData.error.message);

            const parsedErrorData = zodErrorParser(jsonError);

            console.log(parsedErrorData)
            setFirstNameError(parsedErrorData.firstName ? parsedErrorData.firstName : "");
            setLastNameError(parsedErrorData.lastName ? parsedErrorData.lastName : "");
            setEmailError(parsedErrorData.email ? parsedErrorData.email : "");
            setPasswordError(parsedErrorData.password ? parsedErrorData.password : "");

        }else{
            const jsonData = await response.json()
            console.log(jsonData)
            console.log("Registration success !")
        }

    }

    return (
        <Box sx={{ display: "flex", justifyContent: "center", }}>
            <Paper elevation={3} sx={{ p: 3, maxWidth: 500, marginTop: "50px" }}>
                <Typography variant="h5" gutterBottom align="center">Registration</Typography>
                <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2, width: "500px" }}>
                    <TextField label="First name" variant="outlined" onChange={function (event) { setFirstName(event.target.value) }} error={firstNameError ? true : false} helperText={firstNameError} />
                    <TextField label="Last name" variant="outlined" onChange={function (event) { setLastName(event.target.value) }} error={lastNameError ? true : false} helperText={lastNameError} />
                    <TextField label="Email" type="email" variant="outlined" onChange={function (event) { setEmail(event.target.value) }} error={emailError ? true : false} helperText={emailError} />
                    <TextField label="Password" type="password" variant="outlined" onChange={function (event) { setPassword(event.target.value) }} error={passwordError ? true : false} helperText={passwordError} />
                    <Button variant="contained" type="submit">REGISTER</Button>
                </Box>

                <Typography align="center">
                    Already have an account? <NavLink to="/login">Log in</NavLink>
                </Typography>
            </Paper>
        </Box>
    );
};

export default Registration;
