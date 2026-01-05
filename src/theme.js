import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // لون أزرق احترافي للأدمن
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f4f6f8', // لون خلفية هادئ للصفحات
    },
  },
  typography: {
    fontFamily: 'Cairo, Roboto, Helvetica, Arial, sans-serif', // يفضل إضافة خط عربي مثل Cairo في index.html
  },
});

export default theme;