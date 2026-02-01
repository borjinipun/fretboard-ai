import os
# Placeholder for Gemini SDK interaction
# In a real scenario, we would use google-genai SDK 

def generate_composition_prompt(notes: list) -> str:
    """
    Constructs a prompt for Gemini based on the extracted MIDI notes.
    """
    note_str = ", ".join([str(n['pitch']) for n in notes[:20]]) # Limit to first 20 notes for brevity in prompt
    
    prompt = f"""
    Act as a professional music composer. 
    I have a melody with the following MIDI pitches: [{note_str}].
    
    1. Analyze the key and scale of this melody.
    2. Suggest a creative chord progression (e.g., I-IV-V or ii-V-I) that fits this melody.
    3. Provide the chords in a format compatible with a backing track generation tool (e.g., simple chord names like Cmaj7, Dm9).
    
    Output JSON format:
    {{
        "key": "Key Name",
        "progression": ["Chord1", "Chord2", ...],
        "explanation": "Brief explanation of the choice."
    }}
    """
    return prompt

# Mock function to simulate Gemini response since we might not have API key/internet
def mock_get_chords_from_gemini(prompt: str):
    return {
        "key": "C Major",
        "progression": ["C", "F", "G", "C"],
        "explanation": "Standard I-IV-V-I progression fitting the detected notes."
    }
