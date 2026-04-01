<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Evenement extends Model
{
    protected $fillable = [
        'user_id', 'matiere_id', 'titre', 'type',
        'date_debut', 'date_fin', 'description', 'est_termine'
    ];

    protected $casts = [
        'date_debut'   => 'datetime',
        'date_fin'     => 'datetime',
        'est_termine'  => 'boolean',
    ];

    // Un événement appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Un événement appartient à une matière (optionnel)
    public function matiere()
    {
        return $this->belongsTo(Matiere::class);
    }
}