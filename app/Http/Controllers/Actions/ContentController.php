<?php

namespace App\Http\Controllers\Actions;

use App\Http\Controllers\Controller;
use App\Jobs\PostContentJob;
use App\Models\Post;
use App\Models\Post_Log;
use Illuminate\Container\Attributes\DB;
use Illuminate\Http\Request;

class ContentController extends Controller
{



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title'        => 'nullable|string|max:255',
            'description'  => 'required|string',
            'hashtags'     => 'nullable|string',
            'file'         => 'nullable|file|max:51200', // max 50MB
            'platforms'    => 'required|array', // array of platform_page IDs
            'scheduled_at' => 'nullable|date',
        ]);



        try {
            // Simpan file
            $filePath = $request->hasFile('file')
                ? $request->file('file')->store('uploads', 'public')
                : null;

            // Simpan post
            $post = Post::create([
                'user_id'      => auth()->id(),
                'title'        => $request->title,
                'descriptions' => $request->description,
                'media_url'    => $filePath ? json_encode([$filePath]) : null,
                'status'       => $request->action === 'draft' ? 'draft' : 'scheduled',
                'scheduled_at' => $request->scheduled_at,
            ]);

            // Simpan post_log untuk tiap platform_page
            foreach ($request->platforms as $platformId => $pageIds) {
                foreach ($pageIds as $pageId) {
                    Post_Log::create([
                        'post_id'          => $post->id,
                        'platform_page_id' => $pageId, // ini sekarang benar
                        'status'           => 'pending',
                        'response'         => json_encode([]),
                        'posted_at'        => null,
                    ]);
                }
            }


            // Dispatch job jika langsung posting
            if ($request->action === 'schedule' && !$request->scheduled_at) {
                PostContentJob::dispatch($post);
            }

            return response()->json([
                'success' => true,
                'message' => 'konten berhasil disimpan',
                'post_id' => $post->id
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
