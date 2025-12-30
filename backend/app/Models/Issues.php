<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Issues extends Model
{
    /** @use HasFactory<\Database\Factories\IssuesFactory> */
    use HasFactory;

    protected $fillable = [
        'project_id',
        'title',
        'type',
        'status',
        'priority',
        'assignee_id',
        'working_hours'
    ];

    // Relasi balik ke Project
    public function project()
    {
        return $this->belongsTo(Projects::class, 'project_id');
    }

    // Relasi ke Engineer (User)
    public function assignee()
    {
        return $this->belongsTo(User::class, 'assignee_id');
    }
}
