<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('codes_reset', function (Blueprint $table) {
            $table->id();
            $table->string('email');              // Email de l'utilisateur
            $table->string('code', 6);            // Code à 6 chiffres envoyé par mail
            $table->boolean('used')->default(false); // Code déjà utilisé ou non
            $table->timestamp('expires_at');      // Date d'expiration du code
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('codes_reset');
    }
};