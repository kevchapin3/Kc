// Weekly plan from the "working out" Claude project. Ship a new version to update installed apps.
// "version": bump on every change. "effective": the app waits until this date (YYYY-MM-DD) to load it.
// "update": optional list of changed days; installs on an earlier version replace only those days.
// "cleanup": one-time history fixes when this version loads (removeSessionIds, removeEmpty, fillBlankWeights).
// Without "update", the whole plan is swapped in (a new week). History is always kept (matched by exercise name).
window.PROJECT_PLAN = {
 "version": "2026-11-29",
 "effective": "2026-11-29",
 "week": "2026-11-29 to 2026-12-05",
 "source": "working out project",
 "weekNote": "New program from Sun 11/29 · Chest & back now Tue/Fri lunch · core Wed/Sat/Sun · new lifts = calibration week (leave ~2 in reserve) · always log the weight · Garmin each morning: 1 flag → match last week on heavy compounds; 2+ flags → drop the last set of every exercise.",
 "cleanup": {
  "removeSessionIds": [
   "seed-arms-1"
  ],
  "removeEmpty": true,
  "fillBlankWeights": true
 },
 "unit": "lb",
 "days": [
  {
   "name": "Mon AM · home",
   "exercises": [
    {
     "name": "Weighted dip",
     "increment": 5,
     "repMin": 6,
     "repMax": 10,
     "addedLoad": true,
     "note": "Superset A1 with pull-ups · 90s rest after each pair · past +40, hold a DB between feet",
     "sets": [
      {
       "weight": 40,
       "reps": 10
      },
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      }
     ]
    },
    {
     "name": "Weighted pull-up",
     "increment": 5,
     "repMin": 5,
     "repMax": 8,
     "addedLoad": true,
     "note": "Superset A2",
     "sets": [
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 7
      },
      {
       "weight": 40,
       "reps": 6
      }
     ]
    },
    {
     "name": "DB hammer curl",
     "increment": 0,
     "repMin": 10,
     "repMax": 15,
     "note": "Superset B1 · 25 lb DBs (max) · 60s rest · at 3×15 add 3-sec lowering",
     "sets": [
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      }
     ]
    },
    {
     "name": "DB overhead triceps extension",
     "increment": 0,
     "repMin": 10,
     "repMax": 15,
     "note": "Superset B2 · one 25 lb DB, two hands · 3-sec lowering",
     "sets": [
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      }
     ]
    }
   ]
  },
  {
   "name": "Mon lunch · office gym",
   "exercises": [
    {
     "name": "Seated DB shoulder press",
     "increment": 5,
     "repMin": 6,
     "repMax": 10,
     "note": "1 warm-up at 35 (don't log) · 2 min rest",
     "sets": [
      {
       "weight": 50,
       "reps": 8
      },
      {
       "weight": 50,
       "reps": 7
      },
      {
       "weight": 50,
       "reps": 6
      }
     ]
    },
    {
     "name": "Single-arm cable lateral raise",
     "increment": 5,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset C1 · reps per side · cable behind body · 60s rest · 5 lb drop set to failure after last set",
     "sets": [
      {
       "weight": 10,
       "reps": 15
      },
      {
       "weight": 10,
       "reps": 15
      },
      {
       "weight": 10,
       "reps": 14
      }
     ]
    },
    {
     "name": "Rope face pull",
     "increment": 5,
     "repMin": 15,
     "repMax": 20,
     "note": "Superset C2",
     "sets": [
      {
       "weight": 35,
       "reps": 16
      },
      {
       "weight": 35,
       "reps": 16
      },
      {
       "weight": 35,
       "reps": 16
      }
     ]
    },
    {
     "name": "Barbell shrug",
     "increment": 10,
     "repMin": 8,
     "repMax": 12,
     "note": "1 warm-up at 100 (don't log) · 1-sec hold at top · 75s rest",
     "sets": [
      {
       "weight": 165,
       "reps": 8
      },
      {
       "weight": 165,
       "reps": 8
      },
      {
       "weight": 165,
       "reps": 8
      },
      {
       "weight": 165,
       "reps": 8
      }
     ]
    }
   ]
  },
  {
   "name": "Tue AM · home",
   "exercises": [
    {
     "name": "1.5-rep DB lateral raise",
     "increment": 5,
     "repMin": 10,
     "repMax": 12,
     "note": "Superset A1 · 60s rest",
     "sets": [
      {
       "weight": 20,
       "reps": 10
      },
      {
       "weight": 20,
       "reps": 10
      },
      {
       "weight": 20,
       "reps": 10
      }
     ]
    },
    {
     "name": "Bent-over DB rear delt fly",
     "increment": 5,
     "repMin": 15,
     "repMax": 20,
     "note": "Superset A2",
     "sets": [
      {
       "weight": 10,
       "reps": 20
      },
      {
       "weight": 10,
       "reps": 20
      },
      {
       "weight": 10,
       "reps": 16
      }
     ]
    },
    {
     "name": "KB single-arm row",
     "increment": 0,
     "repMin": 10,
     "repMax": 15,
     "note": "55 lb KB (max) · reps per side · 60s rest · at 3×15 add 2-sec squeeze at top",
     "sets": [
      {
       "weight": 55,
       "reps": 12
      },
      {
       "weight": 55,
       "reps": 12
      },
      {
       "weight": 55,
       "reps": 12
      }
     ]
    }
   ]
  },
  {
   "name": "Tue lunch · office gym (chest & back A)",
   "exercises": [
    {
     "name": "Incline DB press",
     "increment": 5,
     "repMin": 6,
     "repMax": 10,
     "note": "Calibration week: start ~60s, leave 2 in reserve · 1–2 warm-ups (don't log) · 2 min rest",
     "sets": [
      {
       "weight": 0,
       "reps": 8
      },
      {
       "weight": 0,
       "reps": 8
      },
      {
       "weight": 0,
       "reps": 8
      }
     ]
    },
    {
     "name": "Chest-supported row",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset B1 · 60s rest · calibration week",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    },
    {
     "name": "Cable fly",
     "increment": 5,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset B2 · calibration week",
     "sets": [
      {
       "weight": 0,
       "reps": 12
      },
      {
       "weight": 0,
       "reps": 12
      },
      {
       "weight": 0,
       "reps": 12
      }
     ]
    },
    {
     "name": "EZ curl",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset C1 · 60s rest",
     "sets": [
      {
       "weight": 65,
       "reps": 12
      },
      {
       "weight": 65,
       "reps": 12
      },
      {
       "weight": 65,
       "reps": 10
      }
     ]
    },
    {
     "name": "Overhead rope extension",
     "increment": 5,
     "repMin": 10,
     "repMax": 15,
     "note": "Superset C2",
     "sets": [
      {
       "weight": 40,
       "reps": 10
      },
      {
       "weight": 40,
       "reps": 10
      },
      {
       "weight": 40,
       "reps": 10
      }
     ]
    }
   ]
  },
  {
   "name": "Wed · bike + core",
   "exercises": [
    {
     "name": "Bike",
     "kind": "cardio",
     "increment": 0,
     "repMin": 40,
     "repMax": 40,
     "note": "Easy: 80–90 W, HR under ~119 · pair the HR strap · miles optional",
     "sets": [
      {
       "weight": 8,
       "reps": 40
      }
     ]
    },
    {
     "name": "Weighted hanging leg raise",
     "increment": 5,
     "repMin": 10,
     "repMax": 15,
     "addedLoad": true,
     "note": "Superset A1 · DB between feet · 3-sec lowering · 60s rest",
     "sets": [
      {
       "weight": 5,
       "reps": 13
      },
      {
       "weight": 5,
       "reps": 13
      },
      {
       "weight": 5,
       "reps": 12
      },
      {
       "weight": 5,
       "reps": 12
      }
     ]
    },
    {
     "name": "Side plank",
     "kind": "hold",
     "increment": 0,
     "repMin": 30,
     "repMax": 45,
     "note": "Superset A2 · seconds per side",
     "sets": [
      {
       "weight": 0,
       "reps": 35
      },
      {
       "weight": 0,
       "reps": 35
      },
      {
       "weight": 0,
       "reps": 35
      }
     ]
    },
    {
     "name": "Ab wheel rollout",
     "kind": "bodyweight",
     "increment": 0,
     "repMin": 8,
     "repMax": 12,
     "note": "60s rest",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    }
   ]
  },
  {
   "name": "Thu AM · home",
   "exercises": [
    {
     "name": "Weighted chin-up (palms toward you)",
     "increment": 5,
     "repMin": 5,
     "repMax": 8,
     "addedLoad": true,
     "note": "Superset A1 · 90s rest after each pair · past +40, hold a DB between feet",
     "sets": [
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      },
      {
       "weight": 40,
       "reps": 8
      }
     ]
    },
    {
     "name": "Feet-elevated weighted handle push-up",
     "increment": 0,
     "repMin": 10,
     "repMax": 15,
     "addedLoad": true,
     "note": "Superset A2 · vest maxed · at 4×15 add 3-sec lowering",
     "sets": [
      {
       "weight": 40,
       "reps": 14
      },
      {
       "weight": 40,
       "reps": 14
      },
      {
       "weight": 40,
       "reps": 13
      },
      {
       "weight": 40,
       "reps": 12
      }
     ]
    },
    {
     "name": "DB curl (3-sec lowering)",
     "increment": 0,
     "repMin": 10,
     "repMax": 15,
     "note": "Superset B1 · 25 lb DBs (max) · 60s rest",
     "sets": [
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      }
     ]
    },
    {
     "name": "DB kickback",
     "increment": 0,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset B2 · 25 lb DB · reps per arm",
     "sets": [
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      }
     ]
    }
   ]
  },
  {
   "name": "Thu lunch · office gym",
   "exercises": [
    {
     "name": "Standing barbell overhead press",
     "increment": 5,
     "repMin": 6,
     "repMax": 10,
     "note": "1–2 warm-ups (don't log) · 2 min rest",
     "sets": [
      {
       "weight": 105,
       "reps": 10
      },
      {
       "weight": 105,
       "reps": 10
      },
      {
       "weight": 105,
       "reps": 8
      }
     ]
    },
    {
     "name": "Lean-away single-arm lateral raise",
     "increment": 5,
     "repMin": 10,
     "repMax": 15,
     "note": "Reps per side · no rest between sides",
     "sets": [
      {
       "weight": 15,
       "reps": 15
      },
      {
       "weight": 15,
       "reps": 15
      },
      {
       "weight": 15,
       "reps": 13
      },
      {
       "weight": 15,
       "reps": 13
      }
     ]
    },
    {
     "name": "Heavy DB/Smith shrug",
     "increment": 10,
     "repMin": 10,
     "repMax": 15,
     "note": "Superset C1 · 2-sec hold at top · 60s rest",
     "sets": [
      {
       "weight": 155,
       "reps": 12
      },
      {
       "weight": 155,
       "reps": 12
      },
      {
       "weight": 155,
       "reps": 12
      }
     ]
    },
    {
     "name": "Reverse pec deck",
     "increment": 5,
     "repMin": 15,
     "repMax": 20,
     "note": "Superset C2",
     "sets": [
      {
       "weight": 65,
       "reps": 15
      },
      {
       "weight": 65,
       "reps": 15
      },
      {
       "weight": 65,
       "reps": 13
      }
     ]
    },
    {
     "name": "Lat pulldown",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "75s rest · calibration week",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    }
   ]
  },
  {
   "name": "Fri AM · home",
   "exercises": [
    {
     "name": "Seated DB lateral raise",
     "increment": 5,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset A1 · 45s rest · last set drop to 15s to failure",
     "sets": [
      {
       "weight": 20,
       "reps": 13
      },
      {
       "weight": 20,
       "reps": 13
      },
      {
       "weight": 20,
       "reps": 13
      }
     ]
    },
    {
     "name": "KB single-arm shrug",
     "increment": 0,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset A2 · 55 lb KB (max) · now a 3-sec hold · reps per side",
     "sets": [
      {
       "weight": 55,
       "reps": 12
      },
      {
       "weight": 55,
       "reps": 12
      },
      {
       "weight": 55,
       "reps": 12
      }
     ]
    },
    {
     "name": "Forearm rope roller",
     "increment": 0,
     "repMin": 3,
     "repMax": 4,
     "note": "Reps = full rolls up and down · 60s rest",
     "sets": [
      {
       "weight": 10,
       "reps": 4
      }
     ]
    },
    {
     "name": "Reverse-grip DB curl",
     "increment": 0,
     "repMin": 12,
     "repMax": 15,
     "note": "25 lb DBs · forearms/brachialis",
     "sets": [
      {
       "weight": 25,
       "reps": 12
      },
      {
       "weight": 25,
       "reps": 12
      }
     ]
    }
   ]
  },
  {
   "name": "Fri lunch · office gym (chest & back B)",
   "exercises": [
    {
     "name": "Flat barbell bench",
     "increment": 10,
     "repMin": 6,
     "repMax": 10,
     "note": "Calibration week: start ~205 · 1–2 warm-ups (don't log) · 2 min rest",
     "sets": [
      {
       "weight": 0,
       "reps": 8
      },
      {
       "weight": 0,
       "reps": 8
      },
      {
       "weight": 0,
       "reps": 8
      }
     ]
    },
    {
     "name": "Seated cable row",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset B1 · 60s rest · calibration week",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    },
    {
     "name": "Pec deck",
     "increment": 5,
     "repMin": 12,
     "repMax": 15,
     "note": "Superset B2 · calibration week",
     "sets": [
      {
       "weight": 0,
       "reps": 12
      },
      {
       "weight": 0,
       "reps": 12
      },
      {
       "weight": 0,
       "reps": 12
      }
     ]
    },
    {
     "name": "Preacher curl",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset C1 · 60s rest",
     "sets": [
      {
       "weight": 30,
       "reps": 8
      },
      {
       "weight": 30,
       "reps": 8
      },
      {
       "weight": 30,
       "reps": 8
      }
     ]
    },
    {
     "name": "EZ skull crusher",
     "increment": 5,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset C2 · achy elbows → overhead cable extension instead",
     "sets": [
      {
       "weight": 60,
       "reps": 11
      },
      {
       "weight": 60,
       "reps": 10
      },
      {
       "weight": 60,
       "reps": 9
      }
     ]
    }
   ]
  },
  {
   "name": "Sat · bike + core",
   "exercises": [
    {
     "name": "Bike",
     "kind": "cardio",
     "increment": 0,
     "repMin": 40,
     "repMax": 40,
     "note": "No Garmin flags → add 3–4 × 1 min hard (~200 W), full recovery between",
     "sets": [
      {
       "weight": 8,
       "reps": 40
      }
     ]
    },
    {
     "name": "Weighted plank",
     "kind": "hold",
     "addedLoad": true,
     "increment": 0,
     "repMin": 30,
     "repMax": 60,
     "note": "Superset A1 · +40 vest · 45s rest",
     "sets": [
      {
       "weight": 40,
       "reps": 35
      },
      {
       "weight": 40,
       "reps": 35
      },
      {
       "weight": 40,
       "reps": 35
      }
     ]
    },
    {
     "name": "Hanging oblique knee raise",
     "kind": "bodyweight",
     "increment": 0,
     "repMin": 8,
     "repMax": 12,
     "note": "Superset A2 · reps per side",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    },
    {
     "name": "KB suitcase carry / march",
     "kind": "hold",
     "increment": 0,
     "repMin": 45,
     "repMax": 60,
     "note": "55 lb KB · seconds per side",
     "sets": [
      {
       "weight": 55,
       "reps": 50
      },
      {
       "weight": 55,
       "reps": 50
      },
      {
       "weight": 55,
       "reps": 50
      }
     ]
    }
   ]
  },
  {
   "name": "Sun · core",
   "exercises": [
    {
     "name": "L-sit / tuck hold",
     "kind": "hold",
     "increment": 0,
     "repMin": 25,
     "repMax": 35,
     "note": "Superset A1 · 45s rest",
     "sets": [
      {
       "weight": 0,
       "reps": 30
      },
      {
       "weight": 0,
       "reps": 30
      },
      {
       "weight": 0,
       "reps": 30
      }
     ]
    },
    {
     "name": "Hollow body hold",
     "kind": "hold",
     "increment": 0,
     "repMin": 35,
     "repMax": 45,
     "note": "Superset A2",
     "sets": [
      {
       "weight": 0,
       "reps": 40
      },
      {
       "weight": 0,
       "reps": 40
      },
      {
       "weight": 0,
       "reps": 40
      }
     ]
    },
    {
     "name": "Slow hanging leg raise",
     "increment": 5,
     "repMin": 10,
     "repMax": 15,
     "addedLoad": true,
     "note": "5 lb DB between feet · 3-sec lowering · 60s rest",
     "sets": [
      {
       "weight": 5,
       "reps": 12
      },
      {
       "weight": 5,
       "reps": 12
      },
      {
       "weight": 5,
       "reps": 12
      }
     ]
    },
    {
     "name": "Ab wheel rollout (max)",
     "kind": "bodyweight",
     "increment": 0,
     "repMin": 8,
     "repMax": 15,
     "note": "2 sets to 1 short of form breaking · sore from Saturday → skip this one",
     "sets": [
      {
       "weight": 0,
       "reps": 10
      },
      {
       "weight": 0,
       "reps": 10
      }
     ]
    }
   ]
  },
  {
   "name": "Dog walk",
   "exercises": [
    {
     "name": "Dog walk",
     "kind": "cardio",
     "increment": 0,
     "repMin": 30,
     "repMax": 30,
     "note": "Daily · miles / minutes",
     "sets": [
      {
       "weight": 2,
       "reps": 30
      }
     ]
    }
   ]
  }
 ]
};
