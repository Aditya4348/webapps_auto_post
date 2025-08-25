<?php

use App\Models\Post_Log;
use Illuminate\Support\Facades\Http;

class FacebookService
{
    public static function post(Post_Log $post_log)
    {
        $pageId = $post_log->post_id; // ambil dari DB
        $accessToken = $post_log->platform_page_id->access_token; // ambil dari DB

        $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/feed", [
            'message'      => $post_log->post->description . ' ' . $post_log->post->hashtags,
            'access_token' => $accessToken,
        ]);

        return [
            'success' => $response->successful(),
            'data'    => $response->json(),
        ];
    }
}
