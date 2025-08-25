<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post_Log extends Model
{
    use HasFactory;

    protected $table = "post_log";

    protected $fillable = [
        'post_id',
        'platform_page_id',
        'status',
        'response',
        'posted_at',
    ] ;

    /**
     * Relasi ke Post
     */
    public function post()
    {
        return $this->belongsTo(Post::class);
    }

    /**
     * Relasi ke Platform
     */
    public function platformPage()
    {
        return $this->belongsTo(Platform_Page::class);
    }
}
