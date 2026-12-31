<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\DocumentController;

Route::get('/health', fn () => response()->json(['status' => 'ok', 'application' => 'Sobha AI Document Assistant']));
Route::get('/questions', [ChatController::class, 'questions']);
Route::post('/chat', [ChatController::class, 'ask']);
Route::get('/conversations/{conversation}', [ChatController::class, 'show']);
Route::delete('/conversations/{conversation}', [ChatController::class, 'destroy']);
Route::get('/documents', [DocumentController::class, 'index']);
Route::post('/documents/upload', [DocumentController::class, 'upload']);