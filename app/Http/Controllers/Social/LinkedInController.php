<?php

namespace App\Http\Controllers\Social;

use App\Http\Controllers\Controller;
use App\Models\Platform;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;

class LinkedInController extends Controller
{
     public function redirect()
    {
        return Socialite::driver('linkedin-openId')->scopes(['r_liteprofile','r_emailaddress','w_member_social'])->redirect();
    }

    public function callback()
    {
        $user = Socialite::driver('linkedin')->stateless()->user();

        dd($user);
        // Simpan token
        $accessToken = $user->token;

        // Simpan ke database biar bisa dipakai auto post
         // Simpan / update platform data ke databse tabel platform
            $platform = Platform::updateOrCreate(
                [
                    'user_id'           => $user->id,
                    'platform_name'          => 'LINKEDIN',
                    'platform_user_id'  => $linkedinId,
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

        return redirect('/dashboard')->with('success', 'LinkedIn connected!');
    }
}
