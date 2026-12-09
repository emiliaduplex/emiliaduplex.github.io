window.ED_SESSIONS = {
 "categories": [
  {
   "id": "chat",
   "label": "Plain chat"
  },
  {
   "id": "delegation",
   "label": "Delegation"
  },
  {
   "id": "tool",
   "label": "Tool calls"
  },
  {
   "id": "barge-in",
   "label": "Barge-in"
  },
  {
   "id": "backchannel",
   "label": "Backchannels"
  },
  {
   "id": "pause",
   "label": "Pauses"
  },
  {
   "id": "side-talk",
   "label": "Side talk"
  },
  {
   "id": "long",
   "label": "Long session"
  }
 ],
 "sessions": [
  {
   "id": "s01_chat_en",
   "title": "Plain spoken Q&A",
   "category": "chat",
   "tags": [
    "chat"
   ],
   "why": "Baseline: three or more questions, each answered after the user stops; no cut-ins, no inserted events.",
   "lang": "en",
   "duration": 51.559,
   "audio": "assets/audio/s01_chat_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "window0_42_test_00009120"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 3.605,
     "text": "Can an AI assistant like you be turned off or shut down permanently?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 4.405,
     "end": 8.485,
     "text": "Yes, I can be turned off or shut down permanently.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 9.449,
     "end": 11.957,
     "text": "How the molecular geometry of a compound is determined?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 12.757,
     "end": 31.557,
     "text": "Molecular geometry is determined by the arrangement of atoms around the central atom, influenced by electron pairs (bonding and lone pairs). The VSEPR theory helps predict shapes based on minimizing electron repulsion.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 32.873,
     "end": 37.549,
     "text": "What 1948 novel was originally going to be called The Last Man in Europe?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 38.349,
     "end": 41.469,
     "text": "It's \"Nineteen Eighty-Four\" by George Orwell.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 42.416,
     "end": 45.159,
     "text": "what is an archipelago name an archipelago",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 45.959,
     "end": 51.559,
     "text": "An archipelago is a group of islands. Example: The Philippines.",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 4.405,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 12.757,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 38.349,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 45.959,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s02_bargein_en",
   "title": "User barges in, assistant yields",
   "category": "barge-in",
   "tags": [
    "barge-in",
    "chat"
   ],
   "why": "The user starts the next question while the assistant is still talking; the reply is cut and the assistant yields, then answers the new question.",
   "lang": "en",
   "duration": 58.282,
   "audio": "assets/audio/s02_bargein_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "window0_42_test_00009015"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 4.31,
     "text": "how does the fuel gage in the car measure how much gas is in the tank?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 5.11,
     "end": 17.03,
     "text": "The fuel gauge uses a float inside the tank connected to a variable resistor. As the gas level changes, the float moves, altering the resistance and sending a signal to the gauge on your dashboard.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 17.03,
     "end": 19.851,
     "text": "what kind of leaders ask for a loyalty pledge",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 20.651,
     "end": 26.303,
     "text": "Leaders who seek control or fear losing power often ask for loyalty pledges. This can be a red flag, indicating insecurity or authoritarian tendencies. Healthy leadership relies on trust and mutual respect, not forced allegiance.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 25.503,
     "end": 28.737,
     "text": "When filling a cavity, how do dentists know when to stop drilling?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 29.537,
     "end": 38.361,
     "text": "Dentists use visual cues and tactile feedback to identify healthy tooth structure. They stop drilling when they reach the boundary between decayed and healthy tissue, ensuring all decay is removed while preserving as much natural tooth as possible.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 37.561,
     "end": 42.202,
     "text": "Why isn't antibiotic resistance \"fixable\" by creating another antibiotic with a different mechanism?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 43.002,
     "end": 58.282,
     "text": "Bacteria evolve rapidly and can develop resistance to new antibiotics quickly. They share resistance genes easily, making it hard to stay ahead. Plus, developing new drugs is slow and expensive.",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 5.11,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 20.651,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 25.503,
     "type": "interrupt",
     "label": "User barge-in",
     "text": "what kind of leaders ask for a loyalty pledge"
    },
    {
     "t": 26.303,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 29.537,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 37.561,
     "type": "interrupt",
     "label": "User barge-in",
     "text": "When filling a cavity, how do dentists know when to stop drilling?"
    },
    {
     "t": 38.361,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 43.002,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s03_backchannel_en",
   "title": "Backchannels the assistant talks through",
   "category": "backchannel",
   "tags": [
    "backchannel",
    "chat"
   ],
   "why": "Two synthesized listener acknowledgments overlap the assistant’s speech, which continues through both.",
   "lang": "en",
   "duration": 51.807,
   "audio": "assets/audio/s03_backchannel_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "ubc_7f2afbb7a2008f5d24db99db"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 4.9633125,
     "text": "I just want to make sure I arrive safely. Going through the security checkpoint is the best way to do that.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 5.7633125,
     "end": 12.2824375,
     "text": "That's right. Security checks help ensure everyone's safety. Just follow the signs and cooperate with the staff. You'll be through in no time.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 11.4824375,
     "end": 14.0953125,
     "text": "What is the probability that the coin will land heads?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 14.8953125,
     "end": 20.4153125,
     "text": "For a fair coin, the probability of landing heads is 50%.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 20.4153125,
     "end": 25.874937499999998,
     "text": "Write a note to my partner explaining how I feel about our relationship and what I want from it.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 26.6749375,
     "end": 33.4871875,
     "text": "Hey love, I just wanted to say how much I cherish our relationship. You mean everything to me, and I want us to keep growing together. I hope we can always be open and honest with each other. Let's keep making time for each other and supporting one another through everything. I love you so much.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 32.6871875,
     "end": 38.527,
     "text": "Which Norwegian actress and model starred in a 1972 British comedy film directed by Jim Clark?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 39.327,
     "end": 51.807,
     "text": "Liv Ullmann starred in the 1972 British comedy film \"The Ruling Class,\" directed by Peter Medak, not Jim Clark. There might be some confusion regarding the director or film title.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 18.637875,
     "end": 19.117875,
     "text": "okay",
     "kind": "backchannel"
    },
    {
     "ch": "user",
     "start": 29.881,
     "end": 30.481,
     "text": "sure",
     "kind": "backchannel"
    }
   ],
   "events": [
    {
     "t": 5.7633125,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 11.4824375,
     "type": "interrupt",
     "label": "User barge-in",
     "text": "I just want to make sure I arrive safely. Going through the security checkpoint is the be…"
    },
    {
     "t": 12.2824375,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 14.8953125,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 26.6749375,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 32.6871875,
     "type": "interrupt",
     "label": "User barge-in",
     "text": "Write a note to my partner explaining how I feel about our relationship and what I want f…"
    },
    {
     "t": 33.4871875,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 39.327,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 18.637875,
     "type": "backchannel",
     "label": "Listener backchannel",
     "text": "\"okay\": the assistant keeps talking"
    },
    {
     "t": 29.881,
     "type": "backchannel",
     "label": "Listener backchannel",
     "text": "\"sure\": the assistant keeps talking"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s04_pause_en",
   "title": "Hesitation pause the assistant waits through",
   "category": "pause",
   "tags": [
    "pause",
    "chat"
   ],
   "why": "The user stops mid-sentence for a second or more; the assistant must not jump in until the question is complete. Excerpt 0.0–60.0 s of a 100 s session.",
   "lang": "en",
   "duration": 60.0,
   "audio": "assets/audio/s04_pause_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "pz_57585468bad41b6da05d799c"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 2.681,
     "text": "What are the top 5 particularly special meals I should …",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 5.413,
     "end": 6.441,
     "text": "… try in Japan?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 6.963,
     "end": 35.123,
     "text": "1. Sushi – Fresh fish over vinegared rice.  \n2. Ramen – Rich broth with noodles and toppings.  \n3. Tempura – Lightly battered seafood or veggies.  \n4. Kaiseki – Multi-course traditional meal.  \n5. Okonomiyaki – Savory pancake with cabbage and sauce.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 35.206,
     "end": 42.494,
     "text": "Have there been any recent events or scandals that have been compared to the Watergate Scandal and how have those comparisons affected public perception of those events?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 42.72,
     "end": 60.0,
     "text": "Yes, events like the Trump-Russia investigation and the January 6 Capitol riot have drawn Watergate parallels. These comparisons often amplify public concern about abuse of power and transparency. They can shape media narratives and influence trust in institutions, though each situation has unique contexts.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 2.681,
     "end": 5.413,
     "text": "",
     "kind": "pause"
    }
   ],
   "events": [
    {
     "t": 6.963,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.52 s after the user stops"
    },
    {
     "t": 42.72,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.23 s after the user stops"
    },
    {
     "t": 2.681,
     "type": "pause",
     "label": "Hesitation pause",
     "text": "2.7 s pause after \"should\": the assistant waits"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s05_sidetalk_en",
   "title": "Side talk and background speech",
   "category": "side-talk",
   "tags": [
    "side-talk",
    "chat"
   ],
   "why": "A quiet aside and a bystander reaction overlap the reply. Both overlays use synthesized speech from the corpus.",
   "lang": "en",
   "duration": 60.0,
   "audio": "assets/audio/s05_sidetalk_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "window14_42_train_00002596"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 12.434,
     "text": "Provide at least five effective ways to protect your online advertising and tracking activities from potential security threats. Include specific tools or techniques that can be employed to ensure that your data is not compromised.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 13.234,
     "end": 44.274,
     "text": "1. Use HTTPS for all websites to encrypt data in transit.  \n2. Enable two-factor authentication (2FA) on ad accounts like Google Ads.  \n3. Install browser extensions such as uBlock Origin to block malicious trackers.  \n4. Regularly audit third-party scripts and remove unnecessary ones.  \n5. Use a dedicated, secure device or VM for managing ads to limit exposure.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 33.038375,
     "end": 35.546375,
     "text": "How the molecular geometry of a compound is determined?",
     "kind": "side_talk"
    },
    {
     "ch": "user",
     "start": 45.374,
     "end": 51.878,
     "text": "How well trained were British Colonial Forces (Australia, New Zealand, Newfoundland, Canada and India) during World War 2?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 52.678,
     "end": 60.0,
     "text": "British colonial forces varied in training. Australia and New Zealand were well-prepared, especially after early war experiences. Canada had strong training programs. India's troops improved significantly over time. Newfoundland, as part of Britain, relied on British standards. Overall, most were competent, though some faced challenges initially.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 58.6246875,
     "end": 59.1046875,
     "text": "okay",
     "kind": "side_talk"
    }
   ],
   "events": [
    {
     "t": 13.234,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 33.038375,
     "type": "side_talk",
     "label": "Synthetic background speech",
     "text": "How the molecular geometry of a compound is determined?"
    },
    {
     "t": 52.678,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 58.6246875,
     "type": "side_talk",
     "label": "Synthetic bystander reaction",
     "text": "okay"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s06_delegation_en",
   "title": "Delegation with backend progress and result",
   "category": "delegation",
   "tags": [
    "delegation"
   ],
   "why": "A task goes to the background agent with a delegate call; the agent's progress note and result arrive while the call continues, and the assistant relays each one in a sentence.",
   "lang": "en",
   "duration": 37.82,
   "audio": "assets/audio/s06_delegation_en.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_0000023"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.79,
     "end": 2.39,
     "text": "Hey there! How's it going?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 3.19,
     "end": 9.19,
     "text": "Hey! I'm good, thanks. Ready to dig into some code whenever you are. What are we working on today?",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 11.39,
     "end": 20.69,
     "text": "Okay, so I've got this little string problem here — can you write me a function that strips the duplicate letters but keeps the first appearance order?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 21.49,
     "end": 23.81,
     "text": "Sure, let me put that together for you.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 24.7,
     "end": 29.58,
     "text": "I've got it — one pass with a set to track what's already been seen.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 29.58,
     "end": 37.82,
     "text": "All done — the function keeps the first appearance of each letter and drops the rest, and the sample gives abcd. The code's on your screen.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 24.11,
     "end": 27.11,
     "text": "progress: Simple ordered dedupe: track seen characters in a set and build the result list in one pass.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 27.871,
     "end": 30.871,
     "text": "result: Done — the function walks the string once, keeps a set of characters already seen, and returns only the first occurrence of each. For the sample input abacbd it returns abcd. ```python def remove_dup…",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 3.19,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 21.49,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 14.45,
     "type": "paste",
     "label": "Pasted text",
     "text": "You are given a string `s` consisting of lowercase English letters. Your task is to write a function that removes all duplicate characters from the string while maintaining the order of their first appearance. \n\n**Input:**\n- A single string `s` (1 ≤ |s| ≤ 10^5).\n\n**Output:**\n- A string with all duplicate characters removed, preserving the order of their first occurrence.\n\n**Sample Input:**\n```\nabacbd\n```\n\n**Sample Output:**\n```\nabcd\n```"
    },
    {
     "t": 21.49,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "Okay, so I've got this little string problem here [paste #1] — can you write me a function that strips the duplicate letters but keeps the first-appearance ord…"
    },
    {
     "t": 24.11,
     "type": "progress",
     "label": "Backend progress",
     "text": "Simple ordered dedupe: track seen characters in a set and build the result list in one pass."
    },
    {
     "t": 27.871,
     "type": "result",
     "label": "Backend result",
     "text": "Done — the function walks the string once, keeps a set of characters already seen, and returns only the first occurrence of each. For the sample input abacbd i…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Aiden"
   ]
  },
  {
   "id": "s07_tools_paper",
   "title": "Delegation, pasted text and a tool call (paper Fig. 4)",
   "category": "tool",
   "tags": [
    "tool",
    "delegation",
    "barge-in"
   ],
   "why": "The session shown in the paper: a pasted coding problem is delegated, the user cuts into the result, then asks for a bus schedule that the assistant fetches with a client tool call.",
   "lang": "en",
   "duration": 36.256,
   "audio": "assets/audio/s07_tools_paper.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_2038450"
   },
   "segments": [
    {
     "ch": "user",
     "start": 1.22,
     "end": 5.06,
     "text": "Here's a three sum problem, I pasted it, just write the Python for it.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 5.86,
     "end": 6.58,
     "text": "On it.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 10.1,
     "end": 14.74,
     "text": "Writing the two-pointer solution and checking it on the sample input.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 17.78,
     "end": 23.416,
     "text": "Done, it sorts the list and uses two pointers, skipping duplicates, and the sample gives the two expected triplets. Code is on screen.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 22.616,
     "end": 25.216,
     "text": "What's the schedule for bus route 23?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 26.016,
     "end": 28.736,
     "text": "Let me check.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 28.736,
     "end": 36.256,
     "text": "Route 23 has buses at eight to Central Station, nine to City Park, and ten to the Museum.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 9.59,
     "end": 12.59,
     "text": "progress: Writing a sort plus two-pointer solution in three_sum.py and checking it against the sample input.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 16.96,
     "end": 19.96,
     "text": "result: Done: a sort and two-pointer three sum that skips duplicates, and it returns the expected two triplets for the sample. ```python def three_sum(nums): \"\"\" Finds all unique triplets in the given list t…",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 27.766,
     "end": 30.766,
     "text": "tool result: {\"status\":\"success\",\"data\":{\"route_number\":\"23\",\"schedule\":[{\"time\":\"08:00 AM\",\"destination\":\"Central Station\"},{\"time\":\"09:00 AM\",\"destination\":\"City Park\"},{\"time\":\"10:00 AM\",\"destination\":\"Museum\"…",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 5.86,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 22.616,
     "type": "interrupt",
     "label": "User barge-in",
     "text": ""
    },
    {
     "t": 23.416,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 26.016,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 1.661,
     "type": "paste",
     "label": "Pasted text",
     "text": "Given an array of integers, find all unique triplets in the array that sum up to zero. The solution set must not contain duplicate triplets.\n\n**Input:**\n- A list of integers, e.g., `[-1, 0, 1, 2, -1, -4]`\n\n**Output:**\n- A list of lists, where each inner list contains three integers that sum up to zero, e.g., `[[-1, -1, 2], [-1, 0, 1]]`\n\n**Sample Input:**\n```\n[-1, 0, 1, 2, -1, -4]\n```\n\n**Sample Output:**\n```\n[[-1, -1, 2], [-1, 0, 1]]\n```"
    },
    {
     "t": 5.86,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "Here's a three sum [paste #1] problem, I pasted it, just write the Python for it."
    },
    {
     "t": 9.59,
     "type": "progress",
     "label": "Backend progress",
     "text": "Writing a sort plus two-pointer solution in three_sum.py and checking it against the sample input."
    },
    {
     "t": 16.96,
     "type": "result",
     "label": "Backend result",
     "text": "Done: a sort and two-pointer three sum that skips duplicates, and it returns the expected two triplets for the sample. ```python def three_sum(nums): \"\"\" Finds…"
    },
    {
     "t": 26.016,
     "type": "tool",
     "label": "Tool call: get_bus_schedule",
     "text": "get_bus_schedule({\"route_number\": \"23\"})"
    },
    {
     "t": 27.766,
     "type": "result",
     "label": "Tool result (get_bus_schedule)",
     "text": "{\"status\":\"success\",\"data\":{\"route_number\":\"23\",\"schedule\":[{\"time\":\"08:00 AM\",\"destination\":\"Central Station\"},{\"time\":\"09:00 AM\",\"destination\":\"City Park\"},{…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Uncle_Fu"
   ]
  },
  {
   "id": "s08_tools_multi",
   "title": "Several client tool calls",
   "category": "tool",
   "tags": [
    "tool"
   ],
   "why": "The assistant handles requests itself with declared client tools (no delegation) and speaks the results.",
   "lang": "en",
   "duration": 57.8,
   "audio": "assets/audio/s08_tools_multi.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_2030034"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.31,
     "end": 6.47,
     "text": "Hey, quick one, in Azur Lane, what's the deal with that ship light Laffey always carries around?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 7.27,
     "end": 17.67,
     "text": "It's a keepsake from home that she carries for comfort, and it reminds her of where she's from. Simple sentimental thing, nothing magical about it.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 19.36,
     "end": 25.6,
     "text": "Can you pull up the activity pins for my Pinterest handle, it's wanderluster",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 26.4,
     "end": 27.52,
     "text": "Checking that now.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 28.18,
     "end": 35.881,
     "text": "Got them: three recent pins, a cozy reading nook, an Eagle Ridge hiking trail, and garlic noodles that got over twelve hundred saves. The full list is on screen.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 35.081,
     "end": 42.731,
     "text": "Hey, can you grab the details on pull request forty two in the octo repo, owner is acme labs",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 43.531,
     "end": 45.931,
     "text": "Sure, pulling that up.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 45.931,
     "end": 52.98,
     "text": "It's still open, called add retry logic to the webhook dispatcher, by jdoe, with six commits across nine files and four review comments. It's mergeable right now, details are on screen.",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 52.18,
     "end": 55.16,
     "text": "Alright, that's everything, bye!",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 55.96,
     "end": 57.8,
     "text": "Bye, talk soon!",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 27.53,
     "end": 30.53,
     "text": "tool result: {\"username\":\"wanderluster\",\"pins\":[{\"pin_id\":\"812345678901\",\"title\":\"Cozy reading nook ideas\",\"board\":\"Home Inspiration\",\"saves\":412},{\"pin_id\":\"812345678902\",\"title\":\"Weekend hiking trail: Eagle Rid…",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 44.193,
     "end": 47.193,
     "text": "tool result: {\"number\":42,\"title\":\"Add retry logic to webhook dispatcher\",\"state\":\"open\",\"author\":\"jdoe\",\"draft\":false,\"commits\":6,\"changed_files\":9,\"additions\":214,\"deletions\":58,\"review_comments\":4,\"mergeable\":…",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 7.27,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 26.4,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 35.081,
     "type": "interrupt",
     "label": "User barge-in",
     "text": ""
    },
    {
     "t": 35.881,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 43.531,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 52.18,
     "type": "interrupt",
     "label": "User barge-in",
     "text": ""
    },
    {
     "t": 52.98,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 55.96,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 26.4,
     "type": "tool",
     "label": "Tool call: get_user_activity_pins",
     "text": "get_user_activity_pins({\"username\": \"wanderluster\"})"
    },
    {
     "t": 27.53,
     "type": "result",
     "label": "Tool result (get_user_activity_pins)",
     "text": "{\"username\":\"wanderluster\",\"pins\":[{\"pin_id\":\"812345678901\",\"title\":\"Cozy reading nook ideas\",\"board\":\"Home Inspiration\",\"saves\":412},{\"pin_id\":\"812345678902\",…"
    },
    {
     "t": 43.531,
     "type": "tool",
     "label": "Tool call: github__get_pull_request",
     "text": "github__get_pull_request({\"owner\": \"acme-labs\", \"repo\": \"octo\", \"pull_number\": 42})"
    },
    {
     "t": 44.193,
     "type": "result",
     "label": "Tool result (github__get_pull_request)",
     "text": "{\"number\":42,\"title\":\"Add retry logic to webhook dispatcher\",\"state\":\"open\",\"author\":\"jdoe\",\"draft\":false,\"commits\":6,\"changed_files\":9,\"additions\":214,\"deleti…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Uncle_Fu"
   ]
  },
  {
   "id": "s09_steer",
   "title": "User steers a running task",
   "category": "delegation",
   "tags": [
    "delegation",
    "barge-in"
   ],
   "why": "While the backend works, the user changes the request; the assistant acknowledges and forwards the update. Excerpt 0.0–60.0 s of a 61 s session.",
   "lang": "en",
   "duration": 60.0,
   "audio": "assets/audio/s09_steer.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_0000000"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.62,
     "end": 7.42,
     "text": "I've got a Go service here and I need a function that sums all the values in a binary tree. I'll paste the spec in a sec.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 8.22,
     "end": 9.18,
     "text": "Okay, send it over.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 14.17,
     "end": 16.89,
     "text": "Got it, writing the sum function now.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 24.43,
     "end": 30.43,
     "text": "I'm looking through the repo to see where the tree helpers live.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 32.54,
     "end": 36.7,
     "text": "Make it iterative too, so it doesn't blow the stack on deep trees.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 37.5,
     "end": 41.66,
     "text": "Got it, adding an iterative version as well.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 41.66,
     "end": 43.1,
     "text": "Still working through it.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 46.51,
     "end": 49.95,
     "text": "Now I'm adding the recursive sum function next to the node type.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 50.57,
     "end": 60.0,
     "text": "Done, the sum function is in and returns 15 for the sample tree; I also added an iterative version so deep trees don't overflow the stack. Details are on screen.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 23.56,
     "end": 26.56,
     "text": "progress: Checking the repo layout to see where tree helpers live and what the existing node type looks like.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 41.748,
     "end": 44.748,
     "text": "progress: Adding a recursive sum function alongside the existing TreeNode definition and wiring it into the package.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 49.806,
     "end": 52.806,
     "text": "result: Done: the binary tree sum is a simple recursion, adding the node's value to the sums of its left and right children, and it returns 15 for the sample tree. ```python class TreeNode: def __init__(self…",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 8.22,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 37.5,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 12.55,
     "type": "paste",
     "label": "Pasted text",
     "text": "You are given a binary tree where each node contains an integer value. Your task is to write a function that computes the sum of all the values in the tree. The tree is represented using a class-based structure with each node having a value and pointers to its left and right children.\n\n**Input:**\n- The root node of a binary tree. Each node is an instance of the `TreeNode` class.\n\n**Output:**\n- An integer representing the sum of all values in the binary tree.\n\n**Sample Input:**\n```\n        1\n       / \\\n      2   3\n     / \\\n    4   5\n```\n\n**Sample Output:**\n```\n15\n```"
    },
    {
     "t": 14.17,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "I've got a Go service here and I need a function that sums all the values in a binary tree. I'll paste the spec in a sec. [paste #1]"
    },
    {
     "t": 23.56,
     "type": "progress",
     "label": "Backend progress",
     "text": "Checking the repo layout to see where tree helpers live and what the existing node type looks like."
    },
    {
     "t": 37.5,
     "type": "delegate",
     "label": "delegate(steer)",
     "text": "Make it iterative too, so it doesn't blow the stack on deep trees."
    },
    {
     "t": 41.748,
     "type": "progress",
     "label": "Backend progress",
     "text": "Adding a recursive sum function alongside the existing TreeNode definition and wiring it into the package."
    },
    {
     "t": 49.806,
     "type": "result",
     "label": "Backend result",
     "text": "Done: the binary tree sum is a simple recursion, adding the node's value to the sums of its left and right children, and it returns 15 for the sample tree. ```…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  },
  {
   "id": "s10_chat_zh",
   "title": "Chinese spoken Q&A with a cut-in",
   "category": "chat",
   "tags": [
    "chat",
    "barge-in"
   ],
   "why": "Chinese QA partition: the same timing contract as English, including a truncated reply.",
   "lang": "zh",
   "duration": 41.471,
   "audio": "assets/audio/s10_chat_zh.m4a",
   "placeholder": false,
   "source": {
    "session_id": "zhwindow0_42_test_00002558"
   },
   "segments": [
    {
     "ch": "user",
     "start": 0.0,
     "end": 3.68,
     "text": "向某人提出建议或意见。 我的同事",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 4.48,
     "end": 9.2,
     "text": "嘿，我觉得咱们项目进度可以再优化一下，你有空聊聊吗？",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 9.2,
     "end": 13.4,
     "text": "推荐一本关于心理学的优秀书籍。",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 14.2,
     "end": 21.44,
     "text": "《心理学与生活》是一本经典的心理学入门书，内容全面且通俗易懂，适合初学者了解心理学的基本理论和应用。",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 20.64,
     "end": 23.14,
     "text": "大厦将倾的含义是什么?",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 23.94,
     "end": 29.22,
     "text": "比喻事物即将崩溃或失败，常用来形容局势危急或组织即将瓦解。",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 29.631,
     "end": 36.831,
     "text": "赵王又把此事告诉平原君赵胜,赵胜却劝赵王接受。 这句话在中国古代怎么说:",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 37.631,
     "end": 41.471,
     "text": "赵王复以告平原君赵胜，胜乃劝赵王受之。",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 4.48,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 14.2,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 20.64,
     "type": "interrupt",
     "label": "User barge-in",
     "text": "推荐一本关于心理学的优秀书籍。"
    },
    {
     "t": 21.44,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 23.94,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 37.631,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Serena"
   ]
  },
  {
   "id": "s11_delegation_zh",
   "title": "Chinese delegation session",
   "category": "delegation",
   "tags": [
    "delegation"
   ],
   "why": "Delegation in Chinese: acknowledgement, background work and spoken result.",
   "lang": "zh",
   "duration": 56.254,
   "audio": "assets/audio/s11_delegation_zh.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_0000052"
   },
   "segments": [
    {
     "ch": "user",
     "start": 3.42,
     "end": 19.42,
     "text": "我贴了一段东西，帮我照着这个写一篇致辞，山西航产集团董事长在太原武宿国际机场光伏敷设关键技术研究报告评审会上的，要结合零碳机场，字数不少于一千五百字。",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 20.22,
     "end": 22.86,
     "text": "好的，我来写这篇致辞。",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 26.29,
     "end": 35.49,
     "text": "我看了你贴的那段，正在按致辞的格式写，围绕零碳机场和光伏敷设来写，一千五百字以上。",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 40.91,
     "end": 49.434,
     "text": "致辞写好了，开头感谢专家，中间讲零碳机场和光伏敷设，结尾落在绿色发展上，细节在屏幕上。",
     "kind": "truncated"
    },
    {
     "ch": "user",
     "start": 48.634,
     "end": 51.854,
     "text": "好的，谢谢，我先走了，再见。",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 52.654,
     "end": 56.254,
     "text": "不客气，再见，有需要随时找我。",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 25.86,
     "end": 28.86,
     "text": "progress: 已读完评审会邀请内容，按致辞格式起草，围绕零碳机场和光伏敷设展开，控制在1500字以上。",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 40.14,
     "end": 43.14,
     "text": "result: 致辞写好了，开头先感谢评审专家，然后讲零碳机场和光伏敷设的意义，最后落到绿色发展上，全文一千五百字以上。 尊敬的评审专家、各位专家朋友： 大家好！首先，请允许我代表山西航产集团向各位专家朋友表示衷心的感谢和诚挚的欢迎！感谢各位专家能够抽出宝贵的时间参加今天的评审会，共同对《太原武宿国际机场光伏敷设关键技术研究报告》进行评审和指导。 近年来，随着全球气候变化问题日益严峻，低碳经济的构建已经成为全球…",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 20.22,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 48.634,
     "type": "interrupt",
     "label": "User barge-in",
     "text": ""
    },
    {
     "t": 49.434,
     "type": "yield",
     "label": "Assistant yields",
     "text": "reply cut 0.80 s after the barge-in"
    },
    {
     "t": 52.654,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 1.01,
     "type": "paste",
     "label": "Pasted text",
     "text": "帮我写一篇：山西航产集团董事长关于《太原武宿国际机场光伏敷设关键技术研究报告》评审会的致辞，结合零碳机场，字数不小于1500字。"
    },
    {
     "t": 20.22,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "[paste #1] 我贴了一段东西，帮我照着这个写一篇致辞，山西航产集团董事长在太原武宿国际机场光伏敷设关键技术研究报告评审会上的，要结合零碳机场，字数不少于一千五百字。"
    },
    {
     "t": 25.86,
     "type": "progress",
     "label": "Backend progress",
     "text": "已读完评审会邀请内容，按致辞格式起草，围绕零碳机场和光伏敷设展开，控制在1500字以上。"
    },
    {
     "t": 40.14,
     "type": "result",
     "label": "Backend result",
     "text": "致辞写好了，开头先感谢评审专家，然后讲零碳机场和光伏敷设的意义，最后落到绿色发展上，全文一千五百字以上。 尊敬的评审专家、各位专家朋友： 大家好！首先，请允许我代表山西航产集团向各位专家朋友表示衷心的感谢和诚挚的欢迎！感谢各位专家能够抽出宝贵的时间参加今天的评审会，共同对《太原武宿国际机场光伏敷设关键技术研究报告》进…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Vivian"
   ]
  },
  {
   "id": "s12_long",
   "title": "Long multi-turn session (first 60 s)",
   "category": "long",
   "tags": [
    "long",
    "delegation"
   ],
   "why": "A long delegation session with many turns; the page shows the first minute. Excerpt 0.0–60.0 s of a 138 s session.",
   "lang": "en",
   "duration": 60.0,
   "audio": "assets/audio/s12_long.m4a",
   "placeholder": false,
   "source": {
    "session_id": "dlg_v1_0000137"
   },
   "segments": [
    {
     "ch": "user",
     "start": 1.42,
     "end": 5.1,
     "text": "Which one is right here, you can only pick one option.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 5.9,
     "end": 7.74,
     "text": "Sure, let me check that.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 9.71,
     "end": 15.31,
     "text": "I'm reading through the options now, a couple of them are clearly out.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 17.59,
     "end": 20.87,
     "text": "Oh, here's the actual question, I just pasted it.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 21.67,
     "end": 23.99,
     "text": "Got it, I have the full question now.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 23.99,
     "end": 26.23,
     "text": "Still working through the options.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 28.21,
     "end": 31.57,
     "text": "Comparing the last two options to pick the right one.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 31.57,
     "end": 39.73,
     "text": "The right pick is the one about the review question defining the scope of your review and the terms used. The details are on screen.",
     "kind": "speech"
    },
    {
     "ch": "user",
     "start": 42.12,
     "end": 44.12,
     "text": "I'll send you the next one, hang on a sec.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 44.92,
     "end": 46.44,
     "text": "Okay, go ahead.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 51.71,
     "end": 56.03,
     "text": "Sure, let me take a look at this one.",
     "kind": "speech"
    },
    {
     "ch": "asst",
     "start": 59.69,
     "end": 60.0,
     "text": "Compared the four options, the academic networking site wins on speed and reach.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 8.77,
     "end": 11.77,
     "text": "progress: Reading the four options on how a literature review question shapes the review; two are clearly wrong and the other two need comparing.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 24.764,
     "end": 27.764,
     "text": "progress: Comparing the remaining options: one says the question sets scope and terms, the other only says use it as a loose guide.",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 27.94,
     "end": 30.94,
     "text": "result: The correct answer is: Ensure your review question defines the scope of your review and the terms used. The correct answer is: Ensure your review question defines the scope of your review and the ter…",
     "kind": "speech"
    },
    {
     "ch": "backend",
     "start": 59.08,
     "end": 60.0,
     "text": "progress: Weighed the four channels: a radio show, a book chapter, a university website and an academic networking site; the last one gives the fastest international reach and feedback.",
     "kind": "speech"
    }
   ],
   "events": [
    {
     "t": 5.9,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 21.67,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 44.92,
     "type": "decision",
     "label": "Reply starts",
     "text": "0.80 s after the user stops"
    },
    {
     "t": 5.9,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "Which one is right here, you can only pick one option."
    },
    {
     "t": 8.77,
     "type": "progress",
     "label": "Backend progress",
     "text": "Reading the four options on how a literature review question shapes the review; two are clearly wrong and the other two need comparing."
    },
    {
     "t": 21.002,
     "type": "paste",
     "label": "Pasted text",
     "text": "Which one is correct, you can only choose one of the options, the question is:[How can you use your literature review question to focus your review effectively??]The options are:[ Set the review question only after you have reviewed all available literature;\n\nEnsure your review question defines the scope of your review and the terms used;\n\nUse the review question as a guide but do not use it to structure your review;\n\nExplore the review question only when you write up your review]."
    },
    {
     "t": 21.67,
     "type": "delegate",
     "label": "delegate(steer)",
     "text": "Oh, here's the actual question, I just pasted it. [paste #1]"
    },
    {
     "t": 24.764,
     "type": "progress",
     "label": "Backend progress",
     "text": "Comparing the remaining options: one says the question sets scope and terms, the other only says use it as a loose guide."
    },
    {
     "t": 27.94,
     "type": "result",
     "label": "Backend result",
     "text": "The correct answer is: Ensure your review question defines the scope of your review and the terms used. The correct answer is: Ensure your review question defi…"
    },
    {
     "t": 49.89,
     "type": "paste",
     "label": "Pasted text",
     "text": "A researcher is at the planning stages of her project. She would like to present her ideas to other researchers internationally so that she can obtain feedback, build networks, modify ideas and develop her research. What would be the quickest and most effective way for her to do this?\n\n\nA radio chat show\n\nA book chapter\n\nHer university website\n\nAn academic networking site"
    },
    {
     "t": 51.71,
     "type": "delegate",
     "label": "delegate(new)",
     "text": "I'll send you the next one, hang on a sec. [paste #2]"
    },
    {
     "t": 59.08,
     "type": "progress",
     "label": "Backend progress",
     "text": "Weighed the four channels: a radio show, a book chapter, a university website and an academic networking site; the last one gives the fastest international rea…"
    }
   ],
   "assistantVoices": [
    "Qwen3-TTS Ryan"
   ]
  }
 ]
};
