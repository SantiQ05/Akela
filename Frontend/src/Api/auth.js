import { createContext, useContext, useEffect, useState } from 'react';
import axios from './../Api/api';

const AUTH_URL = "/auth/profile"
const LOGOUT_URL = "/auth/logout"

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await axios.get(AUTH_URL);
                if (res.status === 200) {
                    const data = await res.data;
                    setUser(data);
                } else {
                    setUser(null);
                }
            } catch(error) {
                console.log("Error al verificar usuario autenticado", error)
                setUser(null);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
      }, []);

      const logout = async () => {
        try {
            const res = await axios.get(LOGOUT_URL);
            if (res.status === 200) {
                setUser(null);
                window.location.href = '/Home'
            }
        } catch(error) {
            console.log("Error al cerrar sesion", error)
        } finally {
            setLoading(false);
        }
      };

    return (
      <AuthContext.Provider value={{ user, loading, logout }}>
        {children}
      </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}