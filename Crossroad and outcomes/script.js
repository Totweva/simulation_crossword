/* ============================================================
   CROSSROADS — Playable Vertical Slice
   Phase 2: Chinedu Okafor · Chapters 01–04 · Two endings
   Created by Kenneth Ojimba
   ============================================================ */
(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════
     GAME DATA
     ═══════════════════════════════════════════════════════════ */
  const CHAR = {
    id: 'chinedu',
    name: 'Chinedu',
    fullName: 'Chinedu Okafor',
    location: 'Enugu',
    stats: {
      health: 85, emotional: 75, happiness: 70, knowledge: 55,
      discipline: 40, confidence: 65, creativity: 60, resilience: 55,
      integrity: 60, reputation: 65, socialSupport: 70, familyBonds: 75,
      career: 0, fulfillment: 50, financialLiteracy: 35, stress: 20,
      freedom: 40, communityImpact: 20
    },
    finance: { income: 0, savings: 0, debt: 0 }
  };

  /* ═══════════════════════════════════════════════════════════
     STORY GRAPH — Chapters 01–04
     ═══════════════════════════════════════════════════════════ */
  const STORY = [
    /* ─── CHAPTER 01: THE BEGINNING (ages 0–5, caregiver decisions) ─── */
    {
      id: 'ch01_start', chapter: 1, chapterTitle: 'The Beginning',
      age: 0, location: 'Enugu',
      bg: 'warm-home',
      narration: 'Enugu, 2004. A quiet street in Independence Layout. In a warm room, a child is born.',
      speaker: 'NARRATOR',
      text: 'The first cry was loud, healthy, insistent. His mother held him for a long time before letting anyone else close.',
      next: 'ch01_choice1'
    },
    {
      id: 'ch01_choice1', chapter: 1, chapterTitle: 'The Beginning',
      age: 1, location: 'Enugu',
      bg: 'warm-home',
      speaker: 'NARRATOR',
      text: 'A year later. The child is healthy but restless. His mother must decide how much freedom to give him.',
      choices: [
        {
          id: 'A', label: 'Keep him close, hold him often, let him explore only when watched carefully.',
          effects: { emotional: +5, familyBonds: +5, resilience: -2 },
          next: 'ch01_result1', memory: 'His mother held him closely that year. He grew gentle and a little cautious.'
        },
        {
          id: 'B', label: 'Let him fall sometimes, let him learn, watch from a distance.',
          effects: { resilience: +5, confidence: +3, familyBonds: +2 },
          next: 'ch01_result1', memory: 'He fell often that year. He always got up. His mother watched with pride.'
        },
        {
          id: 'C', label: 'Let the nanny handle most of the day — work is demanding.',
          effects: { familyBonds: -5, emotional: -2, financialLiteracy: +2 },
          next: 'ch01_result1', memory: 'The nanny raised him that year. His mother was building a career. Both were doing their best.'
        }
      ]
    },
    {
      id: 'ch01_result1', chapter: 1, chapterTitle: 'The Beginning',
      age: 3, location: 'Enugu',
      bg: 'warm-home',
      speaker: 'NARRATOR',
      text: 'Age three. He is beginning to notice the world. A family gathering is happening. The house is full of voices.',
      next: 'ch01_choice2'
    },
    {
      id: 'ch01_choice2', chapter: 1, chapterTitle: 'The Beginning',
      age: 3, location: 'Enugu',
      bg: 'family-gathering',
      speaker: 'NARRATOR',
      text: 'His grandmother says, "This boy will be great. You will see." His father nods. His mother smiles but says nothing.',
      choices: [
        {
          id: 'A', label: 'The family begins saving immediately for his education.',
          effects: { financialLiteracy: +5, knowledge: +3, familyBonds: +3 },
          next: 'ch01_result2', memory: 'They began saving for his future while he could barely walk. The expectation was already there.'
        },
        {
          id: 'B', label: 'They decide to let him choose his own path later. No pressure now.',
          effects: { freedom: +5, emotional: +3, familyBonds: +1 },
          next: 'ch01_result2', memory: 'His parents agreed not to decide his life for him. That was the first gift they gave him.'
        }
      ]
    },
    {
      id: 'ch01_result2', chapter: 1, chapterTitle: 'The Beginning',
      age: 5, location: 'Enugu',
      bg: 'warm-home',
      speaker: 'NARRATOR',
      text: 'Age five. He knows his alphabet. He knows his family name means something in this city. He is about to learn something new.',
      next: 'ch02_start'
    },

    /* ─── CHAPTER 02: THE FOUNDATION (ages 6–12) ─── */
    {
      id: 'ch02_start', chapter: 2, chapterTitle: 'The Foundation',
      age: 6, location: 'Enugu',
      bg: 'primary-school',
      speaker: 'NARRATOR',
      text: 'The first day of primary school. The uniform is new. The shoes are polished. His mother kneels to straighten his collar.',
      next: 'ch02_text1'
    },
    {
      id: 'ch02_text1', chapter: 2, chapterTitle: 'The Foundation',
      age: 6, location: 'Enugu',
      bg: 'primary-school',
      speaker: 'MOTHER',
      text: '"Be good. Be smart. Make us proud." She kissed his forehead. He nodded, understanding none of it yet.',
      next: 'ch02_choice1'
    },
    {
      id: 'ch02_choice1', chapter: 2, chapterTitle: 'The Foundation',
      age: 7, location: 'Enugu',
      bg: 'primary-school',
      speaker: 'NARRATOR',
      text: 'First year of school. He is bright — brighter than most. But he is also easily distracted. The teacher calls his mother.',
      choices: [
        {
          id: 'A', label: 'His mother sits with him every evening, teaching him discipline through routine.',
          effects: { discipline: +8, knowledge: +5, familyBonds: +4 },
          next: 'ch02_result1', memory: 'She sat with him every evening for a year. He hated it at the time. He would thank her later.'
        },
        {
          id: 'B', label: 'She trusts him to manage himself. He is old enough to know better.',
          effects: { freedom: +5, confidence: +3, discipline: -3 },
          next: 'ch02_result1', memory: 'She gave him space. He learned to manage himself — or not — on his own terms.'
        },
        {
          id: 'C', label: 'She hires a tutor instead. Her time is limited.',
          effects: { knowledge: +6, familyBonds: -3 },
          next: 'ch02_result1', memory: 'A tutor handled what his mother could not. He learned fast. He missed her.'
        }
      ]
    },
    {
      id: 'ch02_result1', chapter: 2, chapterTitle: 'The Foundation',
      age: 10, location: 'Enugu',
      bg: 'primary-school',
      speaker: 'NARRATOR',
      text: 'Age ten. He has friends now. One of them, Emeka, is a troublemaker. The kind that is fun to be around.',
      next: 'ch02_choice2'
    },
    {
      id: 'ch02_choice2', chapter: 2, chapterTitle: 'The Foundation',
      age: 10, location: 'Enugu',
      bg: 'primary-school',
      speaker: 'EMEKA',
      text: '"Come. Let\'s go to the market. We won\'t get caught. It\'s just for fun."',
      choices: [
        {
          id: 'A', label: 'Go with him. It\'s just for fun.',
          effects: { reputation: -5, discipline: -4, confidence: +3, happiness: +4 },
          next: 'ch02_result2a', memory: 'They got caught. It was funny at the time. It was less funny later.'
        },
        {
          id: 'B', label: 'Refuse. Stay and finish homework.',
          effects: { discipline: +5, knowledge: +3, reputation: +3 },
          next: 'ch02_result2b', memory: 'He stayed. He was called boring. He got the best result in the class that term.'
        },
        {
          id: 'C', label: 'Go, but only to make sure Emeka doesn\'t do anything worse.',
          effects: { integrity: +4, confidence: +2, reputation: -2 },
          next: 'ch02_result2c', memory: 'He went — not to cause trouble, but to prevent it. He was starting to understand leadership.'
        }
      ]
    },
    {
      id: 'ch02_result2a', chapter: 2, chapterTitle: 'The Foundation',
      age: 11, location: 'Enugu', bg: 'primary-school',
      speaker: 'NARRATOR', text: 'The market incident was a small mistake. His father found out. He was grounded for two weeks.',
      next: 'ch02_end'
    },
    {
      id: 'ch02_result2b', chapter: 2, chapterTitle: 'The Foundation',
      age: 11, location: 'Enugu', bg: 'primary-school',
      speaker: 'NARRATOR', text: 'He was called boring. The following term, he won the class prize. Nobody called him boring again.',
      next: 'ch02_end'
    },
    {
      id: 'ch02_result2c', chapter: 2, chapterTitle: 'The Foundation',
      age: 11, location: 'Enugu', bg: 'primary-school',
      speaker: 'NARRATOR', text: 'He managed Emeka. Emeka respected him more for it. So did the teacher.',
      next: 'ch02_end'
    },
    {
      id: 'ch02_end', chapter: 2, chapterTitle: 'The Foundation',
      age: 12, location: 'Enugu', bg: 'primary-school',
      speaker: 'NARRATOR', text: 'Primary school ends. Secondary school begins. The stakes get higher.',
      next: 'ch03_start'
    },

    /* ─── CHAPTER 03: THE AWAKENING (ages 13–17) ─── */
    {
      id: 'ch03_start', chapter: 3, chapterTitle: 'The Awakening',
      age: 13, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR',
      text: 'Secondary school. The uniform is different. The friends are new. The pressure to belong is real.',
      next: 'ch03_choice1'
    },
    {
      id: 'ch03_choice1', chapter: 3, chapterTitle: 'The Awakening',
      age: 14, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR',
      text: 'A group of older boys want him to join their circle. They are popular. They are also reckless.',
      choices: [
        {
          id: 'A', label: 'Join them. Popularity has value.',
          effects: { reputation: +8, confidence: +5, discipline: -6, integrity: -3 },
          next: 'ch03_result1a', memory: 'He joined. They were useful. They were also a trap.'
        },
        {
          id: 'B', label: 'Stay apart. Build his own reputation on work.',
          effects: { discipline: +6, integrity: +4, reputation: +2, happiness: -3 },
          next: 'ch03_result1b', memory: 'He walked away. It was lonely. It was also the beginning of something stronger.'
        },
        {
          id: 'C', label: 'Join, but keep his distance emotionally. Observe, don\'t absorb.',
          effects: { confidence: +3, reputation: +4, resilience: +2 },
          next: 'ch03_result1c', memory: 'He learned to walk between worlds. A skill that would serve him well.'
        }
      ]
    },
    {
      id: 'ch03_result1a', chapter: 3, chapterTitle: 'The Awakening',
      age: 15, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR', text: 'The group gave him access. It also gave him a reputation he hadn\'t chosen. He was learning the cost of belonging.',
      next: 'ch03_choice2'
    },
    {
      id: 'ch03_result1b', chapter: 3, chapterTitle: 'The Awakening',
      age: 15, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR', text: 'He spent those years studying, drawing, thinking. He was alone a lot. He was also becoming himself.',
      next: 'ch03_choice2'
    },
    {
      id: 'ch03_result1c', chapter: 3, chapterTitle: 'The Awakening',
      age: 15, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR', text: 'He learned to observe without absorbing. To be present without being consumed. It was a skill.',
      next: 'ch03_choice2'
    },
    {
      id: 'ch03_choice2', chapter: 3, chapterTitle: 'The Awakening',
      age: 16, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR',
      text: 'A girl in his class — Ngozi — asks him to help her with a subject. He has feelings he doesn\'t fully understand.',
      choices: [
        {
          id: 'A', label: 'Help her. Spend time with her. Let whatever happens, happen.',
          effects: { happiness: +6, emotional: +3, knowledge: +2, freedom: +3 },
          next: 'ch03_result2', memory: 'Ngozi became his first real relationship. She taught him things books could not.'
        },
        {
          id: 'B', label: 'Help her once, then keep a polite distance. Exams matter more.',
          effects: { knowledge: +5, discipline: +3, emotional: -2 },
          next: 'ch03_result2', memory: 'He helped her once. Then he went back to his books. He always wondered.'
        },
        {
          id: 'C', label: 'Refuse gently. He has too much on his plate.',
          effects: { discipline: +2, socialSupport: -3, happiness: -2 },
          next: 'ch03_result2', memory: 'He said no. He never knew if it was the right choice.'
        }
      ]
    },
    {
      id: 'ch03_result2', chapter: 3, chapterTitle: 'The Awakening',
      age: 17, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR', text: 'Final year of secondary school. WAEC is approaching. Everyone is nervous. He is not sure he is.',
      next: 'ch03_choice3'
    },
    {
      id: 'ch03_choice3', chapter: 3, chapterTitle: 'The Awakening',
      age: 17, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR',
      text: 'Two weeks before WAEC. His father offers a choice.',
      choices: [
        {
          id: 'A', label: 'Study intensively. Nothing else matters for two weeks.',
          effects: { knowledge: +8, discipline: +4, stress: +6, happiness: -3 },
          next: 'ch03_end', memory: 'He studied like his life depended on it. Perhaps it did.'
        },
        {
          id: 'B', label: 'Study, but also sleep, eat well, and see friends. Balance.',
          effects: { knowledge: +4, health: +3, emotional: +3, happiness: +2 },
          next: 'ch03_end', memory: 'He chose balance. He was sharper for it.'
        },
        {
          id: 'C', label: 'Trust what he already knows. Rest and confidence.',
          effects: { confidence: +5, knowledge: +1, stress: -3 },
          next: 'ch03_end', memory: 'He trusted himself. Either way, he would learn something.'
        }
      ]
    },
    {
      id: 'ch03_end', chapter: 3, chapterTitle: 'The Awakening',
      age: 18, location: 'Enugu', bg: 'secondary-school',
      speaker: 'NARRATOR', text: 'WAEC results come. He did well enough. University is possible. The Crossroads is here.',
      next: 'ch04_start'
    },

    /* ─── CHAPTER 04: THE CROSSROADS (ages 18–25) ─── */
    {
      id: 'ch04_start', chapter: 4, chapterTitle: 'The Crossroads',
      age: 18, location: 'Enugu', bg: 'university',
      speaker: 'NARRATOR',
      text: 'JAMB is written. The result is decent. But university is not the only path. His father asks him, one evening, what he wants.',
      next: 'ch04_choice1'
    },
    {
      id: 'ch04_choice1', chapter: 4, chapterTitle: 'The Crossroads',
      age: 18, location: 'Enugu', bg: 'university',
      speaker: 'FATHER',
      text: '"What do you want to do with your life?" — a simple question. Not a simple answer.',
      choices: [
        {
          id: 'A', label: 'Go to university. Study Engineering like his father.',
          effects: { knowledge: +8, career: +5, familyBonds: +5, fulfillment: -3 },
          next: 'ch04_uni', memory: 'He chose the safe path. His father was proud. Part of him was not.'
        },
        {
          id: 'B', label: 'Go to university. Study something he actually loves.',
          effects: { knowledge: +6, fulfillment: +8, familyBonds: -3, confidence: +3 },
          next: 'ch04_uni', memory: 'He chose himself. His father was uncertain. He was sure.'
        },
        {
          id: 'C', label: 'Learn a trade. Build something with his hands.',
          effects: { discipline: +6, resilience: +5, financialLiteracy: +4, knowledge: -2 },
          next: 'ch04_trade', memory: 'He chose the harder road. He built things. He was proud of them.'
        },
        {
          id: 'D', label: 'Start a small business. Time is money.',
          effects: { financialLiteracy: +6, resilience: +4, stress: +5, career: +3 },
          next: 'ch04_business', memory: 'He chose to risk. He started with very little. He learned fast.'
        }
      ]
    },
    {
      id: 'ch04_uni', chapter: 4, chapterTitle: 'The Crossroads',
      age: 21, location: 'Enugu', bg: 'university',
      speaker: 'NARRATOR', text: 'Three years into university. He has learned a lot. He has also learned that not everything can be learned in a classroom.',
      next: 'ch04_choice2'
    },
    {
      id: 'ch04_trade', chapter: 4, chapterTitle: 'The Crossroads',
      age: 21, location: 'Enugu', bg: 'workshop',
      speaker: 'NARRATOR', text: 'Three years into his trade. His hands are skilled. His reputation is growing. His father still does not fully understand.',
      next: 'ch04_choice2'
    },
    {
      id: 'ch04_business', chapter: 4, chapterTitle: 'The Crossroads',
      age: 21, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR', text: 'Three years into his business. Small. Steady. Sometimes barely breaking even. Sometimes more.',
      next: 'ch04_choice2'
    },
    {
      id: 'ch04_choice2', chapter: 4, chapterTitle: 'The Crossroads',
      age: 22, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR',
      text: 'A close friend — Emeka from primary school — brings an investment opportunity. High returns. Fast. He needs ₦150,000.',
      choices: [
        {
          id: 'A', label: 'Invest everything. This is the break he\'s been waiting for.',
          effects: { financialLiteracy: -5, savings: -150000, stress: +10, reputation: -3 },
          next: 'ch04_scam_a', memory: 'It was a scam. He lost it all. He learned something that no school could teach.'
        },
        {
          id: 'B', label: 'Invest a small portion — ₦30,000. Test the waters.',
          effects: { financialLiteracy: +3, savings: -30000, confidence: +3 },
          next: 'ch04_small_b', memory: 'It was a scam, but smaller. He protected most of it. He learned cheaply.'
        },
        {
          id: 'C', label: 'Decline. Protect the savings. Investigate later.',
          effects: { financialLiteracy: +8, savings: 0, confidence: +5 },
          next: 'ch04_decline', memory: 'He said no. Emeka was not happy. Emeka later lost more than he had.'
        },
        {
          id: 'D', label: 'Ask his father to investigate. Take advice from experience.',
          effects: { familyBonds: +5, financialLiteracy: +5, knowledge: +3 },
          next: 'ch04_advice', memory: 'His father made a call. The "opportunity" disappeared. He learned the value of wise counsel.'
        }
      ]
    },
    {
      id: 'ch04_scam_a', chapter: 4, chapterTitle: 'The Crossroads',
      age: 22, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR', text: 'The investment collapsed. Emeka was not who he claimed to be. A hard lesson, learned early.',
      next: 'ch04_end'
    },
    {
      id: 'ch04_small_b', chapter: 4, chapterTitle: 'The Crossroads',
      age: 22, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR', text: 'He lost ₦30,000. Small enough to survive. Large enough to remember.',
      next: 'ch04_end'
    },
    {
      id: 'ch04_decline', chapter: 4, chapterTitle: 'The Crossroads',
      age: 22, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR', text: 'He kept his money. Emeka lost everything. Their friendship did not survive.',
      next: 'ch04_end'
    },
    {
      id: 'ch04_advice', chapter: 4, chapterTitle: 'The Crossroads',
      age: 22, location: 'Enugu', bg: 'market',
      speaker: 'NARRATOR', text: 'His father, quietly, saved him. Not just the money — the confidence in asking.',
      next: 'ch04_end'
    },
    {
      id: 'ch04_end', chapter: 4, chapterTitle: 'The Crossroads',
      age: 25, location: 'Enugu', bg: 'warm-home',
      speaker: 'NARRATOR',
      text: 'Age twenty-five. He is no longer a child. He is no longer his father\'s son in quite the same way. He is himself.',
      next: 'ENDING_CALC'
    }
  ];

  /* ═══════════════════════════════════════════════════════════
     GAME STATE
     ═══════════════════════════════════════════════════════════ */
  const state = {
    char: null,
    stats: null,
    finance: null,
    currentEventId: null,
    memories: [],
    flags: {},
    history: []
  };

  /* ═══════════════════════════════════════════════════════════
     AUDIO ENGINE (procedural, Web Audio API)
     ═══════════════════════════════════════════════════════════ */
  const Audio = {
    ctx: null,
    master: null,
    musicGain: null,
    sfxGain: null,
    enabled: false,
    currentPad: null,
    currentMotif: null,
    motifTimer: null,

    init() {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.6;
        this.master.connect(this.ctx.destination);
        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.35;
        this.musicGain.connect(this.master);
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.25;
        this.sfxGain.connect(this.master);
        this.enabled = true;
      } catch (e) {
        console.warn('Audio unavailable:', e);
      }
    },

    playNote(freq, dur = 0.5, type = 'sine', gain = 0.3, when = null) {
      if (!this.enabled) return;
      const t = when || this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + dur + 0.1);
    },

    playSfx(freq = 440, dur = 0.12, type = 'sine', gain = 0.15) {
      if (!this.enabled) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(gain, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    },

    click() { this.playSfx(660, 0.08, 'triangle', 0.1); },
    hover() { this.playSfx(880, 0.05, 'sine', 0.05); },
    confirm() { this.playSfx(550, 0.15, 'sine', 0.12); setTimeout(() => this.playSfx(880, 0.2, 'sine', 0.1), 60); },
    chapter() { this.playSfx(440, 0.3, 'triangle', 0.1); setTimeout(() => this.playSfx(550, 0.3, 'triangle', 0.1), 120); setTimeout(() => this.playSfx(660, 0.4, 'triangle', 0.1), 240); },

    /* Ambient pad — cinematic drone in D minor-ish */
    startPad() {
      if (!this.enabled || this.currentPad) return;
      const t = this.ctx.currentTime;
      const notes = [146.83, 174.61, 220.00, 261.63]; // D3, F3, A3, C4
      const oscs = notes.map((f, i) => {
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = 0;
        g.gain.linearRampToValueAtTime(0.04, t + 2 + i * 0.5);
        o.connect(g);
        g.connect(this.musicGain);
        o.start();
        return { osc: o, gain: g };
      });
      this.currentPad = oscs;
    },

    stopPad() {
      if (!this.currentPad) return;
      const t = this.ctx.currentTime;
      this.currentPad.forEach(({ osc, gain }) => {
        try {
          gain.gain.linearRampToValueAtTime(0, t + 1.5);
          osc.stop(t + 1.6);
        } catch (e) {}
      });
      this.currentPad = null;
    },

    /* Gentle character motif — small melodic sequence */
    startMotif() {
      if (!this.enabled || this.currentMotif) return;
      // Chinedu's motif: gentle, hopeful, a little reserved
      const seq = [587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 0];
      let i = 0;
      const tick = () => {
        if (!this.currentMotif) return;
        const n = seq[i % seq.length];
        if (n > 0) this.playNote(n, 0.6, 'sine', 0.08);
        i++;
        this.motifTimer = setTimeout(tick, 900);
      };
      this.currentMotif = true;
      tick();
    },

    stopMotif() {
      this.currentMotif = null;
      if (this.motifTimer) { clearTimeout(this.motifTimer); this.motifTimer = null; }
    },

    /* Ending chord — resolution */
    playEndingChord(mode = 'hopeful') {
      if (!this.enabled) return;
      const chords = {
        hopeful: [261.63, 329.63, 392.00, 523.25], // C major
        bittersweet: [220.00, 261.63, 329.63, 392.00], // A minor
        warm: [174.61, 220.00, 261.63, 349.23] // F major
      };
      const notes = chords[mode] || chords.hopeful;
      notes.forEach((f, i) => {
        setTimeout(() => this.playNote(f, 2.5, 'sine', 0.12), i * 180);
      });
    }
  };

  /* ═══════════════════════════════════════════════════════════
     UI ELEMENTS
     ═══════════════════════════════════════════════════════════ */
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const el = {
    startGate: $('#startGate'),
    startBtn: $('#startBtn'),
    intro: $('#intro'),
    introCanvas: $('#introCanvas'),
    introLines: $('#introLines'),
    introSkip: $('#introSkip'),
    mainMenu: $('#mainMenu'),
    menuCanvas: $('#menuCanvas'),
    continueBtn: $('#continueBtn'),
    continueHint: $('#continueHint'),
    charSelect: $('#charSelect'),
    gameScreen: $('#gameScreen'),
    gameCanvas: $('#gameCanvas'),
    hudName: $('#hudName'),
    hudAge: $('#hudAge'),
    hudLoc: $('#hudLoc'),
    hudChapterNum: $('#hudChapterNum'),
    hudChapterTitle: $('#hudChapterTitle'),
    hudMoney: $('#hudMoney'),
    statsBtn: $('#statsBtn'),
    menuBtn: $('#menuBtn'),
    scene: $('#scene'),
    sceneBg: $('#sceneBg'),
    scenePortrait: $('#scenePortrait'),
    narrative: $('#narrative'),
    narrativeText: $('#narrativeText'),
    narrativeNext: $('#narrativeNext'),
    choices: $('#choices'),
    statsPanel: $('#statsPanel'),
    statsClose: $('#statsClose'),
    statsGrid: $('#statsGrid'),
    finIncome: $('#finIncome'),
    finSavings: $('#finSavings'),
    finDebt: $('#finDebt'),
    pausePanel: $('#pausePanel'),
    pauseClose: $('#pauseClose'),
    saveBtn: $('#saveBtn'),
    quitBtn: $('#quitBtn'),
    endingScreen: $('#endingScreen'),
    endingTitle: $('#endingTitle'),
    endingSubtitle: $('#endingSubtitle'),
    endingSummary: $('#endingSummary'),
    endingStats: $('#endingStats'),
    endingMissed: $('#endingMissed'),
    endingRestart: $('#endingRestart'),
    endingMenu: $('#endingMenu'),
    infoModal: $('#infoModal'),
    modalContent: $('#modalContent')
  };

  /* ═══════════════════════════════════════════════════════════
     CANVAS ATMOSPHERE — shared across screens
     ═══════════════════════════════════════════════════════════ */
  function initAtmosphere(canvas, mood = 'menu') {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    let blobs = [];
    let t = 0;
    let raf;

    const palettes = {
      menu: [ { h: 35, s: 55, l: 60 }, { h: 20, s: 50, l: 45 }, { h: 280, s: 30, l: 25 } ],
      warm: [ { h: 35, s: 70, l: 65 }, { h: 15, s: 60, l: 50 } ],
      cool: [ { h: 200, s: 40, l: 55 }, { h: 220, s: 35, l: 35 } ],
      dusk: [ { h: 25, s: 65, l: 50 }, { h: 280, s: 40, l: 30 } ]
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      blobs = [];
      const n = 6;
      const pal = palettes[mood] || palettes.menu;
      for (let i = 0; i < n; i++) {
        const p = pal[i % pal.length];
        blobs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 200 + Math.random() * 300,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          hue: p.h,
          sat: p.s,
          lit: p.l,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function frame() {
      t += 0.005;
      ctx.clearRect(0, 0, w, h);
      // Deep background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#12100c');
      bg.addColorStop(1, '#0a0806');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      for (const b of blobs) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;
        const pulse = 1 + Math.sin(t + b.phase) * 0.15;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * pulse);
        g.addColorStop(0, `hsla(${b.hue}, ${b.sat}%, ${b.lit}%, 0.22)`);
        g.addColorStop(1, `hsla(${b.hue}, ${b.sat}%, ${b.lit}%, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(b.x - b.r * pulse, b.y - b.r * pulse, b.r * pulse * 2, b.r * pulse * 2);
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', () => {
      clearTimeout(resize._t);
      resize._t = setTimeout(resize, 200);
    });
    frame();
    return { stop: () => cancelAnimationFrame(raf) };
  }

  /* ═══════════════════════════════════════════════════════════
     SCREEN MANAGEMENT
     ═══════════════════════════════════════════════════════════ */
  const screens = ['intro', 'mainMenu', 'charSelect', 'gameScreen', 'endingScreen'];
  let currentScreen = null;

  function showScreen(name) {
    screens.forEach(s => {
      const node = document.getElementById(s);
      if (node) node.classList.toggle('active', s === name);
    });
    currentScreen = name;
  }

  /* ═══════════════════════════════════════════════════════════
     INTRO SEQUENCE
     ═══════════════════════════════════════════════════════════ */
  const INTRO_LINES = [
    'Every life begins with a possibility.',
    'Some are born into abundance.',
    'Others arrive with nothing but hope.',
    'Some inherit opportunity.',
    'Others must create their own.',
    'But between the beginning and the end...',
    '...lie thousands of choices.',
    'Every decision opens a door.',
    'Every door leads somewhere.',
    'This is your life.',
    'What will you make of it?'
  ];

  function runIntro() {
    el.intro.classList.add('active');
    const atmo = initAtmosphere(el.introCanvas, 'dusk');
    el.introLines.innerHTML = '';

    let i = 0;
    const showNext = () => {
      if (i >= INTRO_LINES.length) {
        setTimeout(() => {
          el.intro.classList.remove('active');
          atmo.stop();
          showScreen('mainMenu');
          Audio.startPad();
        }, 1200);
        return;
      }
      const p = document.createElement('p');
      p.textContent = INTRO_LINES[i];
      p.style.animationDelay = '0s';
      el.introLines.appendChild(p);
      // Fade older lines
      Array.from(el.introLines.children).forEach((line, idx) => {
        if (idx < i) line.style.opacity = '0.35';
      });
      i++;
      setTimeout(showNext, 2200);
    };

    showNext();

    const skip = () => {
      el.intro.classList.remove('active');
      atmo.stop();
      showScreen('mainMenu');
      Audio.startPad();
    };
    el.introSkip.onclick = skip;
  }

  /* ═══════════════════════════════════════════════════════════
     MAIN MENU
     ═══════════════════════════════════════════════════════════ */
  let menuAtmo = null;

  function initMenu() {
    menuAtmo = initAtmosphere(el.menuCanvas, 'menu');

    // Check for saved game
    const saved = localStorage.getItem('crossroads_save');
    if (saved) {
      try {
        const s = JSON.parse(saved);
        el.continueBtn.disabled = false;
        el.continueHint.textContent = `Chapter ${s.chapter || 1} · ${s.charName || 'Chinedu'} · ${s.age || 0} yrs`;
      } catch (e) {
        el.continueHint.textContent = 'Save file corrupted';
      }
    }

    $$('.menu-item').forEach(item => {
      item.addEventListener('mouseenter', () => Audio.hover());
      item.addEventListener('click', () => {
        const action = item.dataset.action;
        Audio.click();
        if (action === 'new') {
          showScreen('charSelect');
        } else if (action === 'continue') {
          if (!el.continueBtn.disabled) loadGame();
        } else if (action === 'about') {
          showInfoModal('about');
        } else if (action === 'credits') {
          showInfoModal('credits');
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     INFO MODALS
     ═══════════════════════════════════════════════════════════ */
  function showInfoModal(type) {
    const content = {
      about: `
        <h2>About Crossroads</h2>
        <p><em>Crossroads: The Life You Choose</em> is an interactive life simulation set in contemporary Nigeria. You guide an original character from birth through maturity, making decisions that shape relationships, finances, health, and purpose.</p>
        <p>The game explores a single question: <em>If you could live an entire life again, would you make the same choices?</em></p>
        <h3>Design Philosophy</h3>
        <p>There is no single right answer. Circumstances matter, but they do not determine destiny. Consequences are interconnected and sometimes delayed. Redemption is always possible.</p>
        <p>This is a Phase 2 vertical slice — one character, four chapters, two reachable endings. The full release will include four characters, seven chapters, and ten endings.</p>
      `,
      credits: `
        <h2>Credits</h2>
        <p><strong>Created by Kenneth Ojimba</strong></p>
        <p>A multidisciplinary creative exploring the intersection of animation, illustration, storytelling, design thinking, and technology.</p>
        <h3>Build</h3>
        <p>Phase 2 — Playable Vertical Slice<br>Single character (Chinedu Okafor)<br>Four chapters · Two endings · Procedural audio</p>
        <h3>Technology</h3>
        <p>HTML5 · CSS3 · Vanilla JavaScript · Canvas · Web Audio API · LocalStorage</p>
        <p style="font-style:italic;color:#a39a88;">No stock images. No paid APIs. All visual and audio content is generated in the browser.</p>
      `
    };
    el.modalContent.innerHTML = content[type] || '';
    el.infoModal.classList.add('open');
    el.infoModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    el.infoModal.classList.remove('open');
    el.infoModal.setAttribute('aria-hidden', 'true');
  }

  /* ═══════════════════════════════════════════════════════════
     CHARACTER SELECTION
     ═══════════════════════════════════════════════════════════ */
  function initCharSelect() {
    $$('.char-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (!card.classList.contains('locked')) Audio.hover();
      });
      card.addEventListener('click', () => {
        if (card.classList.contains('locked')) return;
        Audio.confirm();
        startNewGame(card.dataset.char);
      });
    });

    $$('.back-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Audio.click();
        showScreen(btn.dataset.back);
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     GAME START
     ═══════════════════════════════════════════════════════════ */
  let gameAtmo = null;

  function startNewGame(charId) {
    if (charId !== 'chinedu') return;

    // Reset state
    state.char = { ...CHAR };
    state.stats = { ...CHAR.stats };
    state.finance = { ...CHAR.finance };
    state.memories = [];
    state.flags = {};
    state.history = [];
    state.currentEventId = 'ch01_start';

    // Init atmosphere
    if (gameAtmo) gameAtmo.stop();
    gameAtmo = initAtmosphere(el.gameCanvas, 'warm');

    // Update HUD
    el.hudName.textContent = CHAR.name;
    el.hudAge.textContent = '0';
    el.hudLoc.textContent = CHAR.location;
    el.hudChapterNum.textContent = '01';
    el.hudChapterTitle.textContent = 'The Beginning';
    updateMoneyHUD();

    showScreen('gameScreen');
    Audio.startMotif();
    setTimeout(() => renderEvent('ch01_start'), 500);
  }

  /* ═══════════════════════════════════════════════════════════
     EVENT RENDERER
     ═══════════════════════════════════════════════════════════ */
  let typewriterTimer = null;
  let skipTypewriter = false;

  function renderEvent(eventId) {
    if (eventId === 'ENDING_CALC') {
      calculateEnding();
      return;
    }

    const ev = STORY.find(e => e.id === eventId);
    if (!ev) {
      console.warn('Event not found:', eventId);
      return;
    }

    state.currentEventId = eventId;
    state.history.push(eventId);

    // Update HUD
    el.hudAge.textContent = String(ev.age || 0);
    el.hudLoc.textContent = ev.location || CHAR.location;
    el.hudChapterNum.textContent = String(ev.chapter).padStart(2, '0');
    el.hudChapterTitle.textContent = ev.chapterTitle;

    // Update scene background
    renderSceneBackground(ev.bg);

    // Portrait
    el.scenePortrait.classList.remove('visible');
    if (ev.speaker && ev.speaker !== 'NARRATOR') {
      setTimeout(() => el.scenePortrait.classList.add('visible'), 200);
    }

    // Narrative text with typewriter
    const speakerPrefix = ev.speaker ? `<span class="speaker">${ev.speaker}</span>` : '';
    el.narrativeText.innerHTML = speakerPrefix + '<span id="typedText"></span>';
    const typedEl = document.getElementById('typedText');
    const fullText = ev.text || ev.narration || '';
    skipTypewriter = false;
    typewriter(typedEl, fullText, () => {
      if (ev.choices) renderChoices(ev);
      else el.narrativeNext.classList.remove('hidden');
    });

    el.narrativeNext.classList.toggle('hidden', !!ev.choices);
    el.choices.innerHTML = '';

    el.narrativeNext.onclick = () => {
      Audio.click();
      if (skipTypewriter) {
        skipTypewriter = true;
        return;
      }
      if (ev.next) {
        if (ev.next === 'ENDING_CALC') calculateEnding();
        else renderEvent(ev.next);
      }
    };

    // Auto-save
    saveGame();
  }

  function typewriter(target, text, onDone) {
    if (typewriterTimer) clearInterval(typewriterTimer);
    let i = 0;
    target.textContent = '';
    const speed = 28;
    typewriterTimer = setInterval(() => {
      if (skipTypewriter) {
        target.textContent = text;
        clearInterval(typewriterTimer);
        skipTypewriter = false;
        if (onDone) onDone();
        return;
      }
      target.textContent = text.substring(0, i);
      i++;
      if (i > text.length) {
        clearInterval(typewriterTimer);
        if (onDone) onDone();
      }
    }, speed);

    // Allow click-to-skip
    el.narrative.onclick = () => { skipTypewriter = true; };
  }

  function renderChoices(ev) {
    el.choices.innerHTML = '';
    ev.choices.forEach(ch => {
      const btn = document.createElement('button');
      btn.className = 'choice';
      btn.innerHTML = `
        <span class="choice-letter">CHOICE ${ch.id}</span>
        <span class="choice-label">${ch.label}</span>
      `;
      btn.addEventListener('mouseenter', () => Audio.hover());
      btn.addEventListener('click', () => selectChoice(ev, ch));
      el.choices.appendChild(btn);
    });
  }

  function selectChoice(ev, choice) {
    Audio.confirm();

    // Apply stat effects
    if (choice.effects) {
      Object.entries(choice.effects).forEach(([key, val]) => {
        if (key === 'savings' || key === 'income' || key === 'debt') {
          state.finance[key] = (state.finance[key] || 0) + val;
        } else if (state.stats[key] !== undefined) {
          state.stats[key] = Math.max(0, Math.min(100, state.stats[key] + val));
        }
      });
    }

    // Record memory
    if (choice.memory) state.memories.push({ text: choice.memory, age: ev.age, chapter: ev.chapter });

    // Track flags
    state.flags[`chose_${ev.id}_${choice.id}`] = true;

    updateMoneyHUD();
    saveGame();

    // Flash feedback
    el.narrativeText.style.opacity = '0.4';
    setTimeout(() => { el.narrativeText.style.opacity = '1'; }, 200);

    // Move to next event
    setTimeout(() => {
      if (choice.next === 'ENDING_CALC') calculateEnding();
      else renderEvent(choice.next);
    }, 400);
  }

  function renderSceneBackground(type) {
    const gradients = {
      'warm-home': 'radial-gradient(ellipse at 40% 40%, #4a3520, #1c1813 70%)',
      'family-gathering': 'radial-gradient(ellipse at 50% 40%, #5a3a20, #1c1813 70%)',
      'primary-school': 'radial-gradient(ellipse at 40% 50%, #3a4a52, #1c1813 70%)',
      'secondary-school': 'radial-gradient(ellipse at 50% 40%, #4a4252, #1c1813 70%)',
      'university': 'radial-gradient(ellipse at 40% 40%, #3a4a52, #12100c 70%)',
      'workshop': 'radial-gradient(ellipse at 50% 50%, #5a4020, #1c1813 70%)',
      'market': 'radial-gradient(ellipse at 50% 40%, #6a4020, #1c1813 70%)'
    };
    const bg = gradients[type] || gradients['warm-home'];
    el.sceneBg.style.background = bg;
    el.sceneBg.style.transition = 'background 1.4s ease';
  }

  /* ═══════════════════════════════════════════════════════════
     HUD UPDATES
     ═══════════════════════════════════════════════════════════ */
  function updateMoneyHUD() {
    const total = (state.finance.savings || 0) + (state.finance.income || 0) - (state.finance.debt || 0);
    el.hudMoney.textContent = formatNaira(total);
  }

  function formatNaira(n) {
    if (Math.abs(n) >= 1000000) return '₦' + (n / 1000000).toFixed(1) + 'M';
    if (Math.abs(n) >= 1000) return '₦' + (n / 1000).toFixed(0) + 'k';
    return '₦' + n;
  }

  /* ═══════════════════════════════════════════════════════════
     STATS PANEL
     ═══════════════════════════════════════════════════════════ */
  function renderStats() {
    const labels = {
      health: 'Health', emotional: 'Emotional', happiness: 'Happiness',
      knowledge: 'Knowledge', discipline: 'Discipline', confidence: 'Confidence',
      creativity: 'Creativity', resilience: 'Resilience', integrity: 'Integrity',
      reputation: 'Reputation', socialSupport: 'Social Support', familyBonds: 'Family Bonds',
      career: 'Career', fulfillment: 'Fulfillment', financialLiteracy: 'Fin. Literacy',
      stress: 'Stress', freedom: 'Freedom', communityImpact: 'Community Impact'
    };

    el.statsGrid.innerHTML = '';
    Object.entries(state.stats).forEach(([key, val]) => {
      const row = document.createElement('div');
      row.className = 'stat-row';
      row.innerHTML = `
        <span class="stat-label">${labels[key] || key}</span>
        <div class="stat-bar"><div class="stat-bar-fill" style="width:${val}%"></div></div>
      `;
      el.statsGrid.appendChild(row);
    });

    el.finIncome.textContent = formatNaira(state.finance.income || 0);
    el.finSavings.textContent = formatNaira(state.finance.savings || 0);
    el.finDebt.textContent = formatNaira(state.finance.debt || 0);
  }

  /* ═══════════════════════════════════════════════════════════
     ENDING CALCULATION
     ═══════════════════════════════════════════════════════════ */
  function calculateEnding() {
    Audio.stopMotif();
    Audio.stopPad();

    const s = state.stats;
    const f = state.finance;
    const netWorth = (f.savings || 0) + (f.income || 0) - (f.debt || 0);

    // Score: Legacy Builder vs. From Privilege to Ruin
    let legacyScore = 0;
    legacyScore += s.integrity * 0.15;
    legacyScore += s.familyBonds * 0.15;
    legacyScore += s.fulfillment * 0.15;
    legacyScore += s.resilience * 0.1;
    legacyScore += s.financialLiteracy * 0.1;
    legacyScore += s.communityImpact * 0.1;
    legacyScore += s.emotional * 0.1;
    legacyScore += (100 - s.stress) * 0.05;
    legacyScore += Math.min(20, netWorth / 5000) * 0.1;

    const isLegacy = legacyScore >= 55;

    if (isLegacy) {
      el.endingTitle.textContent = 'The Legacy Builder';
      el.endingSubtitle.textContent = 'A life built with intention — earned, not inherited.';
      el.endingSummary.textContent = state.memories.length > 0
        ? `Chinedu left Enugu a boy and returned a man. ${state.memories[state.memories.length - 1].text} The advantages he was born with became something he chose to keep — and to share. He was not perfect. He was intentional.`
        : 'Chinedu built a life of quiet meaning. His advantages were not the point — what he did with them was.';
      Audio.playEndingChord('hopeful');
    } else {
      el.endingTitle.textContent = 'From Privilege to Ruin';
      el.endingSubtitle.textContent = 'Not every advantage is kept. Some are spent.';
      el.endingSummary.textContent = state.memories.length > 0
        ? `The things Chinedu was given were not the things he built. ${state.memories[state.memories.length - 1].text} By twenty-five, the doors that had been opened for him had quietly begun to close.`
        : 'Chinedu had every advantage. What he did with them was another matter.';
      Audio.playEndingChord('bittersweet');
    }

    // Ending stats
    el.endingStats.innerHTML = '';
    const finalStats = [
      ['Final Age', '25'],
      ['Net Worth', formatNaira(netWorth)],
      ['Family Bonds', s.familyBonds + '/100'],
      ['Emotional Well-being', s.emotional + '/100'],
      ['Integrity', s.integrity + '/100'],
      ['Fulfillment', s.fulfillment + '/100']
    ];
    finalStats.forEach(([label, val]) => {
      const stat = document.createElement('div');
      stat.className = 'ending-stat';
      stat.innerHTML = `<span class="ending-stat-label">${label}</span><span class="ending-stat-value">${val}</span>`;
      el.endingStats.appendChild(stat);
    });

    // Missed opportunities
    const missed = [];
    if (state.flags.chose_ch04_choice1_C || state.flags.chose_ch04_choice1_D) missed.push('the university path was never taken');
    if (state.flags.chose_ch04_choice2_A) missed.push('the lesson about trust could have been cheaper');
    if (!state.flags.chose_ch03_choice2_A) missed.push('Ngozi remained a friend, not something more');
    el.endingMissed.textContent = missed.length > 0
      ? 'Along the way, some doors were not opened: ' + missed.join('; ') + '.'
      : 'There were few regrets in this life. Not none. Few.';

    setTimeout(() => {
      showScreen('endingScreen');
    }, 800);
  }

  /* ═══════════════════════════════════════════════════════════
     SAVE / LOAD
     ═══════════════════════════════════════════════════════════ */
  function saveGame() {
    if (!state.char) return;
    const save = {
      version: 1,
      timestamp: Date.now(),
      charId: state.char.id,
      charName: state.char.name,
      chapter: STORY.find(e => e.id === state.currentEventId)?.chapter || 1,
      age: STORY.find(e => e.id === state.currentEventId)?.age || 0,
      currentEventId: state.currentEventId,
      stats: state.stats,
      finance: state.finance,
      memories: state.memories,
      flags: state.flags,
      history: state.history
    };
    localStorage.setItem('crossroads_save', JSON.stringify(save));
  }

  function loadGame() {
    const saved = localStorage.getItem('crossroads_save');
    if (!saved) return;
    try {
      const save = JSON.parse(saved);
      if (save.version !== 1) throw new Error('Incompatible save');
      state.char = { ...CHAR, id: save.charId, name: save.charName };
      state.stats = save.stats;
      state.finance = save.finance;
      state.memories = save.memories || [];
      state.flags = save.flags || {};
      state.history = save.history || [];
      state.currentEventId = save.currentEventId;

      if (gameAtmo) gameAtmo.stop();
      gameAtmo = initAtmosphere(el.gameCanvas, 'warm');

      el.hudName.textContent = save.charName;
      updateMoneyHUD();
      showScreen('gameScreen');
      Audio.startMotif();
      setTimeout(() => renderEvent(save.currentEventId), 400);
    } catch (e) {
      console.warn('Load failed:', e);
      alert('Save file could not be loaded. Starting a new life instead.');
    }
  }

  /* ═══════════════════════════════════════════════════════════
     ENDING BUTTONS
     ═══════════════════════════════════════════════════════════ */
  function initEndingButtons() {
    el.endingRestart.addEventListener('click', () => {
      Audio.click();
      localStorage.removeItem('crossroads_save');
      showScreen('charSelect');
    });
    el.endingMenu.addEventListener('click', () => {
      Audio.click();
      showScreen('mainMenu');
      initMenu();
    });
  }

  /* ═══════════════════════════════════════════════════════════
     PANELS
     ═══════════════════════════════════════════════════════════ */
  function initPanels() {
    el.statsBtn.addEventListener('click', () => {
      Audio.click();
      renderStats();
      el.statsPanel.classList.add('open');
      el.statsPanel.setAttribute('aria-hidden', 'false');
    });
    el.statsClose.addEventListener('click', () => {
      Audio.click();
      el.statsPanel.classList.remove('open');
      el.statsPanel.setAttribute('aria-hidden', 'true');
    });

    el.menuBtn.addEventListener('click', () => {
      Audio.click();
      el.pausePanel.classList.add('open');
      el.pausePanel.setAttribute('aria-hidden', 'false');
    });
    el.pauseClose.addEventListener('click', () => {
      Audio.click();
      el.pausePanel.classList.remove('open');
      el.pausePanel.setAttribute('aria-hidden', 'true');
    });

    el.saveBtn.addEventListener('click', () => {
      Audio.confirm();
      saveGame();
      el.saveBtn.textContent = 'Saved ✓';
      setTimeout(() => { el.saveBtn.textContent = 'Save Progress'; }, 1500);
    });
    el.quitBtn.addEventListener('click', () => {
      Audio.click();
      el.pausePanel.classList.remove('open');
      showScreen('mainMenu');
      initMenu();
    });

    $$('[data-close]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        el.statsPanel.classList.remove('open');
        el.pausePanel.classList.remove('open');
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════
     BOOT
     ═══════════════════════════════════════════════════════════ */
  function boot() {
    // Start gate
    el.startBtn.addEventListener('click', () => {
      Audio.init();
      Audio.startPad();
      Audio.click();
      el.startGate.classList.add('hidden');
      setTimeout(() => {
        showScreen('intro');
        runIntro();
      }, 600);
    });

    initMenu();
    initCharSelect();
    initEndingButtons();
    initPanels();

    // Pre-warm atmosphere
    setTimeout(() => {
      if (!menuAtmo) menuAtmo = initAtmosphere(el.menuCanvas, 'menu');
    }, 200);
  }

  document.addEventListener('DOMContentLoaded', boot);
})();