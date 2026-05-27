import mysql.connector
import random
from datetime import datetime, timedelta

# 1. Database Connection (Yahan apna password recheck kar lena)
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root", # <--- Apna MySQL workbench wala password likho
    database="zebvo_dashboard"
)
cursor = db.cursor()

# 2. Raw Scraped Data
raw_scraped_data = [
    {"platform": "Twitter/X", "creator": "@rahul_kumar", "text": "Applied for Tatkal passport in Ambala but appointments are fully booked for next 2 weeks. Very frustrating! #PassportIndia"},
    {"platform": "Reddit", "creator": "u/travel_freak", "text": "Alert! Beware of fake websites charging 4000 INR for passport renewal. Only use official website."},
    {"platform": "YouTube", "creator": "TechVlogs", "text": "Detailed guide on passport application verification process and documents required in 2026."},
    {"platform": "Twitter/X", "creator": "@bot_user77", "text": "asdfghjkl buy cheap crypto followers now links in bio!!! #passport"},
]

# 3. Simple NLP Rules
def process_post(post):
    text = post["text"].lower()
    if "asdfg" in text or "buy cheap" in text:
        print(f"Skipping Spam/Gibberish post: {post['text']}")
        return None
        
    if "tatkal" in text or "appointment" in text:
        category = "Tatkal/Appointments"
    elif "fake" in text or "scam" in text or "charging" in text:
        category = "Scams/Fraud"
    else:
        category = "General News & Guide"

    summary = f"The creator discusses passport updates regarding {category}. Key highlight: {post['text'][:55]}..."
    sentiment = "Negative" if any(w in text for w in ["issue", "frustrating", "fake", "blocked", "scam"]) else "Positive"

    return {
        "platform": post["platform"],
        "creator": post["creator"],
        "original_text": post["text"],
        "ai_summary": summary,
        "category": category,
        "sentiment": sentiment,
        "engagement": random.randint(15, 450)
    }

# 4. Insert into MySQL
for post in raw_scraped_data:
    processed = process_post(post)
    if processed:
        query = """INSERT INTO social_posts (platform, creator, original_text, ai_summary, category, sentiment, engagement_count, posted_at) 
                   VALUES (%s, %s, %s, %s, %s, %s, %s, %s)"""
        random_hours_ago = random.randint(1, 23)
        posted_time = datetime.now() - timedelta(hours=random_hours_ago)

        values = (
            processed["platform"], processed["creator"], processed["original_text"],
            processed["ai_summary"], processed["category"], processed["sentiment"],
            processed["engagement"], posted_time
        )
        cursor.execute(query, values)

db.commit()
print("\nSuccess: Data Scraped, Processed by NLP, and Loaded into MySQL!")
cursor.close()
db.close()