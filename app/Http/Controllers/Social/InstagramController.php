<?php

namespace App\Http\Controllers\Social;

use App\Http\Controllers\Controller;
use App\Models\Platform;
use App\Models\Platform_Page;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;

class InstagramController extends Controller
{
    public function redirect()
    {
          return Socialite::driver('instagram-business')
        ->scopes(['instagram_basic', 'instagram_content_publish', 'pages_show_list', 'pages_manage_posts'])
        ->redirect();
    }

    public function callback()
    {
        try {
            $instagramUser = Socialite::driver('instagram')->stateless()->user();

            $instagramId    = $instagramUser->getId();
            $name          = $instagramUser->getName();
            $email         = $instagramUser->getEmail();
            $avatar        = $instagramUser->getAvatar();
            $instagramToken = $instagramUser->token;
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
                    'platform_name'          => 'instagram',
                    'platform_user_id'  => $instagramId,
                ],
                [
                    'platform_username' => $name,
                    'access_token'      => $instagramToken,
                    'refresh_token'     => null, // untuk instagram biasanya tidak ada refresh_token
                    'expires_at'        => null, // kalau mau, isi tanggal expired token
                    'platform_data'     => json_encode([
                        'avatar' => $avatar,
                        'email'  => $email,
                    ]),
                    'is_active'         => true,
                ]
            );

            $response = Http::get("https://graph.instagram.com/v18.0/me/accounts", [
                'access_token' => $instagramToken,
            ]);

            $pages = $response->json(); // ini sudah array

            if (isset($pages['data'])) {
                foreach ($pages['data'] as $page) {
                    Platform_Page::updateOrCreate(
                        [
                            'user_id'          => $user->id,
                            'platform'         => 'instagram_page',
                            'platform_id'       => $platform->id,
                            'page_user_id' => $page['id'],
                        ],
                        [
                            'page_username' => $page['name'],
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
                ->with('success', 'Login dengan instagram berhasil!');
        } catch (\Exception $e) {
            return redirect('/login')
                ->withErrors(['msg' => 'Login dengan instagram gagal. Silakan coba lagi.']);
        }
    }
}
