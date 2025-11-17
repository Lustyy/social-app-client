import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            L O G O
          </Typography>
          <NavLink to="/home" style={{ color: "white" }}>
            <Button color="inherit">Home</Button>
          </NavLink>
          <NavLink to="/profile" style={{ color: "white" }}>
            <Button color="inherit">Profile</Button>
          </NavLink>
          <NavLink to="/login" style={{ color: "white" }}>
            <Button color="inherit">Login</Button>
          </NavLink>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
