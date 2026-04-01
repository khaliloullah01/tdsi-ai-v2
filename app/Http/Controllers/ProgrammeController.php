<?php

namespace App\Http\Controllers;

use App\Models\Evenement;
use Illuminate\Http\Request;

class ProgrammeController extends Controller
{
    // Lister tous les événements de l'utilisateur
    public function index(Request $request)
    {
        $evenements = Evenement::where('user_id', $request->user()->id)
                               ->with('matiere')
                               ->orderBy('date_debut')
                               ->get();

        return response()->json($evenements);
    }

    // Créer un événement
    public function store(Request $request)
    {
        $request->validate([
            'titre'       => 'required|string|max:255',
            'type'        => 'required|in:cours,examen,revision,projet,autre',
            'date_debut'  => 'required|date',
            'date_fin'    => 'nullable|date|after:date_debut',
            'matiere_id'  => 'nullable|exists:matieres,id',
            'description' => 'nullable|string',
        ]);

        $evenement = Evenement::create([
            'user_id'     => $request->user()->id,
            'titre'       => $request->titre,
            'type'        => $request->type,
            'date_debut'  => $request->date_debut,
            'date_fin'    => $request->date_fin,
            'matiere_id'  => $request->matiere_id,
            'description' => $request->description,
            'est_termine' => false,
        ]);

        return response()->json([
            'message'    => 'Événement créé',
            'evenement'  => $evenement,
        ], 201);
    }

    // Modifier un événement
    public function update(Request $request, $id)
    {
        $evenement = Evenement::where('id', $id)
                              ->where('user_id', $request->user()->id)
                              ->firstOrFail();

        $request->validate([
            'titre'       => 'sometimes|string|max:255',
            'type'        => 'sometimes|in:cours,examen,revision,projet,autre',
            'date_debut'  => 'sometimes|date',
            'date_fin'    => 'nullable|date',
            'matiere_id'  => 'nullable|exists:matieres,id',
            'description' => 'nullable|string',
            'est_termine' => 'sometimes|boolean',
        ]);

        $evenement->update($request->all());

        return response()->json([
            'message'   => 'Événement modifié',
            'evenement' => $evenement,
        ]);
    }

    // Supprimer un événement
    public function destroy(Request $request, $id)
    {
        $evenement = Evenement::where('id', $id)
                              ->where('user_id', $request->user()->id)
                              ->firstOrFail();

        $evenement->delete();

        return response()->json([
            'message' => 'Événement supprimé'
        ]);
    }
}