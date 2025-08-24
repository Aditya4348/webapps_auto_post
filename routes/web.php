<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\viewController;
use App\Models\Platform;
use App\Models\User;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Socialite\Facades\Socialite;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

    Route::get('/upload', [viewController::class, 'uploadKonten'])->name('uploadKonten.create');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/auth/facebook/redirect', function () {
        return Socialite::driver('facebook')->redirect();
    })->name('facebookAuth');

    Route::get('/auth/facebook/callback', function () {
        $fbUser = Socialite::driver('facebook')->user();

        // Cari apakah akun sosial ini sudah pernah terhubung
        $socialAccount = Platform::where('platform', 'facebook')
            ->where('provider_user_id', $fbUser->getId())
            ->first();

        if ($socialAccount) {
            // Kalau sudah ada, login user terkait
            $user = $socialAccount->user;
        } else {
            // Kalau belum, cek apakah ada user dengan email sama
            $user = User::where('email', $fbUser->getEmail())->first();

            if (! $user) {
                // Kalau belum ada, buat user baru
                $user = User::create([
                    'name' => $fbUser->getName(),
                    'email' => $fbUser->getEmail(),
                    'password' => bcrypt(str()->random(16)), // password random
                ]);
            }

            $user->platform()->create([
                'provider'          => 'facebook',
                'provider_user_id'  => $fbUser->getId(),
                'access_token'      => $fbUser->token,
                'refresh_token'     => $fbUser->refreshToken ?? null,
                'token_expires_at'  => $fbUser->expiresIn
                    ? now()->addSeconds($fbUser->expiresIn)
                    : null,
            ]);
        }

        // Login user ke aplikasi
        Auth::login($user);

        // Redirect ke dashboard
        return redirect('/dashboard');
    });
});

require __DIR__ . '/auth.php';
