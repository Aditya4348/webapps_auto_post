<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Platform_Page extends Model
{
         use HasFactory;

    protected $table = "platform_page";

    protected $fillable = [
        'user_id',
        'platform',
        'platform_id',
        'page_user_id',
        'page_username',
        'access_token',
        'refresh_token',
        'platform_data',
        'is_active',
    ];

    /**
     * Relasi ke User
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function platform()
    {
        return $this->belongsTo(Platform::class);
    }

    public function postLog()
    {
        return $this->hasMany(Post_Log::class);
    }
}
