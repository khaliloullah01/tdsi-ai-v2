<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CodesReset extends Model
{
    protected $table = 'codes_reset';

    protected $fillable = [
        'email',
        'code',
        'expires_at',
        'used',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'used'       => 'boolean',
    ];
}