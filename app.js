/**
 * DINO_DRESSUP.EXE - 하찮고 킹받는 공룡 옷입히기 인터랙션, Web Audio BGM 신디사이저 & 인생네컷 합성 로직
 */

(function () {
  const ASSETS = window.DINO_ASSETS;

  // --- 1. 초기 상태 ---
  const state = {
    dinoType: 'trex',
    colorId: 'neon_lime',
    expressionId: 'blank',
    activeCategory: 'hat',
    soundEnabled: true,
    bgmPlaying: false,
    bgmTrackIndex: 0,
    bgmVolume: 0.65,
    bgmAutoStarted: false,
    currentMemeQuote: '집에 가고 싶다 (이미 집임)',
    equipped: {
      hat: null,
      outfit: null,
      face: null,
      prop: null,
      bg: 'bg_notebook'
    }
  };

  // --- 2. Web Audio API 효과음(SFX) & 실시간 BGM 신디사이저 엔진 ---
  // MIDI 노트 번호 -> 주파수(Hz) 변환
  function midiToFreq(midi) {
    if (!midi || midi <= 0) return 0;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // 3가지 MZ 감성 BGM 트랙 데이터 (32스텝 = 2마디 루프, 16분음표 기준)
  const BGM_TRACKS = [
    {
      id: 'chill_lofi',
      title: '1. Chill Lo-fi ♪',
      bpm: 86,
      swing: 0.024, // 나른하게 뒤로 밀리는 로파이 스윙감
      tapeWobbleCents: 18, // 테이프가 살짝 늘어지는 피치 흔들림 강도
      leadWave: 'triangle',
      bassWave: 'sawtooth',
      bassCutoff: 420,
      // 그루브감 있는 Fmaj7 -> Em7 -> Dm7 -> G7 코드 진행
      chords: [
        { step: 0, dur: 7, notes: [60, 64, 67, 71] },  // Cmaj7
        { step: 8, dur: 7, notes: [57, 60, 64, 67] },  // Am7
        { step: 16, dur: 7, notes: [62, 65, 69, 72] }, // Dm7
        { step: 24, dur: 7, notes: [59, 62, 65, 69] }  // G9/B
      ],
      // 엇박자 싱코페이션이 살아있는 나른하고 중독성 있는 멜로디 (0은 쉼표)
      melody: [
        0, 72, 0, 71, 67, 0, 64, 0,
        0, 69, 0, 67, 64, 0, 60, 62,
        65, 0, 69, 0, 72, 71, 0, 69,
        0, 67, 64, 0, 62, 0, 0, 0
      ],
      // 둥둥거리는 로파이 서브 베이스
      bass: [
        36, 0, 0, 36, 0, 0, 38, 0,
        33, 0, 0, 33, 0, 0, 36, 0,
        38, 0, 0, 38, 0, 0, 41, 0,
        43, 0, 0, 43, 0, 41, 38, 0
      ],
      // 칙-칙-탁! 로파이 붐뱁 드럼 패턴 (K: 킥, S: 스네어, H: 하이햇, O: 오픈햇)
      kick:  [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      hat:   [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0]
    },
    {
      id: 'y2k_arcade',
      title: '2. Y2K Arcade ★',
      bpm: 122,
      swing: 0.008,
      tapeWobbleCents: 10,
      leadWave: 'square',
      bassWave: 'sawtooth',
      bassCutoff: 780,
      chords: [
        { step: 0, dur: 6, notes: [65, 69, 72] },
        { step: 8, dur: 6, notes: [67, 71, 74] },
        { step: 16, dur: 6, notes: [64, 67, 71] },
        { step: 24, dur: 6, notes: [69, 72, 76] }
      ],
      // 통통 튀는 Y2K 신스팝/칩튠 멜로디
      melody: [
        77, 0, 76, 72, 0, 74, 0, 72,
        74, 0, 79, 0, 76, 0, 74, 72,
        71, 0, 72, 76, 0, 79, 0, 76,
        81, 0, 79, 76, 0, 74, 72, 0
      ],
      // 옥타브 점프 디스코/아케이드 베이스
      bass: [
        41, 0, 53, 0, 41, 0, 53, 0,
        43, 0, 55, 0, 43, 0, 55, 0,
        40, 0, 52, 0, 40, 0, 52, 0,
        45, 0, 57, 0, 45, 43, 41, 0
      ],
      kick:  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      hat:   [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0]
    },
    {
      id: 'b_grade_funk',
      title: '3. B-Grade Funk 🤪',
      bpm: 106,
      swing: 0.018,
      tapeWobbleCents: 24, // 킹받게 물결치는 피치 벤드
      leadWave: 'sawtooth',
      bassWave: 'square',
      bassCutoff: 950,
      chords: [
        { step: 2, dur: 3, notes: [64, 67, 70, 74] }, // C7#9 펑크 스탭
        { step: 10, dur: 3, notes: [64, 67, 70, 74] },
        { step: 18, dur: 3, notes: [63, 66, 69, 72] },
        { step: 26, dur: 3, notes: [64, 67, 70, 74] }
      ],
      // 하찮고 킹받는 릴스/틱톡 B급 브금 느낌의 엇박 멜로디
      melody: [
        72, 0, 75, 76, 0, 72, 69, 0,
        72, 0, 79, 78, 76, 0, 0, 72,
        75, 76, 0, 72, 0, 69, 72, 0,
        74, 0, 72, 0, 71, 72, 0, 0
      ],
      // 쫀득하고 킹받는 슬랩 펑크 베이스라인
      bass: [
        36, 36, 0, 48, 0, 43, 46, 0,
        36, 0, 48, 0, 46, 43, 39, 0,
        36, 36, 0, 48, 0, 43, 46, 0,
        41, 0, 42, 0, 43, 0, 36, 0
      ],
      kick:  [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1],
      hat:   [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1]
    }
  ];

  class KitschSoundEngine {
    constructor() {
      this.ctx = null;
      this.bgmMasterGain = null;
      this.noiseBuffer = null;
      this.stepIndex = 0;
      this.nextNoteTime = 0;
      this.schedulerTimer = null;
      this.wobblePhase = 0;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();

          // BGM 전용 마스터 볼륨 + 따뜻한 로파이 컴프레서/필터 체인
          this.bgmMasterGain = this.ctx.createGain();
          this.bgmMasterGain.gain.value = state.bgmVolume * 0.45;

          const masterFilter = this.ctx.createBiquadFilter();
          masterFilter.type = 'lowpass';
          masterFilter.frequency.value = 4800; // 귀가 피로하지 않은 포근한 톤

          this.bgmMasterGain.connect(masterFilter);
          masterFilter.connect(this.ctx.destination);

          // 드럼용 화이트 노이즈 버퍼 미리 생성
          const bufSize = this.ctx.sampleRate * 0.4;
          this.noiseBuffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
          const data = this.noiseBuffer.getChannelData(0);
          for (let i = 0; i < bufSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    setBgmVolume(val0to1) {
      state.bgmVolume = val0to1;
      if (this.bgmMasterGain && this.ctx) {
        this.bgmMasterGain.gain.setTargetAtTime(val0to1 * 0.45, this.ctx.currentTime, 0.02);
      }
    }

    // --- BGM 실시간 시퀀서 제어 ---
    startBgm() {
      this.init();
      if (!this.ctx) return;
      if (state.bgmPlaying) return;

      state.bgmPlaying = true;
      this.stepIndex = 0;
      this.nextNoteTime = this.ctx.currentTime + 0.04;

      this.schedulerTimer = setInterval(() => this.scheduleLoop(), 25);
      updateBgmUI();
    }

    stopBgm() {
      state.bgmPlaying = false;
      if (this.schedulerTimer) {
        clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
      }
      updateBgmUI();
    }

    toggleBgm() {
      if (state.bgmPlaying) {
        this.stopBgm();
      } else {
        this.startBgm();
      }
    }

    switchTrack(index) {
      state.bgmTrackIndex = index;
      this.stepIndex = 0;
      if (!state.bgmPlaying) {
        this.startBgm();
      } else {
        updateBgmUI();
      }
    }

    scheduleLoop() {
      if (!state.bgmPlaying || !this.ctx) return;
      const track = BGM_TRACKS[state.bgmTrackIndex] || BGM_TRACKS[0];
      const stepDuration = 60 / track.bpm / 4; // 16분음표 길이

      while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
        const step = this.stepIndex % 32;
        // 홀수 16분음표에 스윙(Swing) 오프셋을 더해 힙한 리듬감 생성
        const swingOffset = step % 2 === 1 ? track.swing : 0;
        const playTime = this.nextNoteTime + swingOffset;

        this.triggerStepSounds(track, step, playTime, stepDuration);

        this.nextNoteTime += stepDuration;
        this.stepIndex = (this.stepIndex + 1) % 32;
      }
    }

    triggerStepSounds(track, step, time, stepDur) {
      // 테이프가 늘어지는 듯한 미세한 와우/플러터 피치 흔들림 (센트 단위)
      this.wobblePhase += 0.35;
      const tapeDetune = Math.sin(this.wobblePhase) * track.tapeWobbleCents;

      // 1) 로파이 코드 패드 (Chords)
      track.chords.forEach((ch) => {
        if (ch.step === step) {
          this.playChordPad(ch.notes, time, ch.dur * stepDur, tapeDetune);
        }
      });

      // 2) 리드 신스 멜로디 (Melody)
      const melNote = track.melody[step];
      if (melNote > 0) {
        this.playSynthLead(midiToFreq(melNote), time, stepDur * 1.45, track.leadWave, tapeDetune);
      }

      // 3) 그루브 베이스라인 (Bass)
      const bassNote = track.bass[step];
      if (bassNote > 0) {
        this.playGrooveBass(midiToFreq(bassNote), time, stepDur * 1.6, track.bassWave, track.bassCutoff);
      }

      // 4) 드럼 비트 (Kick / Snare / Hi-hat)
      if (track.kick[step]) {
        this.playLofiKick(time);
      }
      if (track.snare[step]) {
        this.playLofiSnare(time);
      }
      if (track.hat[step]) {
        const isAccent = step % 4 === 2;
        this.playLofiHat(time, isAccent);
      }
    }

    // [악기 1] 통통 튀는 레트로 신스 멜로디 + 비브라토/테이프 디튠
    playSynthLead(freq, time, dur, waveType, tapeDetune) {
      const osc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(tapeDetune, time);
      // 끝부분에 살짝 피치가 흔들리는 테이프 비브라토
      osc.detune.linearRampToValueAtTime(-tapeDetune * 1.2, time + dur);

      // 코러스 느낌을 주는 살짝 디튠된 보조 오실레이터
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(freq, time);
      subOsc.detune.setValueAtTime(tapeDetune + 8, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(waveType === 'square' ? 2400 : 1900, time);
      filter.frequency.exponentialRampToValueAtTime(750, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.16, time + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmMasterGain);

      osc.start(time);
      subOsc.start(time);
      osc.stop(time + dur + 0.02);
      subOsc.stop(time + dur + 0.02);
    }

    // [악기 2] 따뜻한 테이프 워블 로파이 코드 패드
    playChordPad(midiNotes, time, dur, tapeDetune) {
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, time);
      filter.frequency.linearRampToValueAtTime(700, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.055, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      filter.connect(gain);
      gain.connect(this.bgmMasterGain);

      midiNotes.forEach((m, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(midiToFreq(m), time);
        osc.detune.setValueAtTime(tapeDetune + (idx - 1.5) * 4, time);
        osc.detune.linearRampToValueAtTime(-tapeDetune, time + dur);

        osc.connect(filter);
        osc.start(time);
        osc.stop(time + dur + 0.02);
      });
    }

    // [악기 3] 둥둥거리는 쫀득한 그루브 베이스라인
    playGrooveBass(freq, time, dur, waveType, cutoff) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.Q.value = 3.5;
      filter.frequency.setValueAtTime(cutoff, time);
      filter.frequency.exponentialRampToValueAtTime(140, time + dur);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.28, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmMasterGain);

      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    // [악기 4] 묵직한 로파이 킥 드럼 (Kick)
    playLofiKick(time) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);

      gain.gain.setValueAtTime(0.45, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.19);

      osc.connect(gain);
      gain.connect(this.bgmMasterGain);

      osc.start(time);
      osc.stop(time + 0.2);
    }

    // [악기 5] '탁!' 하는 로파이 스네어 드럼 (Snare)
    playLofiSnare(time) {
      // 노이즈 스냅
      if (this.noiseBuffer) {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.noiseBuffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1600, time);
        filter.Q.value = 0.8;

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(0.24, time);
        nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.bgmMasterGain);

        noise.start(time);
        noise.stop(time + 0.15);
      }

      // 스네어 몸통 톤
      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(190, time);
      osc.frequency.exponentialRampToValueAtTime(95, time + 0.07);

      oGain.gain.setValueAtTime(0.22, time);
      oGain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);

      osc.connect(oGain);
      oGain.connect(this.bgmMasterGain);

      osc.start(time);
      osc.stop(time + 0.09);
    }

    // [악기 6] '칙-칙-' 로파이 하이햇 (Hi-hat)
    playLofiHat(time, isAccent) {
      if (!this.noiseBuffer) return;
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(6500, time);

      const gain = this.ctx.createGain();
      const peak = isAccent ? 0.13 : 0.075;
      const dur = isAccent ? 0.065 : 0.038;

      gain.gain.setValueAtTime(peak, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmMasterGain);

      noise.start(time);
      noise.stop(time + dur + 0.01);
    }

    // --- 기존 UI 효과음(SFX) ---
    playPop() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.075);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.085);
    }

    playChime() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;

      const notes = [523.25, 659.25, 1046.5];
      notes.forEach((freq, idx) => {
        const now = this.ctx.currentTime + idx * 0.05;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.23);
      });
    }

    playUnequip() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(170, now + 0.12);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.14);
    }

    playMagicRandom() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;

      const notes = [440, 554.37, 659.25, 880, 1108.73];
      notes.forEach((freq, idx) => {
        const now = this.ctx.currentTime + idx * 0.04;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.19);
      });
    }

    playShutter() {
      if (!state.soundEnabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.085;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.085);

      noise.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    }
  }

  const sound = new KitschSoundEngine();

  // --- BGM 미니 플레이어 UI 동기화 & 이벤트 ---
  const cassetteDeck = document.getElementById('cassette-deck');
  const bgmStatusText = document.getElementById('bgm-status-text');
  const btnBgmToggle = document.getElementById('btn-bgm-toggle');
  const bgmPlayIcon = document.getElementById('bgm-play-icon');
  const bgmVolumeSlider = document.getElementById('bgm-volume');

  function updateBgmUI() {
    const track = BGM_TRACKS[state.bgmTrackIndex] || BGM_TRACKS[0];
    cassetteDeck.classList.toggle('playing', state.bgmPlaying);
    btnBgmToggle.classList.toggle('playing', state.bgmPlaying);
    bgmPlayIcon.textContent = state.bgmPlaying ? '⏸' : '▶';
    bgmStatusText.textContent = state.bgmPlaying ? `NOW: ${track.title}` : `PAUSED: ${track.title}`;

    document.querySelectorAll('.track-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.track) === state.bgmTrackIndex);
    });
  }

  btnBgmToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    state.bgmAutoStarted = true;
    sound.toggleBgm();
  });

  document.querySelectorAll('.track-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.bgmAutoStarted = true;
      const idx = Number(btn.dataset.track);
      sound.playPop();
      sound.switchTrack(idx);
    });
  });

  bgmVolumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value) / 100;
    sound.setBgmVolume(val);
  });

  // 브라우저 오디오 정책 대응: 화면 아무 곳이나 첫 클릭 시 자연스럽게 BGM 자동 재생
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (state.bgmAutoStarted) return;
      // 재생/일시정지 버튼 자체를 누른 경우는 해당 버튼 핸들러에 위임
      if (e.target.closest('#btn-bgm-toggle')) return;
      state.bgmAutoStarted = true;
      sound.startBgm();
    },
    { capture: true }
  );

  // --- 3. DOM 요소 ---
  const layerBg = document.getElementById('layer-bg');
  const layerBackItem = document.getElementById('layer-back-item');
  const layerDinoBody = document.getElementById('layer-dino-body');
  const layerOutfit = document.getElementById('layer-outfit');
  const layerDinoFace = document.getElementById('layer-dino-face');
  const layerFaceAcc = document.getElementById('layer-face-acc');
  const layerHat = document.getElementById('layer-hat');
  const layerProp = document.getElementById('layer-prop');
  const layerParticles = document.getElementById('layer-particles');

  const dinoCharGroup = document.getElementById('dino-character-group');
  const dinoNameTag = document.getElementById('dino-name-tag');
  const stageDropzone = document.getElementById('stage-dropzone');
  const itemsGrid = document.getElementById('items-grid');
  const equippedChips = document.getElementById('equipped-chips');
  const dragGhost = document.getElementById('drag-ghost');

  // --- 4. 렌더링 ---

  function buildAnchorTransform(anchor, offset) {
    if (!anchor) return '';
    const o = offset || {};
    const x = (anchor.x || 0) + (o.dx || 0);
    const y = (anchor.y || 0) + (o.dy || 0);
    const sx = (anchor.sx || 1) * (o.sx || 1);
    const sy = (anchor.sy || 1) * (o.sy || 1);
    const rot = (anchor.rot || 0) + (o.rot || 0);
    return `translate(${x}, ${y}) rotate(${rot}) scale(${sx}, ${sy})`;
  }

  function applyLayerTransform(layerEl, anchor, offset) {
    if (!layerEl) return;
    const tf = buildAnchorTransform(anchor, offset);
    if (tf) {
      layerEl.setAttribute('transform', tf);
    } else {
      layerEl.removeAttribute('transform');
    }
  }

  function renderStage() {
    const colorObj = ASSETS.colors.find((c) => c.id === state.colorId) || ASSETS.colors[0];
    const dinoObj = ASSETS.dinos[state.dinoType];
    const anchors = dinoObj.anchors || {};
    const exprObj = ASSETS.expressions.find((e) => e.id === state.expressionId) || ASSETS.expressions[0];

    dinoNameTag.textContent = `${dinoObj.name} [${colorObj.name}]`;

    // 1) 배경
    const bgItem = ASSETS.items.bg.find((b) => b.id === state.equipped.bg) || ASSETS.items.bg[0];
    layerBg.innerHTML = bgItem ? bgItem.svg : '';

    // 2) 공룡 몸통 & 표정 (faceAnchor 기준 배치)
    layerDinoBody.innerHTML = dinoObj.render(colorObj);
    layerDinoFace.innerHTML = exprObj.render(state.dinoType);
    applyLayerTransform(layerDinoFace, anchors.faceAnchor);

    // 3) 의상 (bodyAnchor 기준 배치)
    const outfitItem = ASSETS.items.outfit.find((i) => i.id === state.equipped.outfit);
    const outfitOffset = outfitItem && outfitItem.dinoOffsets ? outfitItem.dinoOffsets[state.dinoType] : null;
    layerOutfit.innerHTML = outfitItem ? outfitItem.svg : '';
    layerBackItem.innerHTML = outfitItem && outfitItem.backSvg ? outfitItem.backSvg : '';
    applyLayerTransform(layerOutfit, anchors.bodyAnchor, outfitOffset);
    applyLayerTransform(layerBackItem, anchors.bodyAnchor, outfitOffset);

    // 4) 얼굴장식 (faceAnchor 기준 배치)
    const faceItem = ASSETS.items.face.find((i) => i.id === state.equipped.face);
    const faceOffset = faceItem && faceItem.dinoOffsets ? faceItem.dinoOffsets[state.dinoType] : null;
    layerFaceAcc.innerHTML = faceItem ? faceItem.svg : '';
    applyLayerTransform(layerFaceAcc, anchors.faceAnchor, faceOffset);

    // 5) 모자 (headAnchor 기준 배치)
    const hatItem = ASSETS.items.hat.find((i) => i.id === state.equipped.hat);
    const hatOffset = hatItem && hatItem.dinoOffsets ? hatItem.dinoOffsets[state.dinoType] : null;
    layerHat.innerHTML = hatItem ? hatItem.svg : '';
    applyLayerTransform(layerHat, anchors.headAnchor, hatOffset);

    // 6) 소품 (handAnchor 기준 배치)
    const propItem = ASSETS.items.prop.find((i) => i.id === state.equipped.prop);
    const propOffset = propItem && propItem.dinoOffsets ? propItem.dinoOffsets[state.dinoType] : null;
    layerProp.innerHTML = propItem ? propItem.svg : '';
    applyLayerTransform(layerProp, anchors.handAnchor, propOffset);

    renderEquippedChips();
  }

  function renderColorPalette() {
    const container = document.getElementById('color-palette');
    container.innerHTML = '';

    ASSETS.colors.forEach((c) => {
      const btn = document.createElement('button');
      btn.className = `color-swatch ${c.id === state.colorId ? 'active' : ''}`;
      btn.style.backgroundColor = c.main;
      btn.title = c.name;
      btn.setAttribute('aria-label', c.name);

      btn.addEventListener('click', () => {
        sound.playPop();
        state.colorId = c.id;
        renderColorPalette();
        renderStage();
        triggerDinoBounce();
      });

      container.appendChild(btn);
    });
  }

  function renderExpressionSelector() {
    const container = document.getElementById('expression-selector');
    container.innerHTML = '';

    ASSETS.expressions.forEach((expr) => {
      const btn = document.createElement('button');
      btn.className = `retro-btn expr-btn ${expr.id === state.expressionId ? 'active' : ''}`;
      btn.textContent = expr.name;

      btn.addEventListener('click', () => {
        sound.playPop();
        state.expressionId = expr.id;
        renderExpressionSelector();
        renderStage();
        triggerDinoBounce();
      });

      container.appendChild(btn);
    });
  }

  function renderItemsGrid() {
    const category = state.activeCategory;
    const list = ASSETS.items[category] || [];
    itemsGrid.innerHTML = '';

    list.forEach((item) => {
      const isEquipped = state.equipped[category] === item.id;
      const card = document.createElement('div');
      card.className = `item-card ${isEquipped ? 'equipped' : ''}`;
      card.dataset.category = category;
      card.dataset.itemId = item.id;

      const thumbSvg = `
        <svg viewBox="${item.thumbViewBox}" xmlns="http://www.w3.org/2000/svg">
          ${item.backSvg || ''}
          ${item.svg}
        </svg>
      `;

      card.innerHTML = `
        <div class="item-thumb">${thumbSvg}</div>
        <span class="item-name">${item.name}</span>
      `;

      setupItemCardInteraction(card, category, item, thumbSvg);
      itemsGrid.appendChild(card);
    });
  }

  function renderEquippedChips() {
    equippedChips.innerHTML = '';
    const categories = ['hat', 'outfit', 'face', 'prop'];
    let count = 0;

    categories.forEach((cat) => {
      const itemId = state.equipped[cat];
      if (!itemId) return;
      const itemObj = ASSETS.items[cat].find((i) => i.id === itemId);
      if (!itemObj) return;

      count++;
      const chip = document.createElement('button');
      chip.className = 'equip-chip';
      chip.title = '클릭해서 벗기기';
      chip.innerHTML = `<span>${itemObj.name}</span> <span>✕</span>`;
      chip.addEventListener('click', () => {
        state.equipped[cat] = null;
        sound.playUnequip();
        renderStage();
        renderItemsGrid();
      });
      equippedChips.appendChild(chip);
    });

    if (count === 0) {
      const emptyMsg = document.createElement('span');
      emptyMsg.style.fontSize = '0.95rem';
      emptyMsg.style.color = '#666';
      emptyMsg.textContent = '아무것도 안 입음 (자연인 상태)';
      equippedChips.appendChild(emptyMsg);
    }
  }

  // --- 5. 장착 / 탈의 & 낙서 파티클 ---

  function toggleOrEquipItem(category, itemId, forceEquip = false) {
    const currentlyEquipped = state.equipped[category] === itemId;

    if (category === 'bg') {
      state.equipped.bg = itemId;
      sound.playChime();
      spawnKitschParticles(250, 260, 12);
    } else if (currentlyEquipped && !forceEquip) {
      state.equipped[category] = null;
      sound.playUnequip();
    } else {
      state.equipped[category] = itemId;
      sound.playChime();
      triggerDinoBounce();

      const anchors = (ASSETS.dinos[state.dinoType] && ASSETS.dinos[state.dinoType].anchors) || {};
      const anchorMap = {
        hat: anchors.headAnchor || { x: 246, y: 145 },
        face: anchors.faceAnchor || { x: 246, y: 202 },
        outfit: anchors.bodyAnchor || { x: 250, y: 355 },
        prop: anchors.handAnchor || { x: 150, y: 336 }
      };
      const pt = anchorMap[category] || { x: 250, y: 270 };
      spawnKitschParticles(pt.x, pt.y, 10);
    }

    renderStage();
    renderItemsGrid();
  }

  function triggerDinoBounce() {
    dinoCharGroup.classList.remove('dino-idle', 'dino-dress-bounce');
    void dinoCharGroup.offsetWidth;
    dinoCharGroup.classList.add('dino-dress-bounce');

    clearTimeout(dinoCharGroup._bounceTimer);
    dinoCharGroup._bounceTimer = setTimeout(() => {
      dinoCharGroup.classList.remove('dino-dress-bounce');
      dinoCharGroup.classList.add('dino-idle');
    }, 450);
  }

  function spawnKitschParticles(cx, cy, count = 10) {
    const colors = ['#CCFF00', '#FF2A85', '#2347FF', '#FFE600', '#5CE1E6'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const dist = 50 + Math.random() * 65;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      const rot = (Math.random() * 200 - 100).toFixed(0) + 'deg';
      const color = colors[i % colors.length];

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('transform', `translate(${cx}, ${cy})`);

      const inner = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      inner.setAttribute('d', 'M 0 -11 L 3.5 -3.5 L 11 0 L 3.5 3.5 L 0 11 L -3.5 3.5 L -11 0 L -3.5 -3.5 Z');
      inner.setAttribute('fill', color);
      inner.setAttribute('stroke', '#181818');
      inner.setAttribute('stroke-width', '2.2');
      inner.classList.add('sparkle-particle');
      inner.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      inner.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      inner.style.setProperty('--rot', rot);

      g.appendChild(inner);
      layerParticles.appendChild(g);

      setTimeout(() => {
        if (g.parentNode) g.parentNode.removeChild(g);
      }, 680);
    }
  }

  // --- 6. 클릭 & 드래그 앤 드롭 ---

  function setupItemCardInteraction(card, category, item, thumbSvg) {
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let pointerId = null;

    card.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      isDragging = false;
      card.setPointerCapture(pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!isDragging && Math.hypot(dx, dy) > 8) {
        isDragging = true;
        dragGhost.innerHTML = thumbSvg;
        dragGhost.classList.add('active');
      }

      if (isDragging) {
        dragGhost.style.left = `${e.clientX}px`;
        dragGhost.style.top = `${e.clientY}px`;

        const rect = stageDropzone.getBoundingClientRect();
        const overStage =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;

        stageDropzone.classList.toggle('drag-over', overStage);
      }
    });

    const finishPointer = (e) => {
      if (pointerId !== e.pointerId) return;
      card.releasePointerCapture(pointerId);
      pointerId = null;

      if (isDragging) {
        dragGhost.classList.remove('active');
        stageDropzone.classList.remove('drag-over');

        const rect = stageDropzone.getBoundingClientRect();
        const droppedOnStage =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;

        if (droppedOnStage) {
          toggleOrEquipItem(category, item.id, true);
        }
      } else {
        toggleOrEquipItem(category, item.id, false);
      }
      isDragging = false;
    };

    card.addEventListener('pointerup', finishPointer);
    card.addEventListener('pointercancel', () => {
      pointerId = null;
      isDragging = false;
      dragGhost.classList.remove('active');
      stageDropzone.classList.remove('drag-over');
    });
  }

  // --- 7. 기능 버튼 & 인생네컷 낙서 프레임 스냅샷 합성 ---

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // 🎲 아무거나 입히기 (랜덤 코디)
  document.getElementById('btn-random').addEventListener('click', () => {
    sound.playMagicRandom();

    const dinoKeys = Object.keys(ASSETS.dinos);
    state.dinoType = pickRandom(dinoKeys);
    state.colorId = pickRandom(ASSETS.colors).id;
    state.expressionId = pickRandom(ASSETS.expressions).id;

    state.equipped.hat = pickRandom(ASSETS.items.hat).id;
    state.equipped.outfit = pickRandom(ASSETS.items.outfit).id;
    state.equipped.face = Math.random() < 0.85 ? pickRandom(ASSETS.items.face).id : null;
    state.equipped.prop = pickRandom(ASSETS.items.prop).id;
    state.equipped.bg = pickRandom(ASSETS.items.bg).id;

    document.querySelectorAll('.dino-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.dino === state.dinoType);
    });

    renderColorPalette();
    renderExpressionSelector();
    renderStage();
    renderItemsGrid();
    triggerDinoBounce();
    spawnKitschParticles(250, 270, 16);
  });

  // 🗑️ 탈의(초기화)
  document.getElementById('btn-reset').addEventListener('click', () => {
    sound.playUnequip();

    state.equipped.hat = null;
    state.equipped.outfit = null;
    state.equipped.face = null;
    state.equipped.prop = null;

    renderStage();
    renderItemsGrid();
    triggerDinoBounce();
  });

  // 📸 인생네컷 / 폴라로이드 낙서 프레임 찍기 (실시간 커스텀 문구 입력 지원)
  const polaroidModal = document.getElementById('polaroid-modal');
  const polaroidImg = document.getElementById('polaroid-img');
  const memeCustomInput = document.getElementById('meme-custom-input');
  const polaroidDate = document.getElementById('polaroid-date');
  let latestSnapshotDataUrl = null;
  let cachedStageImage = null;

  document.getElementById('btn-snapshot').addEventListener('click', () => {
    sound.playShutter();
    state.currentMemeQuote = pickRandom(ASSETS.memeQuotes);
    if (memeCustomInput) {
      memeCustomInput.value = state.currentMemeQuote;
    }
    captureStageToLife4Cut();
  });

  // [🎲 랜덤 문구 뽑기] 버튼
  document.getElementById('btn-reroll-quote').addEventListener('click', () => {
    sound.playPop();
    const others = ASSETS.memeQuotes.filter((q) => q !== state.currentMemeQuote);
    state.currentMemeQuote = pickRandom(others);
    if (memeCustomInput) {
      memeCustomInput.value = state.currentMemeQuote;
    }
    renderLife4CutCanvas();
  });

  // [❌ 지우기(문구 없음)] 버튼
  const btnClearQuote = document.getElementById('btn-clear-quote');
  if (btnClearQuote) {
    btnClearQuote.addEventListener('click', () => {
      sound.playPop();
      state.currentMemeQuote = '';
      if (memeCustomInput) {
        memeCustomInput.value = '';
        memeCustomInput.focus();
      }
      renderLife4CutCanvas();
    });
  }

  // 사용자가 입력창에 타이핑할 때마다 실시간으로 인생네컷 프레임 속 문구 즉시 갱신
  if (memeCustomInput) {
    memeCustomInput.addEventListener('input', (e) => {
      state.currentMemeQuote = e.target.value;
      renderLife4CutCanvas();
    });
  }

  function captureStageToLife4Cut() {
    const svgEl = document.getElementById('dino-stage-svg');
    const clonedSvg = svgEl.cloneNode(true);
    const clonedParticles = clonedSvg.querySelector('#layer-particles');
    if (clonedParticles) clonedParticles.innerHTML = '';

    clonedSvg.setAttribute('width', '900');
    clonedSvg.setAttribute('height', '972');

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(clonedSvg);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      cachedStageImage = img;
      renderLife4CutCanvas();
      polaroidModal.classList.remove('hidden');
    };
    img.src = url;
  }

  function renderLife4CutCanvas() {
    if (!cachedStageImage) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1220;
    const ctx = canvas.getContext('2d');

    // 1) 바깥 블랙 인생네컷 프레임 배경
    ctx.fillStyle = '#181818';
    ctx.fillRect(0, 0, 1000, 1220);

    // 2) 상단 네온 테이프 헤더
    ctx.fillStyle = '#CCFF00';
    ctx.fillRect(50, 22, 260, 34);
    ctx.fillStyle = '#181818';
    ctx.font = 'bold 21px "IBM Plex Sans KR", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('★ LIFE_4_DINO // Y2K ★', 64, 46);

    ctx.fillStyle = '#FF2A85';
    ctx.font = 'bold 22px "IBM Plex Sans KR", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('REC ●', 950, 46);

    // 3) 중앙 공룡 스냅샷 이미지 & 흰색 테두리
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(44, 68, 912, 984);
    ctx.drawImage(cachedStageImage, 50, 74, 900, 972);

    // 4) 우측 상단 키치 스티커
    ctx.save();
    ctx.translate(885, 130);
    ctx.rotate(0.2);
    ctx.fillStyle = '#FFE600';
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#181818';
    ctx.stroke();
    ctx.fillStyle = '#181818';
    ctx.font = 'bold 22px "Gaegu", "IBM Plex Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('킹받네', 0, 8);
    ctx.restore();

    // 5) 하단 커스텀 문구 영역 (문구가 있을 때와 지웠을 때 모두 자연스럽게 처리)
    const rawQuote = (state.currentMemeQuote || '').trim();
    if (rawQuote.length > 0) {
      ctx.fillStyle = '#FFF68F';
      ctx.fillRect(50, 1076, 900, 88);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.strokeRect(50, 1076, 900, 88);

      // 글자 길이에 따라 폰트 크기 자동 조절 (프레임 밖으로 넘어가지 않게 보호)
      let fontSize = 42;
      if (rawQuote.length > 18) {
        fontSize = 30;
      } else if (rawQuote.length > 13) {
        fontSize = 35;
      }

      ctx.fillStyle = '#181818';
      ctx.font = `bold ${fontSize}px "Gaegu", "IBM Plex Sans KR", "Malgun Gothic", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`"${rawQuote}"`, 500, 1121, 860);
      ctx.textBaseline = 'alphabetic';
    } else {
      // 문구 없음 상태일 때: 미니멀한 Y2K 인생네컷 시그니처 바
      ctx.strokeStyle = '#444444';
      ctx.lineWidth = 2;
      ctx.strokeRect(50, 1084, 900, 72);
      ctx.fillStyle = '#888888';
      ctx.font = 'bold 24px "IBM Plex Sans KR", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('★ DINO LIFE 4 CUT STUDIO ★', 500, 1128);
    }

    // 6) 최하단 날짜 및 워터마크
    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
    const dinoName = ASSETS.dinos[state.dinoType].name;

    ctx.fillStyle = '#CCFF00';
    ctx.font = 'bold 20px "IBM Plex Sans KR", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`DINO_DRESSUP.EXE // ${dinoName}`, 52, 1196);

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'right';
    ctx.fillText(dateStr, 948, 1196);

    latestSnapshotDataUrl = canvas.toDataURL('image/png');
    polaroidImg.src = latestSnapshotDataUrl;
    polaroidDate.textContent = rawQuote.length > 0
      ? `${dinoName} · ${dateStr} · 입력한 문구("${rawQuote}")가 프레임에 박혀 저장됩니다`
      : `${dinoName} · ${dateStr} · 문구 없는 심플 프레임으로 저장됩니다`;
  }

  // 💾 PNG 다운로드
  document.getElementById('btn-download-png').addEventListener('click', () => {
    sound.playPop();
    if (!latestSnapshotDataUrl) return;
    const link = document.createElement('a');
    link.download = `king-dino-4cut-${Date.now()}.png`;
    link.href = latestSnapshotDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  function closePolaroidModal() {
    sound.playPop();
    polaroidModal.classList.add('hidden');
  }
  document.getElementById('btn-close-modal').addEventListener('click', closePolaroidModal);
  document.getElementById('btn-close-polaroid').addEventListener('click', closePolaroidModal);
  polaroidModal.addEventListener('click', (e) => {
    if (e.target === polaroidModal) closePolaroidModal();
  });

  // 🔊 효과음(SFX) 토글
  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  btnSound.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    btnSound.classList.toggle('muted', !state.soundEnabled);
    soundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
    btnSound.querySelector('.btn-label').textContent = state.soundEnabled ? 'SFX: ON' : 'SFX: OFF';
    if (state.soundEnabled) sound.playPop();
  });

  // 공룡 체형 탭
  document.querySelectorAll('.dino-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playPop();
      state.dinoType = btn.dataset.dino;
      document.querySelectorAll('.dino-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderStage();
      triggerDinoBounce();
      spawnKitschParticles(250, 260, 8);
    });
  });

  // 카테고리 탭
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      sound.playPop();
      state.activeCategory = tab.dataset.category;
      document.querySelectorAll('.cat-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderItemsGrid();
    });
  });

  // --- 8. 초기 구동 ---
  function initGame() {
    renderColorPalette();
    renderExpressionSelector();
    renderStage();
    renderItemsGrid();
  }

  initGame();
})();
