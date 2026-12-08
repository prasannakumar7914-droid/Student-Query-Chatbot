import json
import re

# Load questions and answers from JSON file
with open("questions_answers.json", "r", encoding="utf-8") as file:
    chatbot_data = json.load(file)


# Remove common words that don't carry much meaning
STOP_WORDS = {
    "is", "are", "the", "a", "an", "do", "does",
    "can", "i", "you", "me", "my", "your",
    "have", "has", "there", "what", "how",
    "tell", "about", "please", "college"
}


def clean_text(text):
    """Convert text into useful words."""
    text = text.lower()

    # Remove punctuation
    text = re.sub(r"[^a-zA-Z0-9\s]", "", text)

    words = text.split()

    # Remove common words
    words = [word for word in words if word not in STOP_WORDS]

    return set(words)


def get_response(user_input):

    user_words = clean_text(user_input)

    best_match = None
    highest_score = 0

    # Check all categories
    for category, data in chatbot_data.items():

        # Check all questions
        for question in data["questions"]:

            question_words = clean_text(question)

            if not question_words:
                continue

            # Find common words
            common_words = user_words.intersection(question_words)

            # Calculate matching percentage
            score = len(common_words) / len(question_words)

            # Keep the best match
            if score > highest_score:
                highest_score = score
                best_match = data["answer"]

    # Accept the answer if enough words matched
    if highest_score >= 0.5:
        return best_match

    # If nothing matches
    return (
        "Sorry, I don't understand your question. 🤔\n\n"
        "You can ask me about:\n"
        "• Courses\n"
        "• Fees\n"
        "• College timings\n"
        "• Admission\n"
        "• Eligibility\n"
        "• Contact information\n"
        "• Hostel\n"
        "• Library\n"
        "• Transport\n"
        "• Laboratories\n"
        "• Holidays"
    )