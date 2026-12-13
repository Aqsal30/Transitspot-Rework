<?php

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WelcomeController;
use App\Http\Controllers\ExploreController;
use App\Http\Controllers\ArtikelController;


Route::get('/',[WelcomeController:: class, 'index'])->name('home');

Route::get('/health', static function (): JsonResponse {
    return response()->json(['status' => 'ok']);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });

Route::get('/explore',[ExploreController:: class, 'index'])->name('map');

Route::get('/articles', [ArtikelController:: class, 'index'])->name('artikel');

route::inertia('/coba', 'coba');

require __DIR__.'/settings.php';
