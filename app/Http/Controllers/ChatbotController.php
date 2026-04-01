<?php

namespace App\Http\Controllers;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ChatbotController extends Controller
{
    // Envoyer un message et recevoir une réponse IA
    public function sendMessage(Request $request)
    {
        $request->validate([
            'message'         => 'required|string',
            'conversation_id' => 'nullable|integer',
        ]);

        $userId = $request->user()->id;

        // Créer ou récupérer la conversation
        if ($request->conversation_id) {
            $conversation = Conversation::where('id', $request->conversation_id)
                                        ->where('user_id', $userId)
                                        ->firstOrFail();
        } else {
            $conversation = Conversation::create([
                'user_id' => $userId,
                'titre'   => substr($request->message, 0, 50),
            ]);
        }

        // Sauvegarder le message de l'utilisateur
        Message::create([
            'conversation_id' => $conversation->id,
            'role'            => 'user',
            'contenu'         => $request->message,
        ]);

        // Récupérer l'historique pour le contexte
        $historique = Message::where('conversation_id', $conversation->id)
                             ->orderBy('created_at')
                             ->get()
                             ->map(fn($m) => [
                                 'role'    => $m->role,
                                 'content' => $m->contenu,
                             ]);

        // Appel à l'API OpenAI
        $response = Http::withOptions([
            'verify' => false,
        ])->withHeaders([
            'Authorization' => 'Bearer ' . env('OPENAI_API_KEY'),
            'Content-Type'  => 'application/json',
        ])->post('https://api.openai.com/v1/chat/completions', [
            'model'    => 'gpt-3.5-turbo',
            'messages' => [
                [
                    'role'    => 'system',
                    'content' => 'Tu es un assistant pédagogique pour la plateforme tdsi.ai, spécialisé en Transmission de Données et Sécurité de l\'Information. Réponds en français.'
                ],
                ...$historique,
            ],
        ]);

        $aiResponse = $response->json()['choices'][0]['message']['content'];

        // Sauvegarder la réponse de l'IA
        Message::create([
            'conversation_id' => $conversation->id,
            'role'            => 'assistant',
            'contenu'         => $aiResponse,
        ]);

        return response()->json([
            'response'        => $aiResponse,
            'conversation_id' => $conversation->id,
        ]);
    }
}