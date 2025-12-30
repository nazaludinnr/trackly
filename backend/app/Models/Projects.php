<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Projects extends Model
{
    /** @use HasFactory<\Database\Factories\ProjectsFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'manager_id',
        'start_date',
        'end_date',
        'status'
    ];

    // Relasi ke Manager (User)
    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    // Relasi ke Issues
    public function issues()
    {
        return $this->hasMany(Issues::class, 'project_id');
    }
}
