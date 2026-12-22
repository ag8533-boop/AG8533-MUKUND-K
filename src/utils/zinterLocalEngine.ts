import type { AiTopicId, ChatMessage, ZinterModeId } from '../types/studio';

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  title: string;
  coreAnswer: string;
  proExtra: string;
  coachTip: string;
  followUps: string[];
}

const KNOWLEDGE_BASE: KnowledgeTopic[] = [
  {
    id: 'identity',
    keywords: ['who are you', 'who made you', 'mukund', 'zinter ai', 'zinter studio', 'what can you do', 'about you'],
    title: 'About zinter AI',
    coreAnswer: `I am **zinter AI**, the built-in creative assistant inside **Zinter studio** (created by **Mukund k**). I run directly inside the studio with zero API keys, zero sign-ups, and zero usage limits.

I can help you with:
1. **3D Modeling & Rendering** — Blender shortcuts, Geometry Nodes, topology, UVs, and Cycles optimization.
2. **Shaders & Lighting** — PBR materials, frosted glass, caustics, three-point lighting, and volumetric fog.
3. **VFX & Compositing** — DaVinci Resolve Fusion, Houdini simulations, Screen/Add blending, and interactive light wrap.
4. **Unreal Engine 5 & Spline** — Lumen global illumination, Nanite assets, Niagara sparks, and web 3D performance.
5. **Graphic Design & Tutorials** — Color harmony, typography, logo structure, free software picks, and beginner roadmaps.`,
    proExtra: `**Workflow integration:** Switch between **zinter Core**, **zinter Pro** (exact shader/render parameters), and **zinter Coach** (beginner-friendly steps & hotkeys) at the top of the chat anytime.`,
    coachTip: `**Start simple:** Click any topic chip on the left or ask me something like *"How do I start learning 3D from zero?"* and we will build your plan step by step.`,
    followUps: [
      'Give me a 4-week beginner plan for 3D & VFX',
      'What free software should I download first?',
      'How do I light a dramatic sci-fi scene?',
    ],
  },
  {
    id: 'glass-caustics-noise',
    keywords: ['glass', 'caustic', 'refraction', 'dispersion', 'noise', 'grainy', 'fireflies', 'denoiser', 'cycles', 'ior'],
    title: 'Clean Glass, Dispersion & Noise-Free Cycles Renders',
    coreAnswer: `Glass renders look grainy when light rays bounce repeatedly inside thick meshes. Here is the clean pipeline to fix it in **Blender Cycles** (or Redshift/Octane):

1. **Keep geometry physically clean:** Apply scale (\`Ctrl + A > Scale\`), add a small **Bevel** on sharp edges, and ensure normals point outward (\`Shift + N\` in Edit Mode).
2. **Set realistic Principled BSDF glass:** Set \`Transmission Weight = 1.0\`, \`IOR = 1.48–1.52\`, and map \`Roughness\` softly between \`0.04\` (polished core) and \`0.16\` (frosted edges).
3. **Speed up interior light & kill noise:** Enable **OpenImageDenoise** with \`Albedo + Normal\` passes, turn on \`Filter Glossy = 1.0\`, and clamp indirect light (\`Clamp Indirect = 8.0–10.0\`) to remove bright firefly speckles.
4. **Shape highlights with strip lights:** Place two narrow rectangular **Area Lights** at 60° grazing angles instead of one giant sphere light—this creates crisp cyan and violet specular ribbons.`,
    proExtra: `**Pro Shader Trick (Shadow Transparency + Dispersion):**
- In your glass material, mix \`Principled BSDF\` with a \`Transparent BSDF\` using \`Light Path > Is Shadow Ray\` as the Mix Factor—light passes cleanly inside glass without noisy caustics blocking illumination.
- For subtle **chromatic dispersion**, duplicate the glass shader for R, G, and B channels with slightly shifted \`IOR\` values (\`1.49\`, \`1.51\`, \`1.53\`) and blend them with \`Add Shader\`.`,
    coachTip: `**Beginner Shortcut:** Press \`Z\` in Blender's viewport to switch to **Rendered** preview, and keep viewport samples low (32–64) with Denoise turned on while moving lights so your PC stays fast.`,
    followUps: [
      'What Light Path nodes prevent dark shadows inside glass?',
      'Best Area Light angles for product & glass renders',
      'How do I switch Blender to AgX color management?',
    ],
  },
  {
    id: 'beginner-roadmap',
    keywords: ['beginner', 'from zero', 'scratch', 'roadmap', 'start learning', '4-week', '4 week', 'plan', 'career', 'portfolio'],
    title: 'Zero-Cost 4-Week Graphics, 3D & VFX Roadmap',
    coreAnswer: `You can learn modern graphics, 3D, and VFX completely free with this structured 4-week plan:

1. **Week 1 — Visual Foundations & 2D Design (Figma / Krita):** Practice hierarchy, contrast, 2-color palettes (like obsidian dark + electric cyan), and framing. Recreate 3 clean posters or thumbnails.
2. **Week 2 — 3D Basics & Blocking (Blender or Spline):** Learn navigation, \`G / R / S\` transforms, Extrude (\`E\`), Bevel (\`Ctrl + B\`), and simple hard-surface props. Focus on clean silhouettes in clay mode first.
3. **Week 3 — Materials & Studio Lighting (Blender Cycles):** Experiment with matte vs. glossy contrast, area strip lights, and \`AgX\` color management. Render 3 small lighting studies.
4. **Week 4 — VFX Compositing & Motion (DaVinci Resolve / UE5):** Bring your renders into DaVinci Resolve's **Fusion** tab, practice \`Screen / Add\` blending for sparks and glow, and export a 10-second showcase clip.`,
    proExtra: `**Portfolio Strategy:** Recruiters and clients care far more about **3–5 polished, well-lit frames** (with clay-to-final breakdowns) than 30 unfinished random models. Show your wireframe/clay pass beside every final render.`,
    coachTip: `**Keep sessions short:** Spend just **30–45 minutes a day** finishing tiny props or lighting setups rather than attempting a massive city on Day 1. You can check off guides on our **Guides** page as you go!`,
    followUps: [
      'Which free software should I install first on my PC?',
      'What are the top 10 Blender keyboard shortcuts?',
      'How do I make a strong beginner 3D portfolio?',
    ],
  },
  {
    id: 'vfx-compositing',
    keywords: ['vfx', 'explosion', 'plasma', 'smoke', 'pyro', 'fusion', 'davinci', 'after effects', 'composite', 'compositing', 'sparks', 'houdini', 'natron', 'rotoscope'],
    title: 'Compositing Plasma, Sparks & Smoke VFX Cleanly',
    coreAnswer: `Great VFX compositing is 50% simulation/plates and 50% how light interacts with the scene around it:

1. **Separate your passes:** Keep solid shattered debris on an **Alpha** layer (normal blend) and keep glowing plasma, fire, and sparks on a **pure black background** pass.
2. **Blend additive glow naturally:** Set the spark/plasma pass blend mode to **Screen** or **Add (Linear Dodge)** inside DaVinci Resolve Fusion, Natron, or After Effects so black pixels vanish without harsh edges.
3. **Match motion blur & grain:** Apply directional motion blur to fast foreground embers and add subtle film grain matching the background plate so CG elements don't look "pasted on."
4. **Paint interactive rim light (Light Wrap):** Use a soft masked color corrector on nearby walls, ground planes, or characters tinted to your explosion's cyan or orange core on impact frames.`,
    proExtra: `**Pro Compositing Stack (Fusion / Nuke):**
- Always composite in **Linear 16-bit/32-bit float** color space before your final display LUT so bright optical bloom rolls off organically instead of clipping to flat neon.
- Add a 2–3 frame subtle **Radial Displacement / Heat Distortion** map driven by smoke luminance, plus a micro **1-pixel Chromatic Aberration** pass at frame edges.`,
    coachTip: `**Free App Pick:** **DaVinci Resolve** (free version) includes **Fusion**, a full node-based Hollywood VFX compositor with zero watermarks. Try our Guide #02 on the Guides page!`,
    followUps: [
      'How do node-based compositors like Fusion work?',
      'How do I create particles in Unreal Engine 5 Niagara?',
      'Explain Screen vs Add blend mode in VFX',
    ],
  },
  {
    id: 'unreal-engine',
    keywords: ['unreal', 'ue5', 'lumen', 'nanite', 'niagara', 'height fog', 'exponential', 'real-time', 'game art'],
    title: 'Unreal Engine 5 Lumen, Fog & Niagara VFX Setup',
    coreAnswer: `To get cinematic dark sci-fi and moody lighting in **Unreal Engine 5** at smooth frame rates:

1. **Configure Lumen cleanly:** Enable \`Lumen Global Illumination\` and \`Lumen Reflections\` in Project Settings. Keep emissive mesh sizes reasonable—for crisp shadows, back up bright emissive strips with real **Rect Lights**.
2. **Dial in Exponential Height Fog:** Enable **Volumetric Fog**, set \`Fog Density\` low (\`0.015–0.03\`), and adjust \`Scattering Distribution\` (\`0.4–0.65\`) so cyan and violet lights form soft atmospheric halos without washing out shadows.
3. **Set Post Process Volume exposure:** Set \`Min/Max EV100\` manually (e.g. \`0.5\` to \`1.5\`) so UE5 Auto-Exposure doesn't brighten dark moody corners unexpectedly.
4. **Build Niagara sparks:** Add \`Curl Noise Force\` + \`Drag\` inside Particle Update and link \`Scale Color\` over \`Normalized Age\` so sparks cool from white-cyan to deep violet before fading.`,
    proExtra: `**Pro UE5 Performance & Look-Dev:**
- Use \`Nanite\` on high-detail stone, monoliths, and static ruins, and use a low-roughness (\`0.03\`) water or obsidian floor material to maximize Lumen mirror reflections.
- For final movie renders, export via **Movie Render Queue (MRQ)** with Temporal AA warmup frames and \`Console Variable r.Lumen.Reflections.Allow 1\`.`,
    coachTip: `**Quick Test Tip:** Start with UE5's empty **Blank** level, add one **Sky Atmosphere**, one **Exponential Height Fog**, and one **Rect Light** so you can see exactly what each light contributes.`,
    followUps: [
      'How do I prevent flickering noise in UE5 Lumen emissives?',
      'How do I build a glowing Niagara spark emitter?',
      'Blender vs Unreal Engine 5: which should I learn first?',
    ],
  },
  {
    id: 'lighting-color',
    keywords: ['lighting', 'three-point', 'rim light', 'volumetric', 'fog', 'color', 'palette', 'typography', 'poster', 'logo', 'thumbnail', 'graphic design', 'contrast', 'agx', 'aces'],
    title: 'Lighting, Color Harmony & Graphic Design Composition',
    coreAnswer: `Whether you are designing a 3D frame, poster, or minimalist logo, strong visuals rely on **contrast, hierarchy, and restraint**:

1. **Use the 60 / 30 / 10 Color Rule:** Keep **60%** deep neutral canvas (obsidian \`#09090E\`, slate, or warm paper), **30%** structured midtones/surfaces, and only **10%** vibrant accent color (electric cyan or violet) so the eye knows instantly where to look.
2. **Pair Matte with Reflective (or Bold with Clean):** In 3D, combine rough stone (\`0.78\`) against glossy glass (\`0.04\`). In graphic design, pair one expressive display headline font with one ultra-clean readable body/mono font.
3. **3-Point Studio Lighting Formula:**
   - **Key Light (45° side/above):** Defines primary form and shadows.
   - **Fill Light (soft opposite side):** Keeps shadow areas readable without flattening contrast.
   - **Rim / Back Light (behind subject):** Carves a glowing edge silhouette that separates your hero from dark backgrounds.
4. **Switch to AgX / Filmic Tone Mapping:** Prevents bright highlights from turning into harsh saturated patches.`,
    proExtra: `**Pro Composition & Typography Tips:**
- Maintain at least a **4.5:1 luminance contrast** on readable text and give headlines negative tracking (\`-0.02em\` to \`-0.03em\`) for a tight editorial look.
- In 3D, use a **35mm–50mm** focal length for monumental scale or **85mm+** to compress background depth cleanly on portraits and product renders.`,
    coachTip: `**Instant Self-Check:** Zoom way out or squint at your design/render—if you can still clearly spot the main focal shape in 1 second, your lighting and value hierarchy are working!`,
    followUps: [
      'How do I design a clean minimalist logo in Inkscape or Figma?',
      'Best free fonts & color pairings for futuristic posters',
      'How do I set up volumetric god rays in Blender?',
    ],
  },
  {
    id: 'blender-shortcuts-topology',
    keywords: ['blender', 'shortcut', 'hotkey', 'geometry nodes', 'topology', 'uv', 'modeling', 'sculpt', 'bevel', 'subdivision', 'modifier', '3d'],
    title: 'Essential Blender 4 Modeling, Modifiers & Shortcuts',
    coreAnswer: `Mastering **Blender 4** becomes fast once your left hand remembers the core workflow keys:

1. **Essential Viewport & Transform Keys:**
   - \`G\` (Move), \`R\` (Rotate), \`S\` (Scale) — tap \`X\`, \`Y\`, or \`Z\` right after to lock an axis.
   - \`Tab\` (Toggle Object / Edit Mode), \`1 / 2 / 3\` (Vertex / Edge / Face select).
   - \`E\` (Extrude), \`I\` (Inset face), \`Ctrl + B\` (Bevel edge, scroll wheel for segments), \`Ctrl + R\` (Loop Cut).
2. **Non-Destructive Modeling Stack:** Stack **Mirror** → **Bevel** (Angle limit 30°) → **Subdivision Surface** (or **Weighted Normal**) instead of baking destructive geometry too early.
3. **Geometry Nodes Scattering:** Connect \`Mesh Line\` or \`Grid\` → \`Distribute Points on Faces\` → \`Instance on Points\` (plugging in your rock/crystal collection) and vary \`Scale/Rotation\` with a \`Random Value\` node.
4. **Apply Transforms:** Always run \`Ctrl + A > All Transforms\` before UV unwrapping or adding bevels so dimensions stay uniform.`,
    proExtra: `**Pro Topology & UV Checklist:**
- Keep meshes predominantly **quads** wherever Subdivision Surface or deformation occurs; reserve triangles/n-gons for flat non-deforming caps with perimeter support loops.
- Enable **Shade Auto Smooth** (Blender 4.1+ \`Smooth by Angle\` modifier) + Weighted Normals for razor-sharp hard-surface sci-fi panels with minimal polygon count.`,
    coachTip: `**Practice Idea:** Try building a sleek floating octagon or bevelled sci-fi monolith using only **5 shapes + Bevel + Array** modifiers—it builds muscle memory faster than giant tutorials!`,
    followUps: [
      'How do I fix shading artifacts on beveled 3D models?',
      'Explain Geometry Nodes instancing step by step',
      'How do I UV unwrap a 3D prop without stretching?',
    ],
  },
  {
    id: 'software-recommendations',
    keywords: ['software', 'app', 'tools', 'free tool', 'spline', 'figma', 'krita', 'inkscape', 'gimp', 'houdini', 'cascadeur', 'which app', 'recommend'],
    title: 'Best 100% Free & Open-Source Creative Tools',
    coreAnswer: `You do not need expensive subscriptions to do studio-grade graphics, 3D, or VFX. Here is the strongest zero-cost stack (all listed on our **Tools** page):

- **All-Round 3D & Rendering:** **Blender** (Free & Open Source) — modeling, sculpting, Geometry Nodes, Cycles raytracing, and simulations.
- **Browser Interactive 3D:** **Spline** (Freemium Web) — fast glossy glass materials and interactive 3D embeds right in your browser.
- **Real-Time Worlds & Particles:** **Unreal Engine 5** (Free) — Lumen real-time lighting, Nanite detail, and Niagara VFX.
- **Video Editing, Color & VFX:** **DaVinci Resolve** (Free) — Hollywood-grade color grading + node-based Fusion VFX compositing.
- **Graphic Design, Logos & Painting:** **Figma** (UI/Posters), **Inkscape** (SVG Vector Logos), **Krita** (Digital Painting & 2D Animation), and **GIMP** (Raster Photo Editing).
- **Procedural Film VFX:** **Houdini Apprentice** (Free learning edition) & **Natron** (Open-source node compositor).`,
    proExtra: `**Recommended Pairing for Maximum Speed:**
Model and shade hero assets in **Blender** → export multi-pass EXR or PNG frames → finish optical glow, light wrap, and ACES color grading inside **DaVinci Resolve Fusion**.`,
    coachTip: `**Avoid tool overload:** Pick **just 1 primary app** for your goal first (e.g. **Figma** for 2D graphics/logos, or **Blender** for 3D) and stick with it for 2 weeks before adding another.`,
    followUps: [
      'Blender vs Spline: which should I pick for web 3D?',
      'How do I combine Blender with DaVinci Resolve?',
      'Give me a 4-week learning plan using free tools',
    ],
  },
];

function scoreTopic(queryLower: string, topicFilter: AiTopicId, history: ChatMessage[]): KnowledgeTopic | null {
  let bestTopic: KnowledgeTopic | null = null;
  let bestScore = 0;

  for (const item of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (queryLower.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = item;
    }
  }

  if (bestTopic && bestScore >= 2) {
    return bestTopic;
  }

  // Context fallback from previous conversation turn if user asks a short follow-up
  const isShortFollowUp =
    queryLower.length < 48 &&
    /(more|explain|detail|next|why|how|example|step|tip|shortcut|continue|yes|that|this)/.test(
      queryLower
    );

  if (isShortFollowUp && history.length > 0) {
    const prevText = history
      .slice(-3)
      .map((m) => m.content.toLowerCase())
      .join(' ');
    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some((kw) => prevText.includes(kw))) {
        return item;
      }
    }
  }

  // Topic tab fallback if user explicitly narrowed specialty
  if (topicFilter === 'shaders-lighting') return KNOWLEDGE_BASE[1];
  if (topicFilter === 'vfx-compositing') return KNOWLEDGE_BASE[3];
  if (topicFilter === 'unreal-engine') return KNOWLEDGE_BASE[4];
  if (topicFilter === 'graphic-design') return KNOWLEDGE_BASE[5];
  if (topicFilter === '3d-blender') return KNOWLEDGE_BASE[6];

  return null;
}

function buildAdaptiveCustomResponse(
  rawPrompt: string,
  topic: AiTopicId,
  mode: ZinterModeId
): { text: string; followUps: string[] } {
  const cleanSubject = rawPrompt.replace(/[?!.]+$/g, '').trim();
  const shortSubject = cleanSubject.length > 72 ? `${cleanSubject.slice(0, 69)}...` : cleanSubject;
  const lower = rawPrompt.toLowerCase();

  const isTroubleshoot = /(fix|error|bug|slow|blurry|dark|grain|problem|issue|stuck|broken)/.test(lower);
  const isComparison = /(\bvs\b|compare|better|difference|or\b)/.test(lower);

  const areaLabel =
    topic === '3d-blender'
      ? '3D Modeling & Blender'
      : topic === 'vfx-compositing'
      ? 'VFX & Compositing'
      : topic === 'shaders-lighting'
      ? 'Shaders & Lighting'
      : topic === 'graphic-design'
      ? 'Graphic Design & Visuals'
      : topic === 'unreal-engine'
      ? 'Unreal Engine 5'
      : 'Graphics, 3D & VFX';

  let text = '';

  if (isTroubleshoot) {
    text = `Here is a clean diagnostic checklist for **"${shortSubject}"** in **${areaLabel}**:

1. **Isolate the bottleneck first:** Switch temporarily to a neutral clay/flat view or single test light so you can tell whether the problem comes from **geometry/scale**, **material roughness**, or **lighting exposure**.
2. **Check scale & transforms:** Unapplied scale (\`Ctrl + A > Scale\` in Blender) or mismatched frame rates/resolutions in compositing cause over 60% of unexpected visual glitches.
3. **Verify surface contrast & clamping:** Avoid pure \`0.0\` or \`1.0\` roughness everywhere, and enable **AgX / ACES** color management so bright highlights roll off cleanly without clipping.
4. **Test one setting at a time:** Adjust light size, sample denoising, or blend modes incrementally rather than changing five sliders simultaneously.`;
  } else if (isComparison) {
    text = `Here is a practical breakdown for **"${shortSubject}"** (${areaLabel}):

1. **Pick by output goal:** For detailed offline renders, sculpting, and simulations, **Blender** (free/open source) gives unmatched control. For instant browser scenes, **Spline** is fastest; for real-time worlds & particles, **Unreal Engine 5** leads; for 2D layout & logos, **Figma / Inkscape** shine.
2. **Combine tools instead of forcing one:** Many artists block out shapes in **Blender**, texture or paint overlays in **Krita / Figma**, and finish final color grading & glow in **DaVinci Resolve**.
3. **Start with the lighter workflow:** Build a small 15-minute test study first so you see which interface feels natural before committing to a large project.`;
  } else {
    text = `Here is a structured **${areaLabel}** workflow for **"${shortSubject}"**:

1. **Block out silhouette & framing first:** Start simple—lock camera focal length (35mm–50mm for environments, 85mm for close-ups) or canvas grid alignment before adding fine surface detail.
2. **Establish material & tonal contrast:** Pair one matte grounding element (roughness \`0.75+\` or deep dark canvas \`#09090E\`) with one crisp focal hero (specular glass, brushed metal, or high-contrast typography).
3. **Light with 2–3 purposeful sources:** Use one clear directional **Key** light, a subtle cool/warm **Fill**, and a tight **Rim light** to separate your subject cleanly from the background.
4. **Polish in non-destructive finishing:** Apply **AgX / Filmic** tone mapping, subtle optical bloom (3–5%), and clean edge contrast in **Blender**, **Figma**, or **DaVinci Resolve Fusion**.`;
  }

  if (mode === 'pro') {
    text += `\n\n**Pro Look-Dev Parameters:** Work in linear scene-referred color when compositing, keep key-to-fill lighting ratios near **4:1** for dramatic depth, and separate foreground/midground/background values with subtle atmospheric haze.`;
  } else if (mode === 'coach') {
    text += `\n\n**Beginner Coach Tip:** Don't worry about perfection on your first pass—save a quick version after Step 1 and Step 3, compare them side by side, and ask me follow-up questions on whichever step feels tricky!`;
  }

  return {
    text,
    followUps: [
      `Which free tool works best for ${areaLabel}?`,
      'How should I set up lighting and shadows for this?',
      'Give me common mistakes to avoid as a beginner',
    ],
  };
}

export function generateLocalZinterReply(params: {
  message: string;
  topic: AiTopicId;
  mode: ZinterModeId;
  history: ChatMessage[];
}): { reply: string; followUps: string[] } {
  const clean = params.message.trim();
  const lower = clean.toLowerCase();

  // Friendly greeting shortcut
  if (/^(hi|hello|hey|yo|hii+|namaste|good morning|good evening)\b[!.\s]*$/i.test(clean)) {
    return {
      reply: `Hey! I am **zinter AI**, built right into **Zinter studio** (no API keys or limits).

Ask me anything about **Blender 3D**, **Unreal Engine 5**, **VFX compositing**, **glass & PBR shaders**, **lighting**, **graphic design**, or **free creative software**. What are you working on today?`,
      followUps: [
        'How do I start learning 3D graphics from zero?',
        'How do I make glowing frosted glass shaders?',
        'Recommend the best free VFX & 3D software',
      ],
    };
  }

  const matched = scoreTopic(lower, params.topic, params.history);

  if (matched) {
    let reply = matched.coreAnswer;
    if (params.mode === 'pro') {
      reply += `\n\n${matched.proExtra}`;
    } else if (params.mode === 'coach') {
      reply += `\n\n${matched.coachTip}`;
    }
    return {
      reply,
      followUps: matched.followUps,
    };
  }

  const adaptive = buildAdaptiveCustomResponse(clean, params.topic, params.mode);
  return {
    reply: adaptive.text,
    followUps: adaptive.followUps,
  };
}

export function deriveThreadTitle(message: string): string {
  const cleaned = message.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 36) return cleaned;
  return `${cleaned.slice(0, 34).trim()}...`;
}
