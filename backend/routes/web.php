<?php

use App\Http\Controllers\IssuesController;
use App\Http\Controllers\ProjectsController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return ['Laravel' => app()->version()];
});

Route::apiResource('projects', ProjectsController::class);
Route::apiResource('issues', IssuesController::class);

Route::patch('issues/{issue}/status', [IssuesController::class, 'updateStatus']);

require __DIR__ . '/auth.php';
