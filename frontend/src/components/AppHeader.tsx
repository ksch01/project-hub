
import { useState, useRef, useEffect } from "react";
import { Search, Bell, User, LogOut, Settings, ChevronDown } from "lucide-react";

import { useAuth } from "../context/AuthContext";

interface AppHeaderProps {
    page: string;
}

export default function AppHeader({ page, }: AppHeaderProps) {
    const [accountMenuOpen, setAccountMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const { user, logout } = useAuth();

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setAccountMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = async () => {
        setAccountMenuOpen(false);
        try {
            await logout()
            navigate("/login", { replace: true })
        } catch { }
    };

    return (
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6 lg:px-10">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-text-secondary">
                <span>Workspace</span>
                <span>/</span>
                <span className="font-medium text-text-primary">{page}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                <button className="text-text-secondary hover:text-text-primary">
                    <Search size={19} />
                </button>

                <button className="text-text-secondary hover:text-text-primary">
                    <Bell size={19} />
                </button>

                {/* Account Dropdown */}
                <div className="relative" ref={menuRef}>
                    <button
                        type="button"
                        onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                        aria-expanded={accountMenuOpen}
                        aria-haspopup="menu"
                        className="flex items-center gap-2 rounded-lg p-1.5 transition-colors hover:bg-background"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                            <User size={19} />
                        </div>

                        <ChevronDown
                            size={15}
                            className={`text-text-secondary transition-transform ${
                                accountMenuOpen ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {/* Dropdown Menu */}
                    {accountMenuOpen && (
                        <div
                            role="menu"
                            className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-surface shadow-lg"
                        >
                            <div className="border-b border-border px-4 py-3">
                                <p className="text-sm font-medium text-text-primary">
                                    {user.name}
                                </p>
                                <p className="text-xs text-text-secondary">
                                    Manage your account
                                </p>
                            </div>

                            <div className="p-1.5">
                                <button
                                    role="menuitem"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-background hover:text-text-primary"
                                >
                                    <User size={16} />
                                    Profile
                                </button>

                                <button
                                    role="menuitem"
                                    onClick={() => setAccountMenuOpen(false)}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-background hover:text-text-primary"
                                >
                                    <Settings size={16} />
                                    Settings
                                </button>
                            </div>

                            <div className="border-t border-border p-1.5">
                                <button
                                    role="menuitem"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-500 transition-colors hover:bg-red-500/10"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
