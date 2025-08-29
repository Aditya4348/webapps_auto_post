<?php

namespace App\Http\Controllers\Social;

use App\Http\Controllers\Controller;
use App\Models\Platform;
use App\Models\Platform_Page;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class FacebookController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('facebook')
            ->scopes([
                'pages_show_list',
                'pages_manage_posts',
                'instagram_basic',
                'instagram_content_publish'
            ])
            ->redirect();
    }

    public function callback()
    {
        try {
            $facebookUser = Socialite::driver('facebook')->stateless()->user();

            $facebookId    = $facebookUser->getId();
            $name          = $facebookUser->getName();
            $email         = $facebookUser->getEmail();
            $avatar        = $facebookUser->getAvatar();
            $facebookToken = $facebookUser->token;

            // Cari / buat user (utamanya via email)
            $user = User::firstOrCreate(
                ['email' => $email],
                [
                    'name'     => $name,
                    'password' => bcrypt(Str::random(16)),
                ]
            );

            // Simpan / update platform data ke databse tabel platform
            $platform = Platform::updateOrCreate(
                [
                    'user_id'           => $user->id,
                    'platform_name'          => 'META',
                    'platform_user_id'  => $facebookId,
                ],
                [
                    'platform_username' => $name,
                    'access_token'      => $facebookToken,
                    'refresh_token'     => null, // untuk facebook biasanya tidak ada refresh_token
                    'expires_at'        => null, // kalau mau, isi tanggal expired token
                    'platform_data'     => json_encode([
                        'avatar' => $avatar,
                        'email'  => $email,
                    ]),
                    'is_active'         => true,
                ]
            );

            $response = Http::get("https://graph.facebook.com/v18.0/me/accounts", [
                'access_token' => config('services.facebook.system_user_token'),
            ]);

            $pages = $response->json();

            if (isset($pages['data'])) {
                foreach ($pages['data'] as $page) {
                    $pageId = $page['id'];
                    $pageAccessToken = $page['access_token'];

                    // Simpan Facebook Page
                    $pageRecord = Platform_Page::updateOrCreate(
                        [
                            'user_id'     => $user->id,
                            'platform'    => 'facebook_page',
                            'platform_id' => $platform->id,
                            'page_user_id' => $pageId,
                        ],
                        [
                            'page_username' => $page['name'],
                            'access_token'  => $pageAccessToken,
                            'platform_data' => json_encode($page),
                            'is_active'     => true,
                        ]
                    );

                    // --- Cek apakah page ini punya Instagram Business ---
                    $igResponse = Http::get("https://graph.facebook.com/v18.0/{$pageId}", [
                        'fields'       => 'instagram_business_account',
                        'access_token' => $pageAccessToken,
                    ])->json();

                    if (isset($igResponse['instagram_business_account']['id'])) {
                        $instagramBusinessId = $igResponse['instagram_business_account']['id'];

                        // Simpan juga Instagram Business Account ke tabel platform_page
                        Platform_Page::updateOrCreate(
                            [
                                'user_id'     => $user->id,
                                'platform'    => 'instagram',
                                'platform_id' => $platform->id,
                                'page_user_id' => $instagramBusinessId,
                            ],
                            [
                                'page_username' => $page['name'] . ' (Instagram)',
                                'access_token'  => $pageAccessToken, // masih pakai Page Token untuk post ke IG
                                'platform_data' => json_encode([
                                    'page_id'               => $pageId,
                                    'instagram_business_id' => $instagramBusinessId,
                                ]),
                                'is_active'     => true,
                            ]
                        );
                    }
                }
            }
            // Login user ke Laravel
            Auth::login($user);

            return redirect('/dashboard')
                ->with('success', 'Login dengan Facebook berhasil!');
        } catch (\Exception $e) {
            return redirect('/login')
                ->withErrors(['msg' => 'Login dengan Facebook gagal. Silakan coba lagi.']);
        }
    }
}
