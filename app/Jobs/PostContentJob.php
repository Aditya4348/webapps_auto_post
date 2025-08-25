<?php

namespace App\Jobs;

use App\Models\Post;
use FacebookService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class PostContentJob implements ShouldQueue
{
    use Queueable;


    public $post;
    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        $this->post = new Post();
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        foreach ($this->post->platforms as $platform) {
            try {
                switch ($platform->platform) {
                    case 'facebook':
                        $result = FacebookService::post($this->post);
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
                $result = ['success' => false, 'message' => $e->getMessage()];
            }

            // Update Post_Log untuk platform ini
            $platform->update([
                'status'            => $result['success'] ? 'success' : 'failed',
                'response'          => json_encode($result['data'] ?? ['error' => $result['message']]),
                'posted_at'         => $result['success'] ? now() : null,
            ]);
        }

        // Update status post jika semua platform sudah diproses
        $allSuccess = $this->post->platforms->every(fn($p) => $p->status === 'success');

        $this->post->update([
            'status' => $allSuccess ? 'posted' : 'failed',
        ]);
    }
}
