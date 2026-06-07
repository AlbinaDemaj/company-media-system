<?php

namespace App\Http\Controllers\Company;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class GuestController extends Controller
{
    private function companyId(): int
    {
        return Auth::user()->company_id ?? Auth::id();
    }

    public function index()
    {
        $guests = User::where('role', 'guest')
            ->where('company_id', $this->companyId())
            ->latest()
            ->get();

        return Inertia::render('Company/Guests/Index', [
            'guests' => $guests,
        ]);
    }

    public function create()
    {
        return Inertia::render('Company/Guests/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username'],
            'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', 'min:6'],
            'is_active' => ['boolean'],
        ]);

        User::create([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'] ?? null,
            'password' => Hash::make($validated['password']),
            'role' => 'guest',
            'company_id' => $this->companyId(),
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return redirect()
            ->route('company.guests.index')
            ->with('success', 'Guest u krijua me sukses.');
    }

    public function show(User $guest)
    {
        $this->authorizeGuest($guest);

        return Inertia::render('Company/Guests/Show', [
            'guest' => $guest,
        ]);
    }

    public function edit(User $guest)
    {
        $this->authorizeGuest($guest);

        return Inertia::render('Company/Guests/Edit', [
            'guest' => $guest,
        ]);
    }

    public function update(Request $request, User $guest)
    {
        $this->authorizeGuest($guest);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],

            'username' => [
                'required',
                'string',
                'max:255',
                Rule::unique('users', 'username')->ignore($guest->id),
            ],

            'email' => [
                'nullable',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($guest->id),
            ],

            'password' => ['nullable', 'confirmed', 'min:6'],
            'is_active' => ['boolean'],
        ]);

        $guest->update([
            'name' => $validated['name'],
            'username' => $validated['username'],
            'email' => $validated['email'] ?? null,
            'is_active' => $validated['is_active'] ?? false,
            'password' => ! empty($validated['password'])
                ? Hash::make($validated['password'])
                : $guest->password,
        ]);

        return redirect()
            ->route('company.guests.index')
            ->with('success', 'Guest u përditësua me sukses.');
    }

    public function destroy(User $guest)
    {
        $this->authorizeGuest($guest);

        $guest->delete();

        return redirect()
            ->route('company.guests.index')
            ->with('success', 'Guest u fshi me sukses.');
    }

    public function toggleStatus(User $guest)
    {
        $this->authorizeGuest($guest);

        $guest->update([
            'is_active' => ! $guest->is_active,
        ]);

        return back()->with('success', 'Statusi u ndryshua me sukses.');
    }

    private function authorizeGuest(User $guest): void
    {
        abort_if(
            $guest->role !== 'guest' ||
            (int) $guest->company_id !== (int) $this->companyId(),
            403
        );
    }
}