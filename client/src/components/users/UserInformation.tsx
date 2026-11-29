import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import api, { getErrorMessage } from "../../api";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { userActions } from "../../redux/slice/user";

export default function UserInformation() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.users.userInformation);

  const [formData, setFormData] = useState({ firstName: "", lastName: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Keep the form in sync when the user data loads or changes
  useEffect(() => {
    setFormData({
      firstName: user?.firstName ?? "",
      lastName: user?.lastName ?? "",
    });
  }, [user]);

  if (!user) return null;

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    try {
      const res = await api.put(`/users/${user!._id}`, formData);
      dispatch(userActions.setUserData(res.data));
      setMessage({ type: "success", text: "Profile updated" });
      setIsEditing(false);
    } catch (err) {
      setMessage({ type: "error", text: getErrorMessage(err) });
    }
  }

  function onCancel() {
    setFormData({ firstName: user?.firstName ?? "", lastName: user?.lastName ?? "" });
    setIsEditing(false);
  }

  return (
    <Box sx={{ maxWidth: 520 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {user.firstName ? `Hi, ${user.firstName}!` : "Your profile"}
      </Typography>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Box component="form" onSubmit={onSubmit}>
          <Stack spacing={2}>
            {message && <Alert severity={message.type}>{message.text}</Alert>}
            <TextField label="Email" value={user.email} disabled fullWidth />
            <TextField
              label="First name"
              name="firstName"
              value={formData.firstName}
              onChange={onChange}
              disabled={!isEditing}
              fullWidth
            />
            <TextField
              label="Last name"
              name="lastName"
              value={formData.lastName}
              onChange={onChange}
              disabled={!isEditing}
              fullWidth
            />
            <Box sx={{ display: "flex", gap: 1 }}>
              {isEditing ? (
                <>
                  <Button type="submit" variant="contained">
                    Save
                  </Button>
                  <Button onClick={onCancel}>Cancel</Button>
                </>
              ) : (
                <Button
                  variant="outlined"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsEditing(true);
                  }}
                >
                  Edit
                </Button>
              )}
            </Box>
          </Stack>
        </Box>
      </Paper>
      <Button component={RouterLink} to="/orders" sx={{ mt: 2 }}>
        View my orders
      </Button>
    </Box>
  );
}
