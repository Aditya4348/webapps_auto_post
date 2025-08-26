<?php

use App\Models\Post_Log;
use Illuminate\Support\Facades\Http;

class FacebookService
{
   public static function post(Post_Log $post_log)
    {
        $pageId      = $post_log->platformPage->page_id;       // ambil Page ID
        $accessToken = $post_log->platformPage->access_token;  // ambil Token
        $post        = $post_log->post;

        // isi pesan
        $message = ($post->descriptions ?? '') . ' ' . ($post->hashtags ?? '');

        // cek apakah ada media (gambar/video)
        $media = $post->media_url ? json_decode($post->media_url, true) : null;

        if ($media && count($media) > 0) {
            // jika ada gambar → upload ke /photos
            $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/photos", [
                'url'          => asset($media[0]), // ambil file pertama
                'caption'      => $message,
                'access_token' => $accessToken,
            ]);
        } else {
            // jika hanya text → upload ke /feed
            $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/feed", [
                'message'      => $message,
                'access_token' => $accessToken,
            ]);
        }

        return [
            'success' => $response->successful(),
            'data'    => $response->json(),
        ];
    }

    
}
