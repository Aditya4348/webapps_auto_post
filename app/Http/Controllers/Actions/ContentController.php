<?php

namespace App\Http\Controllers\Actions;

use App\Http\Controllers\Controller;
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
            'descriptions'  => 'required|string',
            'hastags'       => 'nullable|string|max:500',
            'file'         => 'nullable|file|max:51200', // max 50MB
            'platforms'    => 'required|array', // array of platform_page IDs
            'scheduled_at' => 'nullable|date',
        ]);

        // dd($request->all());
        try {
            // Simpan file
            $filePath = $request->hasFile('file')
                ? $request->file('file')->store('uploads', 'public')
                : null;

            // Simpan post
            $post = Post::create([
                'user_id'      => auth()->id(),
                'title'        => $request->title,
                'descriptions'  => $request->descriptions ?? '',   // <- isi selalu
                'hastags'     => $request->hastags ?? '',
                'media_url'    => $filePath ? json_encode([$filePath]) : null,
                'status'       => 'posted',
                'scheduled_at' => $request->scheduled_at,
            ]);

            // dd($post);

            // langsung kirim ke Facebook untuk tiap halaman
            foreach ($request->platforms as $page) {
                $pageId = $page['page_id'];
                $accessToken = $page['access_token'];
                $media = $post->media_url ? json_decode($post->media_url, true) : [];


                // dd($pageId, $accessToken, $media);

                if (!empty($media) && count($media) > 0) {

                    $imgUrl = asset('storage/' . basename($media[0])); 
                    // jika ada gambar → upload ke /photos
                    $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/photos", [ 
                        'url'          => $imgUrl, // ambil file pertama
                        'caption'      => $post->descriptions . ' ' . $post->hastags,  // HARUS UJI COBA DENGAN NGROK AGAR SERVER ONLINE    
                        'access_token' => $accessToken,
                    ]);

                    dd($response->json());
                } else {
                    // jika tidak Ada Upload Ke feed
                    $response = Http::post("https://graph.facebook.com/v16.0/{$pageId}/feed", [
                        'message'      => $post->descriptions . ' ' . $post->hastags,
                        'access_token' => $accessToken,
                    ]);
                }

                // // simpan log
                // Post_Log::create([
                //     'post_id'          => $post->id,
                //     'platform_page_id' => $pageId,
                //     'status'           => $response->successful() ? 'success' : 'failed',
                //     'response'         => json_encode($response->json()),
                //     'posted_at'        => $response->successful() ? now() : null,
                // ]);
            }

            return back()->with('success','Konten Berhasil Di Upload');
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }
}
