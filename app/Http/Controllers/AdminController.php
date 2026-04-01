<?php

namespace App\Http\Controllers;

use App\Models\Niveau;
use App\Models\Matiere;
use App\Models\Chapitre;
use App\Models\Ressource;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // ── VÉRIFICATION ADMIN ───────────────────────────────────────
    private function checkAdmin(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            abort(403, 'Accès refusé — Admin seulement');
        }
    }

    // ── NIVEAUX ──────────────────────────────────────────────────
    public function getNiveaux(Request $request)
    {
        $this->checkAdmin($request);
        return response()->json(Niveau::all());
    }

    // ── MATIÈRES ─────────────────────────────────────────────────
    public function getMatieres(Request $request)
    {
        $this->checkAdmin($request);
        $matieres = Matiere::with('niveau')->orderBy('nom_matiere')->get();
        return response()->json($matieres);
    }

    public function storeMatiere(Request $request)
    {
        $this->checkAdmin($request);

        $request->validate([
            'nom_matiere' => 'required|string|max:255',
            'niveau_id'   => 'required|exists:niveaux,id',
            'description' => 'nullable|string',
            'icon'        => 'nullable|string|max:50',
            'est_publique'=> 'boolean',
        ]);

        $matiere = Matiere::create([
            'nom_matiere'  => $request->nom_matiere,
            'niveau_id'    => $request->niveau_id,
            'description'  => $request->description,
            'icon'         => $request->icon ?? 'fas fa-book',
            'est_publique' => $request->est_publique ?? true,
        ]);

        return response()->json([
            'message' => 'Matière créée',
            'matiere' => $matiere,
        ], 201);
    }

    public function updateMatiere(Request $request, $id)
    {
        $this->checkAdmin($request);

        $matiere = Matiere::findOrFail($id);

        $request->validate([
            'nom_matiere'  => 'sometimes|string|max:255',
            'niveau_id'    => 'sometimes|exists:niveaux,id',
            'description'  => 'nullable|string',
            'icon'         => 'nullable|string|max:50',
            'est_publique' => 'boolean',
        ]);

        $matiere->update($request->all());

        return response()->json([
            'message' => 'Matière modifiée',
            'matiere' => $matiere,
        ]);
    }

    public function destroyMatiere(Request $request, $id)
    {
        $this->checkAdmin($request);
        Matiere::findOrFail($id)->delete();
        return response()->json(['message' => 'Matière supprimée']);
    }

    // ── CHAPITRES ─────────────────────────────────────────────────
    public function getChapitres(Request $request)
    {
        $this->checkAdmin($request);
        $chapitres = Chapitre::with('matiere')->orderBy('ordre_chapitre')->get();
        return response()->json($chapitres);
    }

    public function storeChapitre(Request $request)
    {
        $this->checkAdmin($request);

        $request->validate([
            'titre_chapitre'  => 'required|string|max:255',
            'matiere_id'      => 'required|exists:matieres,id',
            'ordre_chapitre'  => 'integer',
            'contenu'         => 'nullable|string',
        ]);

        $chapitre = Chapitre::create([
            'titre_chapitre' => $request->titre_chapitre,
            'matiere_id'     => $request->matiere_id,
            'ordre_chapitre' => $request->ordre_chapitre ?? 1,
            'contenu'        => $request->contenu,
        ]);

        return response()->json([
            'message'  => 'Chapitre créé',
            'chapitre' => $chapitre,
        ], 201);
    }

    public function destroyChapitre(Request $request, $id)
    {
        $this->checkAdmin($request);
        Chapitre::findOrFail($id)->delete();
        return response()->json(['message' => 'Chapitre supprimé']);
    }

    // ── RESSOURCES ────────────────────────────────────────────────
    public function storeRessource(Request $request)
    {
        $this->checkAdmin($request);

        $request->validate([
            'titre_ressource'  => 'required|string|max:255',
            'chapitre_id'      => 'required|exists:chapitres,id',
            'type_ressource'   => 'required|in:pdf,video,lien,image',
            'chemin_ressource' => 'required|string',
        ]);

        $ressource = Ressource::create([
            'titre_ressource'  => $request->titre_ressource,
            'chapitre_id'      => $request->chapitre_id,
            'type_ressource'   => $request->type_ressource,
            'chemin_ressource' => $request->chemin_ressource,
        ]);

        return response()->json([
            'message'   => 'Ressource créée',
            'ressource' => $ressource,
        ], 201);
    }

    public function destroyRessource(Request $request, $id)
    {
        $this->checkAdmin($request);
        Ressource::findOrFail($id)->delete();
        return response()->json(['message' => 'Ressource supprimée']);
    }

    // ── UTILISATEURS ──────────────────────────────────────────────
    public function getUsers(Request $request)
    {
        $this->checkAdmin($request);
        $users = User::select('id', 'name', 'email', 'role', 'created_at')
                     ->orderBy('created_at', 'desc')
                     ->get();
        return response()->json($users);
    }
}