<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Projects>
 */
class ProjectsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startDate = fake()->dateTimeBetween('-1 month', 'now');
        $endDate = fake()->dateTimeBetween($startDate, '+3 months');

        return [
            'name' => fake()->words(3, true),
            'manager_id' => \App\Models\User::where('role', 'manager')->inRandomOrder()->first()?->id
                ?? \App\Models\User::factory()->manager(),
            'start_date' => $startDate,
            'end_date' => $endDate,
            'status' => fake()->randomElement(['not started', 'in progress', 'finished']),
        ];
    }
}
