import CompanyLayout from '@/Layouts/CompanyLayout';
import { Link, router } from '@inertiajs/react';
import { Eye, Pencil, Plus, Trash2, UserCheck, UserX } from 'lucide-react';

export default function Index({ guests = [] }) {
    const activeGuests = guests.filter((guest) => guest.is_active).length;
    const inactiveGuests = guests.filter((guest) => !guest.is_active).length;

    const deleteGuest = (id) => {
        if (confirm('A je e sigurt që dëshiron ta fshish këtë guest?')) {
            router.delete(route('company.guests.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const toggleStatus = (id) => {
        router.patch(route('company.guests.toggle-status', id), {}, {
            preserveScroll: true,
        });
    };

    return (
        <CompanyLayout title="Guests">
            <div className="space-y-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500">
                            Guest Management
                        </p>

                        <h1 className="mt-2 text-4xl font-black text-slate-950">
                            Guests
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Manage guest accounts, access status and media visibility.
                        </p>
                    </div>

                    <Link
                        href={route('company.guests.create')}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
                    >
                        <Plus size={18} />
                        Create Guest
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {[
                        ['Total Guests', guests.length],
                        ['Active Guests', activeGuests],
                        ['Inactive Guests', inactiveGuests],
                    ].map(([label, value]) => (
                        <div
                            key={label}
                            className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <p className="text-sm font-semibold text-slate-500">
                                {label}
                            </p>

                            <h2 className="mt-3 text-4xl font-black text-slate-950">
                                {value}
                            </h2>
                        </div>
                    ))}
                </div>

                <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                        <div>
                            <h2 className="text-lg font-black text-slate-950">
                                Guests List
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                All guests connected to your company.
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left">
                            <thead>
                                <tr className="bg-[#F6F8FC]">
                                    <th className="px-6 py-5 text-xs font-black uppercase tracking-wider text-slate-500">
                                        Guest
                                    </th>
                                    <th className="px-6 py-5 text-xs font-black uppercase tracking-wider text-slate-500">
                                        Username
                                    </th>
                                    <th className="px-6 py-5 text-xs font-black uppercase tracking-wider text-slate-500">
                                        Email
                                    </th>
                                    <th className="px-6 py-5 text-xs font-black uppercase tracking-wider text-slate-500">
                                        Status
                                    </th>
                                    <th className="px-6 py-5 text-right text-xs font-black uppercase tracking-wider text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {guests.length > 0 ? (
                                    guests.map((guest) => {
                                        const initial =
                                            guest.name?.charAt(0)?.toUpperCase() || 'G';

                                        return (
                                            <tr
                                                key={guest.id}
                                                className="border-b border-slate-100 transition hover:bg-[#F8FAFC]"
                                            >
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
                                                            {initial}
                                                        </div>

                                                        <div>
                                                            <p className="font-black text-slate-950">
                                                                {guest.name}
                                                            </p>

                                                            <p className="text-xs text-slate-500">
                                                                Guest account
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-5 text-sm font-semibold text-slate-700">
                                                    {guest.username || '—'}
                                                </td>

                                                <td className="px-6 py-5 text-sm text-slate-500">
                                                    {guest.email || '—'}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span
                                                        className={`rounded-full px-4 py-2 text-xs font-black ${
                                                            guest.is_active
                                                                ? 'bg-emerald-50 text-emerald-700'
                                                                : 'bg-rose-50 text-rose-700'
                                                        }`}
                                                    >
                                                        {guest.is_active
                                                            ? 'Active'
                                                            : 'Inactive'}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={route(
                                                                'company.guests.show',
                                                                guest.id,
                                                            )}
                                                            className="rounded-2xl bg-[#F6F8FC] p-3 text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            <Eye size={17} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                toggleStatus(guest.id)
                                                            }
                                                            className="rounded-2xl bg-[#F6F8FC] p-3 text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            {guest.is_active ? (
                                                                <UserX size={17} />
                                                            ) : (
                                                                <UserCheck size={17} />
                                                            )}
                                                        </button>

                                                        <Link
                                                            href={route(
                                                                'company.guests.edit',
                                                                guest.id,
                                                            )}
                                                            className="rounded-2xl bg-[#F6F8FC] p-3 text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            <Pencil size={17} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                deleteGuest(guest.id)
                                                            }
                                                            className="rounded-2xl bg-rose-50 p-3 text-rose-700 transition hover:bg-rose-100"
                                                        >
                                                            <Trash2 size={17} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-16 text-center">
                                            <h3 className="text-xl font-black text-slate-950">
                                                No guests yet
                                            </h3>

                                            <p className="mt-2 text-slate-500">
                                                Create your first guest account to start sharing media.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </CompanyLayout>
    );
}