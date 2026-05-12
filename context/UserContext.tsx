'use client';

import { Admin } from "@/domains/admin.domain";
import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";

interface UserContextType {
    admin: Admin | null;
    login: (admin: Admin, token: string) => void;
    logout: () => void;
}

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [admin, setAdmin] = useState<Admin | null>(null);
    const router = useRouter();

    function login(admin: Admin, token: string) {
        setAdmin(admin);
        localStorage.setItem('token', token);
    }

    function logout() {
        setAdmin(null);
        localStorage.removeItem('token');
        router.replace('/login');
    }

    return (
        <UserContext.Provider value={{ admin, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUserContext(): UserContextType {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
