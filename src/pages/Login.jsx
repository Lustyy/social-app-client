import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

const zodErrorParser = (zodErrorArray) => {
    const result = [];

    zodErrorArray.forEach(element => {
        result[element.path[0]] = element.message;
        result.push(result);
    });

    return result;
};

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const navigate = useNavigate();   // ✅ добавлено для редиректа

    async function onSubmit(event) {
        event.preventDefault();

        setEmailError("");
        setPasswordError("");

        if (email.trim() === "") {
            setEmailError("Email is required!");
            return;
        }

        if (password.trim() === "") {
            setPasswordError("Password is required!");
            return;
        }

        const response = await fetch("http://localhost:4000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (response.ok === false) {
            console.log("Failed to fetch login");
            const jsonData = await response.json();
            const jsonError = JSON.parse(jsonData.error.message);

            const parsedErrorData = zodErrorParser(jsonError);

            setEmailError(parsedErrorData.email ? parsedErrorData.email : "");
            setPasswordError(parsedErrorData.password ? parsedErrorData.password : "");
        } else {
            const jsonData = await response.json();

            localStorage.setItem("userId", jsonData.userId);

            navigate("/profile");  
        }
    }

    return (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Paper elevation={3} sx={{ p: 3, maxWidth: 500, marginTop: "50px" }}>
                <Typography variant="h5" gutterBottom align="center">Login</Typography>
                <Box
                    component="form"
                    onSubmit={onSubmit}
                    sx={{ display: "flex", flexDirection: "column", gap: 2, width: "500px" }}
                >
                    <TextField
                        label="Email"
                        type="email"
                        variant="outlined"
                        onChange={(event) => setEmail(event.target.value)}
                        error={!!emailError}
                        helperText={emailError}
                    />
                    <TextField
                        label="Password"
                        type="password"
                        variant="outlined"
                        onChange={(event) => setPassword(event.target.value)}
                        error={!!passwordError}
                        helperText={passwordError}
                    />
                    <Button variant="contained" type="submit">LOGIN</Button>
                </Box>

                <Typography align="center">
                    Don’t have an account? <NavLink to="/">Register</NavLink>
                </Typography>
            </Paper>
        </Box>
    );
};

export default Login;
