import os
import requests

# Try both keys (OpenRouter first, then OpenAI)
API_KEY = os.getenv("OPENROUTER_API_KEY") or os.getenv("OPENAI_API_KEY")

if not API_KEY:
    raise ValueError(
        "No API key found.\n"
        "Please set OPENROUTER_API_KEY (for OpenRouter) or OPENAI_API_KEY (for OpenAI)."
    )

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}

# Default model (OpenRouter supports OpenAI models)
MODEL = "openai/gpt-4o-mini"

def chat_with_openrouter():
    messages = [{"role": "system", "content": "You are a helpful coding assistant."}]
    
    print("[OK] Connected to OpenRouter!")
    print("Start chatting (type 'exit' to quit):\n")
    
    while True:
        user_input = input("You: ")
        if user_input.lower() == "exit":
            print("Goodbye!")
            break

        # Add user message
        messages.append({"role": "user", "content": user_input})

        # Prepare request
        data = {
            "model": MODEL,
            "messages": messages
        }

        # Call OpenRouter API
        try:
            response = requests.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers=HEADERS,
                json=data,
                timeout=30
            )
            response.raise_for_status()
            answer = response.json()["choices"][0]["message"]["content"]

            print(f"Bot: {answer}\n")
            messages.append({"role": "assistant", "content": answer})

        except Exception as e:
            print("API Error:", response.text if response else e)

if __name__ == "__main__":
    chat_with_openrouter()
