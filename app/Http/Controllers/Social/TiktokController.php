<?php

namespace App\Http\Controllers\Social;

use App\Http\Controllers\Controller;
use App\Models\Platform;
use App\Models\Platform_Page;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class TiktokController extends Controller
{
     public function redirect()
    {
        $clientKey = config('services.tiktok.client_key');
        $redirectUri = config('services.tiktok.redirect');
        $scopes = config('services.tiktok.scopes');

        // generate code_verifier (43-128 chars) & code_challenge
        $codeVerifier = rtrim(strtr(base64_encode(random_bytes(64)), '+/', '-_'), '=');
        $codeChallenge = rtrim(strtr(base64_encode(hash('sha256', $codeVerifier, true)), '+/', '-_'), '=');

        // simpan verifier + state di session
        $state = bin2hex(random_bytes(8));
        session([
            'tiktok_code_verifier' => $codeVerifier,
            'tiktok_oauth_state'   => $state,
        ]);

        $params = http_build_query([
            'client_key' => $clientKey,
            'response_type' => 'code',
            'scope' => $scopes,
            'redirect_uri' => $redirectUri,
            'state' => $state,
            'code_challenge' => $codeChallenge,
            'code_challenge_method' => 'S256',
        ]);

        // endpoint authorize (TikTok uses this pattern)
        $authorizeUrl = "https://www.tiktok.com/v2/auth/authorize/?{$params}";

        return redirect()->away($authorizeUrl);
    }

    public function callback()
{
    try {
        $tiktokUser = Socialite::driver('tiktok')->stateless()->user();

        $tiktokId    = $tiktokUser->getId();
        $name        = $tiktokUser->getName();
        $email       = $tiktokUser->getEmail() ?? $tiktokId.'@tiktok.local';
        $avatar      = $tiktokUser->getAvatar();
        $tiktokToken = $tiktokUser->token;

        // Simpan user Laravel
        $user = User::firstOrCreate(
            ['email' => $email],
            ['name' => $name, 'password' => bcrypt(Str::random(16))]
        );

        // Simpan ke tabel platform
        $platform = Platform::updateOrCreate(
            [
                'user_id'          => $user->id,
                'platform_name'    => 'tiktok',
                'platform_user_id' => $tiktokId,
            ],
            [
                'platform_username' => $name,
                'access_token'      => $tiktokToken,
                'refresh_token'     => $tiktokUser->refreshToken ?? null,
                'expires_at'        => now()->addSeconds($tiktokUser->expiresIn ?? 0),
                'platform_data'     => json_encode([
                    'avatar' => $avatar,
                    'email'  => $email,
                ]),
                'is_active'         => true,
            ]
        );

        // 🔹 Contoh ambil data profile TikTok (bukan pages)
        $response = Http::withToken($tiktokToken)
            ->get("https://open.tiktokapis.com/v2/user/info/");

        $profile = $response->json();

        if (isset($profile['data'])) {
            Platform_Page::updateOrCreate(
                [
                    'user_id'     => $user->id,
                    'platform'    => 'tiktok',
                    'platform_id' => $platform->id,
                    'page_user_id'=> $tiktokId,
                ],
                [
                    'page_username' => $name,
                    'access_token'  => $tiktokToken,
                    'platform_data' => json_encode($profile['data']),
                    'is_active'     => true,
                ]
            );
        }

        Auth::login($user);

        return redirect('/dashboard')
            ->with('success', 'Login dengan TikTok berhasil!');
    } catch (\Exception $e) {
        return redirect('/login')
            ->withErrors(['msg' => 'Login dengan TikTok gagal. Silakan coba lagi.']);
    }
}

}
