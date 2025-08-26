<?php

namespace App\Jobs;


use FacebookService;
use App\Models\Post_Log;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class PostContentJob implements ShouldQueue
{
    use Queueable;


    public $post_log;
    /**
     * Create a new job instance.
     */
    public function __construct(Post_Log $post_log)
    {
        $this->post_log = $post_log;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
        // pastikan relasi ke platformPage & platform di-load ulang
        $this->post_log->load('platformPage.platform', 'post');

        $platformName = $this->post_log->platformPage->platform->platform_name ?? null;

        $result = match ($platformName) {
            'facebook'  => FacebookService::post($this->post_log),
            default     => ['success' => false, 'message' => 'Platform not supported'],
        };

        $this->post_log->update([
            'status'    => $result['success'] ? 'success' : 'failed',
            'response'  => json_encode($result['data'] ?? ['error' => $result['message']]),
            'posted_at' => $result['success'] ? now() : null,
        ]);
    } catch (\Throwable $e) {
        dd($e->getMessage());
    }
    }
}
