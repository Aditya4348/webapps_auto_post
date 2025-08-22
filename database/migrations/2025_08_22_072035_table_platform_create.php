<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('platform', function (Blueprint $table) {
            $table->id();

            // relasi ke users
            $table->foreignId('user_id')
                  ->constrained('users')
                  ->onDelete('cascade'); // hapus akun sosial jika user terhapus

            // nama provider (facebook, twitter, google, dll)
            $table->enum('provider', ['facebook', 'twitter', 'threads', 'instagram',])
                  ->index();

            // ID unik dari user di provider (misal Facebook User ID)
            $table->string('provider_user_id')->index();

            // token
            $table->text('access_token');
            $table->text('refresh_token')->nullable();
            $table->timestamp('token_expires_at')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('platform');
    }
};
