<?php

namespace App\Http\Controllers;

use App\Models\Platform;
use App\Models\Platform_Page;
use Illuminate\Http\Request;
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
    public function create()
    {
        //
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
