<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Conversation extends Model
{
    protected $fillable = ['user_id', 'titre'];

    // Une conversation appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Une conversation a plusieurs messages
    public function messages()
    {
        return $this->hasMany(Message::class);
    }
}