<?php

namespace App\Http\Controllers;

use App\Models\Platform;
use App\Models\Platform_Page;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class viewController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    public function uploadKonten()
    {
        $platformPage = Platform_Page::all();
        $platform = Platform::all();

        return Inertia::Render('Actions/Upload', [
            'dataPlatform' => $platformPage,
            'platform' => $platform,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function insightView()
    {
        $platformPage = Platform_Page::where('platform', 'instagram')->first();

        if (!$platformPage) {
            abort(404, 'Instagram page not found');
        }

        $pageId = $platformPage->page_user_id;
        $accessToken = $platformPage->access_token;

        // Profile views (total_value)
        $responseProfileViews = Http::get("https://graph.facebook.com/v23.0/{$pageId}/insights", [
            'metric' => 'profile_views',
            'metric_type' => 'total_value',
            'period' => 'day', // bisa diganti 'lifetime' jika ingin total
            'access_token' => $accessToken,
        ]);

        // Follower count (normal, tidak pakai total_value)
        $responseFollowerCount = Http::get("https://graph.facebook.com/v23.0/{$pageId}/insights", [
            'metric' => 'follower_count',
            'period' => 'day', // hanya day yang valid
            'access_token' => $accessToken,
        ]);

        // Ambil data follower count terbaru
        $followerCountData = $responseFollowerCount->json()['data'][0]['values'] ?? [];
        $latestFollowerCount = count($followerCountData) > 0
            ? $followerCountData[count($followerCountData) - 1]['value']
            : 0;

        // Debugging (opsional)
        // dd($followerCountData, $latestFollowerCount);

        return Inertia::render('Insight/ManageFacebook', [
            'platformPage' => [
                'profile_views' => $responseProfileViews->json()['data'] ?? [],
                'follower_count' => $latestFollowerCount,
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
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
