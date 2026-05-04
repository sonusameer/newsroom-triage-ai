import random

def get_news():
    # fallback demo data (always works on Render)
    sample = [
        {
            "title": "Breaking: AI is transforming media workflows",
            "summary": "AI tools are reshaping how newsrooms operate in real-time.",
            "link": "https://example.com/ai-news",
            "score": random.randint(25, 40)
        },
        {
            "title": "Global markets react to economic signals",
            "summary": "Markets are adjusting based on new macroeconomic trends.",
            "link": "https://example.com/markets",
            "score": random.randint(25, 40)
        },
        {
            "title": "Tech startups raise new funding rounds",
            "summary": "Early-stage startups continue to attract investment.",
            "link": "https://example.com/startups",
            "score": random.randint(25, 40)
        }
    ]

    return sample
