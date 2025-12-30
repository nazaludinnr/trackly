<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateIssuesRequest extends FormRequest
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
            'status' => 'sometimes|required|in:open,in progress,done',
            'working_hours' => 'sometimes|required|numeric|min:0',
            'assignee_id' => 'sometimes|required|exists:users,id',
            'priority' => 'sometimes|required|integer|between:1,5',
        ];
    }
}
