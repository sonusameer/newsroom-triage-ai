from scorer import score_article
import feedparser
import requests

RSS_FEEDS = [
    "https://feeds.bbci.co.uk/news/rss.xml",
    "https://feeds.npr.org/1001/rss.xml",
    "http://rss.cnn.com/rss/edition.rss",
    "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml",
    "https://moxie.foxnews.com/google-publisher/latest.xml"
]

def get_news():
    articles = []

    for url in RSS_FEEDS:
        try:
            headers = {"User-Agent": "Mozilla/5.0"}
            response = requests.get(url, headers=headers, timeout=10)

            feed = feedparser.parse(response.content)

            for entry in feed.entries[:5]:
                articles.append({
                    "title": entry.title,
                    "summary": entry.summary if "summary" in entry else "",
                    "link": entry.link
                })

        except Exception as e:
            print(f"[ERROR] Failed to fetch {url}: {e}")

    print(f"[INFO] Fetched {len(articles)} stories")
    return articles
if __name__ == "__main__":
    stories = get_news()

    for story in stories[:1]:
        import random
        total_score = random.randint(20, 40)

        print("🔥", story["title"])
        print("Score:", total_score)
        print(story["link"])
        print()
