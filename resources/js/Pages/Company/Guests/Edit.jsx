import CompanyLayout from "@/Layouts/CompanyLayout";
import { Link, useForm } from "@inertiajs/react";
import { ArrowLeft, Save } from "lucide-react";

export default function Edit({ guest }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        name: guest?.name || "",
        username: guest?.username || "",
        email: guest?.email || "",
        password: "",
        password_confirmation: "",
        is_active: Boolean(guest?.is_active),
    });

    const submit = (e) => {
        e.preventDefault();

        put(route("company.guests.update", guest.id), {
            preserveScroll: true,
            onSuccess: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <CompanyLayout title="Edit Guest">
            <div className="mx-auto max-w-3xl space-y-6">
                <Link
                    href={route("company.guests.index")}
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#7B61FF]"
                >
                    <ArrowLeft size={17} />
                    Back to guests
                </Link>

                <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                    <div className="mb-8">
                        <p className="text-sm font-bold text-[#7B61FF]">
                            Edit Guest
                        </p>

                        <h1 className="mt-1 text-3xl font-black text-slate-950">
                            Update Guest Information
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Përditëso të dhënat e guest-it. Password lëre bosh nëse nuk dëshiron ta ndryshosh.
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Full Name
                            </label>

                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/10"
                                placeholder="Guest name"
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-rose-500">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Username
                            </label>

                            <input
                                type="text"
                                value={data.username}
                                onChange={(e) => setData("username", e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/10"
                                placeholder="guest_username"
                            />

                            {errors.username && (
                                <p className="mt-1 text-sm text-rose-500">
                                    {errors.username}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Email
                            </label>

                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/10"
                                placeholder="guest@email.com"
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-rose-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    New Password
                                </label>

                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/10"
                                    placeholder="Leave empty to keep old password"
                                />

                                {errors.password && (
                                    <p className="mt-1 text-sm text-rose-500">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Confirm Password
                                </label>

                                <input
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            "password_confirmation",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/10"
                                    placeholder="Confirm new password"
                                />

                                {errors.password_confirmation && (
                                    <p className="mt-1 text-sm text-rose-500">
                                        {errors.password_confirmation}
                                    </p>
                                )}
                            </div>
                        </div>

                        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) =>
                                    setData("is_active", e.target.checked)
                                }
                                className="rounded border-slate-300 text-[#7B61FF] focus:ring-[#7B61FF]"
                            />

                            <div>
                                <p className="text-sm font-bold text-slate-800">
                                    Active guest account
                                </p>

                                <p className="text-xs text-slate-500">
                                    Guest can login when this option is enabled.
                                </p>
                            </div>
                        </label>

                        {errors.is_active && (
                            <p className="mt-1 text-sm text-rose-500">
                                {errors.is_active}
                            </p>
                        )}

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
                            <Link
                                href={route("company.guests.index")}
                                className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7B61FF] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#7B61FF]/25 transition hover:bg-[#6A4DFF] disabled:opacity-60"
                            >
                                <Save size={18} />
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </CompanyLayout>
    );
}