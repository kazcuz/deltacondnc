<?php

namespace App\Providers;

use Filament\Facades\Filament;
use Filament\Panel;
use Illuminate\Support\ServiceProvider;

class FilamentServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        // Register a default Filament panel
        Filament::registerPanel(function (Panel $panel) {
            $panel->id('default');        // internal ID
            $panel->default();             // mark as default panel
            $panel->path('admin');         // admin panel URL: /admin
            $panel->label('Deltacon Admin'); // display label in Filament
        });
    }
}