<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Event;
use App\Models\User;

class EventController extends Controller
{
    // Create new event
    public function create(Request $request)
{
     // finding the user who is trying to create the event

     $user=User::find($request->user_id);

     if(!$user){
        return response()->json(['message'=> 'User not found'],404);
     };

     //organizer can create event

     if($user->role !=='organizer'){
        return response()->json(['message'=> 'only organizer can create event'],403);

     }


    $event = Event::create([
        'title' => $request->title,
        'description' => $request->description,
        'date' => $request->date,
        'time' => $request->time,
        'location' => $request->location,
        'price' => $request->price,
        'privacy' => $request->privacy,
        'user_id' => $request->user_id,
    ]);

    return response()->json([
        'message' => 'Event Created',
         'event' => $event,
    ], 201);
}

    // List of all events
    public function allEvents()
    {
        return Event::all();
    }
}