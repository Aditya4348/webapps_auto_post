<?php

namespace App\Http\Controllers;

use App\Models\Platform;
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
            Platform::updateOrCreate(
                [
                    'user_id'           => $user->id,
                    'platform'          => 'facebook',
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
                'access_token' => $facebookToken,
            ]);

            $pages = $response->json(); // ini sudah array

            if (isset($pages['data'])) {
                foreach ($pages['data'] as $page) {
                    Platform::updateOrCreate(
                        [
                            'user_id'          => $user->id,
                            'platform'         => 'facebook_page',
                            'platform_user_id' => $page['id'],
                        ],
                        [
                            'platform_username' => $page['name'],
                            'access_token'      => $page['access_token'], // ini yang dipakai posting
                            'platform_data'     => json_encode($page),
                            'is_active'         => true,
                        ]
                    );
                }
            }

            // Login user ke Laravel
            Auth::login($user);

            return redirect('/dashboard')
                ->with('success', 'Login dengan Facebook berhasil!');
        } catch (\Exception $e) {
            dd($e->getMessage(), $e->getTraceAsString());
        }
    }
}
