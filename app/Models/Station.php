<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Station extends Model
{
    protected $fillable = [
        'name',
        'latitude',
        'longitude',
        'address',
        'description',
        'history',
        'image_path',
        'slug',
    ];

    protected $appends = ['image_url'];

    protected function imageUrl(): Attribute
    {
        return Attribute::get(fn () => $this->image_path
            ? rtrim(config('services.supabase.storage_url'), '/') . '/' . $this->image_path
            : null);
    }
}
