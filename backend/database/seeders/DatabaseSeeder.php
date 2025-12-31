<?php

namespace Database\Seeders;

use App\Models\Issues;
use App\Models\Projects;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();
        User::factory(3)->engineer()->create();
        Projects::factory(5)->create();
        Issues::factory(15)->create();

        User::factory()->create([
            'name' => 'Test User Enginer',
            'email' => 'engineer@gmail.com',
            'role' => 'engineer',
        ]);
        User::factory()->create([
            'name' => 'Test Manager',
            'email' => 'manager@gmail.com',
            'role' => 'manager',
        ]);
    }
}
