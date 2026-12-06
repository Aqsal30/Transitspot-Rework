
import { Link, usePage } from "@inertiajs/react";

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

const navigation = [
    {
        name: "Map",
        href: "/map",
        icon: "🗺️",
    },
    {
        name: "Articles",
        href: "/artikel",
        icon: "📄",
    },
    {
        name: "SDG",
        href: "/sdg",
        icon: "🌱",
    },
];

export default function Sidebar({
    isOpen = true,
    onClose,
}: SidebarProps) {
    const { url } = usePage();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
                    fixed left-0 top-0 z-50
                    flex h-screen w-64 flex-col
                    border-r border-base-300
                    bg-base-100
                    transition-transform duration-300
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                {/* Logo */}
                <div className="flex h-20 items-center border-b border-base-300 px-6">
                    <Link href="/" className="text-2xl font-bold">
                        Transit<span className="text-primary">Spot.</span>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 p-4">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/50">
                        Navigation
                    </p>

                    {navigation.map((item) => {
                        const active = url === item.href ||
                            url.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={onClose}
                                className={`
                                    flex items-center gap-3 rounded-lg
                                    px-4 py-3 text-sm font-medium
                                    transition-colors
                                    ${
                                        active
                                            ? "bg-primary text-primary-content"
                                            : "text-base-content hover:bg-base-200"
                                    }
                                `}
                            >
                                <span>{item.icon}</span>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                <div className="border-t border-base-300 p-4">
                    <Link
                        href="/login"
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-base-200"
                    >
                        <span>👤</span>
                        Login
                    </Link>
                </div>
            </aside>
        </>
    );
}
