from openai import OpenAI
import os
from dotenv import load_dotenv
import json

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def score_article(article):
    prompt = f"""
    Score this news article from 1-10 for each category:

    Title: {article['title']}
    Summary: {article['summary']}

    Return ONLY valid JSON:
    {{
      "urgency": number,
      "virality": number,
      "relevance": number,
      "novelty": number
    }}
    """

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[{"role": "user", "content": prompt}]
    )

    content = response.choices[0].message.content

    try:
        return json.loads(content)
    except:
        return {
            "urgency": 5,
            "virality": 5,
            "relevance": 5,
            "novelty": 5
        }
