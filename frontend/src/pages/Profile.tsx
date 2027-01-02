import { useState } from "react"
import { useNavigate } from "react-router"
import {
    Save,
    Trash,
    Loader2
} from "lucide-react"

import { deleteUser } from "../util/api.ts"
import { useAuth } from "../context/AuthContext.tsx"
import AppSidebar from "../components/AppSidebar"
import AppHeader from "../components/AppHeader"
import FormInput from "../components/FormInput.tsx"

function Profile() {
    const navigate = useNavigate()
    const { user } = useAuth()

    const [ email, setEmail ] = useState(user.email)
    const [ username, setUsername ] = useState(user.name)
    const [ password, setPassword ] = useState("")
    const [ newPassword, setNewPassword ] = useState("")
    const [ confirmPassword, setConfirmPassword ] = useState("")
    const [ showDelete, setShowDelete ] = useState(false)
    const [ deleteConfirmed, setDeleteConfirmed ] = useState(false)
    const [ isDeleteLoading, setIsDeleteLoading ] = useState(false)
    const [ deleteError, setDeleteError ] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Submit")
    }

    const handleDelete = async () => {
        if ( !deleteConfirmed ) return

        setIsDeleteLoading(true)

        const response = await deleteUser(password)

        if (response.ok) {
            navigate("/login")
        } else {
            setDeleteError(`Failed to delete account. (${response.status} ${response.statusText} ${response.body ? ` - ${await response.text()}` : ''})`)
        }

        setIsDeleteLoading(false)
    }

    const handleShowDelete = () => {
        setShowDelete(true)
        navigate("/app/profile#confirm-delete")
    }

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="flex min-h-screen">
                <AppSidebar page="Profile" />

                <main className="min-w-0 flex-1">
                    <AppHeader page="Profile" />

                    <div className="mx-auto max-w-2xl px-6 py-8 lg:px-10">

                        {/* Page Heading */}
                        <section className="mb-8">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Profile Settings
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Manage your personal account data.
                                </p>
                            </div>
                        </section>

                        {/* Form */}
                        <form
                            id="profile-form"
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* Account Information */}
                            <section className="rounded-xl border border-border bg-surface p-6">
                                <div className="mb-6">
                                    <h2 className="text-base font-semibold">
                                        Account Information
                                    </h2>
                                    <p className="mt-1 text-sm text-text-secondary">
                                        Update your basic account details.
                                    </p>
                                </div>

                                <div className="space-y-5">
                                    <FormInput
                                        id="email"
                                        label="Email address"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                    />

                                    <FormInput
                                        id="username"
                                        label="Username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Enter your username"
                                        autoComplete="username"
                                        required
                                    />
                                </div>
                            </section>

                            {/* Password */}
                            <section className="rounded-xl border border-border bg-surface p-6">
                                <div className="mb-6">
                                    <h2 className="text-base font-semibold">
                                        Change Password
                                    </h2>
                                    <p className="mt-1 text-sm text-text-secondary">
                                        Leave empty if you don't want to change your password.
                                    </p>
                                </div>

                                <div className="space-y-5">
                                    <FormInput
                                        id="password"
                                        label="New Password"
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="Enter your new password"
                                        autoComplete="new-password"
                                        showPasswordToggle
                                    />

                                    <FormInput
                                        id="confirmPassword"
                                        label="Confirm password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm your new password"
                                        autoComplete="new-password"
                                        showPasswordToggle
                                    />
                                </div>
                            </section>

                            {/* Confirm Delete */}
                            {showDelete && (
                                <section id="confirm-delete" className="rounded-xl border border-red-500/30 bg-surface p-6">
                                    <div className="mb-6">
                                        <h2 className="text-base font-semibold text-red-500">
                                            Delete your account
                                        </h2>
                                        <p className="mt-1 text-sm text-text-secondary">
                                            This action is permanent and cannot be undone.
                                        </p>
                                    </div>

                                    <div className="space-y-5">
                                        <FormInput
                                            id="password"
                                            label="Password"
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            required
                                            showPasswordToggle
                                        />

                                        <label className="flex items-start gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={deleteConfirmed}
                                                onChange={(e) => setDeleteConfirmed(e.target.checked)}
                                                className="mt-1 h-4 w-4 rounded border-border accent-red-500"
                                            />
                                            <span className="text-sm text-text-secondary">
                                                I understand that permanently deleting my account will
                                                also delete all my projects and associated data.
                                                This action cannot be undone.
                                            </span>
                                        </label>

                                        {deleteError && (
                                            <p className="text-sm text-red-500">
                                                {deleteError}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-end pt-6">
                                        <button
                                            type="button"
                                            onClick={handleDelete}
                                            disabled={!deleteConfirmed || password == "" || isDeleteLoading}
                                            className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            {isDeleteLoading ? (
                                                <Loader2 size={18} className="animate-spin" />
                                            ) : (
                                                <Trash size={18} />
                                            )}
                                            Permanently Delete Account
                                        </button>
                                    </div>
                                </section>
                            )}

                            {/* Form Actions */}
                            <div className="flex items-center justify-end gap-2 max-w-2xl pt-2">
                                { !showDelete && (
                                    <button
                                        type="button"
                                        onClick={handleShowDelete}
                                        className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                                    >
                                        <Trash size={18} />
                                        Delete Account
                                    </button>
                                )}

                                <button
                                    type="submit"
                                    form="profile-form"
                                    disabled={isDeleteLoading}
                                    className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Save size={18} />
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Profile