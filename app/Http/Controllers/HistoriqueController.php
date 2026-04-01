<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use Illuminate\Http\Request;

class HistoriqueController extends Controller
{
    // Lister toutes les conversations de l'utilisateur
    public function index(Request $request)
    {
        $conversations = Conversation::where('user_id', $request->user()->id)
                                     ->orderBy('created_at', 'desc')
                                     ->get();

        return response()->json($conversations);
    }

    // Détail d'une conversation avec ses messages
    public function show(Request $request, $id)
    {
        $conversation = Conversation::where('id', $id)
                                    ->where('user_id', $request->user()->id)
                                    ->with('messages')
                                    ->firstOrFail();

        return response()->json($conversation);
    }

    // Supprimer une conversation
    public function destroy(Request $request, $id)
    {
        $conversation = Conversation::where('id', $id)
                                    ->where('user_id', $request->user()->id)
                                    ->firstOrFail();

        $conversation->delete();

        return response()->json([
            'message' => 'Conversation supprimée'
        ]);
    }

    // Renommer une conversation
    public function update(Request $request, $id)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
        ]);

        $conversation = Conversation::where('id', $id)
                                    ->where('user_id', $request->user()->id)
                                    ->firstOrFail();

        $conversation->update(['titre' => $request->titre]);

        return response()->json([
            'message'      => 'Conversation renommée',
            'conversation' => $conversation,
        ]);
    }
}