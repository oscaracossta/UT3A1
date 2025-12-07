import React, { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Typography,
  IconButton,
  Badge,
  Paper
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Assessment as ReportsIcon,
  AdminPanelSettings,
  Person,
  Security as AdminIcon,
  PersonOutline as UserIcon
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/index';
import { authActions } from '../store/authSlice';

const MenuComponent = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.authenticator);

  // Protección de rutas
  const isLoggedin = userData.isAutenticated;

  useEffect(() => {
    if (!isLoggedin) {
      navigate('/');
    }
  }, [isLoggedin, navigate]);

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const handleLogout = () => {
    dispatch(authActions.logout());
  };

  // Icono según el rol - para el Drawer
  const getUserIcon = () => {
    switch (userData.userRol?.toLowerCase()) {
      case 'admin':
      case 'administrador':
        return <AdminPanelSettings />;
      default:
        return <Person />;
    }
  };

  // Icono para mostrar en la esquina según el rol
  const getRoleIcon = () => {
    switch (userData.userRol?.toLowerCase()) {
      case 'admin':
      case 'administrador':
        return (
          <Badge
            badgeContent="Admin"
            color="secondary"
            sx={{ position: 'absolute', top: 70, right: 16 }}
          >
            <AdminIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          </Badge>
        );
      default:
        return (
          <Badge
            badgeContent="User"
            color="primary"
            sx={{ position: 'absolute', top: 70, right: 16 }}
          >
            <UserIcon sx={{ fontSize: 32, color: 'primary.main' }} />
          </Badge>
        );
    }
  };

  // Contenido del Drawer desplegable
  const drawerContent = (
    <Box sx={{ width: 250, height: '100vh' }} role="presentation" onClick={toggleDrawer(false)}>
      {/* Header del Drawer con info del usuario */}
      <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', height: 120 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
            {getUserIcon()}
          </Avatar>
          <Box>
            <Typography variant="h6" noWrap>
              {userData.userName}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {userData.userRol}
            </Typography>
          </Box>
        </Box>
      </Box>

      <List sx={{ mt: 2 }}>
        {/* Enlace a Home - Visible para todos */}
        <Link to="/home" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItem disablePadding>
            <ListItemButton selected={location.pathname === '/home'}>
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Inicio" />
            </ListItemButton>
          </ListItem>
        </Link>

        {/* Enlace a Reports - SOLO para admin */}
        {(userData.userRol === 'admin' || userData.userRol === 'administrador') && (
          <Link to="/reports" style={{ textDecoration: 'none', color: 'inherit' }}>
            <ListItem disablePadding>
              <ListItemButton selected={location.pathname === '/reports'}>
                <ListItemIcon>
                  <ReportsIcon />
                </ListItemIcon>
                <ListItemText primary="Informes" />
              </ListItemButton>
            </ListItem>
          </Link>
        )}

        {/* Botón de logout */}
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon>
              <Person />
            </ListItemIcon>
            <ListItemText primary="Cerrar Sesión" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      {/* Botón hamburguesa flotante */}
      <IconButton
        color="primary"
        aria-label="abrir menú"
        onClick={toggleDrawer(true)}
        sx={{
          position: 'fixed',
          top: 16,
          left: 16,
          zIndex: 1300,
          backgroundColor: 'white',
          boxShadow: 3,
          '&:hover': {
            backgroundColor: 'grey.100',
          }
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Icono de rol flotante en esquina superior derecha */}
      {getRoleIcon()}

      {/* Tarjeta con info del usuario flotante */}
      <Paper
        elevation={2}
        sx={{
          position: 'fixed',
          top: 16,
          right: 80,
          zIndex: 1300,
          p: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
          {getUserIcon()}
        </Avatar>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 'bold', lineHeight: 1 }}>
            {userData.userName}
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.7, lineHeight: 1 }}>
            {userData.userRol}
          </Typography>
        </Box>
      </Paper>

      {/* Drawer desplegable */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default MenuComponent;