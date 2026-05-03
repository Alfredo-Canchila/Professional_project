"""
Management command: seed_a2_content
Populates the database with the full A2 English level content:
  - 3 Units
  - 5 Lessons per unit
  - 5 Exercises per lesson (FILL_GAPS and REORDER mix)
  - Rich lesson_body: grammar description + examples + tips
"""

from django.core.management.base import BaseCommand
from apps.learning.models import Course, Level, Unit, Lesson, Exercise, FinalExam, ExamQuestion


# ─────────────────────────────────────────────
# CONTENT DATA
# ─────────────────────────────────────────────

UNITS_DATA = [
    # ──────────────────────── UNIT 1 ────────────────────────
    {
        "title": "Unit 1: The Past & Making Comparisons",
        "order": 1,
        "lessons": [
            {
                "title": "Past Simple — Regular Verbs",
                "order": 1,
                "content_type": "TEXT",
                "lesson_body": """## Past Simple — Regular Verbs

### Grammar Overview
The Past Simple tense describes **completed actions** in the past. For regular verbs, we add **-ed** to the base form.

**Structure:**
- ✅ Positive: Subject + verb-ed
- ❌ Negative: Subject + did not (didn't) + base verb
- ❓ Question: Did + subject + base verb?

### Formation Rules
| Rule | Example |
|------|---------|
| Most verbs → add -ed | work → worked, play → played |
| Verb ends in -e → add -d | live → lived, dance → danced |
| Verb ends in consonant + y → change y to i + -ed | study → studied, try → tried |
| Short verb (CVC) → double last consonant + -ed | stop → stopped, plan → planned |

### Examples
- ✅ "She **worked** at a school last year."
- ✅ "They **played** football yesterday."
- ❌ "I **didn't watch** TV last night."
- ❓ "**Did** you **visit** your family last weekend?"

### Common Time Expressions
**yesterday, last night, last week, last year, in 2020, ago, when I was young**

### 💡 Pro Tips
1. The verb **to be** is irregular: was / were (not *be-d).
2. Questions and negatives always use **did** + base verb — never add -ed again!
3. "Did you studied?" ❌ → "Did you study?" ✅
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Fill in the gap with the Past Simple form of the verb in parentheses.",
                        "content": {"text": "She ___ (study) English for two hours yesterday.", "options": ["studied", "studyed", "studies", "study"]},
                        "correct_answer": "studied",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete the sentence with the correct Past Simple form.",
                        "content": {"text": "They ___ (not / watch) the movie last night.", "options": ["didn't watch", "didn't watched", "don't watch", "not watched"]},
                        "correct_answer": "didn't watch",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Put the words in the correct order to form a Past Simple question.",
                        "content": {"words": ["Did", "you", "visit", "your", "grandmother", "last", "Sunday?"]},
                        "correct_answer": "Did you visit your grandmother last Sunday?",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct Past Simple form.",
                        "content": {"text": "He ___ (stop) the car and got out.", "options": ["stopped", "stoped", "stop", "stops"]},
                        "correct_answer": "stopped",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to make a correct negative Past Simple sentence.",
                        "content": {"words": ["I", "didn't", "play", "football", "yesterday."]},
                        "correct_answer": "I didn't play football yesterday.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Past Simple — Irregular Verbs",
                "order": 2,
                "content_type": "TEXT",
                "lesson_body": """## Past Simple — Irregular Verbs

### Grammar Overview
Many of the most common English verbs are **irregular** — they don't follow the -ed rule. You must memorize their past forms.

**Structure is the same as regular verbs:**
- ✅ Positive: Subject + irregular past form
- ❌ Negative: Subject + **didn't** + **base verb** (NOT the irregular form!)
- ❓ Question: **Did** + subject + **base verb**?

### Key Irregular Verbs
| Base | Past | Base | Past |
|------|------|------|------|
| go | went | come | came |
| see | saw | eat | ate |
| have | had | make | made |
| buy | bought | bring | brought |
| take | took | give | gave |
| say | said | know | knew |
| find | found | lose | lost |
| write | wrote | read | read |
| sleep | slept | meet | met |

### Examples
- ✅ "I **went** to the market and **bought** some apples."
- ✅ "She **wrote** a letter to her friend."
- ❌ "He **didn't go** to school." (NOT *didn't went)
- ❓ "**Did** they **find** the keys?"

### 💡 Pro Tips
1. **Negatives and questions always use the base form** after 'did/didn't'.
2. The verb 'read' looks the same in present and past but is pronounced differently: /riːd/ → /rɛd/.
3. Make flashcards! There's no shortcut — irregular verbs need repeated practice.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct irregular past form.",
                        "content": {"text": "We ___ (go) to the beach last summer.", "options": ["went", "goed", "go", "gone"]},
                        "correct_answer": "went",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete the negative sentence correctly.",
                        "content": {"text": "She ___ (not / come) to the party.", "options": ["didn't come", "didn't came", "not come", "didn't comes"]},
                        "correct_answer": "didn't come",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder the words to make a correct Past Simple sentence.",
                        "content": {"words": ["He", "bought", "a", "new", "phone", "yesterday."]},
                        "correct_answer": "He bought a new phone yesterday.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Fill in with the correct Past Simple form.",
                        "content": {"text": "I ___ (have) a great time at the concert.", "options": ["had", "have", "haved", "has"]},
                        "correct_answer": "had",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a Past Simple question.",
                        "content": {"words": ["Did", "they", "see", "the", "new", "film?"]},
                        "correct_answer": "Did they see the new film?",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Past Continuous",
                "order": 3,
                "content_type": "TEXT",
                "lesson_body": """## Past Continuous

### Grammar Overview
The Past Continuous describes an **action that was in progress** at a specific moment in the past. It is often used to set the scene of a story or to show a **longer action interrupted by a shorter one**.

**Structure:**
- ✅ Positive: Subject + **was/were** + verb-ing
- ❌ Negative: Subject + **wasn't/weren't** + verb-ing
- ❓ Question: **Was/Were** + subject + verb-ing?

### Key Uses
1. **Background action in a story:** "It was raining when I left the house."
2. **Interrupted action (with Past Simple):** "I was cooking dinner when the phone rang."
3. **Parallel actions:** "She was reading while he was watching TV."

### Examples
- ✅ "They **were dancing** when the music stopped."
- ✅ "I **was studying** at 9 PM last night."
- ❌ "He **wasn't sleeping** — he was watching a film."
- ❓ "**Were** you **listening** to me?"

### Past Continuous vs Past Simple
| Past Continuous | Past Simple |
|----------------|-------------|
| Longer, background action | Shorter, interrupting action |
| I was walking home... | ...when it started to rain. |

### 💡 Pro Tips
1. Use **when** with Past Simple and **while** with Past Continuous.
2. Example: "**While** I **was waiting**, she **arrived**." ✅
3. Stative verbs (know, want, believe, love) are NOT normally used in continuous forms.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct Past Continuous form.",
                        "content": {"text": "She ___ (read) a book when I called her.", "options": ["was reading", "were reading", "is reading", "read"]},
                        "correct_answer": "was reading",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form to complete the sentence.",
                        "content": {"text": "They ___ (not / sleep) - they were playing video games.", "options": ["weren't sleeping", "wasn't sleeping", "didn't sleeping", "not sleeping"]},
                        "correct_answer": "weren't sleeping",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder these words to make a Past Continuous sentence.",
                        "content": {"words": ["I", "was", "studying", "when", "you", "arrived."]},
                        "correct_answer": "I was studying when you arrived.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Select the correct conjunction.",
                        "content": {"text": "___ I was cooking, my sister was setting the table.", "options": ["While", "When", "Because", "Although"]},
                        "correct_answer": "While",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a Past Continuous question.",
                        "content": {"words": ["Were", "they", "playing", "football", "at", "5 PM?"]},
                        "correct_answer": "Were they playing football at 5 PM?",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Comparatives",
                "order": 4,
                "content_type": "TEXT",
                "lesson_body": """## Comparatives

### Grammar Overview
We use **comparatives** to compare two things, people, or places. The structure depends on the number of syllables in the adjective.

**Structures:**
- Short adjectives (1 syllable): adjective + **-er** + **than**
- Long adjectives (2+ syllables): **more** + adjective + **than**
- Irregular: good → **better**, bad → **worse**, far → **further/farther**

### Formation Rules
| Adjective | Comparative | Example |
|-----------|-------------|---------|
| tall | taller than | He is taller than his brother. |
| big | bigger than | This box is bigger than that one. |
| happy | happier than | She is happier than before. |
| expensive | more expensive than | This phone is more expensive than mine. |
| good | better than | Your English is better than last year! |
| bad | worse than | My cold is worse than yesterday. |

### Examples
- "London is **bigger than** Edinburgh."
- "Biology is **more difficult than** Maths for me."
- "This restaurant is **better than** the one on Main Street."
- "A car is **faster than** a bicycle."

### 💡 Pro Tips
1. **Than**, not 'then': "She is taller **than** me." ✅
2. Double the final consonant for short adjectives ending in CVC: big → bi**gg**er, hot → ho**tt**er.
3. Add **much** to make the comparison stronger: "This is **much** more interesting."
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct comparative form.",
                        "content": {"text": "A bus is ___ than a bicycle.", "options": ["faster", "more fast", "fast", "fastest"]},
                        "correct_answer": "faster",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete the sentence with the correct comparative.",
                        "content": {"text": "This hotel is ___ than the one we stayed in last year.", "options": ["more comfortable", "comfortabler", "comfortable", "most comfortable"]},
                        "correct_answer": "more comfortable",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Put the words in order to form a correct comparative sentence.",
                        "content": {"words": ["My", "sister", "is", "taller", "than", "me."]},
                        "correct_answer": "My sister is taller than me.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct irregular comparative.",
                        "content": {"text": "The weather today is ___ than yesterday.", "options": ["worse", "more bad", "badder", "worst"]},
                        "correct_answer": "worse",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to make a comparative sentence.",
                        "content": {"words": ["English", "is", "more", "interesting", "than", "I", "thought."]},
                        "correct_answer": "English is more interesting than I thought.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Superlatives",
                "order": 5,
                "content_type": "TEXT",
                "lesson_body": """## Superlatives

### Grammar Overview
We use **superlatives** to identify the extreme quality of one thing within a group of three or more.

**Structures:**
- Short adjectives (1 syllable): **the** + adjective + **-est**
- Long adjectives (2+ syllables): **the most** + adjective
- Irregular: good → **the best**, bad → **the worst**, far → **the furthest/farthest**

### Formation Rules
| Adjective | Superlative | Example |
|-----------|-------------|---------|
| tall | the tallest | She is the tallest student in class. |
| big | the biggest | It's the biggest building in the city. |
| happy | the happiest | This is the happiest day of my life! |
| expensive | the most expensive | That's the most expensive car I've seen. |
| good | the best | That was the best meal I've ever had. |
| bad | the worst | It was the worst film of the year. |

### Examples
- "The Amazon is **the longest** river in the world."
- "That was **the most boring** film I've ever seen."
- "Mount Everest is **the highest** mountain on Earth."
- "She is **the best** player on the team."

### Comparatives vs Superlatives
| Comparative (2 things) | Superlative (3+ things) |
|------------------------|------------------------|
| London is bigger than Paris. | London is the biggest city in the UK. |
| This is more expensive than that. | This is the most expensive item here. |

### 💡 Pro Tips
1. Always use **the** before a superlative.
2. In/of: "She is the tallest **in** the class." / "He is the best **of** all players."
3. Don't confuse 'more' (comparative) with 'most' (superlative)!
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct superlative form.",
                        "content": {"text": "The Nile is ___ river in the world.", "options": ["the longest", "the most long", "longer", "longest"]},
                        "correct_answer": "the longest",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete with the correct superlative.",
                        "content": {"text": "That was ___ meal I've ever had!", "options": ["the most delicious", "the deliciouser", "more delicious", "most delicious"]},
                        "correct_answer": "the most delicious",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to make a correct superlative sentence.",
                        "content": {"words": ["She", "is", "the", "best", "student", "in", "the", "class."]},
                        "correct_answer": "She is the best student in the class.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose between comparative or superlative.",
                        "content": {"text": "Of the three brothers, Tom is ___.", "options": ["the tallest", "taller", "more tall", "tallest"]},
                        "correct_answer": "the tallest",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a superlative sentence.",
                        "content": {"words": ["This", "is", "the", "most", "expensive", "phone", "in", "the", "shop."]},
                        "correct_answer": "This is the most expensive phone in the shop.",
                        "order": 5
                    },
                ]
            },
        ],
        "exam": {
            "title": "Unit 1 Final Exam: Past & Comparisons",
            "required_score": 70,
            "questions": [
                {"text": "Which is the correct Past Simple of 'go'?", "question_type": "MULTIPLE_CHOICE", "options": ["went", "goed", "going", "gone"], "correct_answer": "went", "points": 20},
                {"text": "Complete: 'She ___ (not/come) to the party last night.'", "question_type": "MULTIPLE_CHOICE", "options": ["didn't come", "didn't came", "not came", "wasn't come"], "correct_answer": "didn't come", "points": 20},
                {"text": "Choose the correct comparative: 'A plane is ___ than a train.'", "question_type": "MULTIPLE_CHOICE", "options": ["faster", "more fast", "fastest", "fast"], "correct_answer": "faster", "points": 20},
                {"text": "Which sentence uses Past Continuous correctly?", "question_type": "MULTIPLE_CHOICE", "options": ["I was reading when she called.", "I was read when she called.", "I reading when she called.", "I readed when she called."], "correct_answer": "I was reading when she called.", "points": 20},
                {"text": "Supply the superlative: 'It was ___ (bad) film of the year.'", "question_type": "MULTIPLE_CHOICE", "options": ["the worst", "the baddest", "worse", "most bad"], "correct_answer": "the worst", "points": 20},
            ]
        }
    },

    # ──────────────────────── UNIT 2 ────────────────────────
    {
        "title": "Unit 2: Future, Modals & Quantities",
        "order": 2,
        "lessons": [
            {
                "title": "Future Forms — Going to vs Will",
                "order": 1,
                "content_type": "TEXT",
                "lesson_body": """## Future Forms: Going to vs Will

### Grammar Overview
English has two main ways to talk about the future. Choosing the right one depends on whether you have a **plan** or are making a **spontaneous decision/prediction**.

### Going to — Plans & Intentions
Use **be + going to + base verb** for:
- Fixed plans and intentions already decided
- Predictions based on present evidence

**Structure:** Subject + am/is/are + going to + verb

### Will — Spontaneous Decisions & Predictions
Use **will + base verb** for:
- Spontaneous decisions made at the moment of speaking
- Predictions based on opinion (not evidence)
- Promises and offers

**Structure:** Subject + will ('ll) + verb

### Side-by-Side Examples
| Going to (planned) | Will (spontaneous) |
|-------------------|-------------------|
| "I'm going to study medicine." (already decided) | "I'll help you with that!" (decided now) |
| "Look at those clouds — it's going to rain." (evidence) | "I think it will rain this weekend." (opinion) |
| "We're going to visit Paris in July." | "I'll have the pasta, please." |

### 💡 Pro Tips
1. If someone asks "What do you want to drink?" → "I'**ll** have water." (spontaneous)
2. If someone asks "What are your plans for summer?" → "I'**m going to** travel to Spain." (planned)
3. Both can often be used for predictions — context makes the difference.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose 'going to' or 'will' for a spontaneous decision.",
                        "content": {"text": "The phone is ringing. Don't worry, I ___ answer it.", "options": ["'ll", "am going to", "go to", "would"]},
                        "correct_answer": "'ll",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct future form for a fixed plan.",
                        "content": {"text": "We ___ visit our grandparents this Christmas. We already bought the tickets.", "options": ["are going to", "will", "go to", "shall"]},
                        "correct_answer": "are going to",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a 'going to' sentence from these words.",
                        "content": {"words": ["She", "is", "going", "to", "start", "a", "new", "job", "next", "month."]},
                        "correct_answer": "She is going to start a new job next month.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Prediction with evidence — choose the correct form.",
                        "content": {"text": "Look at those dark clouds! It ___ rain.", "options": ["is going to", "will", "would", "is"]},
                        "correct_answer": "is going to",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to make a 'will' promise.",
                        "content": {"words": ["I", "promise", "I", "will", "call", "you", "tomorrow."]},
                        "correct_answer": "I promise I will call you tomorrow.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Modal Verbs — Ability & Permission (Can, Could, Be able to)",
                "order": 2,
                "content_type": "TEXT",
                "lesson_body": """## Modal Verbs: Can, Could & Be able to

### Grammar Overview
These modal verbs express **ability** (what someone is capable of) and **permission** (what someone is allowed to do).

### Can — Present Ability & Permission
- **Ability:** "I **can** swim very well."
- **Permission:** "You **can** use my phone."
- **Structure:** Subject + can + base verb

### Could — Past Ability & Polite Permission
- **Past ability:** "When I was young, I **could** run very fast."
- **Polite request:** "**Could** I borrow your pen?"
- **Structure:** Subject + could + base verb

### Be able to — Formal/Specific Ability
- More formal alternative to 'can'
- Works in all tenses that 'can' cannot
- **Future:** "I **will be able to** help you tomorrow."
- **Perfect:** "She **has been able to** find a solution."

### Permission Examples
| Asking | Granting | Refusing |
|--------|----------|---------|
| Can I open the window? | Yes, you can. | No, you can't. |
| Could I leave early? | Of course! | I'm afraid not. |

### 💡 Pro Tips
1. 'Can' is informal; 'Could' is more polite for requests.
2. 'Could' does NOT mean might/possibility when talking about ability — it specifically refers to past skill.
3. Use **be able to** after other modals: "She might **be able to** come." NOT "She might can come."
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct modal for present ability.",
                        "content": {"text": "She ___ speak three languages fluently.", "options": ["can", "could", "will able", "be able"]},
                        "correct_answer": "can",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete with 'could' for a polite request.",
                        "content": {"text": "___ I use your computer for a moment, please?", "options": ["Could", "Can", "Would", "Should"]},
                        "correct_answer": "Could",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a sentence using 'be able to' in the future.",
                        "content": {"words": ["I", "will", "be", "able", "to", "attend", "the", "meeting", "tomorrow."]},
                        "correct_answer": "I will be able to attend the meeting tomorrow.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form for past ability.",
                        "content": {"text": "When he was five, he ___ read and write.", "options": ["could", "can", "was able", "would"]},
                        "correct_answer": "could",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to form a permission sentence.",
                        "content": {"words": ["You", "can", "leave", "early", "today."]},
                        "correct_answer": "You can leave early today.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Modal Verbs — Advice & Obligation (Should, Must, Have to)",
                "order": 3,
                "content_type": "TEXT",
                "lesson_body": """## Modal Verbs: Should, Must & Have to

### Grammar Overview
These modals express **advice**, **obligation**, and **necessity**.

### Should — Advice & Recommendations
- Expresses what is the right or wise thing to do
- NOT a strong obligation — more like a suggestion
- "You **should** drink more water."
- "We **shouldn't** stay up too late."

### Must — Strong Obligation (Internal)
- Expresses obligation that comes **from the speaker** or internal feeling
- Very strong — it's almost a rule
- "I **must** call my mother today." (I feel it's necessary)
- "You **must** stop smoking." (very strong advice)

### Have to — External Obligation
- Obligation that comes **from outside** (rules, laws, boss)
- "Students **have to** wear their uniforms." (school rule)
- "I **had to** work last Saturday." (past form ✅)
- **Key difference:** Have to has past/future forms; Must does not.

### Comparison Table
| Modal | Meaning | Source |
|-------|---------|--------|
| should | advice | speaker's opinion |
| must | strong obligation | internal/speaker |
| have to | obligation | external rules |
| don't have to | no obligation necessary | — |
| mustn't | prohibition — DON'T do this! | — |

### 💡 Pro Tips
1. **Don't have to** ≠ **mustn't**: "You don't have to wear a tie." (it's optional) vs "You mustn't smoke here." (it's prohibited)
2. 'Must' has no past; use 'had to' instead: "I **had to** leave early."
3. For questions, use 'have to': "Do I **have to** come?" (not *Must I come? — very formal/rare)
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the best modal for this piece of advice.",
                        "content": {"text": "You look tired. You ___ get some rest.", "options": ["should", "must", "have to", "would"]},
                        "correct_answer": "should",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct modal for an external rule/obligation.",
                        "content": {"text": "All passengers ___ show their ID at the gate.", "options": ["have to", "should", "must to", "need"]},
                        "correct_answer": "have to",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a sentence expressing strong prohibition.",
                        "content": {"words": ["You", "mustn't", "use", "your", "phone", "in", "the", "exam."]},
                        "correct_answer": "You mustn't use your phone in the exam.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form for past obligation.",
                        "content": {"text": "I ___ work overtime last Friday.", "options": ["had to", "must", "should", "have to"]},
                        "correct_answer": "had to",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder these words to express 'no obligation'.",
                        "content": {"words": ["You", "don't", "have", "to", "come", "if", "you're", "busy."]},
                        "correct_answer": "You don't have to come if you're busy.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "First Conditional",
                "order": 4,
                "content_type": "TEXT",
                "lesson_body": """## First Conditional

### Grammar Overview
The First Conditional expresses **real and possible situations** and their **future consequences**. This is about things that can actually happen.

**Structure:**
**If + Present Simple, Will + base verb**

The two parts can be reversed:
- "If it rains, we **will** stay home."
- "We **will** stay home **if** it rains." (no comma needed)

### Key Patterns
| If (condition) | Result |
|---------------|--------|
| If you study hard, | you will pass the exam. |
| If it rains tomorrow, | I'll take an umbrella. |
| If she calls, | I'll answer immediately. |
| If we miss the bus, | we'll be late. |

### Variations
- **Unless** = if not: "Unless you hurry, we'll be late." = "If you don't hurry, we'll be late."
- You can use **might** or **can** instead of **will** for less certain results:
  - "If you practice every day, you **might** improve faster."

### 💡 Pro Tips
1. **NEVER** use 'will' in the 'if' clause: "If it **will rain**" ❌ → "If it **rains**" ✅
2. The comma rule: If-clause first → use comma. Main clause first → no comma needed.
3. First Conditional is about **real possibilities** — not dreams or hypothetical situations (that's Second Conditional, which you'll learn in B1!).
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete the First Conditional sentence correctly.",
                        "content": {"text": "If you study every day, you ___ (improve) quickly.", "options": ["will improve", "would improve", "improve", "improved"]},
                        "correct_answer": "will improve",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct verb form for the 'if' clause.",
                        "content": {"text": "If it ___ (rain) tomorrow, we'll cancel the picnic.", "options": ["rains", "will rain", "rained", "is raining"]},
                        "correct_answer": "rains",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a First Conditional sentence.",
                        "content": {"words": ["If", "you", "don't", "hurry,", "you'll", "miss", "the", "bus."]},
                        "correct_answer": "If you don't hurry, you'll miss the bus.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Rewrite using 'unless' — choose the correct option.",
                        "content": {"text": "___ you study, you won't pass the test.", "options": ["Unless", "If", "When", "Although"]},
                        "correct_answer": "Unless",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder with the result clause first.",
                        "content": {"words": ["We'll", "go", "to", "the", "beach", "if", "the", "weather", "is", "good."]},
                        "correct_answer": "We'll go to the beach if the weather is good.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Countable & Uncountable Nouns and Quantifiers",
                "order": 5,
                "content_type": "TEXT",
                "lesson_body": """## Countable & Uncountable Nouns

### Grammar Overview
Nouns in English are either **countable** (you can count them) or **uncountable** (you cannot count individual units).

### Countable Nouns
- Have singular and plural forms
- Can be preceded by a/an or numbers
- Examples: apple → apples, book → books, chair → chairs

### Uncountable Nouns
- No plural form
- Cannot be preceded by a/an or numbers
- Examples: water, rice, money, information, advice, furniture

### Quantifiers at A2 Level
| Quantifier | Used with | Example |
|-----------|-----------|---------|
| a few | countable | I have a few friends. |
| a little | uncountable | Can I have a little sugar? |
| many | countable (questions/negatives) | How many apples do we have? |
| much | uncountable (questions/negatives) | There isn't much rain in summer. |
| plenty of | both | We have plenty of time / apples. |
| a lot of | both | I have a lot of homework / friends. |
| some | both (positive) | I'd like some water / biscuits. |
| any | both (negatives/questions) | Is there any milk? / We don't have any eggs. |

### Examples
- "There is **a little** sugar left." (uncountable ✅)
- "I have **a few** ideas." (countable ✅)
- "We don't have **much** time." (uncountable, negative ✅)
- "**How many** students are in your class?" (countable ✅)

### 💡 Pro Tips
1. A common mistake: "I have **few** money" ❌ → "I have **little** money" ✅ (money is uncountable!)
2. 'Much' in positives sounds formal/unnatural: "I have **a lot of** homework." ✅
3. Some nouns can be both: "Would you like some **cake**?" (uncountable piece) / "We ordered three **cakes**." (whole cakes counted)
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct quantifier.",
                        "content": {"text": "There is only ___ milk left in the fridge.", "options": ["a little", "a few", "many", "any"]},
                        "correct_answer": "a little",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Fill in with the correct quantifier for countable nouns.",
                        "content": {"text": "She has ___ friends in this city — only two or three.", "options": ["a few", "a little", "much", "less"]},
                        "correct_answer": "a few",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Put the words in order to make a correct sentence.",
                        "content": {"words": ["We", "have", "plenty", "of", "time", "before", "the", "train", "leaves."]},
                        "correct_answer": "We have plenty of time before the train leaves.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct question word for countable nouns.",
                        "content": {"text": "___ students are in your English class?", "options": ["How many", "How much", "How few", "How little"]},
                        "correct_answer": "How many",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to make a sentence with 'any' in a negative.",
                        "content": {"words": ["I", "don't", "have", "any", "money", "in", "my", "wallet."]},
                        "correct_answer": "I don't have any money in my wallet.",
                        "order": 5
                    },
                ]
            },
        ],
        "exam": {
            "title": "Unit 2 Final Exam: Future, Modals & Quantities",
            "required_score": 70,
            "questions": [
                {"text": "Which is correct for a spontaneous decision?", "question_type": "MULTIPLE_CHOICE", "options": ["I'll call you back in 5 minutes.", "I'm going to call you back.", "I call you back.", "I would call you back."], "correct_answer": "I'll call you back in 5 minutes.", "points": 20},
                {"text": "Choose the correct modal for advice: 'You ___ eat more vegetables.'", "question_type": "MULTIPLE_CHOICE", "options": ["should", "must to", "have", "will"], "correct_answer": "should", "points": 20},
                {"text": "Complete: 'If it rains, we ___ stay inside.'", "question_type": "MULTIPLE_CHOICE", "options": ["will", "would", "shall", "can"], "correct_answer": "will", "points": 20},
                {"text": "Choose the correct quantifier: 'I have ___ money — only a little.'", "question_type": "MULTIPLE_CHOICE", "options": ["little", "few", "a few", "many"], "correct_answer": "little", "points": 20},
                {"text": "Which sentence uses 'have to' correctly in the past?", "question_type": "MULTIPLE_CHOICE", "options": ["I had to work on Saturday.", "I must work on Saturday.", "I have to worked Saturday.", "I should worked Saturday."], "correct_answer": "I had to work on Saturday.", "points": 20},
            ]
        }
    },

    # ──────────────────────── UNIT 3 ────────────────────────
    {
        "title": "Unit 3: Advanced Expression & Communication",
        "order": 3,
        "lessons": [
            {
                "title": "Present Perfect — Life Experiences",
                "order": 1,
                "content_type": "TEXT",
                "lesson_body": """## Present Perfect — Life Experiences

### Grammar Overview
The Present Perfect connects **the past to the present**. For life experiences, we use it when the **exact time is not specified or not important**.

**Structure:** Subject + **have/has** + past participle

### Key Adverbs
| Adverb | Meaning | Example |
|--------|---------|---------|
| **ever** | at any time (questions) | Have you **ever** visited Japan? |
| **never** | not at any time | I've **never** eaten sushi. |
| **already** | before now (sooner than expected) | She's **already** finished. |
| **yet** | until now (negatives/questions) | I haven't seen it **yet**. |

### Examples
- "I **have visited** Paris three times."
- "**Have** you **ever** tried skydiving?"
- "She **has never** failed an exam."
- "We **have already** booked our tickets."
- "They **haven't arrived** yet."

### Present Perfect vs Past Simple
| Present Perfect | Past Simple |
|----------------|-------------|
| Unspecified time | Specific time given |
| I've seen that film. | I saw it last Friday. |
| Have you ever been to Spain? | Did you go to Spain last year? |

### 💡 Pro Tips
1. **Never** use a specific past time expression with Present Perfect: "I have visited Rome **yesterday**." ❌
2. **'Yet'** goes at the END of the sentence in negatives and questions.
3. **'Already'** usually goes between have/has and the past participle.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct Present Perfect form.",
                        "content": {"text": "She ___ (never / try) sushi before.", "options": ["has never tried", "never tried", "have never tried", "never try"]},
                        "correct_answer": "has never tried",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Select the correct adverb for this question.",
                        "content": {"text": "Have you ___ been to New York?", "options": ["ever", "yet", "already", "never"]},
                        "correct_answer": "ever",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a Present Perfect sentence with 'already'.",
                        "content": {"words": ["They", "have", "already", "finished", "their", "project."]},
                        "correct_answer": "They have already finished their project.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Complete the negative sentence with 'yet'.",
                        "content": {"text": "I haven't seen the new Star Wars film ___.", "options": ["yet", "already", "ever", "just"]},
                        "correct_answer": "yet",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder the words to form a Present Perfect question.",
                        "content": {"words": ["Have", "you", "ever", "eaten", "at", "a", "five-star", "restaurant?"]},
                        "correct_answer": "Have you ever eaten at a five-star restaurant?",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Adverbs of Manner & Frequency",
                "order": 2,
                "content_type": "TEXT",
                "lesson_body": """## Adverbs of Manner & Frequency

### Grammar Overview
Adverbs modify verbs, adjectives or other adverbs. They tell us **how** (manner) or **how often** (frequency) something happens.

### Adverbs of Manner
Describe **how** an action is performed. Most are formed by adding **-ly** to an adjective.
| Adjective | Adverb | Example |
|-----------|--------|---------|
| quick | quickly | She runs quickly. |
| careful | carefully | He drives carefully. |
| loud | loudly | Please don't speak so loudly. |
| fluent | fluently | She speaks English fluently. |
| hard | hard (irregular) | He works very hard. |
| good | well (irregular) | She sings well. |

**Position:** usually after the main verb or object → "She plays the piano **beautifully**."

### Adverbs of Frequency
Describe **how often** an action happens.
| Adverb | % | Example |
|--------|---|---------|
| always | 100% | I always brush my teeth. |
| usually | ~80% | She usually takes the bus. |
| often | ~60% | They often eat out. |
| sometimes | ~40% | He sometimes watches TV. |
| rarely / seldom | ~20% | I rarely eat fast food. |
| never | 0% | She never drinks coffee. |
| twice a week / month | specific | I go to the gym twice a week. |

**Position:** usually **before** the main verb but **after** be: "She **is always** on time." / "I **usually** study in the morning."

### 💡 Pro Tips
1. 'Hard' and 'hardly' are different! "He works **hard**." (a lot) ≠ "He **hardly** works." (almost not at all)
2. 'Good' is an adjective → use **well** as the adverb: "She did **well** on the test."
3. "How often do you...?" is the standard question to ask about frequency.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct adverb of manner.",
                        "content": {"text": "She speaks French very ___.", "options": ["fluently", "fluent", "fluently good", "well-fluent"]},
                        "correct_answer": "fluently",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct frequency adverb.",
                        "content": {"text": "I ___ go to the gym — maybe two or three times a week.", "options": ["often", "never", "always", "seldom"]},
                        "correct_answer": "often",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Place the adverb of frequency in the correct position.",
                        "content": {"words": ["She", "is", "always", "on", "time", "for", "class."]},
                        "correct_answer": "She is always on time for class.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the irregular adverb of manner.",
                        "content": {"text": "He played ___ in yesterday's match.", "options": ["well", "good", "goodly", "greatly"]},
                        "correct_answer": "well",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a sentence with a specific frequency expression.",
                        "content": {"words": ["I", "visit", "my", "grandmother", "twice", "a", "month."]},
                        "correct_answer": "I visit my grandmother twice a month.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Gerunds and Infinitives",
                "order": 3,
                "content_type": "TEXT",
                "lesson_body": """## Gerunds and Infinitives

### Grammar Overview
After certain verbs, we use the **gerund** (verb + -ing) or the **infinitive** (to + base verb). Knowing which to use is key to sounding natural in English.

### Verbs followed by Gerund (-ing)
These verbs are followed by verb + -ing:
**enjoy, finish, avoid, keep, mind, suggest, love, hate, like, consider, miss, practise**

Examples:
- "I **enjoy swimming** in the sea."
- "She **finished reading** the book."
- "Do you **mind helping** me?"
- "He **keeps making** the same mistake."

### Verbs followed by Infinitive (to + verb)
These verbs are followed by to + verb:
**want, hope, decide, plan, promise, forget, need, learn, agree, offer, refuse, expect**

Examples:
- "I **want to travel** to Colombia."
- "She **decided to study** medicine."
- "He **promised to call** later."
- "We **hope to see** you soon."

### Verbs that can take BOTH (with different meanings!)
| Verb | + Gerund | + Infinitive |
|------|---------|-------------|
| remember | "I remember meeting her." (past memory) | "Remember to lock the door." (don't forget future action) |
| stop | "She stopped smoking." (quit) | "She stopped to smoke." (paused in order to smoke) |
| try | "Try adding more salt." (experiment) | "Try to finish early." (attempt) |

### 💡 Pro Tips
1. After prepositions, always use the gerund: "I'm good **at cooking**." / "She's interested **in learning**."
2. After 'would like', 'would love', use infinitive: "I **would like to go**."
3. 'Like, love, hate' can take both, especially in general preferences: "I love swimming." / "I love to swim."
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form after 'enjoy'.",
                        "content": {"text": "I enjoy ___ (listen) to music while I study.", "options": ["listening", "to listen", "listen", "listened"]},
                        "correct_answer": "listening",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form after 'want'.",
                        "content": {"text": "She wants ___ (visit) her family next summer.", "options": ["to visit", "visiting", "visit", "visited"]},
                        "correct_answer": "to visit",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a sentence with a gerund after 'avoid'.",
                        "content": {"words": ["You", "should", "avoid", "eating", "too", "much", "sugar."]},
                        "correct_answer": "You should avoid eating too much sugar.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct form after the preposition 'at'.",
                        "content": {"text": "She is very good at ___ (speak) in public.", "options": ["speaking", "to speak", "speak", "spoken"]},
                        "correct_answer": "speaking",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to form an infinitive sentence.",
                        "content": {"words": ["He", "decided", "to", "quit", "his", "job", "and", "travel."]},
                        "correct_answer": "He decided to quit his job and travel.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Prepositions of Movement & Direction",
                "order": 4,
                "content_type": "TEXT",
                "lesson_body": """## Prepositions of Movement & Direction

### Grammar Overview
Prepositions of movement describe **how someone or something moves** from one place to another. They are essential for giving directions and narrating journeys.

### Key Prepositions
| Preposition | Meaning | Example |
|------------|---------|---------|
| **into** | entering a space | She walked **into** the room. |
| **out of** | exiting a space | He got **out of** the car. |
| **onto** | movement to a surface | The cat jumped **onto** the table. |
| **off** | movement away from a surface | She got **off** the bus at the corner. |
| **through** | from one side to the other | We drove **through** the tunnel. |
| **across** | from one side to the other (flat) | He walked **across** the bridge. |
| **along** | following a path | We walked **along** the river. |
| **past** | going beyond | Turn left after you go **past** the bank. |
| **towards** | in the direction of | She was walking **towards** the station. |
| **away from** | in the opposite direction | The dog ran **away from** the noise. |
| **around** | circling something | The children ran **around** the park. |
| **over** | above and across | The bird flew **over** the house. |
| **under** | beneath and across | We went **under** the bridge. |

### Giving Directions — Useful Phrases
- "Go **straight** ahead."
- "Turn **left/right** at the traffic lights."
- "Go **past** the supermarket."
- "It's **on the left/right**."
- "Cross **over** the bridge."

### 💡 Pro Tips
1. **Into** vs **in**: "She walked **into** the building." (movement) vs "She is **in** the building." (location)
2. **Onto** vs **on**: "Jump **onto** the chair." (movement) vs "Sit **on** the chair." (static)
3. Transport verbs: get **into** a car/taxi, get **on** a bus/train/plane — different prepositions!
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct preposition of movement.",
                        "content": {"text": "She walked ___ the room and closed the door.", "options": ["into", "in", "onto", "about"]},
                        "correct_answer": "into",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct preposition for this journey description.",
                        "content": {"text": "We drove ___ the long tunnel to get to the other side of the mountain.", "options": ["through", "across", "along", "over"]},
                        "correct_answer": "through",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to form a direction sentence.",
                        "content": {"words": ["Go", "past", "the", "bank", "and", "turn", "left."]},
                        "correct_answer": "Go past the bank and turn left.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Select the correct preposition for 'getting on' transport.",
                        "content": {"text": "She got ___ the bus at the main station.", "options": ["on", "into", "over", "across"]},
                        "correct_answer": "on",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Build a directions sentence.",
                        "content": {"words": ["Walk", "along", "the", "river", "until", "you", "reach", "the", "bridge."]},
                        "correct_answer": "Walk along the river until you reach the bridge.",
                        "order": 5
                    },
                ]
            },
            {
                "title": "Basic Passive Voice (Present & Past)",
                "order": 5,
                "content_type": "TEXT",
                "lesson_body": """## Basic Passive Voice

### Grammar Overview
The **Passive Voice** shifts the focus from the **doer** (agent) of the action to the **object** (recipient) of the action. It is commonly used when:
1. The agent is **unknown**: "My wallet was stolen."
2. The agent is **obvious**: "The criminal was arrested." (by police — obvious)
3. The agent is **unimportant**: "English is taught in this school."

### Structure
**Active:** Subject + verb + object
**Passive:** Object (becomes subject) + **be** + past participle + (by + agent)

### Present Passive
**am/is/are + past participle**
- Active: "They clean the offices every day."
- Passive: "The offices **are cleaned** every day."

### Past Passive
**was/were + past participle**
- Active: "They built this bridge in 1920."
- Passive: "This bridge **was built** in 1920."

### More Examples
| Active | Passive |
|--------|---------|
| Shakespeare wrote 'Hamlet'. | 'Hamlet' was written by Shakespeare. |
| They speak Spanish in Mexico. | Spanish is spoken in Mexico. |
| Someone stole my bike! | My bike was stolen! |
| They are repairing the road. | The road is being repaired. |

### 💡 Pro Tips
1. Use **by + agent** only when the agent is important or surprising: "The painting was created **by Picasso**."
2. Past participle can be tricky — many are irregular! (written, built, made, spoken, stolen)
3. If you're not sure, remember: **be + past participle** is always the passive formula.
""",
                "exercises": [
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct Present Passive form.",
                        "content": {"text": "English ___ in many countries around the world.", "options": ["is spoken", "speaks", "is speaking", "was spoken"]},
                        "correct_answer": "is spoken",
                        "order": 1
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Choose the correct Past Passive form.",
                        "content": {"text": "This cathedral ___ in the 15th century.", "options": ["was built", "is built", "built", "were built"]},
                        "correct_answer": "was built",
                        "order": 2
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to form a Present Passive sentence.",
                        "content": {"words": ["The", "offices", "are", "cleaned", "every", "morning."]},
                        "correct_answer": "The offices are cleaned every morning.",
                        "order": 3
                    },
                    {
                        "exercise_type": "FILL_GAPS",
                        "instruction": "Transform the active sentence — choose the correct passive.",
                        "content": {"text": "Someone stole my wallet. → My wallet ___.", "options": ["was stolen", "is stolen", "were stolen", "stolen"]},
                        "correct_answer": "was stolen",
                        "order": 4
                    },
                    {
                        "exercise_type": "REORDER",
                        "instruction": "Reorder to form a Past Passive sentence with 'by'.",
                        "content": {"words": ["Romeo", "and", "Juliet", "was", "written", "by", "Shakespeare."]},
                        "correct_answer": "Romeo and Juliet was written by Shakespeare.",
                        "order": 5
                    },
                ]
            },
        ],
        "exam": {
            "title": "Unit 3 Final Exam: Advanced Expression",
            "required_score": 70,
            "questions": [
                {"text": "Choose the correct Present Perfect sentence about experience.", "question_type": "MULTIPLE_CHOICE", "options": ["Have you ever visited Paris?", "Did you ever visit Paris?", "Have you visit Paris?", "Are you ever visited Paris?"], "correct_answer": "Have you ever visited Paris?", "points": 20},
                {"text": "Choose the correct gerund/infinitive: 'She enjoys ___ to music.'", "question_type": "MULTIPLE_CHOICE", "options": ["listening", "to listen", "listen", "listened"], "correct_answer": "listening", "points": 20},
                {"text": "Select the correct passive: 'This museum ___ in 1900.'", "question_type": "MULTIPLE_CHOICE", "options": ["was built", "is built", "built", "were built"], "correct_answer": "was built", "points": 20},
                {"text": "Choose the correct adverb: 'She speaks English very ___.'", "question_type": "MULTIPLE_CHOICE", "options": ["fluently", "fluent", "well-fluent", "enough fluent"], "correct_answer": "fluently", "points": 20},
                {"text": "Which preposition is correct: 'She walked ___ the room.'", "question_type": "MULTIPLE_CHOICE", "options": ["into", "in", "inside of", "through to"], "correct_answer": "into", "points": 20},
            ]
        }
    },
]


# ─────────────────────────────────────────────
# COMMAND
# ─────────────────────────────────────────────

class Command(BaseCommand):
    help = "Seeds the complete A2 English level content (3 units, 5 lessons, 5 exercises each)"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.MIGRATE_HEADING("🚀 Starting A2 content seed..."))

        # Get or create the Course
        course, _ = Course.objects.get_or_create(
            name="Brainny English",
            defaults={"description": "Complete English course from A1 to C2."}
        )

        # Get or create the A2 Level
        level, created = Level.objects.get_or_create(
            course=course,
            name="A2",
            defaults={"order": 2}
        )
        if created:
            self.stdout.write(f"  ✅ Created Level: A2")
        else:
            self.stdout.write(f"  ℹ️  Level A2 already exists — updating content...")

        total_lessons = 0
        total_exercises = 0

        for unit_data in UNITS_DATA:
            unit, _ = Unit.objects.get_or_create(
                level=level,
                title=unit_data["title"],
                defaults={"order": unit_data["order"]}
            )
            unit.order = unit_data["order"]
            unit.save()
            self.stdout.write(f"\n  📦 Unit: {unit.title}")

            for lesson_data in unit_data["lessons"]:
                lesson, _ = Lesson.objects.get_or_create(
                    unit=unit,
                    title=lesson_data["title"],
                    defaults={
                        "order": lesson_data["order"],
                        "content_type": lesson_data["content_type"],
                        "lesson_body": lesson_data["lesson_body"],
                    }
                )
                lesson.order = lesson_data["order"]
                lesson.lesson_body = lesson_data["lesson_body"]
                lesson.content_type = lesson_data["content_type"]
                lesson.save()
                total_lessons += 1
                self.stdout.write(f"    📖 Lesson: {lesson.title}")

                for ex_data in lesson_data["exercises"]:
                    exercise, created_ex = Exercise.objects.get_or_create(
                        lesson=lesson,
                        order=ex_data["order"],
                        defaults={
                            "exercise_type": ex_data["exercise_type"],
                            "instruction": ex_data["instruction"],
                            "content": ex_data["content"],
                            "correct_answer": ex_data["correct_answer"],
                        }
                    )
                    if not created_ex:
                        exercise.exercise_type = ex_data["exercise_type"]
                        exercise.instruction = ex_data["instruction"]
                        exercise.content = ex_data["content"]
                        exercise.correct_answer = ex_data["correct_answer"]
                        exercise.save()
                    total_exercises += 1

                self.stdout.write(f"       ✅ {len(lesson_data['exercises'])} exercises seeded")

            # Create final exam for the unit
            exam_data = unit_data["exam"]
            exam, _ = FinalExam.objects.get_or_create(
                unit=unit,
                defaults={
                    "title": exam_data["title"],
                    "required_score": exam_data["required_score"],
                    "is_active": True,
                }
            )
            exam.title = exam_data["title"]
            exam.required_score = exam_data["required_score"]
            exam.save()

            for q_data in exam_data["questions"]:
                ExamQuestion.objects.get_or_create(
                    exam=exam,
                    text=q_data["text"],
                    defaults={
                        "question_type": q_data["question_type"],
                        "options": q_data["options"],
                        "correct_answer": q_data["correct_answer"],
                        "points": q_data["points"],
                    }
                )
            self.stdout.write(f"    🎓 Final Exam: {exam.title} — {len(exam_data['questions'])} questions")

        self.stdout.write(self.style.SUCCESS(
            f"\n🎉 A2 Content seeded successfully!"
            f"\n   📦 Units: {len(UNITS_DATA)}"
            f"\n   📖 Lessons: {total_lessons}"
            f"\n   ✏️  Exercises: {total_exercises}"
        ))
