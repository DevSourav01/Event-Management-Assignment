
<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\EventController;
use Illuminate\Support\Facades\Route;

//Register User
Route::post('/register',[AuthController::class,'register']);
//Login User
Route::post('/login',[AuthController::class,'login']);

// Create Event
Route::post('/create-events',[EventController::class, 'create']);
//get all events
Route::get('/all-events',[EventController::class, 'allEvents']);

//register event
Route::post('/register-events',[RegistrationController::class, 'register']);