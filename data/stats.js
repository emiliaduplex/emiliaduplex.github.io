window.ED_STATS = {
 "headline": {
  "lede": "EmiliaDuplex is a large synthetic corpus of full-duplex spoken dialogue, built for interaction models that listen and speak at the same time. Every session has two time-aligned audio channels, user and assistant, and frame-level labels for when to reply, when to yield to a barge-in, and what to ignore: backchannels, hesitation pauses and bystander speech. Delegation sessions add a background agent whose progress reports and results arrive on the same clock while the conversation goes on, plus client tool calls and pasted text. It is the training data behind AmphionLive.",
  "tiles": [
   {
    "value": "55.8k h",
    "label": "two-channel dialogue generated",
    "sub": "before training filters"
   },
   {
    "value": "46.5k h",
    "label": "kept for training after filtering"
   },
   {
    "value": "2.42M",
    "label": "base sessions",
    "sub": "1.44M delegation + tool use, 981k spoken QA"
   },
   {
    "value": "10",
    "label": "languages",
    "sub": "user and assistant speech in the delegation data"
   },
   {
    "value": "10",
    "label": "partitions",
    "sub": "QA, overlays, agent sessions"
   }
  ],
  "sources": [
   "sections/statistics.tex (Generated hours, filtering and release)",
   "sections/pipeline.tex (session families)",
   "stats/*.json (partition count)"
  ]
 },
 "charts": [
  {
   "kind": "funnel",
   "title": "Generated vs. training hours",
   "wide": false,
   "sub": "Filters drop malformed timelines, refusals, low-quality or looping replies and answers given before their information arrived; sessions over 180 s are left out of training only.",
   "steps": [
    {
     "label": "Generated",
     "value": 55.8,
     "display": "55.8k h",
     "note": "before filtering"
    },
    {
     "label": "Training",
     "value": 46.5,
     "display": "46.5k h",
     "note": "after filtering"
    }
   ],
   "after": [
    {
     "title": "Generated hours by family",
     "unit": "k h",
     "items": [
      {
       "label": "Delegation + tools",
       "value": 33.4,
       "color": "var(--c5)",
       "note": "k h"
      },
      {
       "label": "Conversation",
       "value": 22.4,
       "color": "var(--c1)",
       "note": "k h"
      }
     ]
    }
   ],
   "source": "sections/statistics.tex"
  },
  {
   "kind": "hbar",
   "log": true,
   "title": "Sessions per partition",
   "labelW": 150,
   "sub": "Log scale. Blue: conversational QA; amber: interaction overlays; purple: agent sessions.",
   "items": [
    {
     "label": "Agent (delegation)",
     "value": 1244620,
     "color": "var(--c5)"
    },
    {
     "label": "QA (en)",
     "value": 572230,
     "color": "var(--c1)"
    },
    {
     "label": "QA (zh)",
     "value": 154191,
     "color": "var(--c1)"
    },
    {
     "label": "ToolUse",
     "value": 113909,
     "color": "var(--c5)"
    },
    {
     "label": "BackgroundNoise (en)",
     "value": 95464,
     "color": "var(--c3)"
    },
    {
     "label": "CutInRecovery",
     "value": 85280,
     "color": "var(--c5)"
    },
    {
     "label": "Backchannel (en)",
     "value": 50000,
     "color": "var(--c3)"
    },
    {
     "label": "Pause (en)",
     "value": 50000,
     "color": "var(--c3)"
    },
    {
     "label": "Pause (zh)",
     "value": 41000,
     "color": "var(--c3)"
    },
    {
     "label": "BackgroundNoise (zh)",
     "value": 18043,
     "color": "var(--c3)"
    }
   ],
   "unit": "sessions",
   "source": "stats/<partition>.json: sessions (= sections/generated/partitions_table.tex)"
  },
  {
   "kind": "hbar",
   "log": true,
   "title": "Sessions per language",
   "labelW": 96,
   "sub": "Log scale, all partitions. The eight languages besides English and Chinese come from the delegation and tool-use data.",
   "items": [
    {
     "label": "English",
     "value": 1908211,
     "color": "var(--c1)"
    },
    {
     "label": "Chinese",
     "value": 409368,
     "color": "var(--c2)"
    },
    {
     "label": "French",
     "value": 26654,
     "color": "var(--c7)"
    },
    {
     "label": "Russian",
     "value": 23230,
     "color": "var(--c7)"
    },
    {
     "label": "Spanish",
     "value": 20229,
     "color": "var(--c7)"
    },
    {
     "label": "German",
     "value": 16242,
     "color": "var(--c7)"
    },
    {
     "label": "Portuguese",
     "value": 10244,
     "color": "var(--c7)"
    },
    {
     "label": "Italian",
     "value": 4849,
     "color": "var(--c7)"
    },
    {
     "label": "Japanese",
     "value": 3068,
     "color": "var(--c7)"
    },
    {
     "label": "Korean",
     "value": 2642,
     "color": "var(--c7)"
    }
   ],
   "unit": "sessions",
   "source": "stats/*.json: languages (paper Fig. 6b)"
  },
  {
   "kind": "grouped",
   "pct": true,
   "title": "Turns per session",
   "xLabel": "turns per session",
   "sub": "Share of sessions in each family. Most QA sessions have three or four turns; delegation sessions spread over more, mostly five to eleven.",
   "cats": [
    "1",
    "2",
    "3–4",
    "5–7",
    "8–11",
    "12–19",
    "20–39"
   ],
   "series": [
    {
     "name": "Spoken QA",
     "values": [
      2185,
      33843,
      547509,
      142884,
      0,
      0,
      0
     ],
     "color": "var(--c1)"
    },
    {
     "name": "Delegation",
     "values": [
      7110,
      24538,
      276405,
      481028,
      368809,
      86034,
      696
     ],
     "color": "var(--c3)"
    }
   ],
   "source": "stats/{qa_en_onset,qa_zh_onset,agent}.json: hist.turns_per_session (paper Fig. 6a)"
  },
  {
   "kind": "grouped",
   "pct": true,
   "title": "Session length",
   "xLabel": "session duration (s, bin start)",
   "sub": "Conversational sessions mostly last one to two minutes.",
   "cats": [
    "0",
    "10",
    "20",
    "30",
    "45",
    "60",
    "90",
    "120",
    "150",
    "180+"
   ],
   "series": [
    {
     "name": "Spoken QA",
     "color": "var(--c1)",
     "values": [
      3,
      31,
      233,
      6155,
      48304,
      436445,
      235250,
      0,
      0,
      0
     ]
    },
    {
     "name": "Interaction overlays",
     "color": "var(--c3)",
     "values": [
      0,
      5,
      62,
      1956,
      15745,
      149404,
      87319,
      16,
      0,
      0
     ]
    },
    {
     "name": "Delegation",
     "color": "var(--c5)",
     "values": [
      1055,
      8002,
      31482,
      172477,
      222174,
      379561,
      255097,
      114726,
      41408,
      18638
     ]
    }
   ],
   "source": "stats/*.json: hist.session_seconds (paper Fig. 6c; Delegation series added from agent.json)"
  },
  {
   "kind": "stacked",
   "title": "How conversational replies end",
   "sub": "3.85M replies in the QA and overlay partitions: the next question follows at once, after a pause, or by the user cutting in (the reply is truncated and the assistant yields).",
   "parts": [
    {
     "label": "Next question at once",
     "value": 1945760,
     "color": "var(--c1)"
    },
    {
     "label": "After a wait",
     "value": 962072,
     "color": "var(--c6)"
    },
    {
     "label": "User cuts in",
     "value": 942931,
     "color": "var(--c4)"
    }
   ],
   "after": [
    {
     "title": "Events inserted into conversational sessions (count, share)",
     "labelW": 150,
     "items": [
      {
       "label": "Bystander reactions",
       "value": 216178,
       "color": "var(--c3)",
       "note": "48%"
      },
      {
       "label": "Listener backchannels",
       "value": 99837,
       "color": "var(--c2)",
       "note": "22%"
      },
      {
       "label": "Hesitation pauses",
       "value": 78871,
       "color": "var(--c5)",
       "note": "18%"
      },
      {
       "label": "Background speech",
       "value": 51577,
       "color": "var(--c7)",
       "note": "12%"
      }
     ]
    }
   ],
   "source": "stats/*.json: event_types, backchannels, distractors, edits.user_pause (paper Fig. 6d)"
  },
  {
   "kind": "hbar",
   "title": "What the assistant says in delegation sessions",
   "labelW": 150,
   "sub": "Assistant turns by kind in the Agent partition (top 10 of 16 kinds).",
   "items": [
    {
     "label": "Progress report",
     "value": 2360010,
     "color": "var(--c5)"
    },
    {
     "label": "Acknowledgement",
     "value": 1883458,
     "color": "var(--c5)"
    },
    {
     "label": "Result",
     "value": 1798591,
     "color": "var(--c5)"
    },
    {
     "label": "Direct answer",
     "value": 1139487,
     "color": "var(--c5)"
    },
    {
     "label": "Holding (wait)",
     "value": 330495,
     "color": "var(--c5)"
    },
    {
     "label": "Activity heartbeat",
     "value": 286092,
     "color": "var(--c5)"
    },
    {
     "label": "Steer acknowledged",
     "value": 205514,
     "color": "var(--c5)"
    },
    {
     "label": "Memory confirm",
     "value": 90034,
     "color": "var(--c5)"
    },
    {
     "label": "Nudge",
     "value": 86354,
     "color": "var(--c5)"
    },
    {
     "label": "Look (image/screen)",
     "value": 61225,
     "color": "var(--c5)"
    }
   ],
   "unit": "turns",
   "source": "stats/agent.json: assistant_kinds"
  }
 ],
 "pipeline": {
  "steps": [
   {
    "title": "Seed and plan",
    "who": "deterministic, index-seeded code",
    "text": "Draw a real text source (WildChat, OpenCodeInstruct, GSM8k, FlexiSLM-Data, ...) in one of ten languages and plan the session: modalities, pastes, client tools, update counts, follow-ups."
   },
   {
    "title": "Write the dialogue",
    "who": "DeepSeek-V4-Flash (thinking off) + schema and grounding checks",
    "text": "The only LLM stage: spoken turns, the reply / tool / delegate decision, backend progress notes and results, and where the user hesitates."
   },
   {
    "title": "Schedule one clock",
    "who": "rule-based timeline code, no LLM",
    "text": "Place every user turn, reply, backend update, tool result, interruption, pause and backchannel on a shared 80 ms clock."
   },
   {
    "title": "Synthesize speech",
    "who": "Qwen3-TTS and CosyVoice 3",
    "text": "Voice the user and assistant channels separately, then insert duplex behaviours: cut-ins, hesitation pauses, listener backchannels and bystander speech."
   }
  ],
  "contract": [
   "Two families: <b>delegation and tool use</b> (1.44M sessions) and <b>multi-turn spoken QA</b> (981k sessions, up to 120 s each).",
   "Labels run on a 12.5 Hz clock (80 ms frames); the turn-start label sits <b>0.72 s</b> after user speech ends.",
   "In QA sessions replies start <b>0.8 s</b> after the user stops; the next question comes at once, after a wait, or as a cut-in.",
   "A cut-in truncates the reply; the <b>yield</b> label sits 13 frames (<b>1.04 s</b>) after the voiced onset.",
   "Listener backchannels, hesitation pauses and bystander speech sit in partitions of their own: the assistant must keep talking or keep waiting.",
   "Delegation: a short spoken acknowledgement goes with the <code>delegate</code> call; backend progress (spoken at &ge; 8 s spacing) and the result arrive on the same clock, with activity heartbeats in &ge; 12 s quiet stretches.",
   "Half of delegation turns interleave speech with pasted or typed text or images."
  ],
  "sources": [
   "sections/pipeline.tex (families, supervision design, design choices, QA data)"
  ]
 },
 "statsIntro": "Charts are drawn from the statistics files behind the paper's Figure 6 and partition table.",
 "sources": [
  "stats/*.json in the technical report repository",
  "sections/statistics.tex",
  "sections/generated/partitions_table.tex"
 ]
};
