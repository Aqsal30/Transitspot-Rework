<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Station;

class ExploreController extends Controller{
    
    public function index(){
        $Data = Station::all();
        return Inertia::render('explore',[
            'DataStasiun'=> $Data,
        ]);
    }
}