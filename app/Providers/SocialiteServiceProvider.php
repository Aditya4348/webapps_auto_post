<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use SocialiteProviders\Manager\SocialiteWasCalled;
use SocialiteProviders\Instagram\InstagramExtendSocialite;

class SocialiteServiceProvider extends ServiceProvider
{
    public function boot()
    {
        $this->app['events']->listen(SocialiteWasCalled::class, InstagramExtendSocialite::class.'@handle');
    }
}
