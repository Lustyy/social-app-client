import { Button, Container, Paper, Typography, Box } from "@mui/material";
import { useState } from "react";

const Profile = () => {

  const [user, setUser] = useState({});

  async function getUserInfo() {
    const userId = localStorage.getItem("userId");
    const response = await fetch(`http://localhost:4000/get-profile/${userId}`);
    const data = await response.json();
    console.log(data.email);
    setUser(data)
  }

  getUserInfo()
  return (
    <Container maxWidth="xl">
      <Paper elevation={3} sx={{ padding: "10px", marginTop: "20px" }}>
        <Typography variant="h2" sx={{ fontSize: "32px" }}>
          {user.firstName}
        </Typography>

        <Typography variant="h4" sx={{ fontSize: "24px" }}>
          {user.email}
        </Typography>
        <Box
          sx={{
            marginTop: "15px",
            display: "flex",
            flexDirection: "row",
            gap: "10px",
          }}
        >
          <Button color="warning" variant="contained">
            Edit
          </Button>
          <Button color="error" variant="contained">
            Delete
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Profile;
