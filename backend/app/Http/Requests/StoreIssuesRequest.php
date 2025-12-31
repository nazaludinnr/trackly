<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreIssuesRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title'         => 'required|string|max:255',
            'project_id'    => 'required|exists:projects,id',
            'status'        => 'required|in:open,in progress,done',
            'type'          => 'required|in:bug,improvement',
            'working_hours' => 'required|numeric|min:0',
            'assignee_id'   => 'required|exists:users,id',
            'priority'      => 'required|integer|between:1,5',
        ];
    }
}
