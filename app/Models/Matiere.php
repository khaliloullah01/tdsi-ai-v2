<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Matiere extends Model
{
    protected $fillable = [
        'niveau_id', 'user_id', 'nom_matiere',
        'description', 'icon', 'est_publique'
    ];

    // Une matière appartient à un niveau
    public function niveau()
    {
        return $this->belongsTo(Niveau::class);
    }

    // Une matière a plusieurs chapitres
    public function chapitres()
    {
        return $this->hasMany(Chapitre::class);
    }
}