<?php

namespace App\Http\Controllers;

use App\Models\Favori;
use App\Models\Matiere;
use Illuminate\Http\Request;

class FavoriController extends Controller
{
    // Lister tous les favoris de l'utilisateur
    public function index(Request $request)
    {
        $favoris = Favori::where('user_id', $request->user()->id)
                         ->with('matiere.niveau')
                         ->get();

        return response()->json($favoris);
    }

    // Ajouter une matière en favori
    public function store(Request $request, $matiereId)
    {
        // Vérifier que la matière existe
        $matiere = Matiere::findOrFail($matiereId);

        // Vérifier si déjà en favori
        $existe = Favori::where('user_id', $request->user()->id)
                        ->where('matiere_id', $matiereId)
                        ->exists();

        if ($existe) {
            return response()->json([
                'message' => 'Déjà dans vos favoris'
            ], 409);
        }

        $favori = Favori::create([
            'user_id'    => $request->user()->id,
            'matiere_id' => $matiereId,
        ]);

        return response()->json([
            'message' => 'Ajouté aux favoris',
            'favori'  => $favori,
        ], 201);
    }

    // Retirer une matière des favoris
    public function destroy(Request $request, $matiereId)
    {
        $deleted = Favori::where('user_id', $request->user()->id)
                         ->where('matiere_id', $matiereId)
                         ->delete();

        if (!$deleted) {
            return response()->json([
                'message' => 'Favori non trouvé'
            ], 404);
        }

        return response()->json([
            'message' => 'Retiré des favoris'
        ]);
    }
}