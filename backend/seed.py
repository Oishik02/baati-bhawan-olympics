"""
Run this script once to seed the database with initial data.
Usage: python seed.py
"""
from database import SessionLocal, engine, Base
from passlib.context import CryptContext
import models

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
DEFAULT_PASSWORD = "bbo@2025"

Base.metadata.create_all(bind=engine)

db = SessionLocal()

# ── Clear existing data ──────────────────────────────────────────────────────
db.query(models.Score).delete()
db.query(models.Registration).delete()
db.query(models.Rule).delete()
db.query(models.Event).delete()
db.query(models.Player).delete()
db.commit()

# ── Players ──────────────────────────────────────────────────────────────────
players = [
    {
        "name": "Player 1",
        "nickname": "The Ghee Gladiator",
        "title": "Grand Marshal of Baati Bhawan",
        "from_city": "Jaipur, Rajasthan",
        "bio": "Raised on pure desi ghee and the dreams of Olympic glory. Rumored to have once defeated a ceiling fan in a staring contest. His special move — 'The Baati Spin' — is both a sports technique and a cooking method.",
        "photo_url": None,
        "jersey_number": 1,
        "special_move": "The Baati Spin",
        "weakness": "Gets distracted by the smell of dal baati from 500 meters",
        "battle_cry": "GHEE VICTORY HAI!",
    },
    {
        "name": "Player 2",
        "nickname": "Dal Ka Darinda",
        "title": "The Destroyer of Deadlines & Opponents",
        "from_city": "Jodhpur, Rajasthan",
        "bio": "A man of few words and many servings of panchmel dal. Trains by doing 15 rounds of the society at 2 AM while humming patriotic songs. Known to have won arguments by simply serving more food.",
        "photo_url": None,
        "jersey_number": 2,
        "special_move": "The Dal Dunk",
        "weakness": "Cannot say no to a second helping, ever",
        "battle_cry": "DAL MEIN POWER HAI!",
    },
    {
        "name": "Player 3",
        "nickname": "Churma Champion",
        "title": "Knight of the Ping Pong Table",
        "from_city": "Udaipur, Rajasthan",
        "bio": "Part table tennis prodigy, part professional food critic. His backhand is so sharp it once sliced a roti in half. Medically certified to be 40% ghee by body weight.",
        "photo_url": None,
        "jersey_number": 3,
        "special_move": "The Churma Smash",
        "weakness": "Loses focus when someone mentions Udaipur ki kachori",
        "battle_cry": "MAARO SHUTTLE!",
    },
    {
        "name": "Player 4",
        "nickname": "Kota Ka Rocket",
        "title": "The Speed Demon of Society Lane",
        "from_city": "Kota, Rajasthan",
        "bio": "Spent years studying in Kota, never cleared JEE, but absolutely cleared all 15 rounds of the society track in record time. What IIT lost, Baati Bhawan Olympics gained.",
        "photo_url": None,
        "jersey_number": 4,
        "special_move": "The JEE Drop (sudden burst of speed)",
        "weakness": "Panics when someone asks 'kitne marks aaye?'",
        "battle_cry": "RANK NAHI, TROPHY CHAHIYE!",
    },
    {
        "name": "Player 5",
        "nickname": "Bikaner Blaster",
        "title": "The Bikaneri Bhujia of Badminton",
        "from_city": "Bikaner, Rajasthan",
        "bio": "Light as Bikaneri bhujia, sharp as a papad. This badminton maestro learned footwork by dodging camel traffic at the Bikaner fair. Arrives to every match 45 minutes late but still wins somehow.",
        "photo_url": None,
        "jersey_number": 5,
        "special_move": "The Bhujia Drop Shot",
        "weakness": "Cannot be within 100m of a bhujia shop during a match",
        "battle_cry": "PAPAD TODENGE!",
    },
    {
        "name": "Player 6",
        "nickname": "Shekhawati Shakhsiyat",
        "title": "The Chess Grandmaster of Ghee Lane",
        "from_city": "Shekhawati, Rajasthan",
        "bio": "A chess genius who calculates 47 moves ahead while simultaneously calculating how many rotis are left. Once played an entire chess match blindfolded, which was impressive until we realized he'd eaten the bishops.",
        "photo_url": None,
        "jersey_number": 6,
        "special_move": "The Rajput Gambit",
        "weakness": "Overthinks every move, has once spent 40 mins deciding opening move",
        "battle_cry": "SHATRANJ MERA HAQ HAI!",
    },
    {
        "name": "Player 7",
        "nickname": "Pushkar Powerhouse",
        "title": "The Camel Jockey of Go-Karts",
        "from_city": "Pushkar, Rajasthan",
        "bio": "Having grown up navigating the narrow lanes of Pushkar on a Royal Enfield, handling a go-kart feels like a toy. Blessed by the Brahma Temple for sporting excellence. 100% organic, no performance-enhancing dal involved.",
        "photo_url": None,
        "jersey_number": 7,
        "special_move": "The Brahma Boost",
        "weakness": "Stops to offer prayers mid-race",
        "battle_cry": "PUSHKAR SE POWER AATA HAI!",
    },
    {
        "name": "Player 8",
        "nickname": "Ajmer Ace",
        "title": "The Pool Shark of Baati Bhawan",
        "from_city": "Ajmer, Rajasthan",
        "bio": "What happens when a person has too much dargah ki shanti and not enough chill? This pool legend. Approaches every pool game with the calm of a Sufi saint and the aggression of someone who just missed dinner.",
        "photo_url": None,
        "jersey_number": 8,
        "special_move": "The Dargah Draw",
        "weakness": "Goes into a meditative trance after potting 3 balls in a row",
        "battle_cry": "SUFI POWER, POOL TOWER!",
    },
    {
        "name": "Player 9",
        "nickname": "Barmer Bahubali",
        "title": "The Iron Man of Flat Competitions",
        "from_city": "Barmer, Rajasthan",
        "bio": "From the desert where men are forged in 47-degree heat and cooled only by lassi. Barmer Bahubali has the endurance of a camel and the appetite of three. Finishing last is not an option. Finishing food, however, is mandatory.",
        "photo_url": None,
        "jersey_number": 9,
        "special_move": "The Desert Storm",
        "weakness": "Gets emotional when it rains, stares at the sky for minutes",
        "battle_cry": "DESERT MEIN DARTE NAHI!",
    },
    {
        "name": "Player 10",
        "nickname": "Jaisalmer Jaadugar",
        "title": "The Golden Fort of Table Tennis",
        "from_city": "Jaisalmer, Rajasthan",
        "bio": "Built from golden sandstone dreams and an unhealthy obsession with table tennis. This wizard has a serve so mysterious that even he doesn't know where it goes. Like Jaisalmer's fort, impossible to conquer. Like Jaisalmer in June, impossible to handle.",
        "photo_url": None,
        "jersey_number": 10,
        "special_move": "The Golden Fort Serve",
        "weakness": "Distracted by any golden-colored object mid-game",
        "battle_cry": "SONAR QUILA ZINDABAD!",
    },
]

hashed = pwd_context.hash(DEFAULT_PASSWORD)
for p in players:
    p["password_hash"] = hashed
    db.add(models.Player(**p))
db.commit()

# ── Events ───────────────────────────────────────────────────────────────────
events = [
    {
        "name": "Table Tennis",
        "slug": "table-tennis",
        "description": "The most intense 2.74m battlefield known to mankind. Sweat, smash, and survive. May the fastest wrist win.",
        "sport_type": "Indoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Evening",
        "venue": "Baati Bhawan Indoor Arena (Living Room)",
        "status": "upcoming",
        "max_points": 10,
        "icon": "🏓",
    },
    {
        "name": "Badminton",
        "slug": "badminton",
        "description": "No AC, no excuses. The shuttlecock does not care about your sweat. Played under the open sky because we believe in suffering together.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Morning",
        "venue": "Society Badminton Court",
        "status": "upcoming",
        "max_points": 10,
        "icon": "🏸",
    },
    {
        "name": "Chess",
        "slug": "chess",
        "description": "The Shatranj of Shame. 64 squares, infinite regret. Think before you move. Then think again. Then cry.",
        "sport_type": "Indoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Afternoon",
        "venue": "Baati Bhawan Strategy Room (Dining Table)",
        "status": "upcoming",
        "max_points": 10,
        "icon": "♟️",
    },
    {
        "name": "Go-Karting",
        "slug": "go-karting",
        "description": "The Fast & The Furious: Rajasthan Drift Edition. Zero to hero. Hero to zero. Round and round until someone forgets to brake.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Weekend",
        "venue": "Go-Karting Track (TBD)",
        "status": "upcoming",
        "max_points": 15,
        "icon": "🏎️",
    },
    {
        "name": "Society Race — 1 Round",
        "slug": "society-race-1",
        "description": "One round of the society. Should be easy. It isn't. Sponsored by regret and that extra serving of dal baati you just had.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Morning",
        "venue": "Society Track",
        "status": "upcoming",
        "max_points": 5,
        "icon": "🏃",
    },
    {
        "name": "Society Race — 5 Rounds",
        "slug": "society-race-5",
        "description": "Five rounds. At some point you will question your life choices. We support you questioning them while still running.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Morning",
        "venue": "Society Track",
        "status": "upcoming",
        "max_points": 8,
        "icon": "🏃",
    },
    {
        "name": "Society Race — 15 Rounds",
        "slug": "society-race-15",
        "description": "The ultimate test of Rajput endurance. 15 rounds. By round 8 you will have achieved nirvana OR called your mom crying. Both acceptable.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Morning",
        "venue": "Society Track",
        "status": "upcoming",
        "max_points": 12,
        "icon": "🏃",
    },
    {
        "name": "Pool Race — 1 Round",
        "slug": "pool-race-1",
        "description": "Touch water, survive, get out. This is not a swimming competition, it's a survival instinct test.",
        "sport_type": "Aquatic",
        "scheduled_date": "TBD",
        "scheduled_time": "Afternoon",
        "venue": "Society Pool",
        "status": "upcoming",
        "max_points": 5,
        "icon": "🏊",
    },
    {
        "name": "Pool Race — 2 Rounds",
        "slug": "pool-race-2",
        "description": "Back and forth. Like our relationship with healthy food choices. Two lengths of the pool, one length of dignity.",
        "sport_type": "Aquatic",
        "scheduled_date": "TBD",
        "scheduled_time": "Afternoon",
        "venue": "Society Pool",
        "status": "upcoming",
        "max_points": 7,
        "icon": "🏊",
    },
    {
        "name": "Pool Race — 5 Rounds",
        "slug": "pool-race-5",
        "description": "Five rounds of pure chlorine-flavored glory. By the end, you won't know if you're swimming or if the pool is swimming around you.",
        "sport_type": "Aquatic",
        "scheduled_date": "TBD",
        "scheduled_time": "Afternoon",
        "venue": "Society Pool",
        "status": "upcoming",
        "max_points": 10,
        "icon": "🏊",
    },
    {
        "name": "Poker",
        "slug": "poker",
        "description": "The Shatranj of the casino world. No skill involved, obviously. Just pure fate, bluffing, and the ability to keep a straight face after someone mentions your last race time. All in? Always. On second servings? Definitely.",
        "sport_type": "Indoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Night",
        "venue": "Baati Bhawan Card Room (Coffee Table)",
        "status": "upcoming",
        "max_points": 12,
        "icon": "🃏",
    },
    {
        "name": "Bowling",
        "slug": "bowling",
        "description": "Ten pins. One ball. Infinite ways to embarrass yourself. Bowling at Baati Bhawan is less about strikes and more about the commentary from the bench. The gutter is not failure — it is a shortcut.",
        "sport_type": "Outdoor",
        "scheduled_date": "TBD",
        "scheduled_time": "Evening",
        "venue": "Bowling Alley (TBD)",
        "status": "upcoming",
        "max_points": 10,
        "icon": "🎳",
    },
]

for e in events:
    db.add(models.Event(**e))
db.commit()

# ── Rules ────────────────────────────────────────────────────────────────────
rules = [
    {
        "rule_number": 1,
        "title": "Disrespecting Ghee is a crime punishable by immediate disqualification.",
        "description": "Ghee is the sacred oil that powers all of Rajasthan. To question its quantity, quality, or necessity is to question Rajasthan itself. You will be shamed in front of your ancestors.",
        "penalty": "Disqualification + mandatory 5-minute ghee appreciation meditation",
    },
    {
        "rule_number": 2,
        "title": "Calling a Burp anything other than a 'Sound of Appreciation' is strictly forbidden.",
        "description": "A burp after a meal is the highest compliment a diner can give to the chef. It is music. It is culture. It is Rajasthan. Anyone who says 'excuse me' after burping will be looked at with suspicion.",
        "penalty": "Public shaming + must deliver a 2-minute speech on why burping is glorious",
    },
    {
        "rule_number": 3,
        "title": "Leftover food automatically becomes 'Royal Breakfast' the next morning.",
        "description": "Food waste is not just immoral, it's illegal in Baati Bhawan jurisdiction. Last night's baati is today's breakfast revolution. Mata ji would be proud.",
        "penalty": "The waster must finish said leftovers OR write a 500-word apology to the dal",
    },
    {
        "rule_number": 4,
        "title": "Pre-match trash talk must be delivered exclusively in Hinglish.",
        "description": "Pure English trash talk lacks masala. Pure Hindi lacks reach. Hinglish is the perfect blend, like chai-pani but for intimidation. 'Tu toh finished hai, bhai' hits differently than any other language.",
        "penalty": "Forced to speak like a 1990s Bollywood villain for the rest of the day",
    },
    {
        "rule_number": 5,
        "title": "The winner of each event must do a victory lap of the flat shouting their achievement.",
        "description": "Glory is not glory until it is announced. The flat must know. The neighbors must know. The guy who delivers chai must know. This is non-negotiable.",
        "penalty": "Victory is null and void without the victory lap. No exceptions.",
    },
    {
        "rule_number": 6,
        "title": "No sport can begin before a proper chai break has been had.",
        "description": "We are not animals. We are champions. And champions drink chai before competition. This rule protects against pre-match dehydration and also because we just like chai.",
        "penalty": "Match delayed until chai is procured. The procurer of chai gets 1 bonus point.",
    },
    {
        "rule_number": 7,
        "title": "Anyone caught using Google to cheat at Chess will be banned from dal for 24 hours.",
        "description": "This is a game of mind, not a game of internet connection. Your brain, however undersized, is the only permitted computing device. Stockfish is not a Rajput warrior and has no place here.",
        "penalty": "24-hour dal ban + must confess the sin to the Chess board out loud",
    },
    {
        "rule_number": 8,
        "title": "All disputes must be settled by a paper, scissors, stone tournament. Best of 3.",
        "description": "Arguments are noise. Paper-scissors-stone is justice. The results are final, binding, and more reliable than any court of law. Appeals are not accepted. Your fate is in your hand gestures.",
        "penalty": "Continued dispute results in the disputer making chai for everyone",
    },
    {
        "rule_number": 9,
        "title": "Race participants must complete a post-race 'Gratitude Burp' in honor of the track.",
        "description": "The society track gives us its lanes, its air, its vibes. We give it back appreciation in the only language Baati Bhawan understands. See Rule 2.",
        "penalty": "Cannot be registered for the next race until gratitude is expressed",
    },
    {
        "rule_number": 10,
        "title": "The official currency of Baati Bhawan Olympics is 'Ghee Points'. Gold = Ghee.",
        "description": "Medals are for people with budgets. Here, the winner of each event earns Ghee Points on the leaderboard. At the end of Olympics, the champion earns the title 'Maha Ghee Warrior' and gets to decide the dinner menu for one week.",
        "penalty": "Refusing this title is the greatest insult to the Baati Bhawan constitution.",
    },
]

for r in rules:
    db.add(models.Rule(**r))
db.commit()

db.close()
print("✅ Database seeded! Jai Baati Bhawan!")
print(f"   Players: {len(players)}")
print(f"   Events: {len(events)}")
print(f"   Default password for all players: {DEFAULT_PASSWORD}")
print(f"   Rules: {len(rules)}")
