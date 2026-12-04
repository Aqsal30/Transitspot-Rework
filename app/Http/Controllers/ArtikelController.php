<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\station;

class ArtikelController extends Controller{
    
    public function index(){
        $station = station::all();
        return Inertia::render('artikel',[
            'Station'=> $station,
        ]);
    }
}