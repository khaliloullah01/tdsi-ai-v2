<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Niveau extends Model
{
    protected $fillable = ['code', 'nom', 'couleur'];

    // Un niveau a plusieurs matières
    public function matieres()
    {
        return $this->hasMany(Matiere::class);
    }
}