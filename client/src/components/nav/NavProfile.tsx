import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";

import { User } from "../../types/type";

type Prop = {
  user: User;
  onLogout: () => void;
};

export default function NavProfile({ user, onLogout }: Prop) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const initial = (user.firstName || user.email).charAt(0).toUpperCase();

  function goTo(path: string) {
    setAnchorEl(null);
    navigate(path);
  }

  return (
    <Box sx={{ flexGrow: 0 }}>
      <Tooltip title="Account">
        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0 }}>
          <Avatar sx={{ bgcolor: "secondary.main" }}>{initial}</Avatar>
        </IconButton>
      </Tooltip>
      <Menu
        sx={{ mt: "45px" }}
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem disabled>
          <Typography variant="body2">{user.email}</Typography>
        </MenuItem>
        <MenuItem onClick={() => goTo("/profile")}>Profile</MenuItem>
        <MenuItem onClick={() => goTo("/orders")}>My orders</MenuItem>
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            onLogout();
          }}
        >
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}
