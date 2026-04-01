<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ressource extends Model
{
    protected $fillable = [
        'chapitre_id', 'user_id', 'titre_ressource',
        'type_ressource', 'chemin_ressource', 'date_ajout'
    ];

    // Une ressource appartient à un chapitre
    public function chapitre()
    {
        return $this->belongsTo(Chapitre::class);
    }
}