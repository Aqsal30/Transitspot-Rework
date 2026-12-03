<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StationController;
use App\Http\Controllers\MapController;


Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });
    
Route::get('/coba', [StationController:: class, 'index']);
Route::get('/map',[MapController:: class, 'index']);
require __DIR__.'/settings.php';
