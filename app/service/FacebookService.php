<?php

use App\Models\Post;
use Illuminate\Support\Facades\Http;

class FacebookService
{
    public static function post(Post $post)
    {
        $pageId = $post->platformPage->page_user_id; // ambil dari DB
        $accessToken = $post->platformPage->access_token; // ambil dari DB

        $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/feed", [
            'message'      => $post->description . ' ' . $post->hashtags,
            'access_token' => $accessToken,
        ]);

        return [
            'success' => $response->successful(),
            'data'    => $response->json(),
        ];
    }
}
