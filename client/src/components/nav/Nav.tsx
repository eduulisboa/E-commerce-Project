import { useState } from "react";
import { Link as RouterLink, NavLink, useNavigate } from "react-router-dom";
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import NavProfile from "./NavProfile";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { logout } from "../../redux/thunk/user";

export default function Nav() {
  const favoriteCount = useAppSelector(
    (state) => state.products.favorites.length
  );
  const cartCount = useAppSelector((state) =>
    state.products.cart.reduce((sum, item) => sum + item.quantity, 0)
  );
  const user = useAppSelector((state) => state.users.userInformation);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const pages = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Favorites", path: "/favorites", badge: favoriteCount },
    { name: "Cart", path: "/cart", badge: cartCount },
  ];

  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);

  function goTo(path: string) {
    setAnchorElNav(null);
    navigate(path);
  }

  function handleLogout() {
    dispatch(logout());
    navigate("/");
  }

  return (
    <AppBar position="sticky" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          {/* Mobile menu (its items used to do nothing when clicked) */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="open navigation menu"
              onClick={(event) => setAnchorElNav(event.currentTarget)}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={() => setAnchorElNav(null)}
            >
              {pages.map((page) => (
                <MenuItem key={page.name} onClick={() => goTo(page.path)}>
                  <Badge badgeContent={page.badge} color="secondary">
                    <Typography sx={{ pr: page.badge ? 1.5 : 0 }}>
                      {page.name}
                    </Typography>
                  </Badge>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box
            component={RouterLink}
            to="/"
            sx={{ display: "flex", alignItems: "center" }}
          >
            <img
              src="https://i.ibb.co/8gt5Kb2/logo-color.png"
              alt="Home"
              height="40"
              width="40"
            />
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: 1,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                component={NavLink}
                to={page.path}
                end={page.path === "/"}
                sx={{
                  color: "white",
                  fontWeight: 700,
                  opacity: 0.85,
                  "&.active": { opacity: 1, borderBottom: "2px solid white" },
                  borderRadius: 0,
                }}
              >
                <Badge badgeContent={page.badge} color="secondary">
                  <Box component="span" sx={{ pr: page.badge ? 1.5 : 0 }}>
                    {page.name}
                  </Box>
                </Badge>
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

          {user ? (
            <NavProfile user={user} onLogout={handleLogout} />
          ) : (
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              color="inherit"
            >
              Sign in
            </Button>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
