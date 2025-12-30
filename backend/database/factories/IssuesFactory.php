<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Issues>
 */
class IssuesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'project_id' => \App\Models\Projects::inRandomOrder()->first()?->id
                ?? \App\Models\Projects::factory(),
            'title' => fake()->sentence(4),
            'type' => fake()->randomElement(['bug', 'improvement']),
            'status' => fake()->randomElement(['open', 'in progress', 'done']),
            'priority' => fake()->numberBetween(1, 5), // 1 paling rendah, 5 paling tinggi
            'assignee_id' => \App\Models\User::where('role', 'engineer')->inRandomOrder()->first()?->id
                ?? \App\Models\User::factory()->engineer(),
            'working_hours' => fake()->randomFloat(2, 1, 40), // Random jam kerja antara 1-40
        ];
    }
}
