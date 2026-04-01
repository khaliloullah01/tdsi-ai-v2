<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\CodesReset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class AuthController extends Controller
{
    // ── INSCRIPTION ──────────────────────────────────────────────
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name'     => 'required|string|max:255',
            'email'    => 'required|string|email|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role'     => 'in:etudiant,admin',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => $request->password, // hashé automatiquement
            'role'     => $request->role ?? 'etudiant',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Compte créé avec succès',
            'token'   => $token,
            'user'    => $user,
        ], 201);
    }

    // ── CONNEXION ────────────────────────────────────────────────
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Email ou mot de passe incorrect'
            ], 401);
        }

        $user  = Auth::user();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'token'   => $token,
            'user'    => $user,
        ]);
    }

    // ── DÉCONNEXION ──────────────────────────────────────────────
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie'
        ]);
    }

    // ── PROFIL UTILISATEUR ───────────────────────────────────────
    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    // ── MOT DE PASSE OUBLIÉ ──────────────────────────────────────
    public function forgotPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        // Générer un code à 6 chiffres
        $code = strval(random_int(100000, 999999));

        // Sauvegarder le code
        \App\Models\CodesReset::create([
            'email'      => $request->email,
            'code'       => $code,
            'expires_at' => Carbon::now()->addMinutes(15),
            'used'       => false,
        ]);

        // Envoyer l'email (à configurer plus tard)
        // Mail::to($request->email)->send(new ResetCodeMail($code));

        return response()->json([
            'message' => 'Code envoyé par email',
            'code'    => $code, // À retirer en production !
        ]);
    }

    // ── VÉRIFIER LE CODE ─────────────────────────────────────────
    public function verifyCode(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'code'  => 'required|string|size:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $reset = \App\Models\CodesReset::where('email', $request->email)
            ->where('code', $request->code)
            ->where('used', false)
            ->where('expires_at', '>', Carbon::now())
            ->latest()
            ->first();

        if (!$reset) {
            return response()->json([
                'message' => 'Code invalide ou expiré'
            ], 400);
        }

        return response()->json([
            'message' => 'Code valide',
            'email'   => $request->email,
        ]);
    }

    // ── RÉINITIALISER LE MOT DE PASSE ────────────────────────────
    public function resetPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email'    => 'required|email',
            'code'     => 'required|string|size:6',
            'password' => 'required|string|min:8|confirmed',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'errors' => $validator->errors()
            ], 422);
        }

        $reset = \App\Models\CodesReset::where('email', $request->email)
            ->where('code', $request->code)
            ->where('used', false)
            ->where('expires_at', '>', Carbon::now())
            ->latest()
            ->first();

        if (!$reset) {
            return response()->json([
                'message' => 'Code invalide ou expiré'
            ], 400);
        }

        // Changer le mot de passe
        User::where('email', $request->email)->update([
            'password' => Hash::make($request->password),
        ]);

        // Marquer le code comme utilisé
        $reset->update(['used' => true]);

        return response()->json([
            'message' => 'Mot de passe réinitialisé avec succès'
        ]);
    }
}