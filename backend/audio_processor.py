import os
from basic_pitch.inference import predict
from basic_pitch import ICASSP_2022_MODEL_PATH
import pretty_midi

def audio_to_midi(audio_path: str) -> str:
    """
    Converts an audio file to a temporary MIDI file using basic-pitch.
    Returns the path to the generated MIDI file.
    """
    # Run prediction
    model_output, midi_data, note_events = predict(audio_path)
    
    # Save MIDI file
    output_midi_path = audio_path.replace(".wav", ".mid")
    midi_data.write(output_midi_path)
    
    return output_midi_path

def get_midi_notes(midi_path: str):
    """
    Extracts note information from a MIDI file.
    Returns a simplified representation of notes.
    """
    pm = pretty_midi.PrettyMIDI(midi_path)
    notes = []
    for instrument in pm.instruments:
        for note in instrument.notes:
            notes.append({
                "start": note.start,
                "end": note.end,
                "pitch": note.pitch,
                "velocity": note.velocity
            })
    return notes
