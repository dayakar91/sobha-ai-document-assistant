<?php
use Illuminate\Support\Facades\Route;
Route::get('/', fn () => response()->json(['application' => 'Sobha AI Document Assistant', 'api' => '/api/health']));
