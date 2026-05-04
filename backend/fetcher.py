import random

def get_news():
    stories = [
        {
            "title": "Breaking: AI is transforming media workflows",
            "summary": "AI tools are reshaping how newsrooms operate in real time.",
            "link": "https://example.com/ai-news",
            "source": "Demo",
            "score": random.randint(35, 40)
        },
        {
            "title": "Global markets react to economic signals",
            "summary": "Markets are adjusting based on new macroeconomic trends.",
            "link": "https://example.com/markets",
            "source": "Demo",
            "score": random.randint(28, 35)
        },
        {
            "title": "Tech startups raise new funding rounds",
            "summary": "Early-stage startups continue attracting investor attention.",
            "link": "https://example.com/startups",
            "source": "Demo",
            "score": random.randint(20, 32)
        }
    ]
    return stories
