<?php

use App\Http\Controllers\Actions\ContentController;
use App\Http\Controllers\Social\FacebookController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Social\InstagramController;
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

    // Route Callback Facebook
    Route::get('auth/facebook/redirect', [FacebookController::class, 'redirect']);
    Route::get('auth/facebook/callback', [FacebookController::class, 'callback']);
    // Route Callback Instagram
    Route::get('auth/instagram/redirect', [InstagramController::class, 'redirect']);
    Route::get('auth/instagram/callback', [InstagramController::class, 'callback']);

    Route::post('/upload', [ContentController::class, 'store'])->name('uploadKonten.store');
});

require __DIR__ . '/auth.php';
