/**
 * DINO_DRESSUP.EXE - 하찮고 킹받는 병맛·낙서풍·Y2K 인라인 SVG 에셋
 * - 굵은 검은색 외곽선 (#181818, stroke-width: 4.5~5.5)
 * - 비대칭 손그림 라인 & 짤방 감성 비율
 */

window.DINO_ASSETS = {
  // 인생네컷/폴라로이드 스냅샷용 킹받는 랜덤 문구
  memeQuotes: [
    '이게 나야 (어쩌라고)',
    '집에 가고 싶다 (이미 집임)',
    '공부 안 함 (내일도 안 할 예정)',
    '시험 망함 ㅋㅋ 아 몰라',
    '마라탕에 탕후루까지 갓벽',
    '기분 안 좋으니까 말 걸지 마셈',
    '인생은 대충 사는 거다...',
    '월화수목금금금 살려줘',
    '오늘도 숨쉬기 운동 완료 ★',
    '줴줴이야~ (어쩌라고)',
    '한정선 오픈런 실패함 ㅠㅠ',
    '오늘 코디 개느좋 ✨',
    '완전 럭키공룡이잖아 🍀',
    '두바이 쫀득쿠키 품절 실화냐',
    '백꾸가 본체보다 무거움',
    '줴줴이야... 그냥 집에 갈래',
    '느좋 감성 포기 못 해 ★'
  ],

  // 1. 힙한 Y2K & 인스타 낙서풍 컬러 6종
  colors: [
    {
      id: 'neon_lime',
      name: '형광 라임',
      main: '#C5F82A',
      sub: '#92C900',
      belly: '#F6FFCC',
      spot: '#8AB800',
      outline: '#181818'
    },
    {
      id: 'doodle_cream',
      name: '무심한 백색',
      main: '#FAF7F0',
      sub: '#DCD5C5',
      belly: '#EFECE4',
      spot: '#C8C0AE',
      outline: '#181818'
    },
    {
      id: 'hot_pink',
      name: '키치 핫핑크',
      main: '#FF66A3',
      sub: '#E03177',
      belly: '#FFD6E7',
      spot: '#D92B70',
      outline: '#181818'
    },
    {
      id: 'cyber_blue',
      name: '사이버 블루',
      main: '#5CE1E6',
      sub: '#26A9B0',
      belly: '#E2FCFD',
      spot: '#20969C',
      outline: '#181818'
    },
    {
      id: 'cheese_yellow',
      name: '체다 치즈',
      main: '#FFD026',
      sub: '#E09F00',
      belly: '#FFF5CC',
      spot: '#CC8E00',
      outline: '#181818'
    },
    {
      id: 'ash_purple',
      name: '다크서클 퍼플',
      main: '#B79CED',
      sub: '#8364C2',
      belly: '#EFE8FC',
      spot: '#7656B5',
      outline: '#181818'
    }
  ],

  // 2. 짤방 재질 '하찮고 킹받는' 표정 6종 (공룡별 faceAnchor 기준 로컬 좌표: (0,0)=눈 사이 중심)
  expressions: [
    {
      id: 'blank',
      name: '😶 초점 없는 눈',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 비대칭 흰자위 + 따로 노는 점 눈동자 -->
          <ellipse cx="-32" cy="-4" rx="15" ry="13" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="-38" cy="-6" r="3.5" fill="#181818" />
          <ellipse cx="32" cy="-6" rx="14" ry="15" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="38" cy="-3" r="3.5" fill="#181818" />
          <!-- 아무 생각 없는 일자 입 -->
          <path d="M -16 30 Q 4 28 20 32" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
        </g>
      `
    },
    {
      id: 'half_closed',
      name: '😑 반쯤 감긴 눈',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 왼눈 (반쯤 감김) -->
          <path d="M -48 -6 L -14 -4 A 14 13 0 0 1 -48 -6 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
          <circle cx="-31" cy="0" r="4" fill="#181818" />
          <line x1="-51" y1="-7" x2="-11" y2="-4" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
          <!-- 오른눈 (반쯤 감김) -->
          <path d="M 14 -5 L 48 -7 A 14 13 0 0 1 14 -5 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
          <circle cx="31" cy="-1" r="4" fill="#181818" />
          <line x1="11" y1="-5" x2="51" y2="-8" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
          <!-- 귀찮은 물결 입 -->
          <path d="M -16 32 Q -6 26 4 32 Q 14 38 24 30" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
        </g>
      `
    },
    {
      id: 'glare',
      name: '😒 째려보는 눈',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 찌푸린 눈썹 & 째려보는 눈동자 -->
          <path d="M -49 -18 L -13 -7" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 50 -18 L 14 -7" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
          <ellipse cx="-30" cy="-3" rx="13" ry="9" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="-24" cy="-3" r="4.5" fill="#181818" />
          <ellipse cx="30" cy="-3" rx="13" ry="9" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="36" cy="-3" r="4.5" fill="#181818" />
          <!-- 이마 빡침 빠직 마크 -->
          <path d="M 54 -38 L 60 -28 L 70 -32 M 57 -22 L 63 -26 L 69 -17" fill="none" stroke="#FF2A55" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" />
          <!-- 삐딱한 입 -->
          <path d="M -14 34 L 18 26" fill="none" stroke="#181818" stroke-width="4.8" stroke-linecap="round" />
        </g>
      `
    },
    {
      id: 'fake_smile',
      name: '😬 억지 미소',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 영혼 없는 동그란 눈 + 경련 주름 -->
          <circle cx="-32" cy="-6" r="12" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="-32" cy="-6" r="3" fill="#181818" />
          <path d="M -48 11 Q -32 6 -20 12" fill="none" stroke="#181818" stroke-width="2.8" />
          <circle cx="32" cy="-6" r="13" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
          <circle cx="32" cy="-6" r="3" fill="#181818" />
          <path d="M 20 12 Q 32 6 48 11" fill="none" stroke="#181818" stroke-width="2.8" />
          <!-- 삐질 식은땀 -->
          <path d="M 60 -26 C 54 -13, 68 -7, 66 -19 Z" fill="#5CE1E6" stroke="#181818" stroke-width="3" />
          <!-- 꽉 악문 네모 이빨 억지 웃음 -->
          <path d="M -30 24 C -30 16, 32 16, 32 24 C 32 42, -30 42, -30 24 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.2" />
          <line x1="-28" y1="29" x2="30" y2="29" stroke="#181818" stroke-width="3" />
          <line x1="-14" y1="19" x2="-14" y2="38" stroke="#181818" stroke-width="3" />
          <line x1="1" y1="18" x2="1" y2="39" stroke="#181818" stroke-width="3" />
          <line x1="16" y1="19" x2="16" y2="38" stroke="#181818" stroke-width="3" />
        </g>
      `
    },
    {
      id: 'snot',
      name: '😪 콧물 질질',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 맹한 점 눈 -->
          <circle cx="-32" cy="-4" r="5" fill="#181818" />
          <circle cx="32" cy="-4" r="5" fill="#181818" />
          <path d="M -42 -16 Q -32 -12 -22 -17" fill="none" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
          <path d="M 22 -17 Q 32 -12 42 -16" fill="none" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
          <!-- 벌어진 멍한 입 -->
          <ellipse cx="1" cy="34" rx="11" ry="14" fill="#FF6B8B" stroke="#181818" stroke-width="4.2" />
          <!-- 대롱대롱 콧물 줄기 -->
          <path d="M 10 8 C 10 33, 22 46, 16 52 C 8 54, 4 34, 6 8" fill="#70E4FF" stroke="#181818" stroke-width="3.2" />
        </g>
      `
    },
    {
      id: 'smirk',
      name: '😎 킹받는 썩소',
      render: () => `
        <g class="face-expr" filter="url(#doodle-rough)">
          <!-- 삐딱한 선글라스 + 한쪽 올라간 눈썹 + 킹받는 썩소 -->
          <path d="M -48 -24 Q -32 -30 -16 -22" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
          <path d="M 18 -28 Q 34 -38 50 -26" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
          <!-- 쪼그만 알 선글라스 -->
          <ellipse cx="-30" cy="-4" rx="18" ry="11" transform="rotate(-5 -30 -4)" fill="#181818" stroke="#181818" stroke-width="3" />
          <ellipse cx="30" cy="-7" rx="18" ry="11" transform="rotate(-5 30 -7)" fill="#181818" stroke="#181818" stroke-width="3" />
          <line x1="-12" y1="-5" x2="12" y2="-7" stroke="#181818" stroke-width="4" />
          <line x1="-40" y1="-8" x2="-30" y2="-1" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
          <line x1="20" y1="-11" x2="30" y2="-4" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
          <!-- 한쪽 입꼬리만 씨익 올라간 썩소 -->
          <path d="M -20 32 Q 12 34 34 16" fill="none" stroke="#181818" stroke-width="4.8" stroke-linecap="round" />
          <path d="M 29 11 L 38 20" fill="none" stroke="#181818" stroke-width="4" stroke-linecap="round" />
        </g>
      `
    }
  ],

  // 3. '하찮고 킹받는' 비율의 공룡 베이스 3종 (각 체형별 부위 앵커 포인트 정의)
  dinos: {
    trex: {
      id: 'trex',
      name: '🦖 똥배 티라노',
      anchors: {
        headAnchor: { x: 244, y: 150, sx: 1.0, sy: 1.0, rot: 0 },
        faceAnchor: { x: 244, y: 202, sx: 1.0, sy: 1.0, rot: 0 },
        bodyAnchor: { x: 250, y: 356, sx: 1.0, sy: 1.0, rot: 0 },
        handAnchor: { x: 152, y: 336, sx: 1.0, sy: 1.0, rot: 0 }
      },
      render: (c) => `
        <g class="dino-body-trex" filter="url(#doodle-rough)">
          <!-- 대충 그린 삐뚤빼뚤 꼬리 -->
          <path d="M 312 385 C 375 405, 425 385, 430 352 C 412 342, 365 352, 322 345 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 등짝 삐죽삐죽 낙서 볏 -->
          <path d="M 308 250 L 336 260 L 315 278 L 346 292 L 322 312 L 352 328 L 325 344" fill="${c.sub}" stroke="${c.outline}" stroke-width="4.8" stroke-linejoin="round" />

          <!-- 어이없을 정도로 짧고 하찮은 무다리 2개 -->
          <path d="M 192 432 C 188 455, 190 472, 206 472 C 222 472, 226 456, 224 432 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />
          <path d="M 274 432 C 270 455, 272 472, 288 472 C 304 472, 308 456, 306 432 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 볼록 튀어나온 감자 모양 똥배 몸통 + 삐딱한 네모 대가리 일체형 느낌 -->
          <path d="M 182 152 C 154 156, 156 238, 184 264 C 148 312, 136 420, 192 444 C 232 456, 276 456, 312 442 C 362 418, 355 315, 316 264 C 336 235, 335 152, 294 148 C 255 144, 210 148, 182 152 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5.2" stroke-linejoin="round" />

          <!-- 볼록 나온 똥배 & X자 배꼽 -->
          <path d="M 188 295 C 162 342, 165 422, 214 438 C 245 446, 275 444, 298 432 C 332 408, 326 335, 298 295 C 272 282, 215 282, 188 295 Z" fill="${c.belly}" stroke="${c.outline}" stroke-width="4.2" />
          <!-- 킹받는 X자 배꼽 -->
          <path d="M 244 388 L 256 400 M 256 388 L 244 400" stroke="${c.outline}" stroke-width="3.8" stroke-linecap="round" />

          <!-- 콧구멍 2개 (대충 찍은 점) -->
          <circle cx="236" cy="174" r="3" fill="${c.outline}" />
          <circle cx="252" cy="173" r="3.5" fill="${c.outline}" />

          <!-- 진짜 쓸모없어 보이는 쪼그만 닭발 팔 -->
          <path d="M 172 322 C 140 320, 136 344, 162 346 C 170 347, 178 338, 178 332" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
          <path d="M 326 322 C 358 320, 362 344, 336 346 C 328 347, 320 338, 320 332" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
        </g>
      `
    },

    tricera: {
      id: 'tricera',
      name: '🦕 넙대대 트리케라',
      anchors: {
        headAnchor: { x: 247, y: 152, sx: 1.06, sy: 0.98, rot: 0 },
        faceAnchor: { x: 247, y: 208, sx: 1.04, sy: 0.98, rot: 0 },
        bodyAnchor: { x: 250, y: 358, sx: 1.05, sy: 0.99, rot: 0 },
        handAnchor: { x: 150, y: 336, sx: 1.0, sy: 1.0, rot: 0 }
      },
      render: (c) => `
        <g class="dino-body-tricera" filter="url(#doodle-rough)">
          <!-- 대충 뭉툭한 꼬리 -->
          <path d="M 312 392 C 378 408, 412 385, 415 362 C 392 350, 355 360, 318 358 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 짧은 무다리 -->
          <path d="M 192 432 C 188 455, 190 472, 206 472 C 222 472, 226 456, 224 432 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" />
          <path d="M 274 432 C 270 455, 272 472, 288 472 C 304 472, 308 456, 306 432 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" />

          <!-- 펑퍼짐한 감자 몸통 -->
          <path d="M 182 262 C 140 310, 134 420, 192 444 C 232 456, 276 456, 312 442 C 366 418, 358 310, 316 262 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5.2" stroke-linejoin="round" />
          <path d="M 188 298 C 165 342, 168 422, 214 438 C 245 446, 275 444, 298 432 C 328 408, 324 335, 298 298 Z" fill="${c.belly}" stroke="${c.outline}" stroke-width="4.2" />
          <path d="M 244 392 L 256 404 M 256 392 L 244 404" stroke="${c.outline}" stroke-width="3.8" stroke-linecap="round" />

          <!-- 계란후라이/만두피처럼 흐물흐물한 비대칭 프릴 -->
          <path d="M 142 222 C 122 182, 145 142, 178 134 C 198 112, 236 108, 255 118 C 282 106, 326 118, 338 148 C 365 168, 362 212, 344 226 Z" fill="${c.sub}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 옆으로 넙대대한 만두 얼굴 -->
          <path d="M 164 166 C 154 205, 162 265, 208 272 C 242 276, 268 276, 298 270 C 338 260, 342 198, 326 164 C 296 146, 194 146, 164 166 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5.2" stroke-linejoin="round" />

          <!-- 하찮고 뭉툭한 삐뚤빼뚤 뿔 3개 -->
          <path d="M 196 160 L 184 132 L 214 154 Z" fill="#FFFDF5" stroke="${c.outline}" stroke-width="4.5" stroke-linejoin="round" />
          <path d="M 294 158 L 310 130 L 278 154 Z" fill="#FFFDF5" stroke="${c.outline}" stroke-width="4.5" stroke-linejoin="round" />
          <path d="M 238 178 L 246 160 L 255 178 Z" fill="#FFFDF5" stroke="${c.outline}" stroke-width="4.2" stroke-linejoin="round" />

          <!-- 하찮은 팔 -->
          <path d="M 172 322 C 138 320, 134 346, 162 348 C 170 349, 178 338, 178 332" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
          <path d="M 326 322 C 360 320, 364 346, 336 348 C 328 349, 320 338, 320 332" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
        </g>
      `
    },

    brachio: {
      id: 'brachio',
      name: '🦒 흐물목 브라키오',
      anchors: {
        headAnchor: { x: 246, y: 140, sx: 0.78, sy: 0.82, rot: 0 },
        faceAnchor: { x: 246, y: 192, sx: 0.82, sy: 0.84, rot: 0 },
        bodyAnchor: { x: 250, y: 376, sx: 1.06, sy: 0.80, rot: 0 },
        handAnchor: { x: 150, y: 338, sx: 0.95, sy: 0.95, rot: 0 }
      },
      render: (c) => `
        <g class="dino-body-brachio" filter="url(#doodle-rough)">
          <!-- 뒤로 뻗은 통통하고 뭉툭한 브라키오 꼬리 -->
          <path d="M 322 372 C 378 368, 426 392, 442 418 C 446 428, 430 434, 412 428 C 382 418, 348 415, 315 416 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 짧은 4개의 기둥 다리 중 뒤쪽(안쪽) 다리 2개 (음영 컬러로 입체감 & 4족 초식공룡 실루엣) -->
          <path d="M 164 422 C 160 448, 162 468, 176 468 C 190 468, 194 450, 192 424 Z" fill="${c.sub}" stroke="${c.outline}" stroke-width="4.8" stroke-linejoin="round" />
          <path d="M 304 422 C 300 448, 302 468, 316 468 C 330 468, 334 450, 332 424 Z" fill="${c.sub}" stroke="${c.outline}" stroke-width="4.8" stroke-linejoin="round" />

          <!-- 짧은 4개의 기둥 다리 중 앞쪽 다리 2개 (코끼리 발 같은 뭉툭한 발톱 디테일) -->
          <path d="M 196 426 C 192 452, 194 472, 212 472 C 230 472, 234 454, 232 428 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />
          <path d="M 268 426 C 264 452, 266 472, 284 472 C 302 472, 306 454, 304 428 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5" stroke-linejoin="round" />

          <!-- 목에 비해 둥글고 뚱뚱한 초식공룡 몸통 -->
          <path d="M 176 312 C 136 336, 134 418, 184 438 C 225 452, 282 452, 322 436 C 368 416, 364 334, 320 310 C 292 296, 204 296, 176 312 Z" fill="${c.main}" stroke="${c.outline}" stroke-width="5.2" stroke-linejoin="round" />

          <!-- 통통한 배 & 킹받는 X자 배꼽 -->
          <path d="M 192 332 C 172 365, 174 422, 216 436 C 246 444, 274 442, 298 432 C 326 414, 322 360, 298 332 C 274 320, 216 320, 192 332 Z" fill="${c.belly}" stroke="${c.outline}" stroke-width="4.2" />
          <path d="M 244 396 L 256 408 M 256 396 L 244 408" stroke="${c.outline}" stroke-width="3.8" stroke-linecap="round" />

          <!-- 하늘을 향해 길쭉하고 흐물흐물하게 뻗은 긴 S자 목 + 목 끝에서 자연스럽게 이어지는 동글동글 뭉툭한 반측면 머리 -->
          <path d="
            M 198 326
            C 188 296, 214 272, 200 244
            C 186 232, 182 204, 188 178
            C 194 152, 218 136, 248 138
            C 278 140, 298 158, 304 184
            C 310 210, 302 234, 286 244
            C 298 272, 276 296, 294 326
            Z"
            fill="${c.main}" stroke="${c.outline}" stroke-width="5.2" stroke-linejoin="round" />

          <!-- 브라키오사우루스 특유의 볼록한 정수리 볏(돔) 라인 & 작은 콧구멍 -->
          <path d="M 222 142 C 232 128, 260 128, 268 142" fill="${c.sub}" stroke="${c.outline}" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="238" cy="174" r="2.8" fill="${c.outline}" />
          <circle cx="254" cy="174" r="3.2" fill="${c.outline}" />

          <!-- 목과 등에 삐뚤빼뚤한 손그림 점박이(얼룩) 무늬들 -->
          <path d="M 264 256 C 274 254, 278 266, 268 270 C 258 272, 256 258, 264 256 Z" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.2" />
          <circle cx="222" cy="284" r="7.5" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.2" />
          <circle cx="272" cy="300" r="6" fill="${c.spot}" stroke="${c.outline}" stroke-width="3" />
          <path d="M 162 358 C 176 354, 182 372, 168 378 C 154 382, 150 362, 162 358 Z" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.5" />
          <circle cx="176" cy="396" r="7" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.2" />
          <path d="M 326 352 C 340 350, 344 370, 330 374 C 316 376, 314 356, 326 352 Z" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.5" />
          <circle cx="322" cy="394" r="8.5" fill="${c.spot}" stroke="${c.outline}" stroke-width="3.2" />
          <circle cx="358" cy="396" r="6" fill="${c.spot}" stroke="${c.outline}" stroke-width="3" />

          <!-- 소품을 잡을 수 있는 작고 귀여운 앞발(손) -->
          <path d="M 172 326 C 138 324, 134 346, 162 348 C 170 349, 178 340, 178 334" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
          <path d="M 326 326 C 360 324, 364 346, 336 348 C 328 349, 320 340, 320 334" fill="${c.main}" stroke="${c.outline}" stroke-width="4.8" stroke-linecap="round" />
        </g>
      `
    }
  },

  // 4. 기존 Y2K 기본템 + 최신 MZ · 2026 밈 트렌드 아이템 (총 63종: 로컬 앵커 좌표 기준)
  items: {
    // [A] 헤어 / 모자 (headAnchor (0,0) = 머리 꼭대기 중앙)
    hat: [
      {
        id: 'hat_ribboncore',
        name: '발레코어 왕리본 핀',
        thumbViewBox: '-105 -45 210 115',
        svg: `
          <g class="item-hat-ribboncore" filter="url(#doodle-rough)">
            <!-- 왼쪽 사이드 큼직한 베이비핑크 리본 핀 -->
            <g transform="translate(-62, 12) rotate(-22)">
              <path d="M 0 0 C -26 -24, -40 -6, -30 12 C -20 22, -6 10, 0 0 Z" fill="#FFB3D9" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
              <path d="M 0 0 C 26 -24, 40 -6, 30 12 C 20 22, 6 10, 0 0 Z" fill="#FFB3D9" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
              <path d="M -4 4 Q -16 32 -22 44 M 4 4 Q 16 32 22 44" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
              <path d="M -4 4 Q -16 32 -22 44 M 4 4 Q 16 32 22 44" fill="none" stroke="#FFD6EB" stroke-width="2" stroke-linecap="round" />
              <circle cx="0" cy="0" r="8" fill="#FAF7F0" stroke="#181818" stroke-width="3.8" />
            </g>
            <!-- 오른쪽 사이드 더블 리본 핀 -->
            <g transform="translate(62, 12) rotate(22)">
              <path d="M 0 0 C -26 -24, -40 -6, -30 12 C -20 22, -6 10, 0 0 Z" fill="#FFB3D9" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
              <path d="M 0 0 C 26 -24, 40 -6, 30 12 C 20 22, 6 10, 0 0 Z" fill="#FFB3D9" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
              <path d="M -4 4 Q -16 32 -22 44 M 4 4 Q 16 32 22 44" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
              <path d="M -4 4 Q -16 32 -22 44 M 4 4 Q 16 32 22 44" fill="none" stroke="#FFD6EB" stroke-width="2" stroke-linecap="round" />
              <circle cx="0" cy="0" r="8" fill="#FAF7F0" stroke="#181818" stroke-width="3.8" />
            </g>
            <!-- 정수리 미니 진주 포인트 리본 -->
            <g transform="translate(0, -4)">
              <path d="M 0 0 C -14 -14, -22 -4, -16 8 C -10 14, -3 6, 0 0 Z" fill="#FAF7F0" stroke="#181818" stroke-width="3.5" />
              <path d="M 0 0 C 14 -14, 22 -4, 16 8 C 10 14, 3 6, 0 0 Z" fill="#FAF7F0" stroke="#181818" stroke-width="3.5" />
              <circle cx="0" cy="0" r="5" fill="#FF66A3" stroke="#181818" stroke-width="3" />
            </g>
          </g>
        `
      },
      {
        id: 'hat_cat_beanie',
        name: '크로셰 고양이 귀 비니',
        thumbViewBox: '-95 -68 190 105',
        svg: `
          <g class="item-hat-cat-beanie" filter="url(#doodle-rough)">
            <!-- 양쪽 뾰족 네모 코너 고양이 귀가 올라온 크로셰 비니 -->
            <path d="M -74 12 L -78 -48 L -32 -28 C -10 -32, 10 -32, 32 -28 L 78 -48 L 74 12 Z" fill="#2A2A2E" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- Y2K 크림 & 핫핑크 니트 스트라이프 -->
            <path d="M -75 -16 Q 0 -24 75 -16 L 74 -2 Q 0 -10 -74 -2 Z" fill="#FAF0E6" stroke="#181818" stroke-width="3.2" />
            <path d="M -75 0 Q 0 -8 75 0 L 74 14 Q 0 6 -74 14 Z" fill="#FF66A3" stroke="#181818" stroke-width="4" />
            <!-- 니트 뜨개질 질감 라인 -->
            <path d="M -46 -20 L -46 8 M -20 -22 L -20 6 M 20 -22 L 20 6 M 46 -20 L 46 8" stroke="#181818" stroke-width="2.5" stroke-dasharray="4 4" />
            <!-- 실버 안전핀 참 장식 -->
            <rect x="34" y="-8" width="22" height="8" rx="4" transform="rotate(-12 45 -4)" fill="none" stroke="#E8EDF2" stroke-width="3.2" />
          </g>
        `
      },
      {
        id: 'hat_star_clips',
        name: 'Y2K 별 헤어핀 & 집게핀',
        thumbViewBox: '-100 -45 200 95',
        svg: `
          <g class="item-hat-star-clips" filter="url(#doodle-rough)">
            <!-- 왼쪽 이마 위 메탈릭 별 똑딱핀 2개 -->
            <g transform="translate(-54, 14) rotate(-14)">
              <path d="M 0 -16 L 5 -5 L 17 -4 L 8 4 L 11 16 L 0 9 L -11 16 L -8 4 L -17 -4 L -5 -5 Z" fill="#E6EEF5" stroke="#181818" stroke-width="3.6" stroke-linejoin="round" />
            </g>
            <g transform="translate(-26, 4) rotate(10)">
              <path d="M 0 -12 L 4 -4 L 13 -3 L 6 3 L 8 12 L 0 7 L -8 12 L -6 3 L -13 -3 L -4 -4 Z" fill="#CCFF00" stroke="#181818" stroke-width="3.4" stroke-linejoin="round" />
            </g>
            <!-- 오른쪽 머리 위 큼직한 핑크 클립 집게핀 -->
            <g transform="translate(46, -2) rotate(18)">
              <path d="M -24 6 C -22 -18, 22 -18, 24 6 L 16 14 L -16 14 Z" fill="#FF66A3" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
              <line x1="-12" y1="14" x2="-12" y2="22" stroke="#181818" stroke-width="4" stroke-linecap="round" />
              <line x1="0" y1="14" x2="0" y2="23" stroke="#181818" stroke-width="4" stroke-linecap="round" />
              <line x1="12" y1="14" x2="12" y2="22" stroke="#181818" stroke-width="4" stroke-linecap="round" />
              <circle cx="0" cy="-2" r="4" fill="#FAF7F0" />
            </g>
          </g>
        `
      },
      {
        id: 'hat_silver_headphones',
        name: '쇠맛 메탈 오버핏 헤드폰',
        thumbViewBox: '-110 -45 220 135',
        svg: `
          <g class="item-hat-silver-headphones" filter="url(#doodle-rough)">
            <!-- 쇠맛 실버 메탈 헤드밴드 아치 -->
            <path d="M -82 54 C -90 -32, 90 -32, 82 54" fill="none" stroke="#181818" stroke-width="15" stroke-linecap="round" />
            <path d="M -82 54 C -90 -32, 90 -32, 82 54" fill="none" stroke="#DCE3EA" stroke-width="8.5" stroke-linecap="round" />
            <path d="M -32 -14 Q 0 -22 32 -14" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
            <!-- 양쪽 두툼한 실버 이어컵 -->
            <ellipse cx="-82" cy="54" rx="18" ry="26" fill="#C4CED8" stroke="#181818" stroke-width="4.5" />
            <ellipse cx="-82" cy="54" rx="11" ry="17" fill="#EEF3F8" stroke="#181818" stroke-width="2.5" />
            <ellipse cx="82" cy="54" rx="18" ry="26" fill="#C4CED8" stroke="#181818" stroke-width="4.5" />
            <ellipse cx="82" cy="54" rx="11" ry="17" fill="#EEF3F8" stroke="#181818" stroke-width="2.5" />
            <!-- Y2K 메탈 사이버 별 각인 -->
            <path d="M -82 44 L -79 51 L -72 54 L -79 57 L -82 64 L -85 57 L -92 54 L -85 51 Z" fill="#2347FF" />
            <path d="M 82 44 L 85 51 L 92 54 L 85 57 L 82 64 L 79 57 L 72 54 L 79 51 Z" fill="#2347FF" />
          </g>
        `
      },
      {
        id: 'hat_cat_hood',
        name: '고양이 귀 후드 뒤집어쓰기',
        thumbViewBox: '-110 -65 220 205',
        svg: `
          <g class="item-hat-cat-hood" filter="url(#doodle-rough)">
            <!-- 뾰족한 고양이 귀가 달린 그레이 후드 (얼굴 구멍 evenodd로 표정 노출) -->
            <path fill-rule="evenodd" d="M -68 -18 L -78 -54 L -34 -32 C -12 -36, 12 -36, 34 -32 L 78 -54 L 68 -18 C 86 6, 92 48, 82 86 C 72 114, 38 122, 0 122 C -38 122, -72 114, -82 86 C -92 48, -86 6, -68 -18 Z M 0 10 C -46 10, -64 32, -62 68 C -60 96, -34 108, 0 108 C 34 108, 60 96, 62 68 C 64 32, 46 10, 0 10 Z" fill="#A6ADB8" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 핑크 고양이 귀 안감 포인트 -->
            <polygon points="-66,-22 -70,-44 -44,-32" fill="#FFB3C6" />
            <polygon points="66,-22 70,-44 44,-32" fill="#FFB3C6" />
            <!-- 후드 턱 밑 매듭 & 대롱대롱 끈 -->
            <path d="M -16 118 Q -22 138 -14 148 M 16 118 Q 22 138 14 148" fill="none" stroke="#181818" stroke-width="6.5" stroke-linecap="round" />
            <path d="M -16 118 Q -22 138 -14 148 M 16 118 Q 22 138 14 148" fill="none" stroke="#FAF7F0" stroke-width="3" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'hat_y2k_cap',
        name: '빈티지 워싱 볼캡',
        thumbViewBox: '-100 -60 205 90',
        svg: `
          <g class="item-hat-y2k-cap" filter="url(#doodle-rough)">
            <!-- 크라운 본체 (빈티지 차콜 워싱) -->
            <path d="M -72 8 C -72 -44, 72 -44, 72 8 Z" fill="#3D434D" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 볼캡 6패널 스티치 -->
            <path d="M -28 -36 Q -34 -12 -32 6 M 28 -36 Q 34 -12 32 6" fill="none" stroke="#9AA3B0" stroke-width="2.5" stroke-dasharray="4 3" />
            <!-- 삐딱하게 꺾인 워싱 챙 -->
            <path d="M -68 6 C -22 -4, 48 -4, 92 8 C 84 24, 18 22, -68 12 Z" fill="#2A2F38" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <!-- 중앙 쇠맛 Y2K 실버 별 자수 -->
            <path d="M 0 -24 L 4 -14 L 15 -13 L 7 -6 L 9 4 L 0 -1 L -9 4 L -7 -6 L -15 -13 L -4 -14 Z" fill="#E6EEF5" stroke="#181818" stroke-width="2.8" stroke-linejoin="round" />
          </g>
        `
      },
      {
        id: 'hat_beanie',
        name: '스트릿 숏비니',
        thumbViewBox: '-81 -65 165 95',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-beanie" filter="url(#doodle-rough)">
            <!-- 비니 돔 -->
            <path d="M 180 156 C 178 98, 314 96, 312 156 Z" fill="#FF4D00" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <circle cx="246" cy="102" r="9" fill="#FF4D00" stroke="#181818" stroke-width="4.5" />
            <!-- 접힌 골지 단 -->
            <path d="M 174 146 C 215 138, 275 138, 318 146 L 320 166 C 275 158, 215 158, 172 166 Z" fill="#FF6D2B" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <line x1="200" y1="143" x2="198" y2="162" stroke="#181818" stroke-width="3.5" />
            <line x1="226" y1="141" x2="225" y2="160" stroke="#181818" stroke-width="3.5" />
            <line x1="272" y1="141" x2="273" y2="160" stroke="#181818" stroke-width="3.5" />
            <line x1="296" y1="143" x2="298" y2="162" stroke="#181818" stroke-width="3.5" />
            <!-- 힙한 로고 탭 -->
            <rect x="234" y="145" width="26" height="13" fill="#181818" />
            <text x="247" y="155" font-family="monospace" font-size="9" font-weight="bold" fill="#CCFF00" text-anchor="middle">Y2K</text>
          </g>
        `
      },
      {
        id: 'hat_headset',
        name: 'Y2K 헤드셋',
        thumbViewBox: '-106 -50 215 135',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-headset" filter="url(#doodle-rough)">
            <!-- 헤드밴드 아치 -->
            <path d="M 164 202 C 155 112, 335 112, 326 202" fill="none" stroke="#B8C4D0" stroke-width="11" stroke-linecap="round" />
            <path d="M 164 202 C 155 112, 335 112, 326 202" fill="none" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
            <!-- 양쪽 헤드폰 유닛 (별 장식) -->
            <ellipse cx="162" cy="202" rx="18" ry="26" fill="#2347FF" stroke="#181818" stroke-width="4.8" />
            <ellipse cx="328" cy="202" rx="18" ry="26" fill="#2347FF" stroke="#181818" stroke-width="4.8" />
            <text x="162" y="208" font-size="18" fill="#CCFF00" text-anchor="middle">★</text>
            <text x="328" y="208" font-size="18" fill="#CCFF00" text-anchor="middle">★</text>
          </g>
        `
      },
      {
        id: 'hat_cap',
        name: '거꾸로 쓴 볼캡',
        thumbViewBox: '-86 -55 210 90',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-cap" filter="url(#doodle-rough)">
            <!-- 옆/뒤로 삐져나온 모자 챙 -->
            <path d="M 285 142 C 335 138, 362 146, 356 160 C 348 168, 305 164, 285 158 Z" fill="#181818" stroke="#181818" stroke-width="4.5" />
            <!-- 모자 본체 -->
            <path d="M 176 156 C 176 100, 314 100, 314 156 Z" fill="#2347FF" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 스냅백 앞쪽 반원 구멍 & 스트랩 -->
            <path d="M 226 156 A 20 14 0 0 1 266 156 Z" fill="#FAF7F0" stroke="#181818" stroke-width="4" />
            <line x1="224" y1="154" x2="268" y2="154" stroke="#FF2A85" stroke-width="6" />
            <circle cx="246" cy="108" r="5" fill="#181818" />
          </g>
        `
      },
      {
        id: 'hat_chick',
        name: '머리 위 멍청 병아리',
        thumbViewBox: '-56 -70 115 85',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-chick" filter="url(#doodle-rough)">
            <!-- 둥지처럼 깔린 지푸라기 두 가닥 -->
            <path d="M 214 150 Q 246 156 278 148" fill="none" stroke="#C28D38" stroke-width="4" stroke-linecap="round" />
            <!-- 짜부된 찹쌀떡 병아리 -->
            <path d="M 218 148 C 212 110, 280 110, 274 148 C 260 153, 230 153, 218 148 Z" fill="#FFE600" stroke="#181818" stroke-width="4.5" />
            <!-- 병아리 바보털 -->
            <path d="M 245 116 Q 242 102 252 104" fill="none" stroke="#181818" stroke-width="4" stroke-linecap="round" />
            <!-- 점 눈 & 주황 부리 -->
            <circle cx="234" cy="132" r="3" fill="#181818" />
            <circle cx="258" cy="132" r="3" fill="#181818" />
            <polygon points="242,135 251,135 246,142" fill="#FF5500" stroke="#181818" stroke-width="2.5" />
          </g>
        `
      },
      {
        id: 'hat_yangmeori',
        name: '찜질방 수건 양머리',
        thumbViewBox: '-106 -55 215 95',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-yangmeori" filter="url(#doodle-rough)">
            <!-- 양쪽 돌돌 말린 양머리 만두 -->
            <circle cx="170" cy="148" r="24" fill="#FFFFFF" stroke="#181818" stroke-width="4.8" />
            <path d="M 162 148 A 10 10 0 1 1 176 154" fill="none" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
            <circle cx="322" cy="148" r="24" fill="#FFFFFF" stroke="#181818" stroke-width="4.8" />
            <path d="M 330 148 A 10 10 0 1 0 316 154" fill="none" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
            <!-- 가운데 수건 띠 -->
            <path d="M 180 132 C 210 120, 282 120, 312 132 L 314 160 C 282 152, 210 152, 178 160 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <line x1="186" y1="146" x2="306" y2="146" stroke="#FF2A85" stroke-width="3" stroke-dasharray="6 4" />
          </g>
        `
      },
      {
        id: 'hat_sprout',
        name: '기생 새싹 핀',
        thumbViewBox: '-51 -75 110 85',
        svg: `
          <g transform="translate(-246, -150)" class="item-hat-sprout" filter="url(#doodle-rough)">
            <path d="M 246 152 Q 244 120 250 106" fill="none" stroke="#181818" stroke-width="5" stroke-linecap="round" />
            <path d="M 250 108 C 250 82, 292 84, 284 110 C 276 124, 250 116, 250 108 Z" fill="#CCFF00" stroke="#181818" stroke-width="4.2" />
            <path d="M 248 114 C 248 92, 210 92, 216 116 C 222 128, 248 120, 248 114 Z" fill="#CCFF00" stroke="#181818" stroke-width="4.2" />
          </g>
        `
      },
      {
        id: 'hat_trooper',
        name: '털 달린 트루퍼햇(군밤모자)',
        thumbViewBox: '-105 -58 210 155',
        svg: `
          <g class="item-hat-trooper" filter="url(#doodle-rough)">
            <!-- 양옆 축 내려온 두툼한 군밤모자 귀덮개 -->
            <path d="M -72 6 C -94 12, -96 58, -82 82 C -70 92, -56 76, -64 40 Z" fill="#3B312B" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M -76 16 C -88 24, -88 58, -76 74" fill="none" stroke="#FFF4DF" stroke-width="10" stroke-linecap="round" />
            <path d="M 72 6 C 94 12, 96 58, 82 82 C 70 92, 56 76, 64 40 Z" fill="#3B312B" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M 76 16 C 88 24, 88 58, 76 74" fill="none" stroke="#FFF4DF" stroke-width="10" stroke-linecap="round" />
            <!-- 트루퍼햇 본체 크라운 -->
            <path d="M -74 10 C -74 -44, 74 -44, 74 10 Z" fill="#4A3E36" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 앞이마 복슬복슬 퍼 커프 -->
            <path d="M -68 12 C -74 -18, -36 -28, 0 -24 C 36 -28, 74 -18, 68 12 C 36 4, -36 4, -68 12 Z" fill="#FFF4DF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <!-- 양쪽 끈 & 폼폼 -->
            <line x1="-80" y1="80" x2="-84" y2="96" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
            <line x1="80" y1="80" x2="84" y2="96" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'hat_sporty_band',
        name: '레트로 스포티 헤어밴드',
        thumbViewBox: '-95 -30 190 70',
        svg: `
          <g class="item-hat-sporty-band" filter="url(#doodle-rough)">
            <!-- 이마에 꽉 낀 스포티 타월 헤어밴드 -->
            <path d="M -74 -6 C -30 -16, 30 -16, 74 -6 L 76 16 C 30 6, -30 6, -76 16 Z" fill="#2347FF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M -74 2 Q 0 -7 74 2" fill="none" stroke="#FFFFFF" stroke-width="4" />
            <rect x="-24" y="-7" width="48" height="19" rx="4" fill="#CCFF00" stroke="#181818" stroke-width="3" />
            <text x="0" y="7" font-family="Gaegu, sans-serif" font-weight="bold" font-size="15" fill="#181818" text-anchor="middle">느좋★</text>
          </g>
        `
      }
    ],

    // [B] 데일리룩 의상 (bodyAnchor (0,0) = 몸통 중심, 칼라 y:-84, 밑단 y:+82, 발목 y:+84~+114)
    outfit: [
      {
        id: 'outfit_blokecore',
        name: '블록코어 빈티지 축구 저지',
        thumbViewBox: '-115 -100 230 200',
        svg: `
          <g class="item-outfit-blokecore" filter="url(#doodle-rough)">
            <!-- 스포티한 오버핏 축구 유니폼 저지 -->
            <path d="M -76 -84 L 76 -84 L 100 -18 L 78 -10 L 86 76 C 36 88, -36 88, -86 76 L -78 -10 L -100 -18 Z" fill="#1D4ED8" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 세로 빈티지 흰색 스트라이프 -->
            <rect x="-54" y="-82" width="16" height="156" fill="#FAF7F0" opacity="0.9" />
            <rect x="38" y="-82" width="16" height="156" fill="#FAF7F0" opacity="0.9" />
            <!-- 스포티 V넥 카라 -->
            <path d="M -30 -84 L 0 -52 L 30 -84 Z" fill="#FAF7F0" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
            <!-- 어깨 3선 라인 -->
            <line x1="-74" y1="-74" x2="-92" y2="-22" stroke="#CCFF00" stroke-width="4" stroke-linecap="round" />
            <line x1="74" y1="-74" x2="92" y2="-22" stroke="#CCFF00" stroke-width="4" stroke-linecap="round" />
            <!-- 빈티지 엠블럼 & 백넘버 09 -->
            <circle cx="-36" cy="-34" r="11" fill="#FFE600" stroke="#181818" stroke-width="3" />
            <text x="2" y="28" font-family="monospace" font-weight="900" font-size="38" fill="#FFFFFF" stroke="#181818" stroke-width="1.5" text-anchor="middle">09</text>
          </g>
        `
      },
      {
        id: 'outfit_argyle_vest',
        name: 'Y2K 아가일 니트 베스트',
        thumbViewBox: '-115 -100 230 200',
        svg: `
          <g class="item-outfit-argyle" filter="url(#doodle-rough)">
            <!-- 안에 레이어드한 헐렁한 화이트 셔츠 -->
            <path d="M -78 -84 L 78 -84 L 98 -12 L 82 -6 L 86 78 L -86 78 L -82 -6 L -98 -12 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 아가일 니트 조끼 본체 -->
            <path d="M -68 -82 L -28 -82 L 0 -36 L 28 -82 L 68 -82 L 84 68 C 34 78, -34 78, -84 68 Z" fill="#1E2B4F" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 아가일 다이아몬드 패턴 -->
            <polygon points="-36,-18 -14,8 -36,34 -58,8" fill="#FFB3D9" stroke="#181818" stroke-width="2.8" />
            <polygon points="36,-18 58,8 36,34 14,8" fill="#FAF0E6" stroke="#181818" stroke-width="2.8" />
            <polygon points="0,12 18,36 0,60 -18,36" fill="#FF2A85" stroke="#181818" stroke-width="2.8" />
            <!-- 느슨하게 맨 스트릿 미니 넥타이 -->
            <polygon points="-8,-74 8,-74 12,-24 0,-12 -12,-24" fill="#2A2A2E" stroke="#181818" stroke-width="3.2" stroke-linejoin="round" />
          </g>
        `
      },
      {
        id: 'outfit_cargo_crop',
        name: '스트릿 카고팬츠+크롭집업',
        thumbViewBox: '-115 -100 230 205',
        svg: `
          <g class="item-outfit-cargo-crop" filter="url(#doodle-rough)">
            <!-- 와이드 파라슈트 카고 팬츠 -->
            <path d="M -82 0 L 82 0 C 92 38, 86 72, 68 88 L 20 88 L 0 62 L -20 88 L -68 88 C -86 72, -92 38, -82 0 Z" fill="#8C967E" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 빅 카고 사이드 포켓 + 스트랩 끈 -->
            <rect x="-78" y="24" width="32" height="34" rx="4" fill="#737D66" stroke="#181818" stroke-width="3.5" />
            <rect x="46" y="24" width="32" height="34" rx="4" fill="#737D66" stroke="#181818" stroke-width="3.5" />
            <path d="M -52 10 Q -62 36 -56 54 M 52 10 Q 62 36 56 54" fill="none" stroke="#181818" stroke-width="3.2" stroke-linecap="round" />
            <!-- 차콜 크롭 후드 집업 -->
            <path d="M -76 -84 L 76 -84 L 94 -18 L 76 -14 L 82 -4 C 30 4, -30 4, -82 -4 L -76 -14 L -94 -18 Z" fill="#2D2F36" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 형광 라임 포인트 지퍼 -->
            <line x1="0" y1="-82" x2="0" y2="-4" stroke="#CCFF00" stroke-width="4.5" />
            <circle cx="0" cy="-22" r="4.5" fill="#CCFF00" stroke="#181818" stroke-width="2" />
          </g>
        `
      },
      {
        id: 'outfit_balletcore',
        name: '발레코어 프릴+레그워머',
        thumbViewBox: '-115 -98 230 225',
        svg: `
          <g class="item-outfit-balletcore" filter="url(#doodle-rough)">
            <!-- 발레코어 니트 레그워머 세트 (양쪽 다리 위) -->
            <g class="legwarmers">
              <path d="M -60 82 L -24 82 L -20 114 L -64 114 Z" fill="#FAF5EB" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
              <path d="M -60 92 Q -42 96 -24 92 M -62 103 Q -42 107 -22 103" fill="none" stroke="#D8CEBE" stroke-width="2.5" />
              <path d="M 24 82 L 60 82 L 64 114 L 20 114 Z" fill="#FAF5EB" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
              <path d="M 24 92 Q 42 96 60 92 M 22 103 Q 42 107 62 103" fill="none" stroke="#D8CEBE" stroke-width="2.5" />
              <!-- 레그워머 미니 핑크 리본 -->
              <circle cx="-42" cy="86" r="4.5" fill="#FF66A3" stroke="#181818" stroke-width="2" />
              <circle cx="42" cy="86" r="4.5" fill="#FF66A3" stroke="#181818" stroke-width="2" />
            </g>
            <!-- 크림 티어드 프릴 발레 스커트 -->
            <path d="M -74 8 L 74 8 L 96 68 C 46 82, -46 82, -96 68 Z" fill="#FAF0F5" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M -86 38 Q -64 52 -42 38 Q -20 52 0 38 Q 20 52 42 38 Q 64 52 86 38" fill="none" stroke="#FFB3D9" stroke-width="4.5" stroke-linecap="round" />
            <!-- 베이비핑크 랩 가디건 상의 -->
            <path d="M -72 -84 L 72 -84 L 90 -18 L 74 -14 L 76 12 C 26 20, -26 20, -76 12 L -74 -14 L -90 -18 Z" fill="#FFD1E6" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <path d="M -28 -84 L 0 -32 L 28 -84" fill="#FAF7F0" stroke="#181818" stroke-width="3.5" stroke-linejoin="round" />
            <!-- 가슴 앞 새틴 리본 묶음 -->
            <circle cx="0" cy="-28" r="6" fill="#FF66A3" stroke="#181818" stroke-width="3" />
            <path d="M -2 -24 Q -14 -8 -18 2 M 2 -24 Q 14 -8 18 2" fill="none" stroke="#FF66A3" stroke-width="4" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'outfit_gorpcore',
        name: '고프코어 바람막이 자켓',
        thumbViewBox: '-115 -100 230 200',
        svg: `
          <g class="item-outfit-gorpcore" filter="url(#doodle-rough)">
            <!-- 테크니컬 배색 고프코어 윈드브레이커 -->
            <path d="M -76 -86 L 76 -86 L 100 -18 L 80 -10 L 86 74 C 36 86, -36 86, -86 74 L -80 -10 L -100 -18 Z" fill="#E3E8EE" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 블랙/민트 컬러블록 절개 -->
            <path d="M -78 -12 L 78 -12 L 86 74 C 36 86, -36 86, -86 74 Z" fill="#2A2E35" stroke="#181818" stroke-width="4" />
            <path d="M -76 -86 L 76 -86 L 68 -44 L -68 -44 Z" fill="#7AE7C7" stroke="#181818" stroke-width="4" />
            <!-- 하이넥 지퍼 & 방수 포켓 -->
            <line x1="0" y1="-86" x2="0" y2="78" stroke="#181818" stroke-width="4.5" />
            <rect x="20" y="-32" width="38" height="28" rx="3" fill="#2A2E35" stroke="#181818" stroke-width="3.2" />
            <line x1="24" y1="-24" x2="54" y2="-24" stroke="#CCFF00" stroke-width="3.5" />
            <!-- 밑단 스토퍼 드로우코드 -->
            <path d="M -80 70 Q 0 80 80 70" fill="none" stroke="#CCFF00" stroke-width="4" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'outfit_oversize_hoodie',
        name: '워싱 오버핏 그래픽 후드',
        thumbViewBox: '-115 -100 230 200',
        backSvg: `
          <g filter="url(#doodle-rough)">
            <path d="M -74 -72 C -88 -114, 88 -114, 74 -72 Z" fill="#3B3D45" stroke="#181818" stroke-width="4.8" />
          </g>
        `,
        svg: `
          <g class="item-outfit-oversize-hoodie" filter="url(#doodle-rough)">
            <path d="M -76 -82 C -104 -44, -104 54, -76 76 L 76 76 C 104 54, 104 -44, 76 -82 Z" fill="#4A4D57" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 크롬 Y2K 별 그래픽 프린팅 -->
            <path d="M 0 -54 L 8 -28 L 36 -24 L 12 -10 L 18 16 L 0 -2 L -18 16 L -12 -10 L -36 -24 L -8 -28 Z" fill="#E6EEF5" stroke="#181818" stroke-width="3.5" stroke-linejoin="round" />
            <ellipse cx="0" cy="-16" rx="44" ry="14" transform="rotate(-14 0 -16)" fill="none" stroke="#FF2A85" stroke-width="4" />
            <!-- 캥거루 주머니 -->
            <path d="M -54 24 L 54 24 L 62 66 L -62 66 Z" fill="#3B3D45" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
          </g>
        `
      },
      {
        id: 'outfit_school',
        name: 'K-고딩 교복 조끼',
        thumbViewBox: '-103 -101 210 195',
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-school" filter="url(#doodle-rough)">
            <!-- 흰 셔츠 & 소매 -->
            <path d="M 176 274 L 318 274 L 344 352 L 154 352 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 네이비 교복 니트 조끼 -->
            <path d="M 182 274 L 248 332 L 314 274 L 336 426 C 285 442, 215 442, 162 426 Z" fill="#1E2B4F" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- V넥 노란/하얀 배색 라인 -->
            <path d="M 190 276 L 248 326 L 306 276" fill="none" stroke="#FFE600" stroke-width="4" />
            <!-- 삐뚤어진 빨간 넥타이 -->
            <polygon points="242,282 254,282 260,342 248,354 236,342" fill="#E02447" stroke="#181818" stroke-width="3.8" stroke-linejoin="round" />
            <!-- 명찰 (고3) -->
            <rect x="272" y="344" width="36" height="18" fill="#FFE600" stroke="#181818" stroke-width="3" />
            <text x="290" y="357" font-family="sans-serif" font-size="11" font-weight="bold" fill="#181818" text-anchor="middle">고3</text>
          </g>
        `
      },
      {
        id: 'outfit_hoodie',
        name: '오버핏 후드티',
        thumbViewBox: '-108 -101 220 195',
        backSvg: `
          <!-- 목 뒤 볼록한 후드 모자 -->
          <g transform="translate(-248, -356)" filter="url(#doodle-rough)">
            <path d="M 164 282 C 148 242, 348 242, 332 282 Z" fill="#7D4BFF" stroke="#181818" stroke-width="4.8" />
          </g>
        `,
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-hoodie" filter="url(#doodle-rough)">
            <!-- 넉넉한 후드티 본체 -->
            <path d="M 176 274 C 145 312, 145 415, 174 434 L 324 434 C 352 415, 352 312, 320 274 Z" fill="#9163FF" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 후드 끈 2개 (짝짝이 길이) -->
            <path d="M 232 282 Q 228 318 234 334" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" />
            <path d="M 264 282 Q 268 310 264 320" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" />
            <!-- 캥거루 주머니 -->
            <path d="M 192 378 L 210 356 L 288 356 L 306 378 L 296 420 L 202 420 Z" fill="#7D4BFF" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
            <!-- 가슴 로고 -->
            <text x="249" y="336" font-family="monospace" font-weight="bold" font-size="22" fill="#CCFF00" stroke="#181818" stroke-width="1" text-anchor="middle">NOPE</text>
          </g>
        `
      },
      {
        id: 'outfit_tracksuit',
        name: '백수 삼선 츄리닝',
        thumbViewBox: '-108 -101 220 205',
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-tracksuit" filter="url(#doodle-rough)">
            <!-- 츄리닝 집업 상하의 -->
            <path d="M 176 274 C 148 312, 148 418, 186 446 L 236 446 L 248 424 L 260 446 L 310 446 C 348 418, 348 312, 320 274 Z" fill="#18A86B" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 가운데 지퍼선 -->
            <line x1="248" y1="274" x2="248" y2="412" stroke="#181818" stroke-width="4" />
            <!-- 양옆 힙한 흰색 삼선 줄무늬 -->
            <path d="M 176 290 C 160 340, 162 400, 186 440" fill="none" stroke="#FFFFFF" stroke-width="4.5" />
            <path d="M 184 290 C 168 340, 170 400, 194 440" fill="none" stroke="#FFFFFF" stroke-width="4.5" />
            <path d="M 320 290 C 336 340, 334 400, 310 440" fill="none" stroke="#FFFFFF" stroke-width="4.5" />
            <path d="M 312 290 C 328 340, 326 400, 302 440" fill="none" stroke="#FFFFFF" stroke-width="4.5" />
          </g>
        `
      },
      {
        id: 'outfit_croptop',
        name: 'Y2K 크롭티 (똥배노출)',
        thumbViewBox: '-103 -101 210 150',
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-croptop" filter="url(#doodle-rough)">
            <!-- 배꼽과 똥배가 시원하게 드러나는 짧은 크롭티 -->
            <path d="M 176 274 L 320 274 L 336 356 C 282 364, 212 364, 160 356 Z" fill="#FF2A85" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- Y2K 별 프린팅 -->
            <path d="M 248 294 L 254 310 L 272 310 L 258 320 L 263 336 L 248 326 L 233 336 L 238 320 L 224 310 L 242 310 Z" fill="#CCFF00" stroke="#181818" stroke-width="3.5" stroke-linejoin="round" />
          </g>
        `
      },
      {
        id: 'outfit_flannel',
        name: '공대생 체크남방',
        thumbViewBox: '-103 -101 210 195',
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-flannel" filter="url(#doodle-rough)">
            <!-- 안에 입은 흰 티셔츠 -->
            <path d="M 218 276 L 278 276 L 284 426 L 212 426 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4" />
            <!-- 겉에 걸친 빨간 체크 남방 -->
            <path d="M 176 274 L 224 274 L 220 432 L 166 426 C 148 380, 152 315, 176 274 Z" fill="#E63946" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <path d="M 272 274 L 320 274 C 344 315, 348 380, 330 426 L 276 432 Z" fill="#E63946" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 체크 줄무늬 -->
            <line x1="160" y1="325" x2="222" y2="325" stroke="#181818" stroke-width="4" />
            <line x1="158" y1="375" x2="221" y2="375" stroke="#181818" stroke-width="4" />
            <line x1="194" y1="275" x2="190" y2="428" stroke="#181818" stroke-width="4" />
            <line x1="274" y1="325" x2="336" y2="325" stroke="#181818" stroke-width="4" />
            <line x1="275" y1="375" x2="338" y2="375" stroke="#181818" stroke-width="4" />
            <line x1="302" y1="275" x2="306" y2="428" stroke="#181818" stroke-width="4" />
          </g>
        `
      },
      {
        id: 'outfit_apron',
        name: '편의점 알바 조끼',
        thumbViewBox: '-103 -101 210 195',
        svg: `
          <g transform="translate(-248, -356)" class="item-outfit-apron" filter="url(#doodle-rough)">
            <path d="M 178 274 L 218 274 L 248 318 L 278 274 L 318 274 L 336 428 L 160 428 Z" fill="#2347FF" stroke="#181818" stroke-width="5" stroke-linejoin="round" />
            <!-- 편의점 컬러 스트라이프 -->
            <rect x="164" y="346" width="168" height="14" fill="#CCFF00" stroke="#181818" stroke-width="3.5" />
            <rect x="163" y="360" width="170" height="14" fill="#FF2A85" stroke="#181818" stroke-width="3.5" />
            <!-- 알바 명찰 -->
            <rect x="268" y="310" width="44" height="22" fill="#FFFFFF" stroke="#181818" stroke-width="3.2" />
            <text x="290" y="325" font-family="sans-serif" font-weight="bold" font-size="11" fill="#181818" text-anchor="middle">알바중</text>
          </g>
        `
      },
      {
        id: 'outfit_skirt_pants',
        name: '스커트+팬츠 레이어드 룩',
        thumbViewBox: '-115 -100 230 205',
        svg: `
          <g class="item-outfit-skirt-pants" filter="url(#doodle-rough)">
            <!-- 와이드 워싱 데님 팬츠 (하단) -->
            <path d="M -82 26 L 82 26 C 90 54, 86 76, 68 88 L 20 88 L 0 64 L -20 88 L -68 88 C -86 76, -90 54, -82 26 Z" fill="#6D94C5" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 2026 스커트 온 팬츠 플리츠 미니 스커트 -->
            <path d="M -78 -6 L 78 -6 L 92 42 C 42 52, -42 52, -92 42 Z" fill="#3B3D47" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <line x1="-40" y1="-4" x2="-48" y2="44" stroke="#181818" stroke-width="3" />
            <line x1="0" y1="-4" x2="0" y2="46" stroke="#181818" stroke-width="3" />
            <line x1="40" y1="-4" x2="48" y2="44" stroke="#181818" stroke-width="3" />
            <!-- 실버 별 벨트 -->
            <rect x="-78" y="-8" width="156" height="12" fill="#181818" />
            <path d="M 0 -10 L 3 -3 L 10 -2 L 5 3 L 6 10 L 0 6 L -6 10 L -5 3 L -10 -2 L -3 -3 Z" fill="#E6EEF5" stroke="#181818" stroke-width="2" />
            <!-- 차콜 핏한 베이비티 상의 -->
            <path d="M -74 -84 L 74 -84 L 92 -20 L 74 -16 L 76 -6 L -76 -6 L -74 -16 L -92 -20 Z" fill="#23252C" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <text x="0" y="-36" font-family="Gaegu, sans-serif" font-weight="bold" font-size="18" fill="#FFB3D9" text-anchor="middle">HIPSTER</text>
          </g>
        `
      },
      {
        id: 'outfit_ringer_tee',
        name: '빈티지 링거 티셔츠',
        thumbViewBox: '-115 -100 230 200',
        svg: `
          <g class="item-outfit-ringer-tee" filter="url(#doodle-rough)">
            <!-- 크림색 빈티지 링거티 몸판 -->
            <path d="M -76 -84 L 76 -84 L 100 -18 L 78 -10 L 84 74 C 36 84, -36 84, -84 74 L -78 -10 L -100 -18 Z" fill="#FAF2DE" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 굵은 버건디 컬러 목 & 소매 배색 링거 밴드 -->
            <path d="M -30 -84 Q 0 -64 30 -84" fill="none" stroke="#8C1D35" stroke-width="11" stroke-linecap="round" />
            <path d="M -30 -84 Q 0 -64 30 -84" fill="none" stroke="#181818" stroke-width="3.5" stroke-linecap="round" />
            <line x1="-98" y1="-19" x2="-78" y2="-11" stroke="#8C1D35" stroke-width="10" stroke-linecap="round" />
            <line x1="98" y1="-19" x2="78" y2="-11" stroke="#8C1D35" stroke-width="10" stroke-linecap="round" />
            <!-- 레트로 2026 느좋 그래픽 -->
            <ellipse cx="0" cy="-12" rx="46" ry="24" fill="#8C1D35" stroke="#181818" stroke-width="3.5" />
            <text x="0" y="-12" font-family="monospace" font-weight="900" font-size="17" fill="#FFE600" text-anchor="middle">CLUB 2026</text>
            <text x="0" y="6" font-family="Gaegu, sans-serif" font-weight="bold" font-size="15" fill="#FFFFFF" text-anchor="middle">느좋 그 자체</text>
          </g>
        `
      },
      {
        id: 'outfit_leather_jacket',
        name: '오버핏 빈티지 레더 자켓',
        thumbViewBox: '-115 -100 230 200',
        svg: `
          <g class="item-outfit-leather-jacket" filter="url(#doodle-rough)">
            <!-- 안쪽 화이트 이너 티셔츠 -->
            <path d="M -36 -84 L 36 -84 L 34 74 L -34 74 Z" fill="#FAF7F0" stroke="#181818" stroke-width="4" />
            <!-- 오버핏 빈티지 다크 레더 바이커 자켓 -->
            <path d="M -78 -86 L -28 -86 L -12 -18 L -16 76 L -88 72 L -80 -8 L -102 -16 Z" fill="#2A211E" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <path d="M 78 -86 L 28 -86 L 12 -18 L 16 76 L 88 72 L 80 -8 L 102 -16 Z" fill="#2A211E" stroke="#181818" stroke-width="4.8" stroke-linejoin="round" />
            <!-- 넓은 바이커 라펠 칼라 -->
            <polygon points="-32,-84 -68,-54 -36,-28" fill="#3D312C" stroke="#181818" stroke-width="3.8" stroke-linejoin="round" />
            <polygon points="32,-84 68,-54 36,-28" fill="#3D312C" stroke="#181818" stroke-width="3.8" stroke-linejoin="round" />
            <!-- 사선 실버 지퍼 & 포켓 디테일 -->
            <line x1="22" y1="-26" x2="22" y2="66" stroke="#DCE3EA" stroke-width="4.5" stroke-linecap="round" />
            <line x1="-64" y1="20" x2="-36" y2="28" stroke="#DCE3EA" stroke-width="4" stroke-linecap="round" />
            <circle cx="-54" cy="-54" r="3.5" fill="#DCE3EA" />
            <circle cx="54" cy="-54" r="3.5" fill="#DCE3EA" />
          </g>
        `
      }
    ],

    // [C] 얼굴 / 데코 (faceAnchor (0,0) = 눈 사이 중심, 왼눈(-32,-4), 오른눈(+32,-4), 볼(±56,+22))
    face: [
      {
        id: 'face_star_patches',
        name: '별·하트 여드름 패치 데코',
        thumbViewBox: '-85 -55 170 105',
        svg: `
          <g class="item-face-star-patches" filter="url(#doodle-rough)">
            <!-- 왼쪽 볼 형광 라임 별 패치 -->
            <g transform="translate(-54, 20) rotate(-10)">
              <path d="M 0 -12 L 4 -4 L 13 -3 L 6 3 L 8 12 L 0 7 L -8 12 L -6 3 L -13 -3 L -4 -4 Z" fill="#CCFF00" stroke="#181818" stroke-width="3" stroke-linejoin="round" />
            </g>
            <!-- 왼쪽 볼 노란 스마일 패치 -->
            <g transform="translate(-34, 34)">
              <circle cx="0" cy="0" r="8.5" fill="#FFE600" stroke="#181818" stroke-width="2.8" />
              <circle cx="-3" cy="-2" r="1.5" fill="#181818" />
              <circle cx="3" cy="-2" r="1.5" fill="#181818" />
              <path d="M -3.5 2 Q 0 5 3.5 2" fill="none" stroke="#181818" stroke-width="1.8" stroke-linecap="round" />
            </g>
            <!-- 오른쪽 볼 핫핑크 하트 패치 -->
            <path d="M 54 34 C 42 24, 40 12, 48 10 C 52 9, 54 14, 54 14 C 54 14, 56 9, 60 10 C 68 12, 66 24, 54 34 Z" fill="#FF2A85" stroke="#181818" stroke-width="3" />
            <!-- 이마 사이버 블루 미니 별 패치 -->
            <g transform="translate(24, -34) rotate(12)">
              <path d="M 0 -9 L 3 -3 L 9 -2 L 4 2 L 6 9 L 0 5 L -6 9 L -4 2 L -9 -2 L -3 -3 Z" fill="#5CE1E6" stroke="#181818" stroke-width="2.6" stroke-linejoin="round" />
            </g>
          </g>
        `
      },
      {
        id: 'face_glitter_blush',
        name: '글리터 펄 & 하트 볼터치',
        thumbViewBox: '-85 -35 170 90',
        svg: `
          <g class="item-face-glitter-blush" filter="url(#doodle-rough)">
            <!-- 키치 핑크 볼터치 -->
            <ellipse cx="-52" cy="22" rx="18" ry="10" fill="#FF7EB6" opacity="0.72" />
            <ellipse cx="52" cy="22" rx="18" ry="10" fill="#FF7EB6" opacity="0.72" />
            <!-- 눈 밑 반짝이는 글리터 펄 -->
            <path d="M -32 10 L -30 16 L -24 18 L -30 20 L -32 26 L -34 20 L -40 18 L -34 16 Z" fill="#FFFFFF" stroke="#181818" stroke-width="1.8" />
            <path d="M 32 10 L 34 16 L 40 18 L 34 20 L 32 26 L 30 20 L 24 18 L 30 16 Z" fill="#FFFFFF" stroke="#181818" stroke-width="1.8" />
            <circle cx="-46" cy="14" r="3" fill="#CCFF00" stroke="#181818" stroke-width="1.5" />
            <circle cx="46" cy="14" r="3" fill="#5CE1E6" stroke="#181818" stroke-width="1.5" />
            <!-- 볼 위 미니 하트 데코 -->
            <path d="M -56 28 C -62 23, -63 17, -59 16 C -57 15, -56 18, -56 18 C -56 18, -55 15, -53 16 C -49 17, -50 23, -56 28 Z" fill="#FF2A85" />
            <path d="M 56 28 C 50 23, 49 17, 53 16 C 55 15, 56 18, 56 18 C 56 18, 57 15, 59 16 C 63 17, 62 23, 56 28 Z" fill="#FF2A85" />
          </g>
        `
      },
      {
        id: 'face_geek_chic',
        name: '긱시크 실버 무테안경',
        thumbViewBox: '-85 -35 170 70',
        svg: `
          <g class="item-face-geek-chic" filter="url(#doodle-rough)">
            <!-- 얇은 실버 메탈 브릿지 & 템플 -->
            <path d="M -10 -5 Q 0 -9 10 -5" fill="none" stroke="#9EA8B3" stroke-width="3.5" />
            <line x1="-68" y1="-6" x2="-54" y2="-5" stroke="#9EA8B3" stroke-width="3.2" stroke-linecap="round" />
            <line x1="54" y1="-5" x2="68" y2="-6" stroke="#9EA8B3" stroke-width="3.2" stroke-linecap="round" />
            <!-- 긱시크 좁고 시크한 오발/사각 무테 렌즈 -->
            <rect x="-54" y="-17" width="44" height="24" rx="8" fill="rgba(220, 244, 255, 0.25)" stroke="#7E8A97" stroke-width="2.6" />
            <rect x="10" y="-17" width="44" height="24" rx="8" fill="rgba(220, 244, 255, 0.25)" stroke="#7E8A97" stroke-width="2.6" />
            <!-- 렌즈 실버 나사 디테일 & 반사광 -->
            <circle cx="-50" cy="-5" r="2.2" fill="#181818" />
            <circle cx="50" cy="-5" r="2.2" fill="#181818" />
            <line x1="-44" y1="-13" x2="-36" y2="-3" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.85" />
            <line x1="20" y1="-13" x2="28" y2="-3" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.85" />
          </g>
        `
      },
      {
        id: 'face_y2k_goggles',
        name: 'Y2K 쇠맛 고글 선글라스',
        thumbViewBox: '-88 -35 176 70',
        svg: `
          <g class="item-face-y2k-goggles" transform="rotate(-3 0 -4)" filter="url(#doodle-rough)">
            <!-- 쇠맛 메탈릭 유선형 랩어라운드 프레임 -->
            <path d="M -72 -12 C -54 -24, -18 -22, -6 -10 L 6 -10 C 18 -22, 54 -24, 72 -12 C 74 8, 56 18, 22 14 C 10 12, 6 2, 0 2 C -6 2, -10 12, -22 14 C -56 18, -74 8, -72 -12 Z" fill="#DCE3EA" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
            <!-- 미러 사이버 블루 렌즈 -->
            <path d="M -62 -8 C -48 -18, -22 -16, -12 -6 C -14 8, -32 10, -56 6 C -64 4, -64 -2, -62 -8 Z" fill="#2347FF" stroke="#181818" stroke-width="2.5" />
            <path d="M 62 -8 C 48 -18, 22 -16, 12 -6 C 14 8, 32 10, 56 6 C 64 4, 64 -2, 62 -8 Z" fill="#2347FF" stroke="#181818" stroke-width="2.5" />
            <!-- 홀로그램 광택 라인 -->
            <line x1="-52" y1="-10" x2="-38" y2="2" stroke="#5CE1E6" stroke-width="3.5" stroke-linecap="round" />
            <line x1="22" y1="-10" x2="36" y2="2" stroke="#5CE1E6" stroke-width="3.5" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'face_forehead_goggles',
        name: '이마 걸친 Y2K 고글',
        thumbViewBox: '-88 -75 176 70',
        svg: `
          <g class="item-face-forehead-goggles" transform="translate(0, -40) rotate(-4)" filter="url(#doodle-rough)">
            <!-- 이마 위에 스포티하게 얹은 실버-핑크 고글 -->
            <path d="M -68 -10 C -50 -22, -16 -20, -6 -8 L 6 -8 C 16 -20, 50 -22, 68 -10 C 70 8, 52 16, 20 12 C 8 10, 5 2, 0 2 C -5 2, -8 10, -20 12 C -52 16, -70 8, -68 -10 Z" fill="#E6EEF5" stroke="#181818" stroke-width="4" stroke-linejoin="round" />
            <path d="M -58 -6 C -46 -15, -20 -14, -12 -5 C -14 6, -30 8, -52 5 Z" fill="#FF2A85" stroke="#181818" stroke-width="2.4" />
            <path d="M 58 -6 C 46 -15, 20 -14, 12 -5 C 14 6, 30 8, 52 5 Z" fill="#FF2A85" stroke="#181818" stroke-width="2.4" />
            <line x1="-46" y1="-8" x2="-36" y2="1" stroke="#FFE600" stroke-width="3" stroke-linecap="round" />
            <line x1="22" y1="-8" x2="32" y2="1" stroke="#FFE600" stroke-width="3" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'face_thug',
        name: '삐딱 픽셀 선글라스',
        thumbViewBox: '-79 -42 165 80',
        svg: `
          <g transform="translate(-244, -202)">
            <g class="item-face-thug" transform="rotate(-4 246 198)">
              <!-- 도트 픽셀 Thug Life 선글라스 -->
              <path d="M 176 188 L 316 188 L 316 196 L 306 196 L 306 212 L 260 212 L 260 196 L 234 196 L 234 212 L 188 212 L 188 196 L 176 196 Z" fill="#181818" stroke="#181818" stroke-width="2" />
              <!-- 흰색 픽셀 광택 -->
              <rect x="194" y="193" width="7" height="7" fill="#FFFFFF" />
              <rect x="201" y="200" width="7" height="7" fill="#FFFFFF" />
              <rect x="266" y="193" width="7" height="7" fill="#FFFFFF" />
              <rect x="273" y="200" width="7" height="7" fill="#FFFFFF" />
            </g>
          </g>
        `
      },
      {
        id: 'face_darkcircle',
        name: '만성피로 다크서클',
        thumbViewBox: '-69 -22 145 75',
        svg: `
          <g transform="translate(-244, -202)" class="item-face-darkcircle" filter="url(#doodle-rough)">
            <!-- 눈 밑 퀭한 빗금 다크서클 -->
            <path d="M 196 212 Q 212 226 228 212" fill="none" stroke="#4A3E66" stroke-width="5" stroke-linecap="round" />
            <line x1="202" y1="215" x2="200" y2="224" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />
            <line x1="212" y1="218" x2="212" y2="227" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />
            <line x1="222" y1="215" x2="224" y2="224" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />

            <path d="M 260 212 Q 276 226 292 212" fill="none" stroke="#4A3E66" stroke-width="5" stroke-linecap="round" />
            <line x1="266" y1="215" x2="264" y2="224" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />
            <line x1="276" y1="218" x2="276" y2="227" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />
            <line x1="286" y1="215" x2="288" y2="224" stroke="#4A3E66" stroke-width="3" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'face_pimple',
        name: '별모양 여드름 패치',
        thumbViewBox: '-74 -22 155 85',
        svg: `
          <g transform="translate(-244, -202)" class="item-face-pimple" filter="url(#doodle-rough)">
            <!-- 왼쪽 볼 노란 별 패치 -->
            <path d="M 192 210 L 196 218 L 205 219 L 198 225 L 200 234 L 192 229 L 184 234 L 186 225 L 179 219 L 188 218 Z" fill="#CCFF00" stroke="#181818" stroke-width="3" stroke-linejoin="round" />
            <!-- 오른쪽 볼 핫핑크 하트 패치 -->
            <path d="M 300 235 C 288 226, 286 214, 294 212 C 298 211, 300 216, 300 216 C 300 216, 302 211, 306 212 C 314 214, 312 226, 300 235 Z" fill="#FF2A85" stroke="#181818" stroke-width="3" />
            <!-- 이마 작은 원형 스팟 패치 -->
            <circle cx="272" cy="170" r="7" fill="#5CE1E6" stroke="#181818" stroke-width="2.8" />
          </g>
        `
      },
      {
        id: 'face_bandaid',
        name: '콧잔등 X자 반창고',
        thumbViewBox: '-54 -27 115 80',
        svg: `
          <g transform="translate(-244, -202)" class="item-face-bandaid" filter="url(#doodle-rough)">
            <rect x="226" y="200" width="38" height="14" rx="4" transform="rotate(-12 245 207)" fill="#FFCCD5" stroke="#181818" stroke-width="3.5" />
            <rect x="239" y="201" width="12" height="12" transform="rotate(-12 245 207)" fill="#FFFFFF" stroke="#181818" stroke-width="2.5" />
          </g>
        `
      },
      {
        id: 'face_blush',
        name: '사선 빗금 홍조',
        thumbViewBox: '-79 -12 165 70',
        svg: `
          <g transform="translate(-244, -202)" class="item-face-blush" filter="url(#doodle-rough)">
            <!-- 만화풍 사선 작대기 홍조 -->
            <line x1="180" y1="226" x2="186" y2="214" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />
            <line x1="188" y1="227" x2="194" y2="215" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />
            <line x1="196" y1="226" x2="202" y2="214" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />

            <line x1="288" y1="226" x2="294" y2="214" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />
            <line x1="296" y1="227" x2="302" y2="215" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />
            <line x1="304" y1="226" x2="310" y2="214" stroke="#FF2A55" stroke-width="4" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'face_lipbite',
        name: '지그시 깨문 아랫입술',
        thumbViewBox: '-49 -7 105 75',
        svg: `
          <g transform="translate(-244, -202)" class="item-face-lipbite" filter="url(#doodle-rough)">
            <!-- 킹받게 아랫입술 깨문 표정 덮어쓰기 -->
            <path d="M 224 230 L 268 230" stroke="#181818" stroke-width="4.5" stroke-linecap="round" />
            <path d="M 232 230 C 232 246, 260 246, 260 230 Z" fill="#FF5E7E" stroke="#181818" stroke-width="4" />
            <line x1="240" y1="230" x2="240" y2="238" stroke="#181818" stroke-width="3" />
            <line x1="252" y1="230" x2="252" y2="238" stroke="#181818" stroke-width="3" />
          </g>
        `
      },
      {
        id: 'face_retro_sport_goggles',
        name: '킹받는 레트로 스포티 고글',
        thumbViewBox: '-90 -36 180 72',
        svg: `
          <g class="item-face-retro-goggles" transform="rotate(-2 0 -4)" filter="url(#doodle-rough)">
            <!-- 원피스 와이드 방풍 밈 선글라스 -->
            <path d="M -72 -14 C -40 -26, 40 -26, 72 -14 C 76 4, 58 18, 20 12 C 8 10, 5 2, 0 2 C -5 2, -8 10, -20 12 C -58 18, -76 4, -72 -14 Z" fill="#181818" stroke="#CCFF00" stroke-width="3.5" stroke-linejoin="round" />
            <!-- 오렌지/옐로우 미러 쉴드 렌즈 -->
            <path d="M -64 -10 C -36 -20, 36 -20, 64 -10 C 66 2, 50 12, 20 8 C 8 6, 4 -1, 0 -1 C -4 -1, -8 6, -20 8 C -50 12, -66 2, -64 -10 Z" fill="#FF6D00" stroke="#181818" stroke-width="2.5" />
            <!-- 날카로운 사이클 밈 반사광 -->
            <polygon points="-48,-14 -26,-16 -38,4 -54,2" fill="#FFE600" opacity="0.85" />
            <polygon points="14,-16 32,-14 20,4 6,2" fill="#FFFFFF" opacity="0.7" />
          </g>
        `
      },
      {
        id: 'face_jejejeya_blush',
        name: '느좋 줴줴 볼 스티커',
        thumbViewBox: '-88 -35 176 92',
        svg: `
          <g class="item-face-jejejeya-blush" filter="url(#doodle-rough)">
            <!-- 왼쪽 볼 네온 라임 "느좋" 스티커 -->
            <g transform="translate(-54, 24) rotate(-10)">
              <rect x="-22" y="-11" width="44" height="22" rx="5" fill="#CCFF00" stroke="#181818" stroke-width="3" />
              <text x="0" y="5" font-family="Gaegu, sans-serif" font-weight="bold" font-size="14" fill="#181818" text-anchor="middle">느좋</text>
            </g>
            <!-- 오른쪽 볼 핫핑크 "줴줴" 하트 스티커 -->
            <g transform="translate(54, 24) rotate(8)">
              <rect x="-22" y="-11" width="44" height="22" rx="5" fill="#FF2A85" stroke="#181818" stroke-width="3" />
              <text x="0" y="5" font-family="Gaegu, sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF" text-anchor="middle">줴줴</text>
            </g>
          </g>
        `
      }
    ],

    // [D] 힙한 소품 (handAnchor (0,0) = 왼손 그립 중심)
    prop: [
      {
        id: 'prop_jellycat',
        name: '젤리캣 몽글 애착인형',
        thumbViewBox: '-72 -68 115 125',
        svg: `
          <g class="item-prop-jellycat" transform="translate(-14, -6) rotate(-8)" filter="url(#doodle-rough)">
            <!-- 대롱대롱 코듀로이 다리 2개 -->
            <path d="M -12 24 L -16 44 M 12 24 L 16 44" stroke="#C9A27E" stroke-width="8" stroke-linecap="round" />
            <path d="M -12 24 L -16 44 M 12 24 L 16 44" stroke="#181818" stroke-width="3" stroke-linecap="round" />
            <!-- 몽글몽글 구름/크림 인형 몸통 -->
            <path d="M -28 6 C -34 -18, -16 -34, 0 -34 C 16 -34, 34 -18, 28 6 C 32 22, 18 30, 0 30 C -18 30, -32 22, -28 6 Z" fill="#FFF6E5" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
            <!-- 축 처진 젤리캣 귀 -->
            <path d="M -22 -24 C -36 -20, -38 2, -26 4 C -20 4, -18 -10, -22 -24 Z" fill="#F2DEC4" stroke="#181818" stroke-width="3.6" />
            <path d="M 22 -24 C 36 -20, 38 2, 26 4 C 20 4, 18 -10, 22 -24 Z" fill="#F2DEC4" stroke="#181818" stroke-width="3.6" />
            <!-- 하찮고 귀여운 구슬 눈 & 스마일 -->
            <circle cx="-9" cy="-8" r="3" fill="#181818" />
            <circle cx="9" cy="-8" r="3" fill="#181818" />
            <path d="M -6 2 Q 0 8 6 2" fill="none" stroke="#181818" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="-16" cy="-1" rx="4" ry="2.5" fill="#FFB3C6" />
            <ellipse cx="16" cy="-1" rx="4" ry="2.5" fill="#FFB3C6" />
          </g>
        `
      },
      {
        id: 'prop_yoajung',
        name: '요아정 토핑가득 컵',
        thumbViewBox: '-65 -85 110 130',
        svg: `
          <g class="item-prop-yoajung" transform="translate(-12, -10)" filter="url(#doodle-rough)">
            <!-- 핑크 스푼 -->
            <line x1="12" y1="-34" x2="26" y2="-66" stroke="#FF66A3" stroke-width="6" stroke-linecap="round" />
            <!-- 요거트 아이스크림 뭉게 덩어리 + 초코쉘 드리즐 -->
            <path d="M -24 -24 C -28 -44, -10 -56, 0 -54 C 12 -56, 28 -44, 24 -24 Z" fill="#FAF9F5" stroke="#181818" stroke-width="4" />
            <path d="M -18 -38 Q -6 -48 6 -36 Q 16 -46 20 -32" fill="none" stroke="#4A2C18" stroke-width="5" stroke-linecap="round" />
            <!-- 생딸기 & 벌집꿀(황금 큐브) 토핑 -->
            <circle cx="-14" cy="-34" r="8" fill="#FF2A55" stroke="#181818" stroke-width="2.8" />
            <rect x="4" y="-52" width="16" height="14" rx="2" transform="rotate(10 12 -45)" fill="#FFC425" stroke="#181818" stroke-width="2.8" />
            <!-- 요아정 스타일 화이트 컵 -->
            <path d="M -26 -26 L 26 -26 L 20 34 L -20 34 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.4" stroke-linejoin="round" />
            <rect x="-22" y="-8" width="44" height="18" fill="#FFB3D9" stroke="#181818" stroke-width="2.5" />
            <text x="0" y="5" font-family="Gaegu, sans-serif" font-weight="bold" font-size="12" fill="#181818" text-anchor="middle">요거트</text>
          </g>
        `
      },
      {
        id: 'prop_dubai_matcha',
        name: '두바이 초콜릿 & 말차라떼',
        thumbViewBox: '-72 -85 120 135',
        svg: `
          <g class="item-prop-dubai-matcha" transform="translate(-14, -6)" filter="url(#doodle-rough)">
            <!-- 말차 라떼 컵 -->
            <line x1="6" y1="-34" x2="14" y2="-68" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
            <path d="M -18 -34 L 26 -34 L 20 32 L -12 32 Z" fill="#FFFDF7" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
            <path d="M -16 -24 L 24 -24 L 22 4 L -14 4 Z" fill="#6BBF59" />
            <rect x="-10" y="-20" width="9" height="9" fill="#FFFFFF" opacity="0.7" />
            <rect x="6" y="-18" width="9" height="9" fill="#FFFFFF" opacity="0.7" />
            <!-- 반으로 쪼개진 두바이 피스타치오 카다이프 초콜릿 -->
            <g transform="translate(-26, -12) rotate(-14)">
              <rect x="-18" y="-22" width="36" height="44" rx="5" fill="#4A2C18" stroke="#181818" stroke-width="4" />
              <path d="M -12 -14 L 12 -14 L 12 10 L -12 10 Z" fill="#A4D65E" stroke="#181818" stroke-width="2.5" />
              <line x1="-8" y1="-6" x2="8" y2="-2" stroke="#D9A84E" stroke-width="2.2" />
              <line x1="-6" y1="2" x2="8" y2="6" stroke="#D9A84E" stroke-width="2.2" />
            </g>
          </g>
        `
      },
      {
        id: 'prop_keyring_bag',
        name: '키링 주렁주렁 미니 백팩',
        thumbViewBox: '-75 -55 120 130',
        svg: `
          <g class="item-prop-keyring-bag" transform="translate(-16, 4)" filter="url(#doodle-rough)">
            <!-- 손에 쥔 스트랩 고리 -->
            <path d="M -4 -36 C -14 -50, 18 -50, 12 -30" fill="none" stroke="#181818" stroke-width="6" stroke-linecap="round" />
            <!-- 메탈릭 실버/블랙 미니 스트링 백팩 -->
            <path d="M -28 -30 L 28 -30 L 34 40 C 12 48, -12 48, -34 40 Z" fill="#DCE3EA" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M -30 -30 C -14 -14, 14 -14, 30 -30" fill="#2A2E35" stroke="#181818" stroke-width="4" />
            <!-- 주렁주렁 달린 별 & 핑크 인형 키링 -->
            <path d="M -22 -4 L -18 4 L -10 5 L -16 11 L -14 19 L -22 15 L -30 19 L -28 11 L -34 5 L -26 4 Z" fill="#CCFF00" stroke="#181818" stroke-width="2.8" />
            <circle cx="16" cy="14" r="10" fill="#FF66A3" stroke="#181818" stroke-width="3" />
            <circle cx="13" cy="12" r="1.5" fill="#181818" />
            <circle cx="19" cy="12" r="1.5" fill="#181818" />
            <circle cx="-4" cy="24" r="6" fill="#5CE1E6" stroke="#181818" stroke-width="2.5" />
          </g>
        `
      },
      {
        id: 'prop_digicam',
        name: 'Y2K 디카 & 유선이어폰',
        thumbViewBox: '-75 -65 120 135',
        svg: `
          <g class="item-prop-digicam" transform="translate(-16, -8)" filter="url(#doodle-rough)">
            <!-- 대롱대롱 감긴 흰색 유선 줄이어폰 -->
            <path d="M 6 12 Q 16 34 2 48 Q -12 58 -22 44" fill="none" stroke="#181818" stroke-width="5.5" stroke-linecap="round" />
            <path d="M 6 12 Q 16 34 2 48 Q -12 58 -22 44" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" />
            <circle cx="-23" cy="43" r="4.5" fill="#FFFFFF" stroke="#181818" stroke-width="2.5" />
            <!-- 실버 Y2K 콤팩트 디지털 카메라 (디카) -->
            <g transform="rotate(-10)">
              <rect x="-32" y="-22" width="58" height="38" rx="6" fill="#DCE3EA" stroke="#181818" stroke-width="4.4" />
              <rect x="6" y="-28" width="12" height="6" fill="#FF2A85" stroke="#181818" stroke-width="2.5" />
              <circle cx="2" cy="-2" r="13" fill="#2A2E35" stroke="#181818" stroke-width="3.5" />
              <circle cx="2" cy="-2" r="6" fill="#5CE1E6" />
              <rect x="-24" y="-14" width="12" height="8" fill="#FFE600" stroke="#181818" stroke-width="2" />
            </g>
            <!-- 플래시 번쩍! -->
            <path d="M -38 -28 L -34 -20 L -26 -18 L -34 -14 L -38 -6 L -42 -14 L -50 -18 L -42 -20 Z" fill="#FFE600" stroke="#181818" stroke-width="2" />
          </g>
        `
      },
      {
        id: 'prop_moru_keyring',
        name: '모루인형 뽀글이 키링',
        thumbViewBox: '-68 -70 110 130',
        svg: `
          <g class="item-prop-moru-keyring" transform="translate(-14, 0)" filter="url(#doodle-rough)">
            <!-- 실버 볼체인 키링 고리 -->
            <ellipse cx="2" cy="-32" rx="10" ry="14" fill="none" stroke="#181818" stroke-width="5.5" />
            <ellipse cx="2" cy="-32" rx="10" ry="14" fill="none" stroke="#E6EEF5" stroke-width="2.5" stroke-dasharray="3 3" />
            <!-- 뽀글뽀글 모루인형 머리 & 둥근 귀 -->
            <circle cx="-14" cy="-18" r="8" fill="#E8C9A8" stroke="#181818" stroke-width="3.8" />
            <circle cx="18" cy="-18" r="8" fill="#E8C9A8" stroke="#181818" stroke-width="3.8" />
            <ellipse cx="2" cy="18" rx="16" ry="20" fill="#E8C9A8" stroke="#181818" stroke-width="4" />
            <circle cx="2" cy="-4" r="18" fill="#F2D8BC" stroke="#181818" stroke-width="4.2" />
            <!-- 모루인형 미니 선글라스 & 핑크 목리본 -->
            <rect x="-11" y="-10" width="11" height="8" rx="2" fill="#181818" />
            <rect x="4" y="-10" width="11" height="8" rx="2" fill="#181818" />
            <line x1="0" y1="-7" x2="4" y2="-7" stroke="#181818" stroke-width="2.5" />
            <circle cx="2" cy="13" r="4.5" fill="#FF66A3" stroke="#181818" stroke-width="2.2" />
          </g>
        `
      },
      {
        id: 'prop_tanghulu',
        name: '왕딸기 탕후루 꼬치',
        thumbViewBox: '-67 -101 110 135',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-tanghulu" filter="url(#doodle-rough)">
            <!-- 나무 꼬치 -->
            <line x1="156" y1="354" x2="122" y2="252" stroke="#D4A359" stroke-width="5.5" stroke-linecap="round" />
            <line x1="156" y1="354" x2="122" y2="252" stroke="#181818" stroke-width="2.5" stroke-linecap="round" />
            <!-- 설탕 코팅 반짝이는 딸기 & 샤인머스캣 -->
            <circle cx="140" cy="308" r="14" fill="#CCFF00" stroke="#181818" stroke-width="4.2" />
            <path d="M 131 294 C 115 290, 114 264, 128 262 C 142 260, 146 286, 131 294 Z" fill="#FF2A55" stroke="#181818" stroke-width="4.2" />
            <path d="M 122 266 C 106 262, 105 236, 119 234 C 133 232, 137 258, 122 266 Z" fill="#FF2A55" stroke="#181818" stroke-width="4.2" />
            <!-- 설탕 코팅 광택 -->
            <line x1="115" y1="244" x2="117" y2="252" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
            <line x1="123" y1="272" x2="125" y2="280" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'prop_icedcoffee',
        name: '생명수 아아(대용량)',
        thumbViewBox: '-67 -76 110 125',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-coffee" filter="url(#doodle-rough)">
            <!-- 초록 빨대 -->
            <path d="M 136 300 L 130 268 L 118 265" fill="none" stroke="#00B862" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
            <!-- 테이크아웃 컵 -->
            <path d="M 114 302 L 162 302 L 154 368 L 122 368 Z" fill="#4A2C18" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <!-- 얼음 네모들 -->
            <rect x="123" y="310" width="12" height="12" transform="rotate(12 129 316)" fill="#FFFFFF" opacity="0.75" />
            <rect x="139" y="314" width="12" height="12" transform="rotate(-15 145 320)" fill="#FFFFFF" opacity="0.75" />
            <!-- 컵 홀더 -->
            <path d="M 117 326 L 159 326 L 156 350 L 120 350 Z" fill="#D9B382" stroke="#181818" stroke-width="3.8" />
            <!-- 돔 뚜껑 -->
            <path d="M 110 302 C 110 282, 166 282, 166 302 Z" fill="rgba(255,255,255,0.65)" stroke="#181818" stroke-width="4.2" />
          </g>
        `
      },
      {
        id: 'prop_phone',
        name: '거울샷 스마트폰',
        thumbViewBox: '-67 -71 110 115',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-phone" filter="url(#doodle-rough)">
            <rect x="116" y="286" width="44" height="72" rx="8" transform="rotate(-10 138 322)" fill="#FF66A3" stroke="#181818" stroke-width="4.5" />
            <!-- 카메라 렌즈 3개 (인덕션) -->
            <rect x="120" y="292" width="20" height="22" rx="4" transform="rotate(-10 130 303)" fill="#FFFFFF" stroke="#181818" stroke-width="3" />
            <circle cx="126" cy="298" r="3" fill="#181818" />
            <circle cx="128" cy="307" r="3" fill="#181818" />
            <circle cx="135" cy="302" r="3" fill="#181818" />
            <!-- 플래시 번쩍 효과 -->
            <path d="M 102 276 L 114 286 M 96 294 L 110 296 M 114 268 L 120 282" stroke="#FFE600" stroke-width="4" stroke-linecap="round" />
          </g>
        `
      },
      {
        id: 'prop_exam',
        name: '0점짜리 시험지',
        thumbViewBox: '-77 -71 120 125',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-exam" filter="url(#doodle-rough)">
            <!-- 구겨진 시험지 종이 -->
            <path d="M 104 284 L 164 278 L 172 362 L 110 368 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <!-- 빨간펜 비 오는 짝대기 & 0점 -->
            <text x="140" y="318" font-family="sans-serif" font-weight="bold" font-size="26" fill="#FF0033" transform="rotate(-8 140 318)" text-anchor="middle">0점</text>
            <line x1="122" y1="324" x2="158" y2="320" stroke="#FF0033" stroke-width="3.5" />
            <line x1="124" y1="330" x2="156" y2="326" stroke="#FF0033" stroke-width="3.5" />
            <line x1="118" y1="342" x2="145" y2="342" stroke="#181818" stroke-width="3" />
            <line x1="118" y1="352" x2="155" y2="352" stroke="#181818" stroke-width="3" />
          </g>
        `
      },
      {
        id: 'prop_leek',
        name: '엄마 심부름 대파',
        thumbViewBox: '-72 -101 115 145',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-leek" filter="url(#doodle-rough)">
            <!-- 대파 흰 줄기 -->
            <path d="M 154 358 L 126 296 L 138 290 L 166 352 Z" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <!-- 대파 초록 이파리 두 갈래 -->
            <path d="M 126 296 L 102 252 L 116 246 L 134 288 Z" fill="#00C853" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
            <path d="M 134 292 L 136 242 L 150 246 L 140 292 Z" fill="#00E676" stroke="#181818" stroke-width="4.5" stroke-linejoin="round" />
          </g>
        `
      },
      {
        id: 'prop_money',
        name: '세뱃돈 오만원 다발',
        thumbViewBox: '-72 -71 120 115',
        svg: `
          <g transform="translate(-152, -336)" class="item-prop-money" filter="url(#doodle-rough)">
            <!-- 부채꼴로 펼친 노란 오만원권 다발 -->
            <rect x="108" y="292" width="56" height="32" transform="rotate(-28 136 308)" fill="#F2C94C" stroke="#181818" stroke-width="4" />
            <rect x="110" y="298" width="56" height="32" transform="rotate(-12 138 314)" fill="#F7D774" stroke="#181818" stroke-width="4" />
            <rect x="112" y="304" width="56" height="32" transform="rotate(4 140 320)" fill="#FFE680" stroke="#181818" stroke-width="4.2" />
            <text x="140" y="325" font-family="sans-serif" font-weight="bold" font-size="12" fill="#181818" transform="rotate(4 140 320)" text-anchor="middle">50000</text>
          </g>
        `
      },
      {
        id: 'prop_hanjeongseon',
        name: '한정선 두바이·딸기 찹쌀떡',
        thumbViewBox: '-72 -75 120 125',
        svg: `
          <g class="item-prop-hanjeongseon" transform="translate(-14, -8)" filter="url(#doodle-rough)">
            <!-- 한정선 종이 트레이 컵 -->
            <path d="M -36 -8 L 32 -8 L 24 38 L -28 38 Z" fill="#FFFDF7" stroke="#181818" stroke-width="4.4" stroke-linejoin="round" />
            <!-- 왼쪽: 반 갈린 한정선 생딸기 찹쌀떡 단면 -->
            <g transform="translate(-14, -22) rotate(-8)">
              <circle cx="0" cy="0" r="21" fill="#FAF7F0" stroke="#181818" stroke-width="4" />
              <!-- 단면 팥앙금 + 통딸기 -->
              <circle cx="2" cy="2" r="14" fill="#59332E" />
              <path d="M -4 -10 C 8 -12, 14 2, 4 11 C -8 10, -10 -4, -4 -10 Z" fill="#FF2A4B" stroke="#181818" stroke-width="2" />
              <circle cx="2" cy="-2" r="1.5" fill="#FFE600" />
            </g>
            <!-- 오른쪽: 두바이 피스타치오 카다이프 찹쌀떡 -->
            <g transform="translate(14, -20) rotate(10)">
              <circle cx="0" cy="0" r="19" fill="#82C95E" stroke="#181818" stroke-width="4" />
              <!-- 반 갈린 바삭 카다이프 + 피스타치오 크림 단면 -->
              <circle cx="-2" cy="1" r="11" fill="#B5EB78" stroke="#4A2C18" stroke-width="2.5" />
              <line x1="-8" y1="-3" x2="4" y2="1" stroke="#D9A84E" stroke-width="2" />
              <line x1="-6" y1="4" x2="6" y2="6" stroke="#D9A84E" stroke-width="2" />
            </g>
            <!-- 한정선 레드 라벨 -->
            <rect x="-24" y="6" width="44" height="22" rx="3" fill="#E62E4D" stroke="#181818" stroke-width="2.8" />
            <text x="-2" y="21" font-family="Gaegu, sans-serif" font-weight="bold" font-size="14" fill="#FFFFFF" text-anchor="middle">한정선</text>
          </g>
        `
      },
      {
        id: 'prop_jejejeya_sign',
        name: "'줴줴이야~' 말풍선 피켓",
        thumbViewBox: '-85 -98 145 145',
        svg: `
          <g class="item-prop-jejejeya" transform="translate(-14, -10)" filter="url(#doodle-rough)">
            <!-- 나무 손잡이 막대 -->
            <rect x="-5" y="-12" width="10" height="52" fill="#D4A359" stroke="#181818" stroke-width="4" />
            <!-- 하찮게 삐딱한 만화 말풍선 피켓 -->
            <g transform="rotate(-7 0 -46)">
              <path d="M -60 -78 C -64 -90, 48 -90, 52 -74 C 58 -52, 56 -24, 34 -20 L 16 -20 L 2 -4 L -6 -20 L -50 -20 C -64 -24, -64 -62, -60 -78 Z" fill="#FFF68F" stroke="#181818" stroke-width="4.6" stroke-linejoin="round" />
              <text x="-5" y="-44" font-family="Gaegu, sans-serif" font-weight="bold" font-size="25" fill="#FF2A85" stroke="#181818" stroke-width="0.6" text-anchor="middle">줴줴이야~</text>
              <text x="-38" y="-66" font-size="14" fill="#2347FF">★</text>
              <text x="34" y="-64" font-size="14" fill="#FF2A85">♪</text>
            </g>
          </g>
        `
      },
      {
        id: 'prop_jjoncookie',
        name: '품절대란 두바이 쫀득쿠키',
        thumbViewBox: '-72 -75 115 125',
        svg: `
          <g class="item-prop-jjoncookie" transform="translate(-14, -6)" filter="url(#doodle-rough)">
            <!-- 쫀득쿠키 포장지 -->
            <path d="M -28 -6 L 24 -6 L 20 38 L -24 38 Z" fill="#2347FF" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
            <text x="-2" y="22" font-family="Gaegu, sans-serif" font-weight="bold" font-size="13" fill="#CCFF00" text-anchor="middle">품절대란</text>
            <!-- 반 갈라 쭈욱 늘어나는 마시멜로우 + 카다이프 초코 쿠키 -->
            <path d="M -32 -26 C -34 -46, -12 -52, -4 -40 L 4 -40 C 12 -52, 34 -46, 32 -26 C 34 -10, 14 -6, 6 -16 L -6 -16 C -14 -6, -34 -10, -32 -26 Z" fill="#4A2C18" stroke="#181818" stroke-width="4.2" stroke-linejoin="round" />
            <!-- 늘어나는 흰 마시멜로우 실 + 피스타치오 크림 -->
            <path d="M -8 -36 Q 0 -30 8 -36 L 6 -20 Q 0 -24 -6 -20 Z" fill="#FFFFFF" stroke="#181818" stroke-width="2.5" />
            <circle cx="-16" cy="-26" r="8" fill="#A4D65E" />
            <circle cx="16" cy="-26" r="8" fill="#A4D65E" />
          </g>
        `
      },
      {
        id: 'prop_overloaded_bag',
        name: '본체보다 큰 과적 백꾸',
        thumbViewBox: '-85 -62 135 145',
        svg: `
          <g class="item-prop-overloaded-bag" transform="translate(-18, 8)" filter="url(#doodle-rough)">
            <!-- 손잡이 스트랩 -->
            <path d="M -8 -36 C -16 -52, 16 -52, 8 -34" fill="none" stroke="#181818" stroke-width="6" stroke-linecap="round" />
            <!-- 코딱지만한 검정 본체 가방 (키링에 파묻힘) -->
            <rect x="-20" y="-32" width="40" height="44" rx="6" fill="#222226" stroke="#181818" stroke-width="4.2" />
            <!-- 주렁주렁 과적된 초대형 키링 5종 세트 -->
            <!-- 1. 큰 크림 토끼 인형 키링 -->
            <g transform="translate(-26, 2) rotate(-14)">
              <ellipse cx="-6" cy="-20" rx="5" ry="12" fill="#FFF4DF" stroke="#181818" stroke-width="3" />
              <ellipse cx="6" cy="-20" rx="5" ry="12" fill="#FFF4DF" stroke="#181818" stroke-width="3" />
              <circle cx="0" cy="0" r="16" fill="#FFF4DF" stroke="#181818" stroke-width="3.6" />
              <circle cx="-5" cy="-2" r="2" fill="#181818" />
              <circle cx="5" cy="-2" r="2" fill="#181818" />
            </g>
            <!-- 2. 거대한 실버 별 카라비너 -->
            <path d="M 22 -24 L 27 -12 L 40 -10 L 30 -1 L 33 12 L 22 5 L 11 12 L 14 -1 L 4 -10 L 17 -12 Z" fill="#DCE3EA" stroke="#181818" stroke-width="3.2" stroke-linejoin="round" />
            <!-- 3. 핫핑크 곰돌이 키링 -->
            <circle cx="16" cy="24" r="14" fill="#FF66A3" stroke="#181818" stroke-width="3.5" />
            <circle cx="8" cy="12" r="5" fill="#FF66A3" stroke="#181818" stroke-width="2.8" />
            <circle cx="24" cy="12" r="5" fill="#FF66A3" stroke="#181818" stroke-width="2.8" />
            <!-- 4. 형광 라임 하트 & 비즈 스트랩 -->
            <path d="M -8 40 C -20 30, -22 18, -14 16 C -10 15, -8 20, -8 20 C -8 20, -6 15, -2 16 C 6 18, 4 30, -8 40 Z" fill="#CCFF00" stroke="#181818" stroke-width="3" />
            <circle cx="-26" cy="30" r="6" fill="#5CE1E6" stroke="#181818" stroke-width="2.8" />
            <circle cx="-18" cy="42" r="5.5" fill="#FFE600" stroke="#181818" stroke-width="2.8" />
          </g>
        `
      }
    ],

    // [E] 배경 테마 (5종: 모눈종이 낙서장, 학교 교실 칠판, 편의점 앞, 인생네컷 부스, Y2K 픽셀 윈도우)
    bg: [
      {
        id: 'bg_notebook',
        name: '📓 딴짓 모눈종이 노트',
        thumbViewBox: '0 0 500 540',
        svg: `
          <g class="bg-notebook">
            <rect width="500" height="540" fill="#FAF6EC" />
            <!-- 모눈종이 격자선 -->
            <g stroke="#D8D0C0" stroke-width="1.5">
              <line x1="0" y1="60" x2="500" y2="60" /><line x1="0" y1="120" x2="500" y2="120" />
              <line x1="0" y1="180" x2="500" y2="180" /><line x1="0" y1="240" x2="500" y2="240" />
              <line x1="0" y1="300" x2="500" y2="300" /><line x1="0" y1="360" x2="500" y2="360" />
              <line x1="0" y1="420" x2="500" y2="420" /><line x1="0" y1="480" x2="500" y2="480" />
              <line x1="60" y1="0" x2="60" y2="540" /><line x1="120" y1="0" x2="120" y2="540" />
              <line x1="180" y1="0" x2="180" y2="540" /><line x1="240" y1="0" x2="240" y2="540" />
              <line x1="300" y1="0" x2="300" y2="540" /><line x1="360" y1="0" x2="360" y2="540" />
              <line x1="420" y1="0" x2="420" y2="540" /><line x1="480" y1="0" x2="480" y2="540" />
            </g>
            <!-- 빨간 노트 여백선 -->
            <line x1="52" y1="0" x2="52" y2="540" stroke="#FF6B8B" stroke-width="2.5" />
            <!-- 수업시간 몰래 그린 볼펜 낙서들 -->
            <text x="72" y="75" font-family="Gaegu, sans-serif" font-weight="bold" font-size="26" fill="#2347FF" transform="rotate(-6 72 75)">수업 언제 끝남..?</text>
            <text x="340" y="95" font-family="Gaegu, sans-serif" font-weight="bold" font-size="24" fill="#FF2A85" transform="rotate(8 340 95)">★배고파★</text>
            <!-- 낙서 별 & 졸라맨 -->
            <path d="M 410 175 L 420 205 L 450 205 L 425 222 L 435 252 L 410 232 L 385 252 L 395 222 L 370 205 L 400 205 Z" fill="none" stroke="#181818" stroke-width="3" />
            <path d="M 65 445 L 445 445" stroke="#181818" stroke-width="4" stroke-dasharray="10 6" />
          </g>
        `
      },
      {
        id: 'bg_classroom',
        name: '🏫 야자시간 교실 칠판',
        thumbViewBox: '0 0 500 540',
        svg: `
          <g class="bg-classroom">
            <!-- 교실 벽 & 나무 바닥 -->
            <rect width="500" height="440" fill="#EAE4D3" />
            <rect y="440" width="500" height="100" fill="#C89D66" stroke="#181818" stroke-width="4" />
            <!-- 초록 칠판 -->
            <rect x="26" y="48" width="448" height="290" fill="#1F4D36" stroke="#8C5A2B" stroke-width="12" />
            <rect x="20" y="42" width="460" height="302" fill="none" stroke="#181818" stroke-width="4" />
            <!-- 칠판 위 급훈 액자 -->
            <rect x="190" y="10" width="120" height="28" fill="#FFFFFF" stroke="#181818" stroke-width="3.5" />
            <text x="250" y="29" font-family="sans-serif" font-weight="bold" font-size="14" fill="#181818" text-anchor="middle">급훈: 자지 말자</text>
            <!-- 분필 낙서 -->
            <text x="60" y="105" font-family="Gaegu, sans-serif" font-size="24" fill="#FFFFFF" opacity="0.85">오늘의 당번: 공룡</text>
            <text x="330" y="110" font-family="Gaegu, sans-serif" font-size="24" fill="#FFE600" opacity="0.9">D-365 수능</text>
            <text x="70" y="280" font-family="Gaegu, sans-serif" font-size="22" fill="#FF9EBB" opacity="0.85">선생님 몰래 춤추는 중 ㅋㅋ</text>
          </g>
        `
      },
      {
        id: 'bg_convenience',
        name: '🏪 밤 10시 편의점 앞',
        thumbViewBox: '0 0 500 540',
        svg: `
          <g class="bg-convenience">
            <!-- 밤하늘 -->
            <rect width="500" height="430" fill="#1B2238" />
            <!-- 편의점 건물 외벽 -->
            <rect x="20" y="85" width="460" height="345" fill="#F4F2EC" stroke="#181818" stroke-width="4.5" />
            <!-- 편의점 간판 (24시 컬러 라인) -->
            <rect x="12" y="70" width="476" height="58" fill="#FFFFFF" stroke="#181818" stroke-width="4.5" />
            <rect x="16" y="74" width="468" height="14" fill="#2347FF" />
            <rect x="16" y="110" width="468" height="14" fill="#CCFF00" />
            <text x="250" y="106" font-family="sans-serif" font-weight="900" font-size="22" fill="#FF2A85" text-anchor="middle">DINO 24시 편의점</text>
            <!-- 유리창 & 라면 포스터 -->
            <rect x="45" y="150" width="410" height="210" fill="#FFF9D6" stroke="#181818" stroke-width="4" />
            <rect x="65" y="170" width="80" height="95" fill="#FF4D00" stroke="#181818" stroke-width="3" />
            <text x="105" y="215" font-family="sans-serif" font-weight="bold" font-size="16" fill="#FFFFFF" text-anchor="middle">매운라면</text>
            <text x="105" y="238" font-family="sans-serif" font-weight="bold" font-size="14" fill="#FFE600" text-anchor="middle">1+1 행사</text>
            <!-- 인도 보도블록 바닥 -->
            <rect y="430" width="500" height="110" fill="#7D8491" stroke="#181818" stroke-width="4.5" />
          </g>
        `
      },
      {
        id: 'bg_photobooth',
        name: '📸 하찮은 인생네컷 부스',
        thumbViewBox: '0 0 500 540',
        svg: `
          <g class="bg-photobooth">
            <!-- 인생네컷 트렌디 블루/핑크 스튜디오 배경 -->
            <rect width="500" height="540" fill="#80B3FF" />
            <!-- 안쪽 폴라로이드 촬영 가이드 프레임 -->
            <rect x="28" y="28" width="444" height="484" fill="none" stroke="#FFFFFF" stroke-width="8" />
            <rect x="28" y="28" width="444" height="484" fill="none" stroke="#181818" stroke-width="3" />
            <!-- REC 표시 & 체커보드 장식 -->
            <circle cx="62" cy="60" r="9" fill="#FF0033" stroke="#181818" stroke-width="2.5" />
            <text x="80" y="67" font-family="monospace" font-weight="bold" font-size="20" fill="#FFFFFF" stroke="#181818" stroke-width="0.8">REC // LIFE 4 CUT</text>
            <!-- 키치 스티커 장식 -->
            <g transform="translate(415, 75) rotate(12)">
              <circle cx="0" cy="0" r="26" fill="#FFE600" stroke="#181818" stroke-width="3.5" />
              <circle cx="-8" cy="-5" r="3" fill="#181818" />
              <circle cx="8" cy="-5" r="3" fill="#181818" />
              <path d="M -10 7 Q 0 16 10 7" fill="none" stroke="#181818" stroke-width="3" />
            </g>
            <!-- 바닥 영역 -->
            <rect x="32" y="438" width="436" height="70" fill="#5B94E8" />
          </g>
        `
      },
      {
        id: 'bg_y2k_win',
        name: '💻 Y2K 픽셀 에러창',
        thumbViewBox: '0 0 500 540',
        svg: `
          <g class="bg-y2k-win">
            <!-- 윈도우98 틸 블루 바탕화면 -->
            <rect width="500" height="540" fill="#008080" />
            <!-- 체커보드 하단 바닥 -->
            <rect y="435" width="500" height="105" fill="#C0C0C0" stroke="#181818" stroke-width="4" />
            <!-- 뒤에 떠 있는 에러 팝업창 1 -->
            <g transform="translate(36, 48)">
              <rect width="220" height="110" fill="#E4DFD5" stroke="#181818" stroke-width="4" />
              <rect width="220" height="26" fill="#2347FF" stroke="#181818" stroke-width="4" />
              <text x="10" y="18" font-family="monospace" font-weight="bold" font-size="13" fill="#FFFFFF">SYSTEM_ERROR.EXE</text>
              <text x="110" y="68" font-family="sans-serif" font-weight="bold" font-size="16" fill="#181818" text-anchor="middle">⚠️ 공룡이 너무 하찮습니다</text>
            </g>
            <!-- 뒤에 떠 있는 팝업창 2 -->
            <g transform="translate(260, 88)">
              <rect width="205" height="105" fill="#E4DFD5" stroke="#181818" stroke-width="4" />
              <rect width="205" height="26" fill="#FF2A85" stroke="#181818" stroke-width="4" />
              <text x="10" y="18" font-family="monospace" font-weight="bold" font-size="13" fill="#FFFFFF">HOME_WANT.DLL</text>
              <text x="102" y="66" font-family="sans-serif" font-weight="bold" font-size="16" fill="#181818" text-anchor="middle">집에 보내주시겠습니까?</text>
              <rect x="72" y="76" width="60" height="20" fill="#CCFF00" stroke="#181818" stroke-width="2.5" />
              <text x="102" y="90" font-family="sans-serif" font-weight="bold" font-size="11" fill="#181818" text-anchor="middle">YES</text>
            </g>
          </g>
        `
      }
    ]
  }
};
