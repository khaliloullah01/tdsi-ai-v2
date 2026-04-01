<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CoursController;
use App\Http\Controllers\FavoriController;
use App\Http\Controllers\ChatbotController;
use App\Http\Controllers\HistoriqueController;
use App\Http\Controllers\ProgrammeController;
use App\Http\Controllers\AdminController;

// ── ROUTES PUBLIQUES ───────────────────────────────────────────
Route::post('/register',        [AuthController::class, 'register']);
Route::post('/login',           [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/verify-code',     [AuthController::class, 'verifyCode']);
Route::post('/reset-password',  [AuthController::class, 'resetPassword']);

// ── ROUTES PROTÉGÉES ───────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Cours
    Route::get('/cours',      [CoursController::class, 'index']);
    Route::get('/cours/{id}', [CoursController::class, 'show']);

    // Favoris
    Route::get('/favoris',              [FavoriController::class, 'index']);
    Route::post('/favoris/{matiereId}', [FavoriController::class, 'store']);
    Route::delete('/favoris/{matiereId}', [FavoriController::class, 'destroy']);

    // Chatbot
    Route::post('/chatbot/message', [ChatbotController::class, 'sendMessage']);

    // Historique
    Route::get('/conversations',        [HistoriqueController::class, 'index']);
    Route::get('/conversations/{id}',   [HistoriqueController::class, 'show']);
    Route::put('/conversations/{id}',   [HistoriqueController::class, 'update']);
    Route::delete('/conversations/{id}',[HistoriqueController::class, 'destroy']);

    // Programme
    Route::get('/evenements',        [ProgrammeController::class, 'index']);
    Route::post('/evenements',       [ProgrammeController::class, 'store']);
    Route::put('/evenements/{id}',   [ProgrammeController::class, 'update']);
    Route::delete('/evenements/{id}',[ProgrammeController::class, 'destroy']);

    // Admin
    Route::prefix('admin')->group(function () {
        Route::get('/niveaux',              [AdminController::class, 'getNiveaux']);
        Route::get('/matieres',             [AdminController::class, 'getMatieres']);
        Route::post('/matieres',            [AdminController::class, 'storeMatiere']);
        Route::put('/matieres/{id}',        [AdminController::class, 'updateMatiere']);
        Route::delete('/matieres/{id}',     [AdminController::class, 'destroyMatiere']);
        Route::get('/chapitres',            [AdminController::class, 'getChapitres']);
        Route::post('/chapitres',           [AdminController::class, 'storeChapitre']);
        Route::delete('/chapitres/{id}',    [AdminController::class, 'destroyChapitre']);
        Route::post('/ressources',          [AdminController::class, 'storeRessource']);
        Route::delete('/ressources/{id}',   [AdminController::class, 'destroyRessource']);
        Route::get('/users',                [AdminController::class, 'getUsers']);
    });
});