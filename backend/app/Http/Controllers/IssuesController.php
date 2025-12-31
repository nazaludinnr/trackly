<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreIssuesRequest;
use App\Http\Requests\UpdateIssuesRequest;
use App\Models\Issues;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class IssuesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'manager') {
            return Issues::with(['project', 'assignee'])->latest()->get();
        }

        return Issues::with(['project', 'assignee'])
            ->where('assignee_id', $user->id)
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
    public function store(StoreIssuesRequest $request)
    {
        Gate::authorize('create', Issues::class);
        $issue = Issues::create($request->validated());

        return response()->json([
            'message' => 'Issue assigned successfully',
            'data'    => $issue->load(['project', 'assignee'])
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Issues $issue)
    {
        Gate::authorize('view', $issue);
        return $issue->load(['project', 'assignee']);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Issues $issues)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateIssuesRequest $request, Issues $issue)
    {
        Gate::authorize('update', $issue);
        $issue->update($request->validated());

        return response()->json([
            'message' => 'Issue updated successfully',
            'data'    => $issue->load('assignee')
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Issues $issue)
    {
        Gate::authorize('delete', $issue);
        $issue->delete();
        return response()->json(['message' => 'Issue deleted successfully']);
    }
}
