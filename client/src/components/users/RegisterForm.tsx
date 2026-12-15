import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import api, { getErrorMessage } from "../../api";
import { useAppDispatch } from "../../redux/hooks";
import { login } from "../../redux/thunk/user";

export default function RegisterForm() {
  const [userInformation, setUserInformation] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    setUserInformation({
      ...userInformation,
      [event.target.name]: event.target.value,
    });
  }

  async function onSubmit(event: React.FormEvent) {
    // Without preventDefault, the form reloaded the whole page on submit
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await api.post("/users", userInformation);
      // Log the new user in right away instead of making them type it again
      const res = await api.post("/users/login", {
        email: userInformation.email,
        password: userInformation.password,
      });
      dispatch(login(res.data.userData, res.data.token));
      navigate("/products");
    } catch (err) {
      setError(getErrorMessage(err));
      // Keep what they typed (the old form wiped everything, even on errors)
      setUserInformation({ ...userInformation, password: "" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Container maxWidth="xs">
      <Paper variant="outlined" sx={{ p: 4, mt: 4 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign Up
          </Typography>
        </Box>
        <Box component="form" onSubmit={onSubmit} sx={{ mt: 1 }}>
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          <Grid container spacing={2} sx={{ mt: 0 }}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                id="firstName"
                label="First Name"
                name="firstName"
                autoComplete="given-name"
                value={userInformation.firstName}
                onChange={onChange}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                id="lastName"
                label="Last Name"
                name="lastName"
                autoComplete="family-name"
                value={userInformation.lastName}
                onChange={onChange}
              />
            </Grid>
          </Grid>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            type="email"
            autoComplete="email"
            value={userInformation.email}
            onChange={onChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="new-password"
            helperText="At least 6 characters"
            inputProps={{ minLength: 6 }}
            value={userInformation.password}
            onChange={onChange}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </Button>
          {/* This link used to go nowhere */}
          <Link component={RouterLink} to="/login" variant="body2">
            Already have an account? Sign In
          </Link>
        </Box>
      </Paper>
    </Container>
  );
}
