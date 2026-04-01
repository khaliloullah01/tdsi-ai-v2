<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Chapitre extends Model
{
    protected $fillable = [
        'matiere_id', 'user_id', 'titre_chapitre',
        'ordre_chapitre', 'contenu'
    ];

    // Un chapitre appartient à une matière
    public function matiere()
    {
        return $this->belongsTo(Matiere::class);
    }

    // Un chapitre a plusieurs ressources
    public function ressources()
    {
        return $this->hasMany(Ressource::class);
    }
}