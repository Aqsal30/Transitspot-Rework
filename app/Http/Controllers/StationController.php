<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\station;

class StationController extends Controller{
    
    public function Index(){
        $station = station::all();
        return Inertia::render('coba',[
            'Station'=> $station,
        ]);
    }
}