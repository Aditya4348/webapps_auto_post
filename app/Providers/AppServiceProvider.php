<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Event;
use Laravel\Socialite\Facades\Socialite;
use Janyksteenbeek\Socialite\InstagramBusinessProvider;
use SocialiteProviders\Manager\SocialiteWasCalled;
use SocialiteProviders\TikTok\TikTokExtendSocialite;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Socialite::extend('instagram-business', function ($app) {
            $config = $app['config']['services']['instagram-business'];
            // Dapatkan instans Request dari container dan teruskan sebagai argumen pertama
            return new InstagramBusinessProvider($app->make(Request::class), $config);
        });

        Event::listen(
            \SocialiteProviders\Manager\SocialiteWasCalled::class,
            [TikTokExtendSocialite::class, 'handle']
        );
    }
}
