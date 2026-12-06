<?php

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StationController;
use App\Http\Controllers\MapController;
use App\Http\Controllers\ArtikelController;


Route::get('/',[StationController:: class, 'index'])->name('home');

Route::get('/health', static function (): JsonResponse {
    return response()->json(['status' => 'ok']);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });

Route::get('/map',[MapController:: class, 'index'])->name('map');

Route::get('/articles', [ArtikelController:: class, 'index'])->name('artikel');

require __DIR__.'/settings.php';
