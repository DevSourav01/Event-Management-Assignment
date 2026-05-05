<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Registration;

class RegistrationController extends Controller
{
    public function register(Request $request)
    {
        $registration = Registration::create([
            'user_id' => $request->user_id,
            'event_id' => $request->event_id,
        ]);

        return response()->json([
            'message' => 'Registration is successful',
            'data' => $registration
        ], 201);
    }
}