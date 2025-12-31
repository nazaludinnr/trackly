<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectsRequest;
use App\Http\Requests\UpdateProjectsRequest;
use App\Models\Projects;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class ProjectsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        if ($user->role === 'manager') {
            return Projects::with(['manager', 'issues.assignee'])
                ->where('manager_id', $user->id)
                ->latest()
                ->get();
        }

        return Projects::with(['manager', 'issues.assignee'])
            ->whereHas('issues', function ($query) use ($user) {
                $query->where('assignee_id', $user->id);
            })
            ->latest()
            ->get();
    }
    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProjectsRequest $request)
    {
        Gate::authorize('create', Projects::class);
        $project = Projects::create($request->validated());

        return response()->json([
            'message' => 'Project created successfully',
            'data'    => $project->load('manager')
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Projects $project)
    {
        Gate::authorize('view', $project);
        return $project->load(['manager', 'issues.assignee']);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Projects $projects)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProjectsRequest $request, Projects $project)
    {
        Gate::authorize('update', $project);
        $project->update($request->validated());

        return response()->json([
            'message' => 'Project updated successfully',
            'data'    => $project->load('manager')
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Projects $project)
    {
        Gate::authorize('delete', $project);
        $project->delete();

        return response()->json([
            'message' => 'Project deleted successfully'
        ], 200);
    }
}
