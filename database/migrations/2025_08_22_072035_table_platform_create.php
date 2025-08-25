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
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('platform_name'); // facebook, twitter, instagram, linkedin
            $table->string('platform_user_id');
            $table->string('platform_username')->nullable();
            $table->text('access_token');
            $table->text('refresh_token')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->json('platform_data')->nullable(); // extra data from platform
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique(['user_id', 'platform_name', 'platform_user_id']);
        });

        Schema::create('platform_page', function (Blueprint $table) {
            $table->id();

            // relasi ke users
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->string('platform'); // facebook, twitter, instagram, linkedin
            $table->foreignId('platform_id')->constrained('platform')->onDelete('cascade');
            $table->string('page_user_id');
            $table->string('page_username')->nullable();
            $table->text('access_token');
            $table->text('refresh_token')->nullable();
            $table->json('platform_data')->nullable(); // extra data from platform
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique(['user_id', 'platform', 'platform_id', 'page_user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('platform');
        Schema::dropIfExists('platform_page');
    }
};
