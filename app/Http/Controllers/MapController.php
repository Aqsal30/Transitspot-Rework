<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\station;

class MapController extends Controller{
    
    public function Index(){
        $station = station::all();
        return Inertia::render('map',[
            'Station'=> $station,
        ]);
    }
}