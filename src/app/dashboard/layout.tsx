import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
    LayoutDashboard,
    Map,
    Settings,
    LogOut,
    GraduationCap
} from "lucide-react";
import { ChatWidget } from "@/components/dashboard/ChatWidget";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-zinc-950 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-zinc-900 border-r hidden md:flex flex-col fixed h-full inset-y-0 z-50">
                <div className="h-16 flex items-center px-6 border-b">
                    <Link href="/dashboard" className="flex items-center font-bold text-xl text-emerald-500">
                        <GraduationCap className="mr-2 h-6 w-6" />
                        LearnPath AI
                    </Link>
                </div>
                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    <Link href="/dashboard" className="flex items-center px-4 py-3 text-gray-200 bg-zinc-800 rounded-md font-medium">
                        <LayoutDashboard className="mr-3 h-5 w-5 text-emerald-500" />
                        Dashboard
                    </Link>
                    <Link href="/dashboard/explore" className="flex items-center px-4 py-3 text-gray-300 hover:bg-zinc-950 hover:text-white rounded-md font-medium transition-colors">
                        <Map className="mr-3 h-5 w-5" />
                        Explore Paths
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center px-4 py-3 text-gray-300 hover:bg-zinc-950 hover:text-white rounded-md font-medium transition-colors">
                        <Settings className="mr-3 h-5 w-5" />
                        Settings
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <form action="/auth/signout" method="post">
                        <button className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md font-medium transition-colors">
                            <LogOut className="mr-3 h-4 w-4" />
                            Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 min-h-screen">
                <header className="bg-zinc-900 border-b h-16 flex items-center px-4 sm:px-6 lg:px-8 md:hidden sticky top-0 z-40">
                    <Link href="/dashboard" className="font-bold text-lg text-emerald-500">LearnPath AI</Link>
                    {/* Mobile menu trigger could go here */}
                </header>
                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
                <ChatWidget />
            </main>
        </div>
    );
}

