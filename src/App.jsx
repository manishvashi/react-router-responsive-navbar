import AllRoutes from './routes/AllRoutes';
import { AuthProvider } from './Contexts/AuthContext';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <AllRoutes />
    </AuthProvider>
  );
}

export default App;
