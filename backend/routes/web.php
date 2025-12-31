<?php

use App\Http\Controllers\IssuesController;
use App\Http\Controllers\ProjectsController;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return ['Laravel' => app()->version()];
});
Route::middleware(['auth:sanctum'])->group(function () {
    Route::apiResource('projects', ProjectsController::class)->except('edit', 'create');
    Route::apiResource('issues', IssuesController::class)->except('edit', 'create');
});
Route::patch('issues/{issue}/status', [IssuesController::class, 'updateStatus']);

require __DIR__ . '/auth.php';
