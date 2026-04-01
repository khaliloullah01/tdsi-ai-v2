<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Favori extends Model
{
    protected $fillable = ['user_id', 'matiere_id'];

    // Un favori appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Un favori appartient à une matière
    public function matiere()
    {
        return $this->belongsTo(Matiere::class);
    }
}