import { login, register, getMe, logout } from "../services/auth.api";
import { useContext } from "react";
import { AuthContext } from "../auth.context";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    async function handleRegister({email, username, password}) {
    setLoading(true);
    try {
        const data = await register({email, username, password});
        setUser(data.user);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogin({ username, email, password }) {
    setLoading(true);

    try {
        const data = await login({ username, email, password });
        setUser(data.user);
    } finally {
        setLoading(false);
    }
}

    async function handleGetMe() {
    setLoading(true);
    try {
        const data = await getMe();
        setUser(data.user);
    } finally {
         setLoading(false);
        }    
    }

    async function handleLogout() {
        setLoading(true);
        const data = await logout();
        setUser(null);
        setLoading(false);
    }

    return({user, loading, handleRegister, handleLogin, handleGetMe, handleLogout});
};