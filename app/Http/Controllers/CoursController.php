<?php

namespace App\Http\Controllers;

use App\Models\Niveau;
use App\Models\Matiere;
use App\Models\Chapitre;
use App\Models\Favori;
use Illuminate\Http\Request;

class CoursController extends Controller
{
    // Tous les cours groupés par niveau
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $niveaux = Niveau::with(['matieres' => function ($query) use ($userId) {
            $query->where(function ($q) use ($userId) {
                $q->where('est_publique', true)
                  ->orWhere('user_id', $userId);
            });
        }])->get();

        // Ajouter si chaque matière est en favori
        $favoris = Favori::where('user_id', $userId)
                         ->pluck('matiere_id')
                         ->toArray();

        foreach ($niveaux as $niveau) {
            foreach ($niveau->matieres as $matiere) {
                $matiere->est_favori = in_array($matiere->id, $favoris);
            }
        }

        return response()->json($niveaux);
    }

    // Détail d'une matière avec ses chapitres
    public function show(Request $request, $id)
    {
        $userId = $request->user()->id;

        $matiere = Matiere::with(['chapitres' => function ($query) use ($userId) {
            $query->where(function ($q) use ($userId) {
                $q->whereNull('user_id')
                  ->orWhere('user_id', $userId);
            })->orderBy('ordre_chapitre');
        }, 'chapitres.ressources' => function ($query) use ($userId) {
            $query->where(function ($q) use ($userId) {
                $q->whereNull('user_id')
                  ->orWhere('user_id', $userId);
            });
        }])->findOrFail($id);

        return response()->json($matiere);
    }
}