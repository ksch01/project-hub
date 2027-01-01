
import { useState } from "react";
import { useNavigate } from "react-router";
import {
    Users,
    Plus,
    Search,
    MoreHorizontal,
    Mail,
    BriefcaseBusiness,
    ShieldCheck,
    UserRound,
} from "lucide-react";

import AppSidebar from "../components/AppSidebar";
import AppHeader from "../components/AppHeader";

type MemberRole = "Admin" | "Manager" | "Developer" | "Designer";
type MemberStatus = "Active" | "Inactive";
type RoleFilter = "All" | MemberRole;

interface TeamMember {
    id: number;
    name: string;
    email: string;
    role: MemberRole;
    department: string;
    status: MemberStatus;
    initials: string;
    color: string;
    joinedDate: string;
}

const members: TeamMember[] = [
    {
        id: 1,
        name: "Alex Morgan",
        email: "alex.morgan@example.com",
        role: "Admin",
        department: "Management",
        status: "Active",
        initials: "AM",
        color: "bg-blue-500",
        joinedDate: "Jan 10, 2025",
    },
    {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah.johnson@example.com",
        role: "Manager",
        department: "Project Management",
        status: "Active",
        initials: "SJ",
        color: "bg-violet-500",
        joinedDate: "Mar 15, 2025",
    },
    {
        id: 3,
        name: "David Wilson",
        email: "david.wilson@example.com",
        role: "Developer",
        department: "Engineering",
        status: "Active",
        initials: "DW",
        color: "bg-emerald-500",
        joinedDate: "Apr 02, 2025",
    },
    {
        id: 4,
        name: "Emily Davis",
        email: "emily.davis@example.com",
        role: "Designer",
        department: "Design",
        status: "Active",
        initials: "ED",
        color: "bg-pink-500",
        joinedDate: "May 20, 2025",
    },
    {
        id: 5,
        name: "Michael Brown",
        email: "michael.brown@example.com",
        role: "Developer",
        department: "Engineering",
        status: "Active",
        initials: "MB",
        color: "bg-orange-500",
        joinedDate: "Jun 12, 2025",
    },
    {
        id: 6,
        name: "Jessica Taylor",
        email: "jessica.taylor@example.com",
        role: "Designer",
        department: "Design",
        status: "Inactive",
        initials: "JT",
        color: "bg-cyan-500",
        joinedDate: "Jul 08, 2025",
    },
    {
        id: 7,
        name: "Daniel Anderson",
        email: "daniel.anderson@example.com",
        role: "Manager",
        department: "Marketing",
        status: "Active",
        initials: "DA",
        color: "bg-indigo-500",
        joinedDate: "Aug 18, 2025",
    },
    {
        id: 8,
        name: "Olivia Martinez",
        email: "olivia.martinez@example.com",
        role: "Developer",
        department: "Engineering",
        status: "Active",
        initials: "OM",
        color: "bg-rose-500",
        joinedDate: "Sep 05, 2025",
    },
];

const roles: RoleFilter[] = [
    "All",
    "Admin",
    "Manager",
    "Developer",
    "Designer",
];

function Team() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<RoleFilter>("All");

    const filteredMembers = members.filter((member) => {
        const matchesSearch =
            member.name.toLowerCase().includes(search.toLowerCase()) ||
            member.email.toLowerCase().includes(search.toLowerCase()) ||
            member.department.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || member.role === filter;

        return matchesSearch && matchesFilter;
    });

    const getRoleStyle = (role: MemberRole) => {
        switch (role) {
            case "Admin":
                return "bg-violet-500/10 text-violet-600";
            case "Manager":
                return "bg-blue-500/10 text-blue-600";
            case "Developer":
                return "bg-emerald-500/10 text-emerald-600";
            case "Designer":
                return "bg-pink-500/10 text-pink-600";
        }
    };

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="flex min-h-screen">

                <AppSidebar page="Team" />

                <main className="min-w-0 flex-1">

                    <AppHeader page="Team" />

                    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 lg:px-10">

                        {/* Page Heading */}
                        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Team
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Manage your team members and their roles.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/app/team/#invite")}
                                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                            >
                                <Plus size={18} />
                                Invite Member
                            </button>
                        </section>

                        {/* Statistics */}
                        <section className="grid gap-4 sm:grid-cols-3">
                            {[
                                {
                                    label: "Total Members",
                                    value: members.length,
                                },
                                {
                                    label: "Active Members",
                                    value: members.filter(
                                        (member) => member.status === "Active"
                                    ).length,
                                },
                                {
                                    label: "Departments",
                                    value: new Set(
                                        members.map((member) => member.department)
                                    ).size,
                                },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-xl border border-border bg-surface p-5"
                                >
                                    <p className="text-sm text-text-secondary">
                                        {stat.label}
                                    </p>

                                    <p className="mt-3 text-3xl font-bold">
                                        {stat.value}
                                    </p>
                                </div>
                            ))}
                        </section>

                        {/* Search and Filters */}
                        <section className="space-y-4">

                            <div className="relative max-w-md">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search team members..."
                                    className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
                                />
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {roles.map((role) => (
                                    <button
                                        key={role}
                                        onClick={() => setFilter(role)}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                            filter === role
                                                ? "bg-primary text-white"
                                                : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                                        }`}
                                    >
                                        {role === "All" ? "All Members" : role}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Team Members */}
                        <section>

                            <div className="mb-4">
                                <h2 className="text-lg font-semibold">
                                    All Members
                                </h2>

                                <p className="mt-1 text-sm text-text-secondary">
                                    {filteredMembers.length} members found
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                                {filteredMembers.map((member) => (
                                    <div
                                        key={member.id}
                                        onClick={() =>
                                            navigate(`/app/team/#${member.id}`)
                                        }
                                        className="cursor-pointer rounded-xl border border-border bg-surface p-5 transition hover:border-primary/50"
                                    >
                                        {/* Member Header */}
                                        <div className="flex items-start justify-between gap-3">

                                            <div className="flex min-w-0 items-center gap-3">

                                                <div
                                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${member.color} text-sm font-semibold text-white`}
                                                >
                                                    {member.initials}
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate font-semibold">
                                                        {member.name}
                                                    </h3>

                                                    <p className="mt-1 truncate text-xs text-text-secondary">
                                                        {member.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/app/team/#${member.id}`);
                                                }}
                                                className="rounded-lg p-1 text-text-secondary transition hover:bg-surface-secondary hover:text-text-primary"
                                                title="View member"
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </div>

                                        {/* Member Information */}
                                        <div className="mt-5 space-y-3">

                                            <div className="flex items-center justify-between gap-2">
                                                <span className="flex items-center gap-2 text-sm text-text-secondary">
                                                    <ShieldCheck size={16} />
                                                    Role
                                                </span>

                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${getRoleStyle(member.role)}`}
                                                >
                                                    {member.role}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between gap-2">
                                                <span className="flex items-center gap-2 text-sm text-text-secondary">
                                                    <BriefcaseBusiness size={16} />
                                                    Department
                                                </span>

                                                <span className="text-sm font-medium">
                                                    {member.department}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between gap-2">
                                                <span className="flex items-center gap-2 text-sm text-text-secondary">
                                                    <Mail size={16} />
                                                    Email
                                                </span>

                                                <a
                                                    href={`mailto:${member.email}`}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="max-w-[60%] truncate text-sm font-medium text-primary hover:underline"
                                                >
                                                    Contact
                                                </a>
                                            </div>

                                        </div>

                                        {/* Member Footer */}
                                        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">

                                            <span
                                                className={`flex items-center gap-1.5 text-xs font-medium ${
                                                    member.status === "Active"
                                                        ? "text-emerald-600"
                                                        : "text-text-secondary"
                                                }`}
                                            >
                                                <span
                                                    className={`h-2 w-2 rounded-full ${
                                                        member.status === "Active"
                                                            ? "bg-emerald-500"
                                                            : "bg-gray-400"
                                                    }`}
                                                />
                                                {member.status}
                                            </span>

                                            <span className="text-xs text-text-secondary">
                                                Joined {member.joinedDate}
                                            </span>

                                        </div>
                                    </div>
                                ))}

                                {/* Empty State */}
                                {filteredMembers.length === 0 && (
                                    <div className="col-span-full rounded-xl border border-border bg-surface p-10 text-center">

                                        <Users
                                            size={32}
                                            className="mx-auto text-text-secondary"
                                        />

                                        <h3 className="mt-3 font-semibold">
                                            No members found
                                        </h3>

                                        <p className="mt-1 text-sm text-text-secondary">
                                            Try changing your search or filter.
                                        </p>

                                    </div>
                                )}

                            </div>
                        </section>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default Team;
