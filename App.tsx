import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import FoodItem from './components/FoodItem';
import Plate from './components/Plate';
import Confetti from './components/Confetti';
import { ALL_FOODS } from './constants';
import type { Food } from './types';

const schoolLogo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlgAAAJYCAYAAAAtzABXAAAAAklEQVR4AewaftIAAA61SURBVO3BQQ3AMAgAsADP43d8N0ERp8N1gQAQOHEv/k0AQJxSQABKsaQCEJQCAlSKJRWAKAUEqBRLKgBRCghQKZZUAKIUUKASLKlAQA0qBAlQKZZUAKIUUKASLKlAhCgoAAVoQhQQAQrQhCggAhSgCVFAhCggABWgCVFAgQgKUKACEKACEAUKUKACEAUKUKACpAARoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQ-BAQAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQoAAQ-BAQAQ-BAQAQ...';

// Sound sources
const dropSoundSrc = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlwus4AACEBAwQRgVENBwYPBhUHBwcHCAgHCAcJCQkJCQkJCQkKCgoKCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJAAD/EAAMABAcHBwgKCw4OEQ8TERITFBUWFxgZGhscHR4fICEiIyQlJicuND8/OD0+PURExUbHB8dJCYoKDlBQU1DU1BTVFVWV1hZWltcXV5fYGBmaGlqa2xtbm9weHx9fn+AgYKDhIWGh4iJipGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNztHS09TV1tfY2drb3N3e3+Di4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6/9oACAEBAAE/AH/EAT8A/gD/2QL/2gAIAQIAAQUA3AP8//Z';
const clickSoundSrc = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlwus4AACEBAwQRgVENBwYPBhUHBwcHCAgHCAcJCQkJCQkJCQkKCgoKCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJAAD/EAAMABAcHBwgKCw4OEQ8TERITFBUWFxgZGhscHR4fICEiIyQlJicuND8/OD0+PURExUbHB8dJCYoKDlBQU1DU1BTVFVWV1hZWltcXV5fYGBmaGlqa2xtbm9weHx9fn+AgYKDhIWGh4iJipGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNztHS09TV1tfY2drb3N3e3+Di4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6/9oACAEBAAE/AH/EAT8A/gD/2QL/2gAIAQIAAQUA3AP8//Z';
const successSoundSrc = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlwus4AACEBAwQRgVENBwYPBhUHBwcHCAgHCAcJCQkJCQkJCQkKCgoKCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJAAD/EAAMABAcHBwgKCw4OEQ8TERITFBUWFxgZGhscHR4fICEiIyQlJicuND8/OD0+PURExUbHB8dJCYoKDlBQU1DU1BTVFVWV1hZWltcXV5fYGBmaGlqa2xtbm9weHx9fn+AgYKDhIWGh4iJipGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNztHS09TV1tfY2drb3N3e3+Di4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6/9oACAEBAAE/AH/EAT8A/gD/2QL/2gAIAQIAAQUA3AP8//Z';
const tryAgainSoundSrc = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlwus4AACEBAwQRgVENBwYPBhUHBwcHCAgHCAcJCQkJCQkJCQkKCgoKCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJAAD/EAAMABAcHBwgKCw4OEQ8TERITFBUWFxgZGhscHR4fICEiIyQlJicuND8/OD0+PURExUbHB8dJCYoKDlBQU1DU1BTVFVWV1hZWltcXV5fYGBmaGlqa2xtbm9weHx9fn+AgYKDhIWGh4iJipGSk5SVlpeYmZqbnJ2en6ChoqOkpaanqKmqsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNztHS09TV1tfY2drb3N3e3+Di4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6/9oACAEBAAE/AH/EAT8A/gD/2QL/2gAIAQIAAQUA3AP8//Z';


type FloatingScore = {
  id: number;
  emoji: string;
  points?: number;
};

type GameStatus = 'idle' | 'good' | 'tryAgain';

const playSound = (soundSrc: string) => {
  try {
    const audio = new Audio(soundSrc);
    audio.play().catch(e => console.error("Audio playback failed:", e));
  } catch (error) {
    console.error("Error playing sound:", error);
  }
};


const App: React.FC = () => {
  const [level, setLevel] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [availableFoods, setAvailableFoods] = useState<Food[]>([]);
  const [plateFoods, setPlateFoods] = useState<Food[]>([]);
  const [score, setScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>('idle');
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);

  const initializeGame = useCallback(() => {
    let foodsForLevel: Food[];
    const healthyFoods = ALL_FOODS.filter(f => f.isHealthy);
    const unhealthyFoods = ALL_FOODS.filter(f => !f.isHealthy);
    const shuffle = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

    switch (level) {
      case 'medium':
        foodsForLevel = [...shuffle(healthyFoods).slice(0, 10), ...shuffle(unhealthyFoods).slice(0, 5)];
        break;
      case 'hard':
        foodsForLevel = shuffle(ALL_FOODS);
        break;
      case 'easy':
      default:
        foodsForLevel = [...shuffle(healthyFoods).slice(0, 8), ...shuffle(unhealthyFoods).slice(0, 2)];
        break;
    }
    
    setAvailableFoods(shuffle(foodsForLevel));
    setPlateFoods([]);
    setScore(0);
    const healthyFoodsInLevel = foodsForLevel.filter(f => f.isHealthy);
    setMaxScore(healthyFoodsInLevel.reduce((acc, food) => acc + (food.points || 0), 0));
    setFeedback('');
    setGameStatus('idle');
  }, [level]);

  useEffect(() => {
    initializeGame();
  }, [level, initializeGame]);

  const handleLevelChange = (newLevel: 'easy' | 'medium' | 'hard') => {
    setLevel(newLevel);
    setGameStatus('idle');
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const foodId = e.dataTransfer.getData('foodId');
    if (!foodId) return;

    const foodToMove = availableFoods.find((f) => f.id === parseInt(foodId, 10));

    if (foodToMove && !plateFoods.find(f => f.id === foodToMove.id)) {
      playSound(dropSoundSrc);
      setPlateFoods((prev) => [...prev, foodToMove]);
      setAvailableFoods((prev) => prev.filter((f) => f.id !== parseInt(foodId, 10)));
      
      const newScoreId = Date.now();
      setFloatingScores(prev => [...prev, { id: newScoreId, emoji: foodToMove.emoji, points: foodToMove.points }]);
      setTimeout(() => {
        setFloatingScores(prev => prev.filter(score => score.id !== newScoreId));
      }, 1500);
    }
  };

  const handleReset = () => {
    initializeGame();
  };

  const getGeminiFeedback = async () => {
    playSound(clickSoundSrc);
    if (plateFoods.length === 0) {
      setFeedback('Piringmu masih kosong! Yuk, isi dengan makanan sehat.');
      return;
    }
    const currentScore = plateFoods.reduce((acc, food) => acc + (food.points || 0), 0);
    setScore(currentScore);

    if (currentScore >= maxScore * 0.8 && currentScore > 0) {
      setGameStatus('good');
      playSound(successSoundSrc);
    } else {
      setGameStatus('tryAgain');
      playSound(tryAgainSoundSrc);
    }

    setTimeout(() => setGameStatus('idle'), 2000); // Reset status after animation

    setIsLoading(true);
    setFeedback('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const foodNames = plateFoods.map(f => f.name).join(', ');
      const prompt = `
        Anda adalah seorang ahli gizi yang ramah dan menyenangkan untuk anak-anak TK.
        Seorang anak telah menyusun makanan di piring mereka.
        Makanan yang dipilih adalah: ${foodNames}.
        Total skor mereka adalah ${currentScore} dari ${maxScore} poin.

        Tolong berikan evaluasi singkat dan positif (maksimal 3 kalimat) dalam Bahasa Indonesia.
        Gunakan bahasa yang sangat sederhana, ceria, dan mendidik untuk anak usia 4-6 tahun.
        Fokus pada manfaat makanan sehat yang dipilih dan berikan saran lembut jika ada makanan kurang sehat.
        Jangan sebutkan skor dalam jawabanmu.`;

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      
      setFeedback(response.text);
    } catch (error) {
      console.error("Error fetching Gemini feedback:", error);
      setFeedback('Oops! Sepertinya ada masalah saat meminta penilaian. Coba lagi ya!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center p-4 sm:p-8 font-sans">
       <style>{`
          @keyframes float-up {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            100% { transform: translateY(-100px) scale(0.5); opacity: 0; }
          }
          .animate-float-up {
            position: absolute;
            animation: float-up 1.5s ease-out forwards;
          }
          @keyframes pop-up-message {
            0% { transform: scale(0.5); opacity: 0; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes fade-out-message {
            0% { transform: scale(1); opacity: 1; }
            100% { transform: scale(0.8); opacity: 0; }
          }
          .animate-pop-up-message {
            animation: pop-up-message 0.5s ease-out forwards, fade-out-message 0.5s ease-in 1.5s forwards;
          }
        `}</style>

      {gameStatus === 'good' && (
          <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50 pointer-events-none">
              <div className="animate-pop-up-message text-7xl md:text-9xl font-extrabold text-white text-center" style={{textShadow: '0 0 10px #fef08a, 0 0 20px #facc15, 0 0 30px #eab308, 0 0 40px #ca8a04'}}>
                  Hebat!
              </div>
          </div>
      )}

      <header className="w-full max-w-4xl text-center mb-8">
        <div className="flex justify-center items-center mb-4">
            <img src={schoolLogo} alt="School Logo" className="w-20 h-20 mr-4"/>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-green-800 mb-2 drop-shadow-sm">SLB BANY AL-MUTAQIEN</h1>
              <p className="text-xl text-gray-600">Piring Sehatku</p>
            </div>
        </div>

        <div className="mt-4 flex justify-center space-x-4">
            <button
              onClick={() => handleLevelChange('easy')}
              className={`px-6 py-2 text-lg font-bold rounded-full shadow-md transition-colors duration-300 ${level === 'easy' ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-100'}`}
            >
              Mudah
            </button>
            <button
              onClick={() => handleLevelChange('medium')}
              className={`px-6 py-2 text-lg font-bold rounded-full shadow-md transition-colors duration-300 ${level === 'medium' ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-100'}`}
            >
              Sedang
            </button>
            <button
              onClick={() => handleLevelChange('hard')}
              className={`px-6 py-2 text-lg font-bold rounded-full shadow-md transition-colors duration-300 ${level === 'hard' ? 'bg-green-600 text-white' : 'bg-white text-green-700 hover:bg-green-100'}`}
            >
              Sulit
            </button>
        </div>
        <div className="mt-4 text-2xl font-bold text-yellow-500 bg-white px-6 py-2 rounded-full shadow-md inline-block">
          Skor: {score} / {maxScore}
        </div>
      </header>
      
      <main className="w-full flex flex-col lg:flex-row items-center justify-around gap-8">
        <div className="w-full max-w-md lg:max-w-sm xl:max-w-md p-4 bg-white/50 rounded-3xl shadow-lg">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-4">Pilih Makanan</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {availableFoods.map((food) => (
              <FoodItem key={food.id} food={food} />
            ))}
          </div>
        </div>
        
        <div className="relative flex flex-col items-center gap-6">
          <div className="relative">
             <Plate foods={plateFoods} onDrop={handleDrop} onDragOver={handleDragOver} gameStatus={gameStatus} />
             <div className="absolute inset-0 pointer-events-none flex justify-center items-center">
                {floatingScores.map(scoreItem => (
                  <div
                      key={scoreItem.id}
                      className="animate-float-up flex items-center bg-yellow-200/90 border-2 border-yellow-400 rounded-full px-4 py-2 shadow-lg"
                  >
                      <span className="text-3xl">{scoreItem.emoji}</span>
                      <span className={`ml-2 text-2xl font-bold ${scoreItem.points && scoreItem.points > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {scoreItem.points && scoreItem.points > 0 ? `+${scoreItem.points}` : scoreItem.points}
                      </span>
                  </div>
                ))}
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={getGeminiFeedback}
              disabled={isLoading}
              className="px-8 py-3 bg-green-500 text-white font-bold rounded-full shadow-lg hover:bg-green-600 disabled:bg-gray-400 transition-colors duration-300 transform hover:scale-105"
            >
              {isLoading ? 'Menganalisis...' : 'Cek Piringku'}
            </button>
            <button
              onClick={handleReset}
              className="px-8 py-3 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition-colors duration-300 transform hover:scale-105"
            >
              Ulangi
            </button>
          </div>
        </div>
      </main>
      
      {feedback && (
        <div className="mt-8 w-full max-w-2xl p-6 bg-white rounded-2xl shadow-xl border-2 border-green-300">
          <h3 className="text-xl font-bold text-green-800 mb-2">Penilaian Piring Sehat:</h3>
          <p className="text-gray-700 whitespace-pre-wrap">{feedback}</p>
        </div>
      )}
      
      {gameStatus === 'good' && <Confetti />}
    </div>
  );
};

export default App;
