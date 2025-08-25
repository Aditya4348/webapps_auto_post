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
        foreach ($this->post_log->platforms as $platform) {
            try {
                switch ($platform->platform) {
                    case 'facebook':
                        $result = FacebookService::post($this->post_log, $this->post_log->content);
                        break;
                    // case 'instagram':
                    //     $result = InstagramService::post($this->post);
                    //     break;
                    // case 'twitter':
                    //     $result = TwitterService::post($this->post);
                    //     break;

                    default:
                        $result = ['success' => false, 'message' => 'Platform not supported'];
                }
            } catch (\Exception $e) {
                dd($e->getMessage() .''. $e->getTraceAsString());
            }
            // Update Post_Log untuk platform ini
            $platform->update([
                'status'            => $result['success'] ? 'success' : 'failed',
                'response'          => json_encode($result['data'] ?? ['error' => $result['message']]),
                'posted_at'         => $result['success'] ? now() : null,
            ]);
        }

        // Update status post jika semua platform sudah diproses
        $allSuccess = $this->post_log->platforms->every(fn($p) => $p->status === 'success');

        $this->post_log->update([
            'status' => $allSuccess ? 'posted' : 'failed',
        ]);
    }
}
