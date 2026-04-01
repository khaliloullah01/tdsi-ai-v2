<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('niveaux', function (Blueprint $table) {
            $table->id();                          // Identifiant unique (1, 2, 3...)
            $table->string('code', 10);            // Ex: L1, L2, L3, M1
            $table->string('nom');                 // Ex: Licence 1, Master 1
            $table->string('couleur', 20)->default('#090d19'); // Couleur d'affichage
            $table->timestamps();                  // created_at et updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('niveaux');
    }
};