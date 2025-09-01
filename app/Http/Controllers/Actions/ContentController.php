<?php

namespace App\Http\Controllers\Actions;

use App\Http\Controllers\Controller;
use App\Models\Platform_Page;
use App\Models\Post;
use App\Models\Post_Log;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ContentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'title'        => 'nullable|string|max:255',
            'descriptions' => 'required|string',
            'hastags'      => 'nullable|string|max:500',
            'file'         => 'nullable|file|max:51200', // max 50MB
            'platforms'    => 'required|array', // array of page_id (tanpa token lagi)
            'scheduled_at' => 'nullable|date',
        ]);

        try {
            $filePath = $request->hasFile('file')
                ? $request->file('file')->store('uploads', 'public')
                : null;

            $post = Post::create([
                'user_id'      => auth()->id(),
                'title'        => $request->title,
                'descriptions' => $request->descriptions ?? '',
                'hastags'      => $request->hastags ?? '',
                'media_url'    => $filePath ? json_encode([$filePath]) : null,
                'status'       => 'posted',
                'scheduled_at' => $request->scheduled_at,
            ]);

            $media = $post->media_url ? json_decode($post->media_url, true) : [];

            foreach ($request->platforms as $page) {

                //mencari nama platform berdasarkan id yang dikirim
                $page = Platform_Page::where('page_user_id', $page)->first();


                $pageId = $page['page_user_id'];
                $pageToken = $page['access_token'];
                $pageName =  $page['platform'];

                // $accessToken sudah tidak dipakai lagi

                // dd($pageId);


                if ($pageName === 'facebook_page') {
                    // === FACEBOOK ===
                    if (!empty($media)) {
                        $imgUrl = asset('storage/' . basename($media[0]));
                        $response = Http::post("https://graph.facebook.com/v21.0/{$pageId}/photos", [
                            'url'          => $imgUrl,
                            'caption'      => $post->descriptions . ' ' . $post->hastags,
                            'access_token' => $pageToken,
                        ]);

                        // dd($response);
                    } else {
                        $response = Http::post("https://graph.facebook.com/v21.0/{$pageId}/feed", [
                            'message'      => $post->descriptions . ' ' . $post->hastags,
                            'access_token' => $pageToken,
                        ]);
                    }
                } elseif ($pageName === 'instagram') {
                    // === INSTAGRAM ===
                    if (!empty($media)) {
                        $imgUrl = asset('storage/' . basename($media[0]));

                        // 1. Create container
                        $container = Http::post("https://graph.facebook.com/v21.0/{$pageId}/media", [
                            'image_url'    => $imgUrl,
                            'caption'      => $post->descriptions . ' ' . $post->hastags,
                            'access_token' => $pageToken,
                        ])->json();

                        // dd($container);

                        if (isset($container['id'])) {
                            // 2. Publish container note: instagram harus menyertakan field post_type add STORIES / POST keduanya tergantung kebutuhan mau storie atau post biasa
                            $response = Http::post("https://graph.facebook.com/v21.0/{$pageId}/media_publish", [
                                'creation_id'  => $container['id'],
                                'access_token' => $pageToken,
                            ]);
                        } else {
                            dd($container); // error response
                        }
                    } else {
                        // Instagram tidak support posting teks-only → bisa skip atau kasih error
                        $response = ['error' => 'Instagram requires media (image/video).'];
                         
                    }
                }

                // // Simpan log
                // Post_Log::create([
                //     'post_id'          => $post->id,
                //     'platform_page_id' => $pageId,
                //     'status'           => $response->successful() ? 'success' : 'failed',
                //     'response'         => json_encode($response->json()),
                //     'posted_at'        => $response->successful() ? now() : null,
                // ]);
            }

            return back()->with('success', 'Konten Berhasil Di Upload');
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
