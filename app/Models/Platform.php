<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Platform extends Model
{
         use HasFactory;

    protected $table = "platform";

    protected $fillable = [
        'user_id',
        'platform_name',
        'platform_user_id',
        'platform_username',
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

    public function platform_page()
    {
        return $this->hasMany(Platform_Page::class);
    }
}
