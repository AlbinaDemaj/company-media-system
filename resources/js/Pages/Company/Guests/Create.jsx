import CompanyLayout from '@/Layouts/CompanyLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
        is_active: true,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('company.guests.store'), {
            preserveScroll: true,
            onSuccess: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <CompanyLayout title="Create Guest">
            <div className="mx-auto max-w-3xl">
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                    <div className="mb-8 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold text-[#7B61FF]">
                                Guest Management
                            </p>

                            <h1 className="mt-1 text-3xl font-black text-slate-900">
                                Add Guest
                            </h1>

                            <p className="mt-2 text-sm text-slate-500">
                                Create a new guest account for your company.
                            </p>
                        </div>

                        <Link
                            href={route('company.guests.index')}
                            className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                            Back
                        </Link>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <InputLabel value="Guest Name" />

                            <TextInput
                                type="text"
                                value={data.name}
                                className="mt-2 block w-full rounded-2xl"
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Example: Albina Demaj"
                            />

                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel value="Username" />

                            <TextInput
                                type="text"
                                value={data.username}
                                className="mt-2 block w-full rounded-2xl"
                                onChange={(e) => setData('username', e.target.value)}
                                placeholder="example_guest"
                            />

                            <InputError message={errors.username} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel value="Email" />

                            <TextInput
                                type="email"
                                value={data.email}
                                className="mt-2 block w-full rounded-2xl"
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="guest@example.com"
                            />

                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <InputLabel value="Password" />

                                <TextInput
                                    type="password"
                                    value={data.password}
                                    className="mt-2 block w-full rounded-2xl"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="********"
                                />

                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel value="Confirm Password" />

                                <TextInput
                                    type="password"
                                    value={data.password_confirmation}
                                    className="mt-2 block w-full rounded-2xl"
                                    onChange={(e) =>
                                        setData('password_confirmation', e.target.value)
                                    }
                                    placeholder="********"
                                />

                                <InputError
                                    message={errors.password_confirmation}
                                    className="mt-2"
                                />
                            </div>
                        </div>

                        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) =>
                                    setData('is_active', e.target.checked)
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

                        <InputError message={errors.is_active} className="mt-2" />

                        <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
                            <Link
                                href={route('company.guests.index')}
                                className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                            >
                                Cancel
                            </Link>

                            <PrimaryButton disabled={processing}>
                                Create Guest
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </CompanyLayout>
    );
}